---
title: 文件批处理工具
---

# 项目二：文件批处理工具

本项目创建一个可以批量处理文件的工具，包括批量重命名、批量复制、批量删除等功能。

## 完整代码

```v
import os
import time

fn main() {
    if os.args.len < 2 {
        show_help()
        return
    }

    command := os.args[1]

    match command {
        'rename' { batch_rename() }
        'copy' { batch_copy() }
        'clean' { batch_clean() }
        'list' { list_files() }
        'help' { show_help() }
        else {
            println('未知命令: ${command}')
            show_help()
        }
    }
}

fn show_help() {
    println('文件批处理工具 v1.0')
    println('')
    println('用法: filetool <命令> [参数]')
    println('')
    println('命令:')
    println('  rename <目录> <前缀>  批量重命名')
    println('  copy <源目录> <目标目录> 批量复制')
    println('  clean <目录> <扩展名>  批量删除')
    println('  list <目录>           列出文件')
}

// 批量重命名
fn batch_rename() {
    if os.args.len < 4 {
        println('用法: rename <目录> <前缀>')
        return
    }

    dir := os.args[2]
    prefix := os.args[3]

    entries := os.ls(dir) or {
        println('无法读取目录: ${err}')
        return
    }

    mut count := 0
    for entry in entries {
        old_path := os.join_path(dir, entry)

        if !os.is_file(old_path) {
            continue
        }

        ext := os.ext(entry)
        new_name := '${prefix}_${count:03d}${ext}'
        new_path := os.join_path(dir, new_name)

        os.mv(old_path, new_path) or {
            println('重命名失败: ${entry}')
            continue
        }

        println('${entry} -> ${new_name}')
        count++
    }

    println('重命名完成: ${count} 个文件')
}

// 批量复制
fn batch_copy() {
    if os.args.len < 4 {
        println('用法: copy <源目录> <目标目录>')
        return
    }

    src_dir := os.args[2]
    dst_dir := os.args[3]

    // 创建目标目录
    os.mkdir_all(dst_dir) or {}

    entries := os.ls(src_dir) or {
        println('无法读取源目录')
        return
    }

    mut count := 0
    for entry in entries {
        src_path := os.join_path(src_dir, entry)
        dst_path := os.join_path(dst_dir, entry)

        if !os.is_file(src_path) {
            continue
        }

        content := os.read_file(src_path) or { continue }
        os.write_file(dst_path, content) or {
            println('复制失败: ${entry}')
            continue
        }

        count++
    }

    println('复制完成: ${count} 个文件')
}

// 批量清理
fn batch_clean() {
    if os.args.len < 4 {
        println('用法: clean <目录> <扩展名>')
        println('示例: clean ./temp .tmp')
        return
    }

    dir := os.args[2]
    ext := os.args[3]

    if !ext.starts_with('.') {
        println('扩展名应以 . 开头')
        return
    }

    entries := os.ls(dir) or {
        println('无法读取目录')
        return
    }

    mut count := 0
    for entry in entries {
        if entry.ends_with(ext) {
            path := os.join_path(dir, entry)
            os.rm(path) or {
                println('删除失败: ${entry}')
                continue
            }
            println('删除: ${entry}')
            count++
        }
    }

    println('清理完成: ${count} 个文件')
}

// 列出文件
fn list_files() {
    if os.args.len < 3 {
        println('用法: list <目录>')
        return
    }

    dir := os.args[2]

    entries := os.ls(dir) or {
        println('无法读取目录')
        return
    }

    println('文件列表:')
    println('大小\t\t名称')
    println('----\t\t----')

    for entry in entries {
        path := os.join_path(dir, entry)
        info := os.stat(path) or { continue }

        size := format_size(info.size)
        println('${size}\t\t${entry}')
    }
}

fn format_size(size i64) string {
    if size < 1024 {
        return '${size} B'
    } else if size < 1024 * 1024 {
        return '${size / 1024} KB'
    } else {
        return '${size / (1024 * 1024)} MB'
    }
}
```

## 运行示例

```bash
v main.v -o filetool

# 批量重命名
./filetool rename ./photos vacation

# 批量复制
./filetool copy ./backup ./backup_2026

# 清理临时文件
./filetool clean ./temp .tmp

# 列出文件
./filetool list ./documents
```

## 学到的技能

- 目录遍历
- 文件批量操作
- 路径处理
- 格式化输出

接下来学习 [日志分析器](./log-analyzer.md)！
