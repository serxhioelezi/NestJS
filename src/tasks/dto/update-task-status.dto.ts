/* eslint-disable @typescript-eslint/no-unsafe-call */
import { TaskStatus } from '../task-entity.repository';
import { IsEnum } from 'class-validator';

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus)
  status: TaskStatus;
}
