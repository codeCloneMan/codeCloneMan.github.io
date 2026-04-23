---
title: 错误处理
---

# 错误处理

本章学习V语言中的错误处理机制，让你的程序更健壮。

## Option类型

Option用于表示可能不存在的值：

```v
fn find_user(id int) ?string {
    if id == 1 {
        return 'Alice'
    }
    return none  // 未找到
}

fn main() {
    // 使用 or 提供默认值
    user1 := find_user(1) or { 'Unknown' }
    println(user1)  // Alice

    user2 := find_user(999) or { 'Unknown' }
    println(user2)  // Unknown
}
```

## Result类型

Result用于表示可能失败的操作：

```v
import os

fn read_config(path string) !string {
    return os.read_file(path)
}

fn main() {
    // 使用 or 处理错误
    content := read_config('config.txt') or {
        println('读取失败: ${err}')
        return
    }
    println(content)
}
```

## 错误传播

使用 `!` 自动传播错误：

```v
import os

fn step1() !string {
    return os.read_file('file1.txt')
}

fn step2() !string {
    data := step1()!  // 如果step1失败，自动返回错误
    return data + ' processed'
}

fn main() {
    result := step2() or {
        println('出错: ${err}')
        return
    }
    println(result)
}
```

## 自定义错误

```v
fn divide(a f64, b f64) !f64 {
    if b == 0 {
        return error('除数不能为零')
    }
    return a / b
}

fn main() {
    result := divide(10, 0) or {
        println('计算错误: ${err}')
        return
    }
    println('结果: ${result}')
}
```

## 实战：健壮的文件处理

```v
import os

struct FileProcessor {
    path string
}

fn (fp FileProcessor) read_lines() ![]string {
    // 检查文件是否存在
    if !os.exists(fp.path) {
        return error('文件不存在: ${fp.path}')
    }

    // 检查是否为文件
    if !os.is_file(fp.path) {
        return error('路径不是文件: ${fp.path}')
    }

    // 读取内容
    content := os.read_file(fp.path)!

    if content.len == 0 {
        return error('文件为空')
    }

    return content.split('\n')
}

fn main() {
    processor := FileProcessor{path: 'data.txt'}

    lines := processor.read_lines() or {
        println('错误: ${err}')
        return
    }

    println('成功读取 ${lines.len} 行')
}
```

## 小结

- `?Type` - Option类型，可能为none
- `!Type` - Result类型，可能返回错误
- `or { }` - 处理Option/Result
- `!` - 传播错误
- `error('message')` - 创建错误

接下来学习 [命令行参数](./cli-args.md)！
