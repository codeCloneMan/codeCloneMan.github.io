---
title: io模块
---

# io模块

V语言的 `io` 模块提供了输入输出抽象接口，包括 Reader、Writer 和缓冲IO等功能，是构建流式数据处理的基础。

## 导入方式

```v
import io
```

## 核心类型

### Reader

`io.Reader` 是读取接口，支持从数据源逐字节或按块读取：

```v
import io

fn read_all(r io.Reader) ![]u8 {
    mut buf := []u8{len: 1024}
    mut result := []u8{}
    for {
        n := r.read(mut buf) or { break }
        result << buf[..n]
    }
    return result
}
```

### Writer

`io.Writer` 是写入接口，支持向目标逐字节或按块写入：

```v
import io

fn write_data(w io.Writer, data []u8) ! {
    w.write(data) or { panic(err) }
}
```

### BufferedReader

`io.BufferedReader` 提供缓冲读取，支持逐行读取：

```v
import io

fn main() {
    mut reader := io.new_buffered_reader(reader: os.stdin)
    for {
        line := reader.read_line() or { break }
        println('读取: ${line}')
    }
}
```

## 读取操作

### 基本读取

```v
import io
import os

fn main() {
    // 打开文件并创建Reader
    mut f := os.open('data.txt') or { panic(err) }
    defer { f.close() }

    // 读取指定字节数
    mut buf := []u8{len: 100}
    n := f.read(mut buf) or { panic(err) }
    println('读取了 ${n} 字节')

    // 读取全部内容
    content := io.read_all(f) or { panic(err) }
    println('总字节数: ${content.len}')
}
```

### 逐行读取

```v
import io
import os

fn main() {
    mut f := os.open('data.txt') or { panic(err) }
    defer { f.close() }

    mut reader := io.new_buffered_reader(reader: f)
    mut line_num := 1
    for {
        line := reader.read_line() or { break }
        println('${line_num}: ${line}')
        line_num++
    }
}
```

## 写入操作

### 基本写入

```v
import io
import os

fn main() {
    // 创建文件并写入
    mut f := os.create('output.txt') or { panic(err) }
    defer { f.close() }

    // 写入字节
    data := 'Hello, V!'.bytes()
    f.write(data) or { panic(err) }

    // 写入字符串
    f.writeln('New line') or { panic(err) }
}
```

### 格式化写入

```v
import os

fn main() {
    mut f := os.create('report.txt') or { panic(err) }
    defer { f.close() }

    name := 'V语言'
    version := '0.5.1'
    f.writeln('名称: ${name}') or { panic(err) }
    f.writeln('版本: ${version}') or { panic(err) }
    f.writeln('状态: 活跃') or { panic(err) }
}
```

## 缓冲IO

### BufferedReader

```v
import io
import os

fn main() {
    mut f := os.open('large_file.txt') or { panic(err) }
    defer { f.close() }

    // 创建缓冲读取器（默认缓冲区大小）
    mut reader := io.new_buffered_reader(reader: f)

    // 逐行读取（高效）
    mut total_lines := 0
    for {
        _ := reader.read_line() or { break }
        total_lines++
    }
    println('总行数: ${total_lines}')
}
```

### BufferedWriter

```v
import io
import os

fn main() {
    mut f := os.create('output.txt') or { panic(err) }
    defer { f.close() }

    // 创建缓冲写入器
    mut writer := io.new_buffered_writer(writer: f)
    defer { writer.flush() or {} }

    // 批量写入（先写入缓冲区，flush时一次性写入文件）
    for i in 0 .. 1000 {
        writer.writeln('行 ${i}') or { panic(err) }
    }
    // defer会自动flush
}
```

## 拷贝操作

```v
import io
import os

fn main() {
    mut src := os.open('source.txt') or { panic(err) }
    defer { src.close() }

    mut dst := os.create('dest.txt') or { panic(err) }
    defer { dst.close() }

    // 从Reader拷贝到Writer
    n := io.copy(mut dst, src) or { panic(err) }
    println('拷贝了 ${n} 字节')
}
```

## 实用示例：文件内容逐行读取器

```v
import io
import os

struct LineReader {
    reader io.BufferedReader
    line_num int
}

fn new_line_reader(path string) !LineReader {
    f := os.open(path) or { return err }
    reader := io.new_buffered_reader(reader: f)
    return LineReader{
        reader: reader
        line_num: 0
    }
}

fn (mut lr LineReader) next() !(string, int) {
    line := lr.reader.read_line() or { return err }
    lr.line_num++
    return line, lr.line_num
}

fn main() {
    mut lr := new_line_reader('data.txt') or { panic(err) }
    for {
        line, num := lr.next() or { break }
        println('[${num}] ${line}')
    }
}
```

## 小结

`io` 模块提供了V语言的输入输出抽象：Reader（读取接口）、Writer（写入接口）、BufferedReader（缓冲读取，支持逐行读取）、BufferedWriter（缓冲写入，批量写入后flush）、copy（流拷贝）。使用缓冲IO可以显著提升大量小量读写操作的性能。
