# AI Short Drama Studio - AI短剧工坊

🎬 一个基于 AI 的在线短剧创作平台

[English](README_en.md) | 中文

## 功能特点

- **📝 AI 剧本生成** - 输入描述，AI 自动生成完整短剧剧本
- **👥 角色管理** - 创建、编辑角色，设置声音风格和说话方式
- **🎭 类型丰富** - 支持爱情、悬疑、喜剧、科幻、古装、剧情、惊悚等多种类型
- **🎬 视频生成** - 将剧本转换为带配音的短剧视频
- **💾 本地存储** - 所有数据保存在浏览器本地存储中

## 快速开始

### 直接打开

直接在浏览器中打开 `index.html` 文件即可使用：

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

### 使用本地服务器（推荐）

```bash
# 使用 Python
python -m http.server 8080

# 使用 Node.js
npx serve .

# 使用 PHP
php -S localhost:8080
```

然后访问 http://localhost:8080

## 项目结构

```
ai-short-drama-web/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 主应用逻辑
├── video.js        # 视频生成逻辑
└── README.md       # 中文说明文档
```

## 技术栈

- **前端**: 原生 HTML5, CSS3, JavaScript (ES6+)
- **样式**: CSS Grid, Flexbox, CSS Variables
- **存储**: LocalStorage
- **字体**: Inter (Google Fonts)

## 主要页面

| 页面 | 功能 |
|------|------|
| 首页 | 浏览推荐短剧，按类型筛选 |
| 创作 | AI 生成剧本，配置类型、氛围、时长 |
| 角色 | 创建和管理角色库 |
| 作品 | 管理已创建的短剧项目 |
| 视频 | 选择剧本生成短剧视频 |

## 界面预览

![AI短剧工坊](https://via.placeholder.com/800x450/1A1A2E/6C5CE7?text=AI+Short+Drama+Studio)

深色主题界面，支持响应式设计。

## 使用说明

### 创建剧本

1. 点击导航栏的「创作」标签
2. 输入剧本描述（描述你的短剧想法）
3. 点击「下一步」配置类型、氛围和时长
4. 点击「AI生成剧本」等待生成结果
5. 保存剧本到本地

### 创建角色

1. 点击导航栏的「角色」标签
2. 点击「创建角色」按钮
3. 填写角色信息（姓名、描述）
4. 选择声音风格和说话方式
5. 保存角色

### 生成视频

1. 点击导航栏的「视频」标签
2. 选择已有剧本
3. 点击「生成视频」

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交 Issue。
