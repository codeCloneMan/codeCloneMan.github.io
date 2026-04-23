---
title: 模块管理
---

# 模块管理

V语言使用模块组织代码。本章介绍模块的定义、导入、可见性控制和包管理器。

> **新手提示**：模块是组织代码的方式，将相关的函数、结构体、常量等放在一个文件中。随着程序变大，把所有代码放在一个文件会变得难以维护。模块让你把代码分成多个文件，每个文件负责一个功能。这与Python的模块或JavaScript的导入/导出类似。

## 模块定义

每个V文件必须以 `module` 声明开头：

```v
// 文件：mymath/math.v
module mymath

pub fn add(a int, b int) int {
    return a + b
}

pub fn multiply(a int, b int) int {
    return a * b
}
```

## 模块导入

使用 `import` 导入模块：

```v
import os

fn main() {
    println(os.args)
}
```

### 导入并使用别名

```v
import os as operating_system

fn main() {
    println(operating_system.args)
}
```

### 选择性导入

```v
import os { args, exit }

fn main() {
    println(args())
}
```

## 模块可见性

V语言使用 `pub` 关键字控制可见性：

### 公开函数

```v
module mymath

// 公开函数（模块外可调用）
pub fn public_fn() {
    println('public')
}

// 私有函数（仅模块内可调用）
fn private_fn() {
    println('private')
}
```

### 公开结构体和字段

```v
module models

pub struct User {
pub:
    name string
    age  int
pub mut:
    score int
mut:
    internal_id string
}
```

可见性级别：
- `pub:` — 公开只读（模块外可读不可写）
- `pub mut:` — 公开可变（模块外可读写）
- `mut:` — 模块内可变（模块外不可访问）
- 无标记 — 私有（模块内只读）

### 公开常量

```v
module config

pub const default_port = 8080
pub const max_connections = 100
```

## 项目结构

V项目的标准目录结构：

```
myproject/
├── v.mod              # 项目描述文件
├── main.v             # 主程序入口
└── mymodule/          # 子模块
    ├── module.v       # 模块声明
    ├── utils.v        # 工具函数
    └── types.v        # 类型定义
```

## v.mod 文件

`v.mod` 描述项目信息：

```
Module {
    name: 'myproject'
    description: 'My V Project'
    version: '0.1.0'
    license: 'MIT'
    dependencies: []
}
```

使用 `v init` 在当前目录创建 `v.mod`：

```bash
v init
```

## 标准库模块

V语言内置了丰富的标准库：

| 模块 | 说明 |
|------|------|
| `os` | 操作系统接口（文件、环境变量、进程） |
| `strconv` | 字符串与数值转换 |
| `crypto` | 加密算法 |
| `encoding.json` | JSON编解码 |
| `regex` | 正则表达式 |
| `io` | 输入输出 |
| `net` | 网络编程 |
| `net.http` | HTTP客户端和服务端 |
| `time` | 时间日期 |
| `math` | 数学函数 |
| `rand` | 随机数 |
| `fs` | 文件系统操作 |
| `strings` | 字符串工具 |
| `term` | 终端颜色和样式 |
| `vweb/veb` | Web框架（vweb迁移到veb中） |

## 包管理器 vpm

V包管理器（vpm）用于安装和管理第三方库：

### 安装包

```bash
v install <package_name>
```

### 示例：安装常用包

```bash
# 安装SQLite库
v install sqlite

# 安装UI库
v install ui
```

### 已安装的包

安装的包存放在 `~/.vmodules/` 目录下。

### 在代码中使用

```v
import sqlite

fn main() {
    db := sqlite.connect('test.db') or { panic(err) }
    defer { db.close() }
    // 使用数据库...
}
```

## 创建可发布模块

1. 创建项目目录和 `v.mod`
2. 编写模块代码，公开API使用 `pub`
3. 推送到GitHub
4. 其他用户通过 `v install` 安装

## 循环依赖

V语言**禁止**模块间的循环依赖。如果A导入B，则B不能导入A。

## 小结

V语言的模块系统支持：模块定义（module）、模块导入（import）、可见性控制（pub）、项目描述（v.mod）、标准库、包管理器（vpm）。模块是V语言组织代码的基本单元，pub关键字控制跨模块的可见性。
