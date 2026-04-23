---
title: os模块
---

# os模块

V语言的 `os` 模块提供了操作系统接口，包括文件操作、环境变量、进程管理和命令行参数等功能。这是V语言中最常用的标准库模块之一。

> **新手提示**：`os` 模块是你与操作系统交互的桥梁。通过它，你可以读写文件、创建删除目录、获取环境变量、执行系统命令等。几乎所有实际项目都会用到 `os` 模块，它是V标准库中最基础、最重要的模块之一。

## 导入方式

```v
import os
```

## 核心类型

### File

`os.File` 表示一个打开的文件：

```v
mut f := os.open('data.txt') or { panic(err) }
defer { f.close() }
// 使用文件...
```

### Process

`os.Process` 用于管理子进程：

```v
mut p := os.new_process('ls')
p.run()
p.wait()
println(p.exit_code())
```

## 文件操作

### 读写文件

```v
import os

fn main() {
    // 写入文件
    os.write_file('hello.txt', 'Hello, V!') or { panic(err) }

    // 读取文件
    content := os.read_file('hello.txt') or { panic(err) }
    println(content)  // Hello, V!

    // 追加写入
    os.append_file('hello.txt', '\nNew line') or { panic(err) }
}
```

### 文件信息查询

```v
import os

fn main() {
    // 检查文件是否存在
    exists := os.exists('hello.txt')
    println('文件存在: ${exists}')

    // 判断是否为目录
    is_dir := os.is_dir('src')
    println('是目录: ${is_dir}')

    // 判断是否为文件
    is_file := os.is_file('hello.txt')
    println('是文件: ${is_file}')

    // 获取文件大小
    size := os.file_size('hello.txt')
    println('文件大小: ${size} 字节')
}
```

### 文件和目录操作

```v
import os

fn main() {
    // 创建目录
    os.mkdir('mydir') or { panic(err) }

    // 递归创建目录
    os.mkdir_all('a/b/c') or { panic(err) }

    // 删除文件
    os.rm('hello.txt') or { panic(err) }

    // 删除目录
    os.rmdir('mydir') or { panic(err) }

    // 复制文件
    os.cp('source.txt', 'dest.txt') or { panic(err) }

    // 移动/重命名文件
    os.mv('old.txt', 'new.txt') or { panic(err) }
}
```

### 目录遍历

```v
import os

fn main() {
    // 列出目录内容
    files := os.ls('.') or { panic(err) }
    for file in files {
        println(file)
    }

    // 遍历目录（含子目录）
    entries := os.walk('.', fn (path string) {
        println(path)
    })
}
```

## 环境变量

```v
import os

fn main() {
    // 读取环境变量
    home := os.getenv('HOME')
    println('HOME: ${home}')

    // 设置环境变量
    os.setenv('MY_VAR', 'my_value')

    // 读取所有环境变量
    envs := os.environ()
    for key, val in envs {
        println('${key}=${val}')
    }

    // 删除环境变量
    os.unlink('MY_VAR')
}
```

## 进程管理

```v
import os

fn main() {
    // 执行系统命令
    result := os.execute('echo Hello')
    println(result.output)  // Hello

    // 获取当前进程ID
    pid := os.getpid()
    println('当前PID: ${pid}')

    // 获取父进程ID
    ppid := os.getppid()
    println('父PID: ${ppid}')

    // 退出程序
    // os.exit(1)
}
```

## 命令行参数

```v
import os

fn main() {
    // 获取所有命令行参数
    args := os.args
    println('程序名: ${args[0]}')

    if args.len > 1 {
        println('第一个参数: ${args[1]}')
    }

    // 读取用户输入
    print('请输入: ')
    line := os.get_line()
    println('你输入了: ${line}')

    // 获取原始命令行
    raw_args := os.raw_args
    println('原始参数: ${raw_args}')
}
```

## 路径操作

```v
import os

fn main() {
    // 路径拼接
    full_path := os.join_path('src', 'main.v')
    println(full_path)  // src/main.v

    // 获取文件名
    name := os.file_name('src/main.v')
    println(name)  // main.v

    // 获取目录名
    dir := os.dir('src/main.v')
    println(dir)  // src

    // 获取文件扩展名
    ext := os.ext('main.v')
    println(ext)  // .v

    // 获取绝对路径
    abs_path := os.abs_path('.')
    println(abs_path)

    // 获取当前工作目录
    cwd := os.getcwd()
    println('当前目录: ${cwd}')
}
```

## 实用示例：跨平台文件查找器

```v
import os

fn find_files(dir string, extension string) []string {
    mut results := []string{}
    if !os.exists(dir) {
        return results
    }
    files := os.ls(dir) or { return results }
    for file in files {
        full_path := os.join_path(dir, file)
        if os.is_dir(full_path) {
            sub_results := find_files(full_path, extension)
            results << sub_results
        } else if os.ext(file) == extension {
            results << full_path
        }
    }
    return results
}

fn main() {
    // 查找当前目录下所有 .v 文件
    v_files := find_files('.', '.v')
    println('找到 ${v_files.len} 个V文件:')
    for file in v_files {
        println('  ${file}')
    }
}
```

## 小结

`os` 模块是V语言中最基础的标准库模块，提供了：文件读写（read_file、write_file）、文件信息查询（exists、is_dir、is_file）、目录操作（mkdir、ls、walk）、环境变量（getenv、setenv）、进程管理（execute、getpid）、命令行参数（args、get_line）、路径操作（join_path、file_name、ext）。几乎所有V程序都需要使用os模块来与操作系统交互。
