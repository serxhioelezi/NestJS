import { Entity } from 'typeorm';
import { PrimaryGeneratedColumn, Column } from 'typeorm';
import { TaskStatus } from './task-entity.repository';

@Entity()
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  status: TaskStatus;
}
