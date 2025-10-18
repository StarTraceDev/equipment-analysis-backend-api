/*
 * @Description: 设备分析接口定义
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:49:01
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 17:05:08
 */
export interface EquipmentDetailItem {
  EquipmentName: string;
  ProductionLineCount: number;
  Equipment: number;
}

export interface EquipmentDetailResponse {
  pageSize: number;
  total: number;
  rows: EquipmentDetailItem[];
}

export interface OnlineStatusResponse {
  OnlineNumber: [number, number];
  TypeNumber: [number, number];
  WarningNumber: [number, number];
}

export interface OperationStatsResponse {
  onlineDevices: number;
  offlineDevices: number;
}

export interface StatusDataItem {
  name: string;
  value: number;
}

export interface SummaryCardItem {
  title: string;
  number: number;
  unit: string;
}
