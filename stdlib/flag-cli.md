---
title: flag/cli模块
---

# flag/cli模块

V语言的 `flag` 和 `cli` 模块提供了命令行参数解析功能。`flag` 模块适合简单场景，提供标志（flag）和位置参数的解析；`cli` 模块则提供更完整的命令行应用框架，支持子命令、帮助信息自动生成和选项验证。这两个模块是构建命令行工具（CLI Tool）的核心组件。

> **何时用哪个**：如果你的程序只需要几个简单参数（如 `--port 8080 --verbose`），用 `flag` 就够了；如果需要子命令体系（如 `git add`、`git commit`、`git push`），则用 `cli`。

## 导入方式

```v
import flag
import cli
```

## flag模块

### 基本标志解析

`flag` 模块通过 `FlagApp` 结构体定义命令行标志，支持字符串、整数、布尔等类型：

```v
import flag

fn main() {
    mut fp := flag.new_flag_parser(os.args)
    fp.application('myapp')
    fp.description('一个示例命令行工具')
    fp.version('1.0.0')

    // 定义标志
    port := fp.int('port', 8080, '服务端口号')
    debug := fp.bool('debug', false, '启用调试模式')
    host := fp.string('host', 'localhost', '服务器地址')

    // 解析剩余参数
    args := fp.finalize() or { panic(err) }

    println('端口: ${port}')
    println('调试: ${debug}')
    println('主机: ${host}')
    println('额外参数: ${args}')
}
```

使用方式：
```bash
v run main.v --port 3000 --debug --host 0.0.0.0 file1.txt file2.txt
```

### 标志类型

```v
import flag

fn main() {
    mut fp := flag.new_flag_parser(os.args)

    // 整数标志
    count := fp.int('count', 1, '重复次数')

    // 布尔标志（不需要值，出现即为true）
    verbose := fp.bool('verbose', false, '详细输出')

    // 字符串标志
    output := fp.string('output', '', '输出文件路径')

    // 浮点标志
    rate := fp.float('rate', 1.0, '速率')

    fp.finalize() or { panic(err) }

    println('count=${count}, verbose=${verbose}, output=${output}, rate=${rate}')
}
```

### 限制和验证

```v
import flag

fn main() {
    mut fp := flag.new_flag_parser(os.args)
    fp.application('server')

    port := fp.int('port', 8080, '端口号 (1-65535)')

    // 标志解析完成后验证
    fp.finalize() or { panic(err) }

    if port < 1 || port > 65535 {
        eprintln('错误: 端口号必须在1-65535之间')
        exit(1)
    }
}
```

## cli模块

### 基本命令行应用

`cli` 模块使用 `cli.Command` 构建命令树，每个命令可以有子命令、标志和执行函数：

```v
import cli

fn main() {
    mut app := cli.new_app('myapp', '一个多功能命令行工具')
    app.version = '1.0.0'

    // 添加命令
    app.add_command(cli.new_command('greet', '打招呼', 0, fn (mut cmd cli.Command) ? {
        name := cmd.flags.get_string('name') or { 'World' }
        println('Hello, ${name}!')
    }))

    app.run() or { panic(err) }
}
```

### 子命令体系

```v
import cli

fn main() {
    mut app := cli.new_app('mytool', '多功能工具')
    app.version = '1.0.0'

    // add 子命令
    mut add_cmd := cli.new_command('add', '添加文件到暂存区', 0, fn (mut cmd cli.Command) ? {
        files := cmd.args
        for file in files {
            println('添加: ${file}')
        }
    })

    // status 子命令
    mut status_cmd := cli.new_command('status', '查看当前状态', 0, fn (mut cmd cli.Command) ? {
        println('状态: 正常')
    })

    app.add_command(add_cmd)
    app.add_command(status_cmd)
    app.run() or { panic(err) }
}
```

使用方式：
```bash
v run main.v add file1.v file2.v   # 调用add子命令
v run main.v status                 # 调用status子命令
```

### 带标志的命令

```v
import cli

fn main() {
    mut app := cli.new_app('server', 'HTTP服务器工具')

    mut start_cmd := cli.new_command('start', '启动服务器', 0, fn (mut cmd cli.Command) ? {
        port := cmd.flags.get_int('port') or { 8080 }
        host := cmd.flags.get_string('host') or { 'localhost' }
        verbose := cmd.flags.get_bool('verbose') or { false }

        println('启动服务器: ${host}:${port}')
        if verbose {
            println('调试模式已启用')
        }
    })

    // 为start命令添加标志
    start_cmd.add_flag(cli.new_flag('port', 'p', 0, '服务端口号', cli.int_type))
    start_cmd.add_flag(cli.new_flag('host', 'h', 0, '服务器地址', cli.string_type))
    start_cmd.add_flag(cli.new_flag('verbose', 'v', 0, '详细输出', cli.bool_type))

    app.add_command(start_cmd)
    app.run() or { panic(err) }
}
```

## 实用示例：文件处理工具

```v
import flag
import os

fn main() {
    mut fp := flag.new_flag_parser(os.args)
    fp.application('filetool')
    fp.description('文件处理工具')
    fp.version('1.0.0')

    // 定义标志
    recursive := fp.bool('recursive', false, '递归处理子目录')
    extension := fp.string('ext', '.v', '文件扩展名过滤')
    output := fp.string('output', '', '输出文件（默认输出到终端）')

    args := fp.finalize() or { panic(err) }

    if args.len == 0 {
        eprintln('错误: 请指定目录路径')
        eprintln('用法: filetool [选项] <目录>')
        exit(1)
    }

    dir := args[0]
    if !os.is_dir(dir) {
        eprintln('错误: ${dir} 不是有效目录')
        exit(1)
    }

    // 查找文件
    mut files := []string{}
    if recursive {
        os.walk(dir, fn (path string) {
            if os.ext(path) == extension {
                files << path
            }
        })
    } else {
        entries := os.ls(dir) or { return }
        for entry in entries {
            if os.ext(entry) == extension {
                files << os.join_path(dir, entry)
            }
        }
    }

    // 输出结果
    result := files.join('\n')
    if output != '' {
        os.write_file(output, result) or { panic(err) }
        println('结果已写入: ${output}')
    } else {
        println(result)
    }
    println('共找到 ${files.len} 个${extension}文件')
}
```

## 小结

`flag` 模块提供简单高效的命令行标志解析（int、bool、string、float类型标志，位置参数），适合简单CLI工具；`cli` 模块提供完整的命令行应用框架（子命令、标志、帮助自动生成），适合复杂CLI工具。V语言的命令行解析模块API简洁，与V语言的零依赖哲学一致——无需引入第三方库即可构建专业级命令行工具。
