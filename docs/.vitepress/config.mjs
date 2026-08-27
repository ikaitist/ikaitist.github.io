import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '个人博客',
  description: '记录技术成长、AI 实践、光影瞬间与日常思考的个人数字花园',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  themeConfig: {
    logo: '🌱',

    nav: [
      { text: '首页', link: '/' },
      { text: '技术', link: '/tech/' },
      { text: 'AI', link: '/ai/' },
      { text: '摄影', link: '/photo/' },
      { text: '生活', link: '/life/' },
      { text: '工具箱', link: '/tools/' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/tech/': [
        {
          text: '技术',
          items: [
            { text: '概览', link: '/tech/' }
          ]
        },
        {
          text: '前端开发',
          collapsed: true,
          items: [
            { text: 'Vite 性能优化实践', link: '/tech/frontend/vite-optimization' }
          ]
        },
        {
          text: '后端开发',
          collapsed: true,
          items: [
            { text: '数据库设计规范', link: '/tech/backend/database-design' }
          ]
        },
        {
          text: '全栈实践',
          collapsed: true,
          items: []
        }
      ],
      '/ai/': [
        {
          text: 'AI',
          items: [
            { text: '概览', link: '/ai/' }
          ]
        },
        {
          text: '大模型应用',
          collapsed: true,
          items: [
            { text: 'Prompt Engineering 入门', link: '/ai/prompt-engineering' }
          ]
        },
        {
          text: '学习笔记',
          collapsed: true,
          items: [
            { text: '大模型学习笔记', link: '/ai/llm-note' }
          ]
        },
        {
          text: 'AI 工具实践',
          collapsed: true,
          items: []
        }
      ],
      '/photo/': [
        {
          text: '摄影',
          items: [
            { text: '概览', link: '/photo/' }
          ]
        },
        {
          text: '器材评测',
          collapsed: true,
          items: [
            { text: 'Sony A7C2 使用体验', link: '/photo/a7c2-review' }
          ]
        },
        {
          text: '拍摄技巧',
          collapsed: true,
          items: []
        },
        {
          text: '后期调色',
          collapsed: true,
          items: [
            { text: 'Lightroom 调色工作流', link: '/photo/lightroom-workflow' }
          ]
        },
        {
          text: '扫街日记',
          collapsed: true,
          items: []
        }
      ],
      '/life/': [
        {
          text: '生活',
          items: [
            { text: '概览', link: '/life/' }
          ]
        },
        {
          text: '日常技巧',
          collapsed: true,
          items: [
            { text: '效率工具推荐', link: '/life/efficiency-tips' }
          ]
        },
        {
          text: '个人经历',
          collapsed: true,
          items: [
            { text: '2025 年度总结', link: '/life/2025-summary' }
          ]
        },
        {
          text: '随笔',
          collapsed: true,
          items: []
        }
      ],
      '/tools/': [
        {
          text: '工具箱',
          items: [
            { text: '概览', link: '/tools/' }
          ]
        },
        {
          text: '开发工具',
          collapsed: true,
          items: [
            { text: '开发工具清单', link: '/tools/dev-tools' }
          ]
        },
        {
          text: '设计工具',
          collapsed: true,
          items: [
            { text: '设计软件对比', link: '/tools/design-software' }
          ]
        },
        {
          text: '效率软件',
          collapsed: true,
          items: []
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ikaitist' }
    ],

    editLink: {
      pattern: 'https://github.com/ikaitist/ikaitist.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    outline: {
      label: '页面导航',
      level: [2, 3]
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    footer: {
      message: '用心记录，持续成长',
      copyright: 'Copyright © 2025-present'
    }
  }
})
