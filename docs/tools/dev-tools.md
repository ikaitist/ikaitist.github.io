# 开发工具清单：提升效率的 VS Code 插件

::: tip 标签
<span class="badge badge-blue">dev</span> <span class="badge badge-green">vscode</span>
:::

## 前言

VS Code 是目前最流行的代码编辑器之一，丰富的插件生态是它最大的魅力所在。本文整理了我日常开发中离不开的 VS Code 插件和配置，帮助你打造高效的开发环境。

## 正文

### 一、必备插件清单

#### 1.1 开发效率

| 插件 | 功能 | 推荐度 |
|------|------|--------|
| GitLens | 增强 Git 功能，查看代码作者、历史 | ⭐⭐⭐⭐⭐ |
| Error Lens | 直接在行内显示错误信息 | ⭐⭐⭐⭐⭐ |
| Todo Tree | 扫描项目中的 TODO 和 FIXME | ⭐⭐⭐⭐ |
| Bookmarks | 代码书签，快速跳转 | ⭐⭐⭐⭐ |
| Path Intellisense | 路径智能补全 | ⭐⭐⭐⭐⭐ |

#### 1.2 代码质量

| 插件 | 功能 | 推荐度 |
|------|------|--------|
| ESLint | JavaScript/TypeScript 代码检查 | ⭐⭐⭐⭐⭐ |
| Prettier | 代码格式化 | ⭐⭐⭐⭐⭐ |
| Import Cost | 显示导入包的大小 | ⭐⭐⭐⭐ |
| markdownlint | Markdown 格式检查 | ⭐⭐⭐⭐ |

#### 1.3 界面增强

| 插件 | 功能 | 推荐度 |
|------|------|--------|
| indent-rainbow | 彩虹缩进，层级一目了然 | ⭐⭐⭐⭐ |
| Bracket Pair Colorizer 2 | 括号配对着色 | ⭐⭐⭐⭐ |
| Material Icon Theme | 文件图标主题 | ⭐⭐⭐⭐⭐ |
| One Dark Pro | 代码配色主题 | ⭐⭐⭐⭐⭐ |

### 二、推荐配置

#### 2.1 settings.json 核心配置

```json
{
  // 编辑器基础
  "editor.fontSize": 15,
  "editor.lineHeight": 1.8,
  "editor.fontFamily": "'Fira Code', 'JetBrains Mono', monospace",
  "editor.fontLigatures": true,
  
  // 格式化
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  
  // 文件关联
  "files.associations": {
    "*.css": "tailwindcss"
  },
  
  // 搜索排除
  "search.exclude": {
    "**/node_modules": true,
    "**/.git": true,
    "**/dist": true,
    "**/coverage": true
  },
  
  // GitLens 配置
  "gitlens.currentLine.enabled": true,
  "gitlens.hovers.currentLine.over": "line",
  
  // 终端
  "terminal.integrated.defaultProfile.windows": "PowerShell",
  "terminal.integrated.fontSize": 14
}
```

#### 2.2 自定义代码片段

```json
// javascript.json
{
  "Console Log": {
    "prefix": "clg",
    "body": ["console.log('$1:', $1);"],
    "description": "Console log with label"
  },
  "Async Function": {
    "prefix": "afn",
    "body": [
      "async function ${1:name}(${2:params}) {",
      "  $0",
      "}"
    ],
    "description": "Async function declaration"
  },
  "Try Catch": {
    "prefix": "tryc",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.error('Error:', error);",
      "}"
    ]
  }
}
```

### 三、快捷键推荐

| 快捷键 | 功能 | 场景 |
|--------|------|------|
| `Ctrl + P` | 快速打开文件 | 在大项目中定位文件 |
| `Ctrl + Shift + F` | 全局搜索 | 查找代码引用 |
| `Ctrl + D` | 选中下一个相同词 | 批量重命名变量 |
| `Alt + ↑/↓` | 移动当前行 | 调整代码顺序 |
| `Ctrl + Shift + K` | 删除当前行 | 快速清理代码 |
| `Ctrl + /` | 注释/取消注释 | 临时禁用代码 |

### 四、终端工具推荐

除了 VS Code，这些终端工具也极大提升了我的效率：

| 工具 | 平台 | 用途 |
|------|------|------|
| Windows Terminal | Windows | 现代化终端，支持多标签 |
| PowerShell 7 | 跨平台 | 强大的脚本和命令行 |
| Starship | 跨平台 | 美观的 Shell 提示符 |
| fzf | 跨平台 | 模糊搜索文件和历史命令 |

#### Starship 配置示例

```toml
# ~/.config/starship.toml
[directory]
truncation_length = 3
truncate_to_repo = true

[git_branch]
symbol = "🌱 "

[nodejs]
symbol = "⬢ "

[package]
disabled = true
```

## 总结

好的开发环境是效率的倍增器。建议：

1. **精简插件**：只安装真正需要的，避免插件拖慢启动速度
2. **统一配置**：将 settings.json 同步到 GitHub，换机器快速恢复
3. **学习快捷键**：减少鼠标操作，保持心流状态
4. **定期整理**：每月检查一次插件，卸载不再使用的

::: details 我的 VS Code 插件完整列表
完整的插件列表和配置可以在我的 [GitHub Dotfiles](https://github.com/username/dotfiles) 仓库找到。
:::

![VS Code 工作界面](/images/tech/vscode-setup.png)
*配置完成后的 VS Code 工作界面*
