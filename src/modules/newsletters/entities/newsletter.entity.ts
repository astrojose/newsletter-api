import { Column, Entity } from 'typeorm';
import { BasicEntity } from 'src/common/entities/base.entity';

export enum NewsletterStatus {
  DRAFT = 'draft',
  SCHEDULED = 'scheduled',
  SENT = 'sent',
}

@Entity('newsletters')
export class Newsletter extends BasicEntity {
  @Column({ length: 255 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: NewsletterStatus,
    default: NewsletterStatus.DRAFT,
  })
  status: NewsletterStatus;

  @Column({ type: 'timestamptz', nullable: true })
  scheduledAt?: Date;

  @Column({ type: 'simple-array', nullable: true })
  tags?: string[];
}
