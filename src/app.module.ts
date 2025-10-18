import { Module } from '@nestjs/common';
import { EquipmentAnalysisModule } from './modules/equipment-analysis/equipment-analysis.module';

@Module({
  imports: [EquipmentAnalysisModule],
})
export class AppModule {}
