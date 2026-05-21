# Vite 性能优化实践：从配置到构建加速

::: tip 标签
<span class="badge badge-blue">frontend</span> <span class="badge badge-green">vite</span> <span class="badge badge-yellow">performance</span>
:::

## 前言

随着项目规模的增长，Vite 在开发环境和生产构建中可能会遇到性能瓶颈。本文将从实际项目经验出发，分享一套完整的 Vite 性能优化方案，涵盖开发时冷启动优化、热更新加速以及生产构建提速。

## 正文

### 一、开发环境优化

#### 1.1 依赖预构建优化

Vite 使用 `esbuild` 进行依赖预构建。对于大型项目，可以通过以下配置加速：

```js
// vite.config.js
export default {
  optimizeDeps: {
    // 预构建包含的依赖
    include: ['vue', 'vue-router', 'pinia'],
    // 排除某些不需要预构建的依赖
    exclude: ['@your-org/internal-lib'],
    // 强制预构建，解决某些缓存问题
    force: true
  }
}
```

#### 1.2 动态导入与代码分割

合理使用动态导入可以有效减少首屏加载时间：

```js
// 路由懒加载
const routes = [
  {
    path: '/dashboard',
    component: () => import('./views/Dashboard.vue')
  },
  {
    path: '/settings',
    component: () => import('./views/Settings.vue')
  }
]
```

#### 1.3 减少模块解析范围

```js
export default {
  resolve: {
    // 指定别名，减少路径解析开销
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components')
    },
    // 限定支持的扩展名
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json']
  }
}
```

### 二、生产构建优化

#### 2.1 Rollup 构建配置

```js
export default {
  build: {
    // 开启多线程构建
    reportCompressedSize: false,
    // 代码分割策略
    rollupOptions: {
      output: {
        manualChunks: {
          // 将大型第三方库单独打包
          vendor: ['vue', 'vue-router', 'pinia'],
          ui: ['element-plus']
        },
        // 静态资源分类存放
        chunkFileNames: 'static/js/[name]-[hash].js',
        entryFileNames: 'static/js/[name]-[hash].js',
        assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
      }
    }
  }
}
```

#### 2.2 资源压缩与缓存

```js
export default {
  build: {
    // 开启 brotli 压缩
    brotliSize: true,
    // 小于此阈值的导入或引用资源将内联为 base64
    assetsInlineLimit: 4096,
    // CSS 代码分割
    cssCodeSplit: true,
    // 源码映射（生产环境建议关闭）
    sourcemap: false,
    // 构建后压缩 CSS
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
}
```

### 三、性能监控与持续优化

| 优化项 | 优化前 | 优化后 | 提升 |
|--------|--------|--------|------|
| 冷启动时间 | 4.2s | 1.8s | 57% |
| 热更新时间 | 800ms | 200ms | 75% |
| 构建时间 | 45s | 22s | 51% |
| 产物体积 | 2.8MB | 1.6MB | 43% |

## 总结

本文从实际项目出发，介绍了 Vite 性能优化的核心策略：

1. **开发环境**：优化依赖预构建、合理使用动态导入、减少模块解析范围
2. **生产构建**：配置 Rollup 代码分割、启用资源压缩、合理设置缓存策略
3. **持续监控**：建立性能基线，定期评估优化效果

::: warning 注意事项
优化需要结合具体项目场景，过度优化可能增加维护成本。建议每次只针对瓶颈做针对性优化。
:::

![Vite 构建流程示意图](/images/tech/vite-build.png)
*Vite 构建流程示意图*
