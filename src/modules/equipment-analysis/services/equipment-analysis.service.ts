/*
 * @Description: 设备分析核心业务服务
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:49:43
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 17:03:07
 */
import { Injectable } from '@nestjs/common';
import { RandomDataService } from './random-data.service';
import type {
  EquipmentDetailResponse,
  OnlineStatusResponse,
  OperationStatsResponse,
  StatusDataItem,
  SummaryCardItem,
} from '../interfaces/index.interface';
import {
  EQUIPMENT_GROUPS,
  STATUS_NAMES,
} from '../constants/equipment-groups.const';
import { SUMMARY_CONFIG } from '../constants/summary-config.const';

@Injectable()
export class EquipmentAnalysisService {
  constructor(private readonly randomService: RandomDataService) {}
  /**
   * 获取设备详情列表（支持分页）
   * @param pagination 分页参数（page, pageSize）
   * @returns 分页响应对象
   */
  getEquipmentDetail(pagination: {
    page: number;
    pageSize: number;
  }): EquipmentDetailResponse {
    const total = EQUIPMENT_GROUPS.length;
    const start = (pagination.page - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;

    return {
      pageSize: pagination.pageSize,
      total,
      rows: this.randomService.generateEquipmentGroups(
        EQUIPMENT_GROUPS.slice(start, end),
      ),
    };
  }
  /**
   * 获取在线状态对比数据（今日 vs 昨日）
   * @returns 包含三组对比指标的对象
   */
  getOnlineStatus(): OnlineStatusResponse {
    return {
      OnlineNumber: [
        this.randomService.generateRandomInt(100, 500),
        this.randomService.generateRandomInt(100, 500),
      ],
      TypeNumber: [
        this.randomService.generateRandomInt(10, 50),
        this.randomService.generateRandomInt(10, 50),
      ],
      WarningNumber: [
        this.randomService.generateRandomInt(5, 20),
        this.randomService.generateRandomInt(5, 20),
      ],
    };
  }
  /**
   * 生成概览卡片列表数据
   * @returns 填充了随机数值的卡片数组
   */
  getSummaryCards(): SummaryCardItem[] {
    return SUMMARY_CONFIG.map((item) => ({
      ...item,
      number: this.randomService.generateRandomInt(100, 1000),
    }));
  }
  /**
   * 获取各设备状态的数量分布
   * @returns 状态-数量数组，用于绘制饼图
   */
  getEquipmentStatus(): StatusDataItem[] {
    return STATUS_NAMES.map((name) => ({
      name,
      value: this.randomService.generateRandomInt(10, 100),
    }));
  }
  /**
   * 获取运行统计摘要（在线/离线设备数）
   * @returns 操作状态摘要对象
   */
  getOperationStats(): OperationStatsResponse {
    return {
      onlineDevices: this.randomService.generateRandomInt(300, 700),
      offlineDevices: this.randomService.generateRandomInt(20, 100),
    };
  }
}
