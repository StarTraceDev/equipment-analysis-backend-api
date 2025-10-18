/*
 * @Description:
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:48:33
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 15:53:03
 */
import { IsNumber, IsOptional } from 'class-validator';

export class PaginationDto {
  @IsOptional()
  @IsNumber()
  page: number = 1;

  @IsOptional()
  @IsNumber()
  pageSize: number = 50;
}
