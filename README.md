<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="/login/equipment_analysis_backend_api_light.png" />
    <source media="(prefers-color-scheme: dark)" srcset="/login/equipment_analysis_backend_api_dark.png" />
    <img src="/login/equipment_analysis_backend_api_dark.png" width="600" height="40" alt="EquipmentAnalysisBackendApi logo and name" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="/login/equipment_analysis_backend_web_light.png" />
    <source media="(prefers-color-scheme: dark)" srcset="/login/equipment_analysis_backend_web_dark.png" />
    <img src="/login/equipment_analysis_backend_web_dark.png" width="600" height="40" alt="EquipmentAnalysisBackendWeb logo and name" />
  </picture>
</p>

## 前端项目
<a href="http://nestjs.com/" target="blank"> Equipment Analysis Backend Web</a>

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


<img src="https://private-user-images.githubusercontent.com/221164280/504291560-0754de93-b73a-4109-904f-2ed555a78250.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjExNDk5NzcsIm5iZiI6MTc2MTE0OTY3NywicGF0aCI6Ii8yMjExNjQyODAvNTA0MjkxNTYwLTA3NTRkZTkzLWI3M2EtNDEwOS05MDRmLTJlZDU1NWE3ODI1MC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDIyJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyMlQxNjE0MzdaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT0xMjMzYTBjYzBkZDM4NGU1YmJkMTgxMTJkYzlkZmE2M2E2OWM4MDczYzJlMjcxN2EyN2FiNGNkYjk3OGM0YjIyJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.yKx4bSd88nvihuEMohvocbHRT4FNEYdoAz1ihiTs-zI" />

## 🌐 项目概览

| 属性 | 说明 |
|------|------|
| 项目名称 | Equipment Analysis Backend |
| 技术栈 | Vue3 + TypeScript + Vite |
| 主要功能 | 大屏可视化工业智能设备管理信息 |
| 数据模式 | 接口接收随机模拟数据（便于开发和演示） |

## 前端项目
<a href="http://nestjs.com/" target="blank"> Equipment Analysis Backend Api</a>

## 项目示意图

<p>
  <img src="https://private-user-images.githubusercontent.com/221164280/503787050-9856e804-d7f4-43e6-ab85-39a2d8e458f5.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjEwNjU0NzMsIm5iZiI6MTc2MTA2NTE3MywicGF0aCI6Ii8yMjExNjQyODAvNTAzNzg3MDUwLTk4NTZlODA0LWQ3ZjQtNDNlNi1hYjg1LTM5YTJkOGU0NThmNS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDIxJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyMVQxNjQ2MTNaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT00ZDkwZGRhYjZmMzhkZjE0ZmZiZmRiNWU0YmI1MjliMDE3MjQ3MDNlNjFkYTU5MGYyNzgwM2ExN2QxMmQ2MjI1JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.h0bnUgPG6Gw5pTwK407HPf5dG9J1zvCu1aVSzHnOC7Q" width="100%" alt="Nest Logo" />
</p>

## 🗂️ 项目结构解析

```
src/
├── api/
│    └── index.ts      # 大屏数据 API
├── assets/         # 素材
│    ├── image
│    ├── svg
├── components/
│    ├── AnimatedNumber.vue     # 动画数字组件
│    ├── RingGauge.vue          # 环形仪表盘
│    └── WaveProgress.vue       # 波浪进度条
├── types/
│     └── index.ts     # 通用类型定义
├── utils/
│     ├── request.ts         # 封装Axios请求
│     └── useChartData.ts    # 图表数据处理工具
├── views/
│     ├── EquipmentCellList.vue   # 设备组列表
│     ├── EquipmentRatio.vue      # 设备在线、类型、预警
│     ├── EquipmentStatus.vue     # 设备状态、运行率
│     └── EquipmentTop.vue        # 顶部数据
├── App.vue      # 主入口
└── main.ts      # 主入口
```

## 快速启动

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建项目
pnpm build

# 代码检查
pnpm lint
```

## 依赖项目

- [GitHub - echarts](https://github.com/apache/echarts)

- [GitHub - screenfull](https://github.com/sindresorhus/screenfull)

- [GitHub - v-scale-screen](https://github.com/Alfred-Skyblue/v-scale-screen)
