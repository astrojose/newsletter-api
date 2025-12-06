import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { NewslettersService } from './newsletters.service';
import { CreateNewsletterDto } from './dto/create-newsletter.dto';
import { UpdateNewsletterDto } from './dto/update-newsletter.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Newsletters')
@ApiBearerAuth('JWT')
@Controller('newsletters')
export class NewslettersController {
  constructor(private readonly newslettersService: NewslettersService) {}

  @Post()
  create(@Body() createNewsletterDto: CreateNewsletterDto) {
    return this.newslettersService.create(createNewsletterDto);
  }

  @Get()
  findAll() {
    return this.newslettersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.newslettersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateNewsletterDto: UpdateNewsletterDto,
  ) {
    return this.newslettersService.update(id, updateNewsletterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.newslettersService.remove(id);
  }

  @Post(':id/send')
  send(@Param('id') id: number) {
    return this.newslettersService.send(id);
  }
}
