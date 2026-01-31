# Cozy Habit Tracker (舒适习惯追踪器)

这是一个基于 React 和 Vite 构建的现代化习惯追踪应用，旨在为您提供一个舒适、简洁的界面来管理和追踪您的日常习惯。

## ✨ 特性

*   **现代化技术栈**: 使用最新的 React 19 和 TypeScript 构建，确保高性能和类型安全。
*   **极速开发体验**: 基于 Vite，提供秒级的启动和热更新体验。
*   **跨平台桌面应用**: 支持 Electron 打包，可生成 macOS、Windows 和 Linux 原生应用。
*   **精美图标**: 集成 `lucide-react` 图标库，提供直观的视觉反馈。
*   **便捷管理**: 提供方便的后台启动和停止脚本，便于服务器部署或长时间运行。

## 🛠️ 技术栈

*   **核心框架**: [React 19](https://react.dev/)
*   **构建工具**: [Vite](https://vitejs.dev/)
*   **桌面应用**: [Electron](https://www.electronjs.org/)
*   **编程语言**: [TypeScript](https://www.typescriptlang.org/)
*   **UI 图标**: [Lucide React](https://lucide.dev/)

## 🚀 快速开始

### 1. 环境准备

确保您的系统已安装 [Node.js](https://nodejs.org/) (推荐 LTS 版本)。

### 2. 安装依赖

克隆项目后，在项目根目录下运行以下命令安装所需依赖：

```bash
npm install
```

### 3. 配置环境

虽然当前版本可能不需要复杂的配置，但如果涉及到 API 密钥或其他敏感配置，请参照 `.env.example` (如果有) 创建 `.env.local` 文件。

### 4. 运行应用

#### 开发模式 (前台运行)

适合开发调试，实时查看日志输出：

```bash
npm run dev
```
运行后，通常可以通过浏览器访问 `http://localhost:5173` (具体端口请参考终端输出)。

#### 后台运行 (推荐)

我们提供了专门的脚本来在后台启动应用，防止终端关闭后服务停止。

**启动应用:**

```bash
./start_app.sh
```
*   该脚本会使用 `nohup` 在后台启动服务。
*   日志会自动输出到 `app.log` 文件中。

**停止应用:**

```bash
./stop_app.sh
```
*   该脚本会自动查找并安全停止本项目的 Vite 进程。

### 5. 查看日志

如果应用在后台运行，您可以通过以下命令实时查看日志：

```bash
tail -f app.log
```

## �️ 桌面应用 (Electron)

本项目支持打包为跨平台桌面应用。

### 开发模式

以 Electron 桌面应用方式运行开发版本：

```bash
npm run electron:dev
```

这将同时启动 Vite 开发服务器和 Electron 窗口，支持热更新。

### 构建桌面应用

#### 构建当前平台

```bash
npm run electron:build
```

#### 构建特定平台

```bash
# 构建 macOS 版本 (需要在 macOS 上运行)
npm run electron:build:mac

# 构建 Windows 版本
npm run electron:build:win

# 构建 Linux 版本
npm run electron:build:linux

# 构建所有平台 (需要相应的系统环境)
npm run electron:build:all
```

构建完成后，安装包将输出到 `release/` 目录：

| 平台 | 输出格式 |
|------|----------|
| macOS | `.dmg`, `.zip` |
| Windows | `.exe` (安装包), `.exe` (便携版) |
| Linux | `.AppImage`, `.deb`, `.rpm` |


## 📂 项目结构

```
cozy-habit-tracker/
├── build/            # 构建资源 (图标等)
├── components/       # React 组件目录
├── electron/         # Electron 主进程文件
│   ├── main.js       # Electron 主进程入口
│   └── preload.js    # 预加载脚本
├── node_modules/     # 项目依赖
├── public/           # 静态资源文件
├── release/          # Electron 构建输出目录
├── App.tsx           # 主应用组件
├── index.html        # 入口 HTML 文件
├── package.json      # 项目配置与依赖管理
├── start_app.sh      # 后台启动脚本
├── stop_app.sh       # 停止脚本
├── tsconfig.json     # TypeScript 配置文件
└── vite.config.ts    # Vite 配置文件
```

## 🤝 贡献与反馈

欢迎提交 Issue 或 Pull Request 来改进这个项目！
