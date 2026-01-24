/* eslint-disable @typescript-eslint/no-unsafe-call */
import { TaskStatus } from '../task-entity.repository';
import { IsEnum, IsString, IsOptional } from 'class-validator';

export class GetTasksFilterDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  search?: string;
}
