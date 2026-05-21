# 个人博客

记录技术成长、AI 实践、光影瞬间与日常思考的个人数字花园。

基于 [VitePress](https://vitepress.dev/) 构建，部署于 [GitHub Pages](https://pages.github.com/)。

## 在线访问

🌐 [https://username.github.io](https://username.github.io)

## 内容分类

| 分类 | 路径 | 说明 |
|------|------|------|
| 技术 | `/tech/` | 前端、后端与全栈开发笔记 |
| AI | `/ai/` | 大模型应用与学习心得 |
| 摄影 | `/photo/` | 器材评测与拍摄技巧 |
| 生活 | `/life/` | 日常技巧与个人随笔 |
| 工具箱 | `/tools/` | 开发、设计与效率工具 |

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run docs:dev

# 构建（输出到 docs/.vitepress/dist）
npm run docs:build

# 预览构建结果
npm run docs:preview
```

## 自动部署

项目配置了 GitHub Actions 工作流，当代码推送到 `main` 分支时会自动构建并部署到 GitHub Pages。

## 项目结构

```
.
├── docs/                       # 文档内容
│   ├── .vitepress/            # VitePress 配置
│   │   ├── config.mjs         # 站点配置
│   │   └── theme/
│   │       ├── index.js       # 主题入口
│   │       └── custom.css     # 自定义样式
│   ├── tech/                  # 技术文章
│   ├── ai/                    # AI 文章
│   ├── photo/                 # 摄影文章
│   ├── life/                   # 生活文章
│   ├── tools/                 # 工具箱文章
│   ├── about.md               # 关于我
│   └── index.md               # 首页
├── .github/
│   └── workflows/
│       └── deploy.yml         # GitHub Actions 部署配置
├── package.json
└── README.md
```

## 自定义配置

使用前，请将以下内容替换为你的真实信息：

1. **站点标题与描述**：修改 `docs/.vitepress/config.mjs`
2. **用户名与仓库地址**：修改以下文件中的 `username`：
   - `docs/.vitepress/config.mjs`（GitHub 链接、编辑链接）
   - `docs/about.md`（联系方式）
   - `README.md`（部署地址）
3. **首页昵称**：修改 `docs/index.md` 中的 `name`
4. **Google Analytics**（可选）：在 `config.mjs` 的 `head` 中添加追踪代码

## 写作规范

- 文章使用 Markdown 格式
- 技术/AI 类文章采用「前言 → 正文 → 总结」三段式结构
- 图片存放于 `docs/public/images/` 对应分类目录
- 代码块需标注语言类型

## License

MIT
