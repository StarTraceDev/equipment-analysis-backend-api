/*
 * @Description: 随机数据生成服务
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:49:49
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 17:04:11
 */
import { Injectable } from '@nestjs/common';
import type { EquipmentDetailItem } from '../interfaces/index.interface';

@Injectable()
export class RandomDataService {
  /**
   * 生成指定范围内的随机整数（闭区间 [min, max]）
   * @param min 最小值
   * @param max 最大值
   * @returns 随机整数
   */
  generateRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * 根据给定的设备组名数组，生成带有随机产线数和设备数的详情列表
   * @param groups 设备组名称数组
   * @returns EquipmentDetailItem[] 数组
   */
  generateEquipmentGroups(groups: string[]): EquipmentDetailItem[] {
    return groups.map((group) => ({
      EquipmentName: group,
      ProductionLineCount: this.generateRandomInt(10, 99),
      Equipment: this.generateRandomInt(1000, 9999),
    }));
  }
}
