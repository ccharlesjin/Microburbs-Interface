# Belmont North Property Dashboard

一个使用 React 和 Material-UI 构建的现代化房产仪表板应用，展示 Belmont North 地区的房产信息。

## 功能特性

- 📊 **实时数据展示**: 从 Microburbs API 获取最新的房产数据
- 🔍 **智能搜索**: 支持按地址、地区或描述进行搜索
- 🎛️ **高级过滤**: 按价格范围、卧室数量、房产类型进行过滤
- 📱 **响应式设计**: 完美适配桌面和移动设备
- 🎨 **现代化UI**: 使用 Material-UI 组件库，提供优雅的用户体验
- ⚡ **高性能**: 优化的状态管理和数据过滤

## 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **Material-UI** - UI 组件库
- **Axios** - HTTP 客户端
- **Microburbs API** - 房产数据源

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

应用将在 `http://localhost:3000` 上运行。

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── components/          # React 组件
│   ├── PropertyCard.tsx       # 房产卡片组件
│   ├── PropertyFilters.tsx    # 过滤器组件
│   └── PropertyDashboard.tsx  # 主仪表板组件
├── services/           # API 服务
│   └── api.ts                # Microburbs API 集成
├── types.ts           # TypeScript 类型定义
├── App.tsx           # 主应用组件
└── index.tsx         # 应用入口
```

## API 使用

应用使用 Microburbs API 的 sandbox 端点：

```
GET https://www.microburbs.com.au/report_generator/api/sandbox/suburb/properties?suburb=Belmont+North
```

请求头：
```
Authorization: Bearer test
Content-Type: application/json
```

## 数据展示

应用展示以下房产信息：
- 房产价格和类型
- 地址信息
- 卧室、浴室、车库数量
- 土地面积
- 房产描述
- 上市日期
- 地理坐标

## 过滤和搜索

用户可以：
- 按价格范围过滤（最小/最大价格）
- 按最小卧室数量过滤
- 按房产类型过滤（房屋、单元房等）
- 通过地址、地区或描述进行文本搜索

## 响应式设计

应用使用 Material-UI 的 Grid 系统实现响应式布局：
- 桌面：4列网格
- 平板：2列网格
- 手机：1列网格

## 性能优化

- 使用 React.useMemo 缓存统计计算
- 高效的数据过滤算法
- 懒加载和虚拟化准备就绪

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License