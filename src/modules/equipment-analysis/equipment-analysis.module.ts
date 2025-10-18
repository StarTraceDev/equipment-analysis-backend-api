/*
 * @Description: 应用根模块
 * @Author: StarTraceDev
 * @Date: 2025-10-18 15:50:02
 * @LastEditors: StarTraceDev
 * @LastEditTime: 2025-10-18 17:06:16
 */
import { Module } from '@nestjs/common';
import { EquipmentAnalysisController } from './controllers/equipment-analysis.controller';
import { EquipmentAnalysisService } from './services/equipment-analysis.service';
import { RandomDataService } from './services/random-data.service';

@Module({
  controllers: [EquipmentAnalysisController],
  providers: [EquipmentAnalysisService, RandomDataService],
})
export class EquipmentAnalysisModule {}
