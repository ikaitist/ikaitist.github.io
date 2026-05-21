# 设计软件对比：从原型到交付

::: tip 标签
<span class="badge badge-green">design</span> <span class="badge badge-yellow">tools</span>
:::

## 前言

作为开发者，掌握基础的设计工具可以极大提升独立开发效率。本文对比了几款主流设计软件的特点，帮助你根据场景选择最适合的工具。

## 正文

### 一、主流设计软件对比

| 软件 | 类型 | 价格 | 平台 | 优势 | 劣势 |
|------|------|------|------|------|------|
| Figma | 界面设计 | 免费版可用 | Web | 实时协作、组件系统 | 大型文件略卡 |
| Sketch | 界面设计 | 付费 | macOS | 插件生态丰富 | 仅 Mac |
| Adobe XD | 界面/原型 | 免费 | Win/Mac | Adobe 生态集成 | 已停止更新 |
| Photoshop | 图像处理 | 订阅制 | Win/Mac | 功能全面 | 学习曲线陡峭 |
| Illustrator | 矢量图形 | 订阅制 | Win/Mac | 矢量精度高 | 界面复杂 |
| Canva | 在线设计 | 免费版可用 | Web | 模板丰富、上手快 | 精细度不足 |
| Affinity | 综合设计 | 一次性购买 | Win/Mac | 性价比高 | 生态较小 |

### 二、场景化推荐

#### 2.1 Web/App 界面设计

```
推荐优先级：
1. Figma（首选）—— 协作方便，组件化设计
2. Sketch —— Mac 用户，插件丰富
3. Adobe XD —— 已有 Adobe 订阅
```

#### 2.2 图标/Logo 设计

| 需求 | 推荐工具 |
|------|----------|
| 简单图标 | Figma / Canva |
| 专业 Logo | Illustrator / Affinity Designer |
| 快速原型 | Figma |

#### 2.3 图片处理

| 场景 | 推荐工具 | 替代方案 |
|------|----------|----------|
| 照片调色 | Lightroom | Capture One |
| 图片合成 | Photoshop | GIMP（免费）|
| 批量处理 | Photoshop 动作 | ImageMagick |
| 简单修图 | Canva | Photopea（免费在线）|

### 三、Figma 快速上手

#### 3.1 核心概念

| 概念 | 说明 |
|------|------|
| Frame | 画板，类似画布的容器 |
| Component | 组件，可复用的设计元素 |
| Variant | 变体，组件的不同状态 |
| Auto Layout | 自动布局，响应式适配 |
| Style | 样式，颜色、文字、效果的统一管理 |

#### 3.2 实用快捷键

```
基础操作：
- F：创建 Frame
- R：矩形工具
- O：椭圆工具
- L：直线工具
- T：文字工具
- V：移动工具

效率操作：
- Ctrl + D：复制
- Ctrl + G：编组
- Ctrl + Shift + G：解组
- Alt + 拖动：复制元素
- Shift + A：添加 Auto Layout
```

### 四、设计交付流程

```
设计 → 标注 → 切图 → 交付开发
  ↓      ↓      ↓         ↓
Figma  Figma  Figma    代码实现
       Inspect Export   （你）
```

Figma 的 Dev Mode 极大简化了设计到开发的交接：

1. **查看标注**：点击元素即可查看间距、颜色、字体
2. **复制 CSS**：直接复制样式代码
3. **导出资源**：一键导出 SVG/PNG
4. **检查组件**：了解设计系统构成

## 总结

| 角色 | 推荐组合 |
|------|----------|
| 前端开发者 | Figma（看设计）+ Photopea（简单修图）|
| 全栈开发者 | Figma + Canva（快速配图）|
| 独立开发者 | Figma + Affinity（一次性购买）|
| 预算有限 | Figma 免费版 + GIMP + Inkscape |

::: tip 给开发者的建议
不需要成为专业设计师，但掌握 Figma 的基础操作能让你：
- 更准确地还原设计稿
- 独立开发时快速出原型
- 与设计师沟通更顺畅
:::

![Figma Dev Mode 界面](/images/tools/figma-devmode.png)
*Figma Dev Mode 查看标注和代码*
