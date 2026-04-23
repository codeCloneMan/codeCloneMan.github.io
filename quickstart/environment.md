---
title: 环境搭建
---

# 环境搭建

本章介绍如何在不同操作系统上安装V语言编译器，并配置开发环境。

## 安装V编译器

### Windows

**方式一：使用Git克隆（推荐）**

```powershell
# 1. 克隆V语言仓库
git clone https://github.com/vlang/v

# 2. 进入目录并编译
cd v
makev.bat

# 3. 添加到环境变量（PowerShell管理员）
[Environment]::SetEnvironmentVariable('Path', $env:Path + ';C:\path\to\v', 'User')
```

**方式二：直接下载预编译版本**

访问 [V语言 GitHub Releases](https://github.com/vlang/v/releases) 下载 Windows 预编译版本，解压后将目录添加到系统 Path。

### macOS

```bash
# 使用Homebrew安装
brew install vlang

# 或从源码编译
git clone https://github.com/vlang/v
cd v
make
sudo ./v symlink
```

### Linux

```bash
# 从源码编译
git clone https://github.com/vlang/v
cd v
make
sudo ./v symlink  # 创建符号链接到/usr/local/bin
```

## 验证安装

安装完成后，打开终端验证：

```bash
v version
```

预期输出类似：
```
V 0.5.1 <commit-hash>
```

> 补充：根据 GitHub 官方 release，当前最新稳定版为 `0.5.1`，发布时间为 **2026-03-09**。本地显示的 commit hash 可能与文档示例不同，这是正常现象。

## 配置开发环境

### 推荐编辑器

| 编辑器 | V语言支持 | 安装方式 |
|--------|----------|----------|
| VS Code | ✅ 官方插件 | 搜索 "V Language" |
| Vim/Neovim | ✅ 社区插件 | vlang/vim-v |
| Sublime Text | ✅ 社区插件 | Package Control |
| IntelliJ IDEA | ✅ 社区插件 | 插件市场 |

### VS Code配置

1. 安装 [V Language](https://marketplace.visualstudio.com/items?itemName=vlanguage.vscode-vlang) 插件
2. 安装后，VS Code会自动提供：
   - 语法高亮
   - 代码补全
   - 错误检查
   - 代码格式化（vfmt）

### 配置vfmt自动格式化

在VS Code的 `settings.json` 中添加：

```json
{
  "[v]": {
    "editor.formatOnSave": true
  }
}
```

## V编译器常用命令

```bash
# 编译并运行程序
v run hello.v

# 编译为可执行文件
v hello.v

# 编译优化版本
v -prod hello.v

# 检查代码（不编译）
v check hello.v

# 格式化代码
v fmt hello.v
v fmt -w hello.v  # 直接写入文件

# 查看帮助
v help
```

## 在线Playground

如果不想本地安装，可以使用在线环境：

- [V语言官方Playground](https://vlang.io/play)

在线环境适合快速测试代码片段，但开发实际项目建议本地安装。

## 常见问题

**Q: 编译时报错找不到C编译器？**

V编译器需要C编译器作为后端。Windows用户需要安装 [TDM-GCC](https://jmeubank.github.io/tdm-gcc/) 或 MSVC。

**Q: 如何更新V到最新版本？**

```bash
v up  # 自动更新到最新版本
```

**Q: 安装后v命令找不到？**

确保V的安装目录已添加到系统Path环境变量中，然后重新打开终端。

现在环境已经准备好了，让我们写第一个 [Hello World](./hello-world.md) 程序！
