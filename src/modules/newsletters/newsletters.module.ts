import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NewslettersService } from './newsletters.service';
import { NewslettersController } from './newsletters.controller';
import { Newsletter } from './entities/newsletter.entity';
import { SmsService } from 'src/modules/newsletters/sms.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forFeature([Newsletter]), ConfigModule],
  controllers: [NewslettersController],
  providers: [NewslettersService, SmsService],
  exports: [NewslettersService],
})
export class NewslettersModule {}
