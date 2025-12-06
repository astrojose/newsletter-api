import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ArrayNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';

export class SendSmsDto {
  @ApiProperty({
    description: 'The phone number(s) to send the SMS to',
    example: ['+255712345678', '+255789012345'],
  })
  @Transform(({ value }) => {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      return value
        .split(',')
        .map(v => v.trim())
        .filter(Boolean);
    }
    return [];
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  phoneNumber: string[];

  @ApiProperty({
    description: 'The content of the SMS message',
    example: 'Your verification code is 123456',
  })
  @IsString()
  @IsNotEmpty()
  message: string;
}
