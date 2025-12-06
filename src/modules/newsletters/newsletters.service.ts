import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { CreateNewsletterDto } from './dto/create-newsletter.dto';
import { UpdateNewsletterDto } from './dto/update-newsletter.dto';
import { Newsletter, NewsletterStatus } from './entities/newsletter.entity';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class NewslettersService {
  private readonly baseUrl: string = this.configService.get<string>(
    'BASE_URL',
    '',
  );
  private readonly authToken: string = this.configService.get<string>(
    'API_TOKEN',
    '',
  );

  private readonly senderId: string = this.configService.get<string>(
    'SENDER_ID',
    '',
  );

  constructor(
    private readonly configService: ConfigService,
    private readonly entityManager: EntityManager,
    @InjectRepository(Newsletter)
    private readonly newsletterRepository: Repository<Newsletter>,
  ) {}

  async create(createNewsletterDto: CreateNewsletterDto) {
    const newsletter = this.newsletterRepository.create(createNewsletterDto);
    return this.newsletterRepository.save(newsletter);
  }

  async findAll() {
    return this.newsletterRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    const newsletter = await this.newsletterRepository.findOne({
      where: { id },
    });
    if (!newsletter) {
      throw new NotFoundException(`Newsletter #${id} not found`);
    }
    return newsletter;
  }

  async update(id: number, updateNewsletterDto: UpdateNewsletterDto) {
    const newsletter = await this.findOne(id);
    Object.assign(newsletter, updateNewsletterDto);
    return this.newsletterRepository.save(newsletter);
  }

  async remove(id: number) {
    const newsletter = await this.findOne(id);
    await this.newsletterRepository.remove(newsletter);
    return { message: `Newsletter #${id} has been deleted` };
  }

  async send(id: number) {
    const newsletter = await this.findOne(id);
    if (newsletter.status === NewsletterStatus.SENT) {
      return { message: `Newsletter #${id} has already been sent` };
    }

    const users = await this.entityManager.find(User, {
      where: { role: { name: 'User' } },
      relations: { role: true },
    });

    console.log('Fetched users:', users.length);

    const phoneNumbers = users.map(user => user.phoneNumber);

    const messageContent = newsletter.content;

    await this.sendSMS(messageContent, phoneNumbers);

    newsletter.status = NewsletterStatus.SENT;
    await this.newsletterRepository.save(newsletter);
    return { message: `Newsletter #${id} has been sent to all users` };
  }

  async sendSMS(message: string, phoneNumbers: string[]) {
    try {
      const res = await axios.post(
        `${this.baseUrl}/messages/batch`,
        {
          phone_numbers: phoneNumbers,
          message: message,
          sender_id: this.senderId,
        },
        {
          headers: {
            Authorization: `Bearer ${this.authToken}`,
            'Content-Type': 'application/json',
          },
        },
      );

      console.log(res.data);
    } catch (error: any) {
      console.error(error.response?.data || error.message);
    }
  }
}
