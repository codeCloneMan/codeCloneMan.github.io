---
title: compress模块
---

# compress模块

V语言的 `compress` 模块族提供了数据压缩和解压缩功能，支持gzip、zlib、zstd（Zstandard）、deflate和szip等主流压缩算法。压缩模块在处理大文件传输、日志归档、网络通信优化等场景中不可或缺。

> **算法选择指南**：gzip兼容性最好（HTTP标准压缩格式）；zlib适用于需要校验和的数据流；zstd是Facebook开发的新一代压缩算法，压缩比和速度均优于gzip，推荐新项目使用；deflate是gzip/zlib的核心算法，通常不直接使用。

## 导入方式

```v
import compress.gzip
import compress.zlib
import compress.zstd
import compress.deflate
```

## compress.gzip

gzip是最通用的压缩格式，HTTP协议的Content-Encoding标准支持gzip。几乎所有浏览器和HTTP客户端都支持gzip解压。

### 压缩与解压

```v
import compress.gzip

fn main() {
    data := '这是一段需要压缩的文本数据。V语言的compress模块提供了多种压缩算法。' * 100

    // 压缩
    compressed := gzip.compress(data.bytes()) or { panic(err) }
    println('原始大小: ${data.len} 字节')
    println('压缩后: ${compressed.len} 字节')
    ratio := f64(compressed.len) / f64(data.len) * 100.0
    println('压缩率: ${ratio:.1f}%')

    // 解压
    decompressed := gzip.decompress(compressed) or { panic(err) }
    println('解压后大小: ${decompressed.len} 字节')
    println('数据完整: ${decompressed.bytestr() == data}')
}
```

### 压缩文件

```v
import compress.gzip
import os

fn main() {
    // 读取大文件并压缩
    content := os.read_file('large_log.txt') or { panic(err) }
    compressed := gzip.compress(content.bytes()) or { panic(err) }
    os.write_file_array[u8]('large_log.txt.gz', compressed) or { panic(err) }
    println('文件已压缩')

    // 解压文件
    compressed_data := os.read_file_array[u8]('large_log.txt.gz') or { panic(err) }
    decompressed := gzip.decompress(compressed_data) or { panic(err) }
    os.write_file('large_log_restored.txt', decompressed.bytestr()) or { panic(err) }
    println('文件已解压')
}
```

## compress.zlib

zlib格式在gzip基础上增加了Adler-32校验和，用于检测数据损坏。PNG图片格式内部就使用zlib压缩：

```v
import compress.zlib

fn main() {
    data := 'Hello, V Language! This is test data for zlib compression.' * 50

    // 压缩
    compressed := zlib.compress(data.bytes()) or { panic(err) }
    println('zlib压缩: ${data.len} -> ${compressed.len} 字节')

    // 解压
    decompressed := zlib.decompress(compressed) or { panic(err) }
    println('解压成功: ${decompressed.bytestr() == data}')
}
```

## compress.zstd

Zstandard（zstd）是Facebook开发的高性能压缩算法，在压缩比和速度上均优于gzip。特别适合需要实时压缩的场景（如日志流、网络RPC）：

```v
import compress.zstd

fn main() {
    data := 'Zstandard是新一代压缩算法，由Facebook的Yann Collet开发。' * 100

    // 压缩
    compressed := zstd.compress(data.bytes()) or { panic(err) }
    println('zstd压缩: ${data.len} -> ${compressed.len} 字节')

    // 解压
    decompressed := zstd.decompress(compressed) or { panic(err) }
    println('解压成功: ${decompressed.bytestr() == data}')
}
```

> **zstd vs gzip 性能对比**：zstd在压缩速度上比gzip快约10倍，解压速度约2-3倍，压缩比相当或更好。对于新项目，推荐优先使用zstd。

## compress.deflate

deflate是gzip和zlib的核心压缩算法（RFC 1951）。通常不直接使用，除非你需要原始的deflate流（无gzip头和校验和）：

```v
import compress.deflate

fn main() {
    data := 'Deflate是LZ77和Huffman编码的组合。' * 50

    // 压缩
    compressed := deflate.compress(data.bytes()) or { panic(err) }

    // 解压
    decompressed := deflate.decompress(compressed) or { panic(err) }
    println('解压成功: ${decompressed.bytestr() == data}')
}
```

## 实用示例：日志归档工具

```v
import compress.gzip
import os
import time

fn archive_log(log_path string) ! {
    content := os.read_file(log_path) or { return err }
    compressed := gzip.compress(content.bytes()) or {
        return error('压缩失败')
    }

    // 生成归档文件名（带时间戳）
    timestamp := time.now().format('YYYYMMDD_HHmmss')
    archive_path := '${log_path}.${timestamp}.gz'

    os.write_file_array[u8](archive_path, compressed) or { return err }

    // 验证归档完整性
    archive_data := os.read_file_array[u8](archive_path) or { return err }
    decompressed := gzip.decompress(archive_data) or {
        return error('归档文件损坏')
    }

    if decompressed.bytestr() == content {
        // 归档成功，删除原文件
        os.rm(log_path) or { return err }
        println('日志已归档: ${archive_path}')
    } else {
        return error('归档验证失败')
    }
}

fn main() {
    // 创建测试日志
    mut log_content := ''
    for i in 0 .. 1000 {
        log_content += '[${time.now().format()}] 日志条目 ${i}\n'
    }
    os.write_file('app.log', log_content) or { panic(err) }

    // 归档
    archive_log('app.log') or { panic(err) }
}
```

## 小结

`compress` 模块族提供了数据压缩功能：gzip（最通用，HTTP标准压缩格式）、zlib（带校验和，PNG内部格式）、zstd（新一代算法，速度和压缩比均优于gzip，推荐新项目使用）、deflate（原始压缩流）、szip（另一种压缩算法）。选择建议：Web场景用gzip，新项目/高性能场景用zstd，需要校验和用zlib。
