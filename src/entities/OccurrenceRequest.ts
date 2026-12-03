import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Occurrence } from './Occurrence';
import { User } from './User';
import { OccurrenceRequestStatus, OccurrenceRequestType } from '../types/TablesEnums';

@Entity('occurrence_requests')
@Unique(['occurrence', 'requestedBy', 'reviewedBy'])
export class OccurrenceRequest {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  reviewedAt!: Date | null;

  @Column({ nullable: false })
  reason!: string;

  @Column({
    type: 'enum',
    enum: OccurrenceRequestStatus,
    default: OccurrenceRequestStatus.PENDING,
  })
  status!: OccurrenceRequestStatus;

  @Column({
    type: 'enum',
    enum: OccurrenceRequestType,
  })
  type!: OccurrenceRequestStatus;

  @ManyToOne(() => Occurrence, occurrence => occurrence.occurrenceRequests, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'occurrence_id' })
  occurrence!: Occurrence;

  @ManyToOne(() => User, user => user.closeOccurrenceRequests, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'requested_by' })
  requestedBy!: User | null;

  @ManyToOne(() => User, user => user.reviewedOccurrences, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'reviewed_by' })
  reviewedBy!: User | null;

  @Column({ type: 'bytea', name: 'image', nullable: true })
  image!: Buffer | null;
}
