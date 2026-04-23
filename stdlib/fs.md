---
title: fs模块
---

# fs模块

V语言的 `fs` 模块提供了文件系统操作功能，包括目录遍历、文件权限、符号链接和文件信息查询等。与 `os` 模块相比，`fs` 更侧重于文件系统级别的操作。

## 导入方式

```v
import fs
```

## 核心类型

### DirEntry

`fs.DirEntry` 表示目录中的一个条目：

```v
import fs

fn main() {
    entries := fs.read_dir('.') or { panic(err) }
    for entry in entries {
        println('${entry.name} - 类型: ${entry.kind}')
    }
}
```

## 目录遍历

### 读取目录

```v
import fs

fn main() {
    // 读取目录条目
    entries := fs.read_dir('.') or { panic(err) }
    for entry in entries {
        println(entry.name)
    }

    // 检查目录是否存在
    exists := fs.exists('src')
    println('src目录存在: ${exists}')

    // 检查是否为目录
    is_dir := fs.is_dir('src')
    println('src是目录: ${is_dir}')
}
```

### 递归遍历

```v
import fs
import os

fn walk_dir(path string, level int) {
    entries := fs.read_dir(path) or { return }
    indent := '  '.repeat(level)
    for entry in entries {
        full_path := os.join_path(path, entry.name)
        println('${indent}${entry.name}')
        if entry.kind == .dir {
            walk_dir(full_path, level + 1)
        }
    }
}

fn main() {
    walk_dir('.', 0)
}
```

## 文件权限

### 修改权限

```v
import fs
import os

fn main() {
    // 修改文件权限（Unix）
    // 0o644 = 所有者读写，组读，其他读
    fs.chmod('data.txt', 0o644) or { panic(err) }

    // 0o755 = 所有者读写执行，组读执行，其他读执行
    fs.chmod('script.sh', 0o755) or { panic(err) }

    // 获取文件权限信息
    info := fs.stat('data.txt') or { panic(err) }
    println('权限: ${info.mode}')
}
```

### 文件所有权

```v
import fs

fn main() {
    // 获取文件信息
    info := fs.stat('data.txt') or { panic(err) }
    println('UID: ${info.uid}')
    println('GID: ${info.gid}')

    // 修改文件所有者（需要权限）
    // fs.chown('data.txt', uid, gid) or { panic(err) }
}
```

## 符号链接

### 创建和读取符号链接

```v
import fs
import os

fn main() {
    // 创建符号链接
    fs.symlink('target.txt', 'link.txt') or { panic(err) }

    // 检查是否为符号链接
    is_link := fs.is_symlink('link.txt')
    println('是符号链接: ${is_link}')

    // 读取符号链接目标
    target := fs.readlink('link.txt') or { panic(err) }
    println('链接目标: ${target}')
}
```

### 硬链接

```v
import fs

fn main() {
    // 创建硬链接
    fs.link('original.txt', 'hardlink.txt') or { panic(err) }
}
```

## 文件信息

### stat 和 lstat

```v
import fs

fn main() {
    // 获取文件信息（跟随符号链接）
    info := fs.stat('data.txt') or { panic(err) }
    println('文件大小: ${info.size} 字节')
    println('最后修改: ${info.last_modified}')
    println('权限模式: ${info.mode}')
    println('UID: ${info.uid}')
    println('GID: ${info.gid}')

    // lstat不跟随符号链接
    linfo := fs.lstat('link.txt') or { panic(err) }
    println('链接自身大小: ${linfo.size}')
}
```

### 文件类型判断

```v
import fs

fn main() {
    path := 'example.txt'

    // 判断文件类型
    is_file := fs.is_file(path)
    is_dir := fs.is_dir(path)
    is_link := fs.is_symlink(path)
    is_exec := fs.is_executable(path)

    println('是文件: ${is_file}')
    println('是目录: ${is_dir}')
    println('是链接: ${is_link}')
    println('可执行: ${is_exec}')
}
```

## 目录操作

```v
import fs

fn main() {
    // 创建目录
    fs.mkdir('newdir') or { panic(err) }

    // 递归创建目录
    fs.mkdir_all('a/b/c') or { panic(err) }

    // 删除空目录
    fs.rmdir('newdir') or { panic(err) }

    // 递归删除目录
    fs.rmdir_all('a') or { panic(err) }
}
```

## 实用示例：目录树遍历工具

```v
import fs
import os

fn print_tree(path string, prefix string, is_last bool) {
    name := os.file_name(path)
    connector := if is_last { '└── ' } else { '├── ' }
    println('${prefix}${connector}${name}')

    if !fs.is_dir(path) {
        return
    }

    entries := fs.read_dir(path) or { return }
    new_prefix := if is_last { '    ' } else { '│   ' }

    for i, entry in entries {
        full_path := os.join_path(path, entry.name)
        is_last_entry := i == entries.len - 1
        print_tree(full_path, prefix + new_prefix, is_last_entry)
    }
}

fn main() {
    target := if os.args.len > 1 { os.args[1] } else { '.' }
    println(os.file_name(target))
    entries := fs.read_dir(target) or { return }
    for i, entry in entries {
        full_path := os.join_path(target, entry.name)
        is_last := i == entries.len - 1
        print_tree(full_path, '', is_last)
    }
}
```

## 小结

`fs` 模块提供了文件系统级别的操作：目录遍历（read_dir、walk）、文件权限（chmod、chown）、符号链接（symlink、readlink、is_symlink）、文件信息（stat、lstat、is_file、is_dir、is_executable）、目录操作（mkdir、rmdir）。fs模块与os模块互补，os侧重文件读写，fs侧重文件系统元数据操作。
