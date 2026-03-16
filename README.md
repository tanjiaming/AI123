# AI导航

一个极简风格的 AI 工具导航网站，采用苹果设计语言。

![AI导航预览](./preview.png)

## 特点

- 🎨 **苹果极简风格** - 干净、优雅的设计语言
- 🔍 **实时搜索** - 快速找到需要的 AI 工具
- 📱 **响应式设计** - 完美适配手机、平板和桌面
- ⚡ **极速加载** - 纯静态页面，无需后端

## 收录工具

- 💬 **聊天对话** - ChatGPT、Claude、Gemini、Kimi、通义千问等
- 🎨 **图像生成** - Midjourney、DALL-E、Stable Diffusion、文心一格等
- 💻 **代码辅助** - GitHub Copilot、Cursor、Codeium、Trae 等
- ✍️ **写作辅助** - Notion AI、Grammarly、Jasper 等
- 🎬 **视频生成** - Runway、Pika、HeyGen、可灵AI 等
- 🧰 **其他工具** - Perplexity、Suno、ElevenLabs 等

## 本地预览

```bash
# 使用 Python 简易服务器
python -m http.server 8000

# 或使用 Node.js
npx serve .
```

然后在浏览器打开 `http://localhost:8000`

## 部署到 GitHub Pages

### 方法一：自动部署（推荐）

1. Fork 本仓库
2. 进入 Settings → Pages
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "main"，文件夹选择 "/ (root)"
5. 点击 Save，等待几分钟即可访问

### 方法二：手动部署

```bash
# 克隆仓库
git clone https://github.com/yourusername/ai-nav.git
cd ai-nav

# 修改后提交
git add .
git commit -m "更新网站"
git push origin main
```

## 自定义

编辑 `index.html` 文件：

- 添加新工具：复制 `.tool-card` 代码块并修改内容
- 修改样式：调整 CSS 变量（在 `:root` 中）
- 更改配色：修改渐变颜色代码

## 技术栈

- HTML5
- CSS3 (原生，无框架)
- JavaScript (原生，无依赖)

## 许可证

MIT License

---

Made with ❤️ by [你的名字]
