---
title: hash模块
---

# hash模块

V语言的 `hash` 模块提供了非加密用途的哈希算法，包括CRC32校验和FNV-1a哈希。与 `crypto` 模块中的加密哈希（SHA-256等）不同，`hash` 模块的算法速度快但不具备抗碰撞性，适用于数据校验、哈希表和一致性哈希等非安全场景。

> **hash vs crypto**：`hash` 模块用于数据完整性校验和哈希表（追求速度），`crypto.sha256` 等用于安全场景（追求抗碰撞性）。不要用hash模块的算法做密码存储或数字签名。

## 导入方式

```v
import hash.crc32
import hash.fnv1a
```

## hash.crc32

CRC32（循环冗余校验）是最常用的数据校验算法，广泛用于ZIP/GZIP文件格式、网络传输校验和文件完整性检查。CRC32计算速度极快（通常比SHA-256快10倍以上），但32位哈希空间较小，碰撞概率较高。

### 计算CRC32校验和

```v
import hash.crc32

fn main() {
    // 计算字符串的CRC32
    data := 'Hello, V Language!'
    checksum := crc32.sum(data.bytes())
    println('CRC32: ${checksum:08x}')  // 十六进制输出

    // 不同数据产生不同校验和
    data2 := 'Hello, V Language?'
    checksum2 := crc32.sum(data2.bytes())
    println('CRC32: ${checksum2:08x}')
    println('校验和不同: ${checksum != checksum2}')  // true
}
```

### 流式CRC32计算

对于大文件，可以分块计算CRC32，避免一次性加载整个文件到内存：

```v
import hash.crc32
import os

fn main() {
    // 创建CRC32计算器
    mut h := crc32.new()

    // 分块更新
    h.write('Hello'.bytes())
    h.write(', '.bytes())
    h.write('V!'.bytes())

    // 获取最终校验和
    checksum := h.sum32()
    println('流式CRC32: ${checksum:08x}')

    // 验证与一次性计算结果一致
    direct := crc32.sum('Hello, V!'.bytes())
    println('直接CRC32: ${direct:08x}')
    println('结果一致: ${checksum == direct}')
}
```

### 文件校验

```v
import hash.crc32
import os

fn file_crc32(path string) !u32 {
    content := os.read_file(path) or { return err }
    return crc32.sum(content.bytes())
}

fn main() {
    // 创建测试文件
    os.write_file('data.bin', '测试数据内容') or { panic(err) }

    // 计算校验和
    checksum1 := file_crc32('data.bin') or { panic(err) }
    println('文件CRC32: ${checksum1:08x}')

    // 复制文件
    os.cp('data.bin', 'data_copy.bin') or { panic(err) }

    // 验证副本完整性
    checksum2 := file_crc32('data_copy.bin') or { panic(err) }
    if checksum1 == checksum2 {
        println('文件完整性验证通过')
    } else {
        println('文件已损坏!')
    }
}
```

## hash.fnv1a

FNV-1a（Fowler-Noll-Vo）哈希算法是一种非加密哈希函数，以出色的分布性和极快的计算速度著称。常用于哈希表的哈希函数、一致性哈希和布隆过滤器。

> **FNV-1a 特点**：分布均匀（比CRC32更适合哈希表）、计算速度极快（仅涉及乘法和异或）、支持32位和64位版本。

### FNV-1a 32位

```v
import hash.fnv1a

fn main() {
    // 计算FNV-1a 32位哈希
    h32 := fnv1a.sum32('Hello, V!')
    println('FNV-1a 32: ${h32:08x}')

    // 不同输入产生不同哈希
    h32_2 := fnv1a.sum32('Hello, V?')
    println('FNV-1a 32: ${h32_2:08x}')
}
```

### FNV-1a 64位

```v
import hash.fnv1a

fn main() {
    // 计算FNV-1a 64位哈希（碰撞概率更低）
    h64 := fnv1a.sum64('Hello, V!')
    println('FNV-1a 64: ${h64:016x}')

    // 64位版本适合大型哈希表
    h64_2 := fnv1a.sum64('Hello, V?')
    println('FNV-1a 64: ${h64_2:016x}')
}
```

### 一致性哈希示例

```v
import hash.fnv1a

// 简单一致性哈希：将键映射到节点
fn consistent_hash(key string, node_count int) int {
    h := fnv1a.sum32(key)
    return int(h % u32(node_count))
}

fn main() {
    nodes := 5  // 5个缓存节点

    // 将不同的键分配到节点
    keys := ['user:1001', 'user:1002', 'product:5001', 'order:3001', 'session:abc']
    for key in keys {
        node := consistent_hash(key, nodes)
        println('键 ${key} -> 节点 ${node}')
    }
}
```

## 实用示例：文件变更检测器

```v
import hash.crc32
import os
import time

struct FileChecksum {
    path     string
    checksum u32
    modified time.Time
}

fn scan_directory(dir string) ![]FileChecksum {
    mut results := []FileChecksum{}
    entries := os.ls(dir) or { return err }
    for entry in entries {
        path := os.join_path(dir, entry)
        if os.is_file(path) {
            content := os.read_file(path) or { continue }
            checksum := crc32.sum(content.bytes())
            info := os.stat(path) or { continue }
            results << FileChecksum{
                path: path
                checksum: checksum
                modified: info.last_modified
            }
        }
    }
    return results
}

fn main() {
    // 第一次扫描
    old_checksums := scan_directory('.') or { panic(err) }

    // 模拟文件变更
    time.sleep(100 * time.millisecond)

    // 第二次扫描
    new_checksums := scan_directory('.') or { panic(err) }

    // 比较校验和，检测变更
    for new in new_checksums {
        for old in old_checksums {
            if new.path == old.path && new.checksum != old.checksum {
                println('文件已变更: ${new.path}')
            }
        }
    }
}
```

## 小结

`hash` 模块提供非加密哈希算法：CRC32（数据校验，ZIP/GZIP标准校验算法，支持流式计算）、FNV-1a（哈希表/一致性哈希，分布均匀，支持32位和64位）。CRC32用于文件校验和数据完整性检查，FNV-1a用于哈希表和分布式系统的一致性哈希。安全场景请使用 `crypto.sha256` 等加密哈希。
