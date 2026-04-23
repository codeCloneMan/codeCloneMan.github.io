---
title: C语言互操作
---

# C语言互操作

V语言与C语言有天然的互操作性，可以直接调用C函数和使用C类型。本章介绍V与C的互操作机制。

## C函数调用

使用 `C.` 前缀调用C函数：

```v
fn main() {
    // 调用C标准库函数
    len := C.strlen(c"hello")
    println(len)  // 5

    // 调用C的printf
    C.printf(c"Hello from C!\n")
}
```

### c"..." 字符串

使用 `c"..."` 创建C字符串（以null结尾的char指针）：

```v
fn main() {
    s := c"Hello, C!"
    C.printf(s)
    C.printf(c"\n")
}
```

> **说明**：V 0.5起，C字符串字面量统一使用 `c"..."` 语法（双引号）。早期版本使用 `c'...'`（单引号）已被废弃。C字符串是V语言与C代码交互时的桥梁，因为C语言使用以null结尾的字符数组表示字符串，而V语言使用更安全的string类型。当你需要调用C函数并传递字符串参数时，必须使用 `c"..."` 语法。

## C类型映射

V类型与C类型的对应关系：

| V类型 | C类型 |
|-------|-------|
| `int` | `int` |
| `i64` | `long long` |
| `f64` | `double` |
| `bool` | `int` (0/1) |
| `string` | V的string结构体 |
| `byte` | `uint8_t` |
| `voidptr` | `void*` |
| `charptr` | `char*` |

### voidptr 类型

`voidptr` 用于与C的 `void*` 交互：

```v
fn main() {
    // voidptr用于C互操作
    p := C.malloc(100)
    if p != voidptr(0) {
        C.free(p)
    }
}
```

## C头文件引用

使用 `#include` 引用C头文件：

```v
#flag -lsqlite3
#include "sqlite3.h"

fn main() {
    // 可以使用sqlite3的C函数
}
```

### #flag 指令

`#flag` 用于指定编译选项：

```v
// 链接库
#flag -lsqlite3

// 包含路径
#flag -I/usr/include/sqlite3

// 库路径
#flag -L/usr/lib
```

## C结构体使用

V可以直接使用C结构体：

```v
// 声明C结构体
struct C.sqlite3 {
}

struct C.sqlite3_stmt {
}

fn main() {
    mut db := &C.sqlite3(voidptr(0))
    // 使用C的sqlite3 API...
}
```

## V与C代码混合编译

### 在V中嵌入C代码

使用 `$embed` 和 `#include` 嵌入C代码：

```v
fn main() {
    // V代码
    println('From V')

    // 调用C函数
    C.printf(c'From C\n')
}
```

### 编译V代码为C

V编译器可以将V代码编译为C代码：

```bash
# 输出C代码
v -o output.c main.v

# 编译为可执行文件（内部先转C再编译）
v main.v
```

## unsafe 块

与C互操作的代码通常需要放在 `unsafe` 块中：

```v
fn main() {
    unsafe {
        // 手动内存管理
        ptr := C.malloc(100)
        if ptr != voidptr(0) {
            C.memset(ptr, 0, 100)
            C.free(ptr)
        }
    }
}
```

> **注意**：unsafe块中的代码绕过V的安全检查，需要开发者自行保证安全。

## 实用示例

### 调用C数学函数

```v
fn main() {
    // V的math模块已封装了C数学函数
    import math

    println(math.sqrt(16.0))   // 4.0
    println(math.sin(math.pi / 2))  // 1.0
    println(math.cos(0.0))     // 1.0
}
```

### 使用C的qsort

```v
fn compare(a voidptr, b voidptr) int {
    va := &int(a)
    vb := &int(b)
    return va - vb
}

fn main() {
    mut arr := [5, 2, 8, 1, 9, 3]
    unsafe {
        C.qsort(arr.data, arr.len, sizeof(int), compare)
    }
    println(arr)  // [1, 2, 3, 5, 8, 9]
}
```

### 使用系统C库

```v
#include <time.h>

fn main() {
    t := C.time(voidptr(0))
    println('时间戳: ${t}')
}
```

## C互操作注意事项

1. **最小化unsafe**：只在必要时使用unsafe块
2. **类型安全**：注意V类型和C类型的映射
3. **内存管理**：C分配的内存需要手动释放
4. **字符串转换**：V字符串和C字符串需要正确转换
5. **编译依赖**：使用C库时确保链接正确

## 小结

V语言与C语言天然互操作：使用 `C.` 前缀调用C函数、`c'...'` 创建C字符串、`#include` 引用C头文件、`#flag` 指定编译选项、`voidptr` 与C指针交互、`unsafe` 块绕过安全检查。V编译器可以将V代码编译为C代码，实现与C生态的无缝集成。
