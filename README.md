<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="/picture/equipment_analysis_backend_api_light.png" />
    <source media="(prefers-color-scheme: dark)" srcset="/picture/equipment_analysis_backend_api_dark.png" />
    <img src="/picture/equipment_analysis_backend_api_dark.png" width="600" height="40" alt="EquipmentAnalysisBackendApi logo and name" />
  </picture>
</p>

## 前端项目
<a href="https://github.com/StarTraceDev/equipment-analysis-backend-web" target="blank">Equipment Analysis Backend Web</a>

## 🌐 项目概览

| 属性 | 说明 |
|------|------|
| 项目名称 | Equipment Analysis Backend |
| 技术栈 | NestJS + TypeScript |
| 主要功能 | 设备分组详情、在线状态监控、汇总卡片数据、设备状态分布、运行统计 |
| 数据模式 | 随机模拟数据（便于开发和演示） |
| 默认端口 | 3000 |
| HTTP 方法 | 全部为 GET 请求 |

## 🗂️ 项目结构解析

```
src/
├── app.module.ts           # 应用根模块 - 模块注册入口 
├── main.ts                 # 应用启动引导 - 服务初始化
└── modules/
     └── equipment-analysis/
        ├── constants/     # 静态配置数据 
        │   ├── equipment-groups.const.ts   # 设备分组/状态枚举 
        │   └── summary-config.const.ts     # 概览卡片配置 
        ├── controllers/   # API控制器 
        │   └── equipment-analysis.controller.ts   # REST端点定义 
        ├── dto/           # 数据传输对象 
        │   └── pagination.dto.ts           # 分页参数校验 
        ├── interfaces/    # 类型接口 
        │   ├── equipment-detail.interface.ts     # 设备详情结构 
        │   ├── online-status.interface.ts        # 在线状态结构 
        │   ├── operation-stats.interface.ts      # 运行统计结构
        │   ├── status-chart.interface.ts         # 状态图表结构
        │   └── summary-card.interface.ts         # 概览卡片结构
        ├── services/      # 业务逻辑层 
        │   ├── equipment-analysis.service.ts     # 数据聚合服务 
        │   └── random-data.service.ts            # 随机数生成器 
        └── equipment-analysis.module.ts   # 功能模块注册
```

## 🔧 功能说明与接口列表

### 支持的 API 路径（Base URL: `http://localhost:3000/equipment/analysis`）

| 接口路径 | 方法 | 描述 | 参数 |
|----------|------|------|------|
| `/equipmentDetail` | GET | 获取设备分组详细信息（支持分页） | `page`, `pageSize`（可选，默认 1 和 50） |
| `/online` | GET | 获取在线状态指标数据 | 无 |
| `/equipment` | GET | 获取首页"汇总卡片"统计数据 | 无 |
| `/equipmentStatus` | GET | 获取各类设备状态的数量分布（如运行中、待报废等） | 无 |
| `/operation` | GET | 获取整体运行统计：在线/离线设备数 | 无 |

## 快速启动

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run start

# 构建项目
pnpm build

# 代码检查
pnpm lint
```