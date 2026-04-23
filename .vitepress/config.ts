import { defineConfig } from 'vitepress'

export default defineConfig({
  ignoreDeadLinks: true,
  title: 'V语言学习教程',
  description: '从零开始，循序渐进掌握V编程语言（基于V 0.5.1）',
  lang: 'zh-CN',

  themeConfig: {
    nav: [
      { text: '快速上手', link: '/quickstart/hello-world', activeMatch: '/quickstart/' },
      { text: '核心语法', link: '/basics/variables', activeMatch: '/basics/' },
      { text: '实用技能', link: '/practical/file-io', activeMatch: '/practical/' },
      { text: '项目实战', link: '/projects/cli-tools', activeMatch: '/projects/' },
      { text: '进阶提升', link: '/intermediate/functions', activeMatch: '/intermediate/' },
      { text: '高级专题', link: '/advanced/concurrency', activeMatch: '/advanced/' },
      { text: '专家进阶', link: '/expert/system-programming', activeMatch: '/expert/' },
      { text: '标准库', link: '/stdlib/os', activeMatch: '/stdlib/' },
      { text: '语言对比', link: '/comparison', activeMatch: '/comparison|/packaging' },
      { text: '工具资源', link: '/tools', activeMatch: '/tools' }
    ],

    sidebar: {
      '/quickstart/': [
        {
          text: '快速上手',
          items: [
            { text: 'V语言简介', link: '/quickstart/introduction' },
            { text: '环境搭建', link: '/quickstart/environment' },
            { text: 'Hello World', link: '/quickstart/hello-world' },
            { text: '变量与数据类型', link: '/quickstart/variables-types' },
            { text: '输入输出', link: '/quickstart/input-output' },
            { text: '条件与循环', link: '/quickstart/conditions-loops' },
            { text: '第一个实用程序', link: '/quickstart/first-program' }
          ]
        }
      ],
      '/basics/': [
        {
          text: '核心语法',
          items: [
            { text: '基础语法详解', link: '/basics/syntax' },
            { text: '数据类型深入', link: '/basics/data-types' },
            { text: '变量与常量', link: '/basics/variables' },
            { text: '运算符', link: '/basics/operators' },
            { text: '数组', link: '/basics/arrays' },
            { text: '映射', link: '/basics/maps' }
          ]
        }
      ],
      '/practical/': [
        {
          text: '实用技能',
          items: [
            { text: '文件读写', link: '/practical/file-io' },
            { text: '字符串处理', link: '/practical/strings' },
            { text: 'JSON处理', link: '/practical/json' },
            { text: '错误处理', link: '/practical/error-handling' },
            { text: '命令行参数', link: '/practical/cli-args' },
            { text: '时间日期', link: '/practical/time' },
            { text: '正则表达式', link: '/practical/regex' },
            { text: '网络请求', link: '/practical/http-requests' }
          ]
        }
      ],
      '/projects/': [
        {
          text: '项目实战',
          items: [
            { text: 'CLI工具集', link: '/projects/cli-tools' },
            { text: '文件批处理工具', link: '/projects/file-batch' },
            { text: '日志分析器', link: '/projects/log-analyzer' },
            { text: '待办事项应用', link: '/projects/todo-app' },
            { text: '简易HTTP服务器', link: '/projects/http-server' },
            { text: '数据转换工具', link: '/projects/data-converter' }
          ]
        }
      ],
      '/intermediate/': [
        {
          text: '进阶提升',
          items: [
            { text: '函数深入', link: '/intermediate/functions' },
            { text: '结构体与方法', link: '/intermediate/structs' },
            { text: '枚举', link: '/intermediate/enums' },
            { text: '接口', link: '/intermediate/interfaces' },
            { text: '泛型', link: '/intermediate/generics' },
            { text: '模块管理', link: '/intermediate/modules' }
          ]
        }
      ],
      '/advanced/': [
        {
          text: '高级专题',
          items: [
            { text: '并发编程', link: '/advanced/concurrency' },
            { text: '内存管理', link: '/advanced/memory' },
            { text: 'C语言互操作', link: '/advanced/c-interop' },
            { text: '性能优化', link: '/advanced/performance' },
            { text: '编译器指令', link: '/advanced/compiler-directives' },
            { text: '元编程', link: '/advanced/metaprogramming' }
          ]
        }
      ],
      '/expert/': [
        {
          text: '专家进阶',
          items: [
            { text: '系统编程', link: '/expert/system-programming' },
            { text: 'Web开发', link: '/expert/web-development' },
            { text: '图形编程', link: '/expert/graphics' }
          ]
        }
      ],
      '/stdlib/': [
        {
          text: '标准库参考',
          items: [
            { text: 'os模块', link: '/stdlib/os' },
            { text: 'io模块', link: '/stdlib/io' },
            { text: 'fs模块', link: '/stdlib/fs' },
            { text: 'time模块', link: '/stdlib/time' },
            { text: 'math模块', link: '/stdlib/math' },
            { text: 'strconv模块', link: '/stdlib/strconv' },
            { text: 'strings模块', link: '/stdlib/strings' },
            { text: 'encoding.json模块', link: '/stdlib/encoding-json' },
            { text: 'regex模块', link: '/stdlib/regex' },
            { text: 'crypto模块', link: '/stdlib/crypto' },
            { text: 'rand模块', link: '/stdlib/rand' },
            { text: 'net模块', link: '/stdlib/net' },
            { text: 'net.http模块', link: '/stdlib/net-http' },
            { text: 'term模块', link: '/stdlib/term' },
            { text: 'vweb/veb模块', link: '/stdlib/vweb-veb' }
          ]
        }
      ],
      '/comparison': [
        {
          text: '语言对比',
          items: [
            { text: 'V与25+种语言全面对比', link: '/comparison' },
            { text: '打包发布专项对比', link: '/packaging' }
          ]
        }
      ],
      '/packaging': [
        {
          text: '打包发布对比',
          items: [
            { text: 'V与25+种语言全面对比', link: '/comparison' },
            { text: '打包发布专项对比', link: '/packaging' }
          ]
        }
      ],
      '/tools': [
        {
          text: '工具与资源',
          items: [
            { text: '开发工具与资源', link: '/tools' }
          ]
        }
      ]
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vlang/v' }
    ],

    footer: {
      message: '基于 VitePress 构建 | 教程内容基于 V 0.5.1 | V语言学习教程'
    }
  }
})
