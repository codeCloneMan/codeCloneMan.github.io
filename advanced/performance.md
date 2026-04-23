---
title: 性能优化
---

# 性能优化

V语言本身设计就追求高性能，本章介绍V语言的性能特性和优化技巧。

## V语言的性能特性

### 编译速度

V编译器速度极快，约每秒120万行代码：

```bash
# V编译速度对比
v myproject              # 极快
go build myproject    # 快
rustc myproject       # 慢
```

### 运行性能

V生成的代码性能接近C语言：

```v
fn main() {
    // V代码直接编译为机器码，无虚拟机开销
    mut sum := 0
    for i in 0 .. 10000000 {
        sum += i
    }
    println(sum)
}
```

## 编译优化选项

### 生产模式编译

```bash
# 使用 -prod 启用优化
v -prod main.v
```

`-prod` 模式会：
- 启用C编译器优化（-O2或-O3）
- 移除调试信息
- 移除assert检查
- 减小二进制体积

### 优化级别

```bash
# 指定优化级别
v -cflags -O2 main.v
v -cflags -O3 main.v
v -cflags -Os main.v   # 优化体积
```

### 禁用越界检查

```v
// 使用 @[direct_array_access] 跳过数组越界检查
@[direct_array_access]
fn fast_sum(arr []int) int {
    mut total := 0
    for i in 0 .. arr.len {
        total += arr[i]
    }
    return total
}

fn main() {
    nums := [1, 2, 3, 4, 5]
    println(fast_sum(nums))  // 15
}
```

## 基准测试

V语言内置基准测试支持：

```v
import time

fn benchmark_fn(name string, fn_cb fn ()) {
    start := time.now()
    fn_cb()
    elapsed := time.now() - start
    println('${name}: ${elapsed.milliseconds()}ms')
}

fn main() {
    benchmark_fn('循环求和', fn () {
        mut sum := 0
        for i in 0 .. 1000000 {
            sum += i
        }
    })

    benchmark_fn('字符串拼接', fn () {
        mut s := ''
        for i in 0 .. 10000 {
            s += 'x'
        }
    })
}
```

## 性能优化技巧

### 1. 使用栈分配替代堆分配

```v
// 好的做法：小对象在栈上
fn process() {
    p := Point{x: 1, y: 2}  // 栈分配
    println(p)
}

// 避免：不必要地使用引用
struct Point {
    x int
    y int
}
```

### 2. 预分配数组容量

```v
fn main() {
    // 好的做法：预分配容量
    mut arr := []int{cap: 10000}
    for i in 0 .. 10000 {
        arr << i
    }

    // 避免：动态增长
    // mut arr2 := []int{}
    // for i in 0 .. 10000 {
    //     arr2 << i  // 多次重新分配
    // }
}
```

### 3. 使用字符串构建器

```v
import strings

fn main() {
    // 好的做法：使用字符串构建器
    mut sb := strings.new_builder(100)
    for i in 0 .. 1000 {
        sb.writeln('${i}')
    }
    result := sb.str()

    // 避免：频繁字符串拼接
    // mut s := ''
    // for i in 0 .. 1000 {
    //     s += '${i}\n'  // 每次创建新字符串
    // }
}
```

### 4. 避免不必要的拷贝

```v
struct LargeData {
    values []int
}

// 好的做法：使用引用
fn process_ref(data &LargeData) {
    println(data.values.len)
}

// 避免：值传递大对象
// fn process_val(data LargeData) {
//     println(data.values.len)
// }

fn main() {
    d := LargeData{values: [1, 2, 3, 4, 5]}
    process_ref(&d)
}
```

### 5. 使用内联函数

```v
@[inline]
fn fast_max(a int, b int) int {
    return if a > b { a } else { b }
}

fn main() {
    println(fast_max(10, 20))  // 20
}
```

## 二进制体积优化

```bash
# 优化体积
v -prod -cflags -Os main.v

# 使用strip移除符号表
v -prod -cflags "-Os -s" main.v
```

## 性能分析

### 使用C工具分析

```bash
# 生成可调试的二进制
v -g build main.v

# 使用perf分析（Linux）
perf record ./main
perf report

# 使用Instruments分析（macOS）
instruments -t "Time Profiler" ./main
```

## V与其他语言性能对比

| 操作 | V | Go | Rust | Python |
|------|---|----|------|--------|
| 循环求和(1M) | ~2ms | ~3ms | ~2ms | ~50ms |
| 字符串处理 | 快 | 中 | 快 | 慢 |
| 编译速度 | 极快 | 快 | 慢 | N/A |
| 二进制体积 | 小 | 中 | 小 | N/A |

## 小结

V语言的性能优化包括：使用-prod生产模式编译、@[direct_array_access]跳过越界检查、预分配数组容量、使用字符串构建器、避免不必要拷贝、使用内联函数。V本身设计就追求高性能，生成的代码性能接近C语言。
