# Ryan's Links

个人导航页 —— 汇集我的 GitHub、技术博客与项目入口。单页应用，Vue 3 + Vite 构建，产物为纯静态文件。

## 功能

- 展示个人头像、昵称与一句话简介
- 以外链卡片形式罗列常用入口（GitHub、技术博客、Hive 与 Vibe Motion 模板等）
- 玻璃拟态卡片 + 渐变背景，悬停上浮

## 技术栈

- **框架**：Vue 3（Composition API，`<script setup>`）
- **构建**：Vite 5
- **样式**：原生 CSS（无 UI 框架）
- **依赖**：仅 vue 与 vite 两个运行时/构建依赖

## 目录结构

```
.
├─src
│  ├─App.vue        # 页面结构与数据（links / profile）
│  ├─main.js        # 应用入口
│  └─style.css      # 全局样式
├─assets/           # 构建产物（Vite 输出，供静态托管直接使用）
├─index.html        # HTML 模板
├─vite.config.js    # 构建配置（base 为相对路径）
├─package.json
└─LICENSE
```

## 本地开发

```bash
npm install
npm run dev      # 启动开发服务器
```

## 构建

```bash
npm run build    # 产物输出到 dist/
npm run preview  # 本地预览构建产物
```

构建配置中 `base` 设为 `"./"`，产物使用相对路径引用，可直接部署到任意静态托管（GitHub Pages、对象存储、CDN 等），无需额外配置子路径。

## 维护

新增或修改导航链接，编辑 `src/App.vue` 中的 `links` 数组即可：

```js
const links = [
  { text: "🚀 我的 GitHub", url: "https://github.com/CommitByRyan" },
  { text: "📝 我的技术博客", url: "https://commitbyryan.github.io" },
  { text: "🧩 Hive · 多 Agent 工作台", url: "https://github.com/CommitByRyan/Hive" },
  { text: "🎬 Vibe Motion · 通用动效模板", url: "https://github.com/CommitByRyan/vibe-motion-template" },
];
```

## License

MIT
