/*
 * @Description: 设备分析 API 控制器
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:48:20
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 17:02:32
 */
import { Controller, Get, Query } from '@nestjs/common';
import { EquipmentAnalysisService } from '../services/equipment-analysis.service';
import { PaginationDto } from '../dto/pagination.dto';
import type {
  EquipmentDetailResponse,
  OnlineStatusResponse,
  OperationStatsResponse,
  StatusDataItem,
  SummaryCardItem,
} from '../interfaces/index.interface';

@Controller('equipment/analysis')
export class EquipmentAnalysisController {
  constructor(private readonly service: EquipmentAnalysisService) {}

  @Get('equipmentDetail')
  getEquipmentDetail(
    @Query() pagination: PaginationDto,
  ): EquipmentDetailResponse {
    return this.service.getEquipmentDetail(pagination);
  }

  @Get('online')
  getOnlineStatus(): OnlineStatusResponse {
    return this.service.getOnlineStatus();
  }

  @Get('equipment')
  getSummaryCards(): {
    code: number;
    data: { rows: SummaryCardItem[] };
    message: string;
  } {
    return {
      code: 200,
      data: { rows: this.service.getSummaryCards() },
      message: '查询成功',
    };
  }

  @Get('equipmentStatus')
  getEquipmentStatus(): {
    code: number;
    data: StatusDataItem[];
    message: string;
  } {
    return {
      code: 200,
      data: this.service.getEquipmentStatus(),
      message: '查询成功',
    };
  }

  @Get('operation')
  getOperationStats(): {
    code: number;
    data: OperationStatsResponse;
    message: string;
  } {
    return {
      code: 200,
      data: this.service.getOperationStats(),
      message: '查询成功',
    };
  }
}
