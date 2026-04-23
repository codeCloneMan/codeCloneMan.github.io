---
title: 文件读写
---

# 文件读写

文件操作是编程中最实用的技能之一。本章学习如何在V语言中读写文件。

## 读取文件

### 读取整个文件

```v
import os

fn main() {
    content := os.read_file('data.txt') or {
        println('读取失败: ${err}')
        return
    }
    println(content)
}
```

### 按行读取

```v
import os

fn main() {
    lines := os.read_lines('data.txt') or {
        println('读取失败: ${err}')
        return
    }

    for i, line in lines {
        println('${i}: ${line}')
    }
}
```

### 读取为字节

```v
import os

fn main() {
    data := os.read_bytes('image.png') or {
        println('读取失败: ${err}')
        return
    }
    println('文件大小: ${data.len} 字节')
}
```

## 写入文件

### 写入文本

```v
import os

fn main() {
    content := 'Hello, V语言!\n这是第二行。'

    os.write_file('output.txt', content) or {
        println('写入失败: ${err}')
        return
    }
    println('写入成功')
}
```

### 追加内容

```v
import os

fn main() {
    os.append_file('log.txt', '新日志条目\n') or {
        println('追加失败: ${err}')
        return
    }
}
```

## 文件信息

```v
import os

fn main() {
    // 检查文件是否存在
    if os.exists('data.txt') {
        println('文件存在')
    }

    // 获取文件信息
    info := os.stat('data.txt') or {
        println('获取信息失败')
        return
    }
    println('大小: ${info.size} 字节')
    println('修改时间: ${info.mtime}')

    // 判断类型
    println(os.is_file('data.txt'))   // true
    println(os.is_dir('data.txt'))    // false
}
```

## 目录操作

```v
import os

fn main() {
    // 创建目录
    os.mkdir('backup') or { println('创建失败') }

    // 递归创建
    os.mkdir_all('path/to/nested/dir') or { println('创建失败') }

    // 列出目录内容
    entries := os.ls('.') or {
        println('列出失败')
        return
    }
    for entry in entries {
        println(entry)
    }

    // 删除文件
    os.rm('temp.txt') or { println('删除失败') }

    // 删除空目录
    os.rmdir('empty_dir') or { println('删除失败') }

    // 递归删除目录
    os.rmdir_all('temp_dir') or { println('删除失败') }
}
```

## 路径操作

```v
import os

fn main() {
    // 拼接路径
    path := os.join_path('dir', 'subdir', 'file.txt')
    println(path)  // dir/subdir/file.txt

    // 获取文件名
    println(os.file_name('/path/to/file.txt'))  // file.txt

    // 获取目录
    println(os.dir('/path/to/file.txt'))  // /path/to

    // 获取扩展名
    println(os.ext('/path/to/file.txt'))  // .txt

    // 当前工作目录
    println(os.getcwd())

    // 用户主目录
    println(os.home_dir())
}
```

## 实战：文件备份工具

```v
import os
import time

fn backup_file(src string) ! {
    // 读取源文件
    content := os.read_file(src) or {
        return error('无法读取: ${err}')
    }

    // 生成备份文件名
    timestamp := time.now().format('20060102_150405')
    ext := os.ext(src)
    base := src.trim_suffix(ext)
    dst := '${base}_${timestamp}${ext}'

    // 写入备份
    os.write_file(dst, content) or {
        return error('无法写入: ${err}')
    }

    println('已备份: ${src} -> ${dst}')
}

fn main() {
    if os.args.len < 2 {
        println('用法: backup <文件路径>')
        return
    }

    backup_file(os.args[1]) or {
        println('备份失败: ${err}')
    }
}
```

## 实战：批量重命名

```v
import os

fn main() {
    if os.args.len < 3 {
        println('用法: rename <目录> <前缀>')
        println('示例: rename ./pics vacation')
        return
    }

    dir := os.args[1]
    prefix := os.args[2]

    entries := os.ls(dir) or {
        println('无法读取目录')
        return
    }

    mut count := 0
    for entry in entries {
        ext := os.ext(entry)
        if ext in ['.jpg', '.png', '.gif'] {
            old_path := os.join_path(dir, entry)
            new_name := '${prefix}_${count:03d}${ext}'
            new_path := os.join_path(dir, new_name)
            os.mv(old_path, new_path) or { continue }
            println('${entry} -> ${new_name}')
            count++
        }
    }

    println('重命名完成: ${count} 个文件')
}
```

## 小结

- `os.read_file()` 读取整个文件
- `os.read_lines()` 按行读取
- `os.write_file()` 写入文件
- `os.append_file()` 追加内容
- `os.exists()` 检查文件是否存在
- `os.mkdir()` / `os.rmdir()` 目录操作
- `os.join_path()` 拼接路径

接下来学习 [字符串处理](./strings.md)！
