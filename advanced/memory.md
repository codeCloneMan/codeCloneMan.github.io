---
title: 内存管理
---

# 内存管理

V语言提供了独特的内存管理方案，兼顾性能和安全。本章介绍V语言的内存管理模型。

## V的内存管理模型

V语言提供三种内存管理模式：

1. **autofree** — 自动释放（默认，V的标志性特性）
2. **GC** — 垃圾回收（Boehm GC）
3. **manual** — 手动管理

## autofree 模式（默认）

autofree是V的默认内存管理模式，编译器在编译时自动插入内存释放代码：

```v
fn process() {
    name := 'V'           // 栈上分配
    data := [1, 2, 3, 4]  // 堆上分配，函数结束时自动释放
    println(name)
    println(data)
} // data在这里被自动释放

fn main() {
    process()
}
```

### autofree 工作原理

- 编译器分析变量的生命周期
- 在变量不再使用时插入free调用
- 类似Rust的借用检查器，但更简单
- 无运行时开销

### 何时使用autofree

- 大多数V程序（默认模式）
- 追求零开销内存管理
- 系统编程和性能敏感场景

## GC 模式

使用Boehm垃圾回收器，适合需要GC的场景：

```v
// 在编译时启用GC
// v -gc run main.v
```

### 何时使用GC

- 创建复杂的循环引用数据结构
- autofree无法处理的场景
- 快速原型开发

### 启用GC

```bash
# 编译时启用GC
v -gc run main.v

# 或在代码中指定
// @[gc]
```

## 栈与堆分配

V语言中，编译器自动决定变量分配在栈还是堆：

```v
fn main() {
    // 小对象和基本类型通常在栈上
    x := 42
    s := 'hello'

    // 数组和结构体可能根据大小在堆上分配
    large_array := []int{len: 10000}

    // 返回局部变量的引用时，V自动在堆上分配
    println(x)
    println(s)
}
```

### 逃逸分析

V编译器使用逃逸分析决定分配位置：

```v
fn create_point() &Point {
    // p逃逸到函数外部，V自动在堆上分配
    p := Point{x: 1, y: 2}
    return &p
}

struct Point {
    x int
    y int
}

fn main() {
    p := create_point()
    println(p.x)  // 1
}
```

## 手动内存管理

在 `unsafe` 块中可以手动分配和释放内存：

```v
fn main() {
    unsafe {
        // 手动分配内存
        ptr := malloc(100)

        // 使用内存...

        // 手动释放
        free(ptr)
    }
}
```

> **警告**：手动内存管理容易导致内存泄漏和未定义行为，仅在必要时使用。

## 引用与指针

### 引用（&）

V语言使用 `&` 获取引用：

```v
struct Point {
    x int
    y int
}

fn main() {
    p := Point{x: 10, y: 20}
    p_ref := &p

    println(p_ref.x)  // 10
    println(p_ref.y)  // 20
}
```

### 指针类型

```v
fn main() {
    mut x := 42
    p := &x

    // 通过指针读取
    println(*p)  // 42

    // 通过指针修改
    *p = 100
    println(x)   // 100
}
```

## 内存安全保证

V语言默认提供以下安全保证：

1. **无空指针**：使用Option类型替代null
2. **无缓冲区溢出**：数组越界检查
3. **无使用后释放**：autofree确保释放后不使用
4. **无数据竞争**：并发时使用lock保护

```v
fn main() {
    arr := [1, 2, 3]

    // 安全：编译器检查越界
    println(arr[0])  // 1

    // 运行时检查越界
    // println(arr[10])  // panic: 数组越界

    // 无null
    // var p *int = null  // V没有null
}
```

## 性能对比

| 模式 | 运行时开销 | 内存开销 | 安全性 |
|------|-----------|---------|--------|
| autofree | 零 | 最优 | 高 |
| GC | 有（GC暂停） | 较高（GC元数据） | 高 |
| manual | 零 | 最优 | 低 |

## 小结

V语言的内存管理提供三种模式：autofree（默认，编译时自动释放）、GC（Boehm垃圾回收）、manual（手动管理）。autofree是V的标志性特性，实现零开销自动内存管理。V默认提供内存安全保证：无空指针、无缓冲区溢出、无使用后释放。
