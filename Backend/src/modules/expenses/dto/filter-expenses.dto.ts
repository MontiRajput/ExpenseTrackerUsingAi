import { IsDateString, IsOptional, IsString } from 'class-validator';

export class FilterExpensesDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}
