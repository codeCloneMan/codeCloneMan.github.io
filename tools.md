# 工具与资源

本页面汇总V语言开发所需的工具、包管理器、在线环境和社区资源。

> **版本说明**：本页以 V 0.5.1 为主要参考版本整理；具体命令、工具行为与发布时间请以官方文档和本机编译器为准。

## 开发工具

### 编辑器/IDE

| 工具 | 说明 | 链接 |
|------|------|------|
| VSCode + vlang插件 | 推荐的V语言开发环境，提供语法高亮、代码格式化 | [VSCode V语言插件](https://marketplace.visualstudio.com/items?itemName=vlang.vscode-vlang) |
| Vim/Neovim | 使用 v-vim 插件 | [v-vim](https://github.com/vlang/v-vim) |
| Sublime Text | 使用 V-sublime 包 | [V-sublime](https://github.com/vlang/v-sublime) |
| Emacs | 使用 v-mode | [v-mode](https://github.com/vlang/v-mode) |

### V语言内置工具

| 工具 | 命令 | 说明 |
|------|------|------|
| 编译器 | `v` | 编译V代码为可执行文件 |
| 运行器 | `v run` | 编译并运行V文件 |
| 格式化 | `v fmt` | 自动格式化V代码 |
| 静态检查 | `v vet` | 代码静态分析 |
| 文档生成 | `v doc` | 生成模块文档 |
| 测试运行 | `v test` | 运行测试文件或测试目录 |
| 性能分析 | `v -prod` | 生产模式编译优化 |

## 包管理器

### vpm（V包管理器）

```bash
# 安装包
v install <package_name>

# 更新包
v install <package_name>

# 查看已安装的包（Unix/macOS 示例）
ls ~/.vmodules
```

### 常用第三方包

| 包名 | 说明 | 安装命令 |
|------|------|----------|
| sqlite | SQLite数据库绑定 | `v install sqlite` |
| ui | 跨平台GUI库 | `v install ui` |
| curl | HTTP客户端库 | `v install curl` |

## 在线环境

| 平台 | 说明 | 链接 |
|------|------|------|
| V Playground | 官方在线代码运行环境 | [vlang.io/play](https://vlang.io/play) |
| GitHub | V语言源码仓库 | [github.com/vlang/v](https://github.com/vlang/v) |

## 官方资源

| 资源 | 说明 | 链接 |
|------|------|------|
| V语言官网 | 官方网站，包含介绍和文档 | [vlang.io](https://vlang.io/) |
| 标准库文档 | V语言标准库API文档 | [modules.vlang.io](https://modules.vlang.io/) |
| V语言GitHub | 源码、Issues、讨论 | [github.com/vlang/v](https://github.com/vlang/v) |
| V语言Discord | 社区实时讨论 | [discord.gg/vlang](https://discord.gg/vlang) |
| V语言论坛 | 官方论坛 | [forum.vlang.io](https://forum.vlang.io/) |
| V语言博客 | 官方博客和更新 | [blog.vlang.io](https://blog.vlang.io/) |

## 学习资源

| 资源 | 说明 | 链接 |
|------|------|------|
| 本教程 | V语言系统学习教程（你正在阅读） | 本站 |
| V语言示例 | 官方代码示例集合 | [github.com/vlang/v/tree/master/examples](https://github.com/vlang/v/tree/master/examples) |
| V语言文档 | 官方语言文档 | [vlang.io/docs](https://vlang.io/docs) |
| Getting Started with V | 社区编写的入门书籍 | [图书链接](https://www.amazon.com/Getting-Started-V-Programming-Language/dp/1805127799) |

## V语言命令速查

```bash
# 基础命令
v version                    # 查看版本
v run main.v                 # 编译并运行
v main.v                     # 编译为可执行文件
v fmt main.v                 # 格式化代码
v fmt -w main.v              # 格式化并原地修改
v vet main.v                 # 静态检查
v test .                     # 运行当前目录下的测试

# 项目管理
v new myproject              # 创建新项目
v init                       # 初始化当前目录为V项目

# 包管理
v install sqlite             # 安装包

# 编译选项
v -prod main.v               # 生产模式（优化）
v -gc run main.v             # 启用GC
v -g main.v                  # 包含调试信息
v -d flag_name run main.v    # 定义编译时标志
v -live run main.v           # 启用热重载
v -os linux main.v           # 交叉编译
v -o output.c main.v         # 输出C代码

# 更新
v up                         # 更新V编译器
v self                       # 重新编译V自身
```

## 版本与变更说明

> 以下内容已结合 GitHub 上 V 官方最新 release 与官方文档复核；更细节的变更仍建议直接查看官方 release/tag 与 `doc/docs.md`。

- 当前教程主要参考版本：`V 0.5.1`
- GitHub 官方 latest release：`0.5.1`
- 官方发布时间：`2026-03-09`
- 字符串插值：建议写作 `${...}`；官方 release 说明中也明确提到仓库已统一从 `$var` 迁移到 `${var}`，且 `v fmt` 会输出 `${expr}` 形式
- 属性标签：教程统一采用 `@[attr]` 写法
- Web 框架：GitHub 官方文档中 `v new --web` 当前使用 `veb` 模板

## 小结

V语言的工具链正在持续完善中。推荐使用VSCode + vlang插件作为开发环境，使用vpm管理第三方依赖，使用V Playground在线实验。V语言社区虽然规模较小，但非常活跃，在GitHub和Discord上可以获得及时帮助。
