import { Injectable } from '@nestjs/common';
import { SendSmsDto } from 'src/modules/newsletters/dto/send-sms.dto';

@Injectable()
export class SmsService {
  async sendSms(smsData: SendSmsDto): Promise<void> {
    // SMS sending logic here, e.g., using a Notify SMS service API
    console.log(`Sending SMS to ${smsData.phoneNumber}: ${smsData.message}`);
  }
}
