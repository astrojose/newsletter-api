import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsArray,
  IsDateString,
} from 'class-validator';
import { NewsletterStatus } from '../entities/newsletter.entity';

export class CreateNewsletterDto {
  @ApiProperty({
    description: 'Title of the newsletter',
    example: 'Welcome to Our Community',
    maxLength: 255,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    description: 'Content of the newsletter',
    example: 'Hello there! We are excited to share updates with you...',
  })
  @IsNotEmpty()
  @IsString()
  content: string;

  @ApiPropertyOptional({
    description: 'Status of the newsletter',
    enum: NewsletterStatus,
    default: NewsletterStatus.DRAFT,
    example: NewsletterStatus.DRAFT,
  })
  @IsOptional()
  @IsEnum(NewsletterStatus)
  status?: NewsletterStatus;

  @ApiPropertyOptional({
    description: 'Scheduled date and time for the newsletter',
    example: '2025-01-10T09:00:00Z',
  })
  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @ApiPropertyOptional({
    description: 'Tags associated with the newsletter',
    example: ['announcement', 'general'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
