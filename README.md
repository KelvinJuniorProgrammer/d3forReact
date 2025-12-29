# AI 聊天助手 - React 前端项目

一个使用 React + TypeScript + Vite 构建的类似 ChatGPT 的 AI 聊天前端应用。

## ✨ 功能特性

- 🆕 **新建对话** - 支持创建多个独立的对话会话
- 🔄 **对话切换** - 在不同对话之间自由切换
- 💬 **实时聊天** - 流畅的消息发送和接收体验
- 🗑️ **删除对话** - 可以删除不需要的对话
- 💾 **本地存储** - 对话历史自动保存到浏览器本地存储
- 🎨 **现代化 UI** - 精美的界面设计，支持深色/浅色主题自动切换
- 📱 **响应式设计** - 适配桌面和移动设备

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动并自动打开浏览器。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
/workspace
├── src/
│   ├── components/          # React 组件
│   │   ├── Sidebar.tsx      # 侧边栏（对话列表）
│   │   ├── ChatArea.tsx     # 聊天主区域
│   │   ├── MessageList.tsx  # 消息列表
│   │   └── MessageInput.tsx # 消息输入框
│   ├── App.tsx              # 主应用组件
│   ├── types.ts             # TypeScript 类型定义
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
└── README.md                # 项目文档
```

## 🎯 核心功能说明

### 对话管理

- **新建对话**：点击左侧边栏顶部的"新建对话"按钮
- **切换对话**：点击侧边栏中的任意对话项
- **删除对话**：悬停在对话项上，点击右侧的删除图标
- **自动标题**：对话标题自动使用第一条消息的内容

### 消息发送

- 在底部输入框中输入消息
- 按 `Enter` 键发送消息
- 按 `Shift + Enter` 换行
- 点击发送按钮发送消息

### 数据持久化

- 所有对话和消息自动保存到浏览器的 localStorage
- 刷新页面后数据不会丢失
- 自动恢复上次的对话状态

## 🛠️ 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 快速的开发构建工具
- **Lucide React** - 现代化的图标库
- **CSS3** - 样式和动画

## 🎨 UI 特性

- 支持系统深色/浅色主题自动切换
- 平滑的动画过渡效果
- 响应式布局设计
- 优雅的滚动条样式
- 清晰的视觉层次

## 🔌 集成 AI API

当前项目使用模拟的 AI 响应。要集成真实的 AI API（如 OpenAI、Claude 等），请修改 `src/App.tsx` 中的 `generateAIResponse` 函数：

```typescript
const generateAIResponse = async (userMessage: string): Promise<string> => {
  // 调用你的 AI API
  const response = await fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer YOUR_API_KEY`
    },
    body: JSON.stringify({
      message: userMessage
    })
  });
  
  const data = await response.json();
  return data.message;
}
```

## 📝 开发建议

### 添加新功能

1. **用户认证** - 添加登录功能，将对话同步到云端
2. **Markdown 支持** - 支持富文本消息显示
3. **代码高亮** - 为代码块添加语法高亮
4. **文件上传** - 支持发送图片和文件
5. **语音输入** - 添加语音转文字功能
6. **导出对话** - 支持导出对话记录

### 性能优化

- 使用 React.memo 优化组件渲染
- 实现虚拟滚动处理大量消息
- 添加消息分页加载
- 优化大型对话列表的渲染

## 📄 许可证

MIT License

## 👨‍💻 贡献

欢迎提交 Issue 和 Pull Request！

## 🤝 支持

如有问题或建议，请创建 Issue 或联系开发者。

---

**享受使用 AI 聊天助手！** 🚀
