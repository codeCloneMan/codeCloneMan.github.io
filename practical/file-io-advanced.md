---
title: 文件IO
---

# 文件IO

本章介绍V语言中文件读写和目录操作。

## 文件读取

### 读取整个文件

```v
import os

fn main() {
    // 读取文件内容为字符串
    content := os.read_file('example.txt') or {
        println('读取失败: ${err}')
        return
    }
    println(content)
}
```

### 读取文件为字节数组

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

## 文件写入

### 写入文件

```v
import os

fn main() {
    // 写入文件（覆盖已有内容）
    os.write_file('output.txt', 'Hello, V!') or {
        println('写入失败: ${err}')
        return
    }
    println('写入成功')
}
```

### 追加到文件

```v
import os

fn main() {
    // 追加内容到文件末尾
    os.append_file('log.txt', '新的日志条目\n') or {
        println('追加失败: ${err}')
        return
    }
}
```

### 写入字节数组

```v
import os

fn main() {
    data := [byte(72), 101, 108, 108, 111]  // "Hello"
    os.write_file_array('binary.bin', data) or {
        println('写入失败: ${err}')
        return
    }
}
```

## 文件信息

### 检查文件是否存在

```v
import os

fn main() {
    if os.exists('config.txt') {
        println('文件存在')
    } else {
        println('文件不存在')
    }
}
```

### 获取文件信息

```v
import os

fn main() {
    info := os.stat('example.txt') or {
        println('获取信息失败: ${err}')
        return
    }
    println('大小: ${info.size} 字节')
    println('是否为目录: ${info.is_dir}')
    println('修改时间: ${info.mtime}')
}
```

### 判断文件类型

```v
import os

fn main() {
    println(os.is_file('test.txt'))  // true
    println(os.is_dir('test.txt'))   // false
    println(os.is_dir('mydir'))      // 取决于是否存在
}
```

## 目录操作

### 创建目录

```v
import os

fn main() {
    // 创建目录
    os.mkdir('mydir') or {
        println('创建失败: ${err}')
        return
    }

    // 递归创建目录
    os.mkdir_all('path/to/deep/dir') or {
        println('创建失败: ${err}')
        return
    }
}
```

### 列出目录内容

```v
import os

fn main() {
    // 列出目录中的文件和子目录
    entries := os.ls('.') or {
        println('列出失败: ${err}')
        return
    }
    for entry in entries {
        println(entry)
    }
}
```

### 删除文件和目录

```v
import os

fn main() {
    // 删除文件
    os.rm('temp.txt') or {
        println('删除失败: ${err}')
    }

    // 删除空目录
    os.rmdir('emptydir') or {
        println('删除失败: ${err}')
    }

    // 递归删除目录
    os.rmdir_all('tempdir') or {
        println('删除失败: ${err}')
    }
}
```

## 路径操作

```v
import os

fn main() {
    // 路径拼接
    path := os.join_path('dir', 'subdir', 'file.txt')
    println(path)  // dir/subdir/file.txt

    // 获取文件名
    println(os.file_name('/path/to/file.txt'))  // file.txt

    // 获取目录名
    println(os.dir('/path/to/file.txt'))  // /path/to

    // 获取文件扩展名
    println(os.ext('/path/to/file.txt'))  // .txt

    // 获取当前工作目录
    println(os.getcwd())

    // 获取用户主目录
    println(os.home_dir())
}
```

## 环境变量

```v
import os

fn main() {
    // 获取环境变量
    path := os.getenv('PATH')
    println('PATH: ${path}')

    // 设置环境变量
    os.setenv('MY_VAR', 'my_value')

    // 获取或提供默认值
    val := os.getenv('MY_VAR') or { 'default' }
    println(val)  // my_value
}
```

## 实用示例

### 文件复制

```v
import os

fn copy_file(src string, dst string) ! {
    content := os.read_file(src) or {
        return error('无法读取源文件: ${err}')
    }
    os.write_file(dst, content) or {
        return error('无法写入目标文件: ${err}')
    }
}

fn main() {
    copy_file('source.txt', 'dest.txt') or {
        println('复制失败: ${err}')
        return
    }
    println('复制成功')
}
```

### 简单日志系统

```v
import os
import time

fn log(message string) {
    timestamp := time.now().format('2006-01-02 15:04:05')
    line := '[${timestamp}] ${message}\n'
    os.append_file('app.log', line) or {
        println('日志写入失败: ${err}')
    }
}

fn main() {
    log('应用启动')
    log('处理请求')
    log('应用关闭')
}
```

## 小结

V语言的文件IO通过 `os` 模块提供：文件读取（read_file/read_bytes/read_lines）、文件写入（write_file/append_file）、文件信息查询（exists/stat/is_file/is_dir）、目录操作（mkdir/ls/rm/rmdir）、路径操作（join_path/file_name/dir/ext）、环境变量操作。
