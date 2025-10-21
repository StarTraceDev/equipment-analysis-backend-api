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

# 启动监视模式（开发模式，文件变化时自动重启）
pnpm run start:dev

# 启动生产模式
pnpm run start:prod
```



# Large_Screen_Vue

This template should help get you started developing with Vue 3 in Vite.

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

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
pnpm build

# Runs the end-to-end tests
pnpm test:e2e
# Runs the tests only on Chromium
pnpm test:e2e --project=chromium
# Runs the tests of a specific file
pnpm test:e2e tests/example.spec.ts
# Runs the tests in debug mode
pnpm test:e2e --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
