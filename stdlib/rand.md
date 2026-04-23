---
title: rand模块
---

# rand模块

V语言的 `rand` 模块提供了伪随机数生成功能，包括随机整数、随机浮点数、种子控制和随机分布等。

> **安全提示**：`rand` 模块生成的是伪随机数，不适合加密安全场景。安全场景请使用 `crypto.rand` 模块。

## 导入方式

```v
import rand
```

## 随机整数

### 基本整数随机

```v
import rand

fn main() {
    // 随机int
    n := rand.int()
    println('随机整数: ${n}')

    // 随机i64
    n64 := rand.i64()
    println('随机i64: ${n64}')

    // 0到n-1的随机整数
    n_range := rand.intn(100)
    println('0-99随机数: ${n_range}')

    // 指定范围的随机整数
    n_in_range := rand.in_range(50, 100) or { 0 }
    println('50-99随机数: ${n_in_range}')
}
```

### 随机索引

```v
import rand

fn main() {
    items := ['苹果', '香蕉', '橙子', '葡萄', '西瓜']

    // 随机选择一个元素
    idx := rand.intn(items.len)
    println('随机水果: ${items[idx]}')
}
```

## 随机浮点数

```v
import rand

fn main() {
    // 随机f64（0.0到1.0之间）
    f := rand.f64()
    println('随机f64: ${f}')

    // 随机f32（0.0到1.0之间）
    f32_val := rand.f32()
    println('随机f32: ${f32_val}')

    // 指定范围的随机浮点数
    f_range := rand.f64_in_range(1.0, 10.0) or { 0.0 }
    println('1.0-10.0随机数: ${f_range:.2f}')
}
```

## 种子控制

```v
import rand

fn main() {
    // 设置随机种子（用于可重复的随机序列）
    rand.seed([u32(42)])

    // 生成序列
    n1 := rand.intn(100)
    n2 := rand.intn(100)
    n3 := rand.intn(100)
    println('序列1: ${n1}, ${n2}, ${n3}')

    // 重置种子，生成相同序列
    rand.seed([u32(42)])
    n4 := rand.intn(100)
    n5 := rand.intn(100)
    n6 := rand.intn(100)
    println('序列2: ${n4}, ${n5}, ${n6}')
    // 序列1和序列2完全相同
}
```

### 默认种子

```v
import rand
import time

fn main() {
    // 使用当前时间作为种子（默认行为）
    // rand模块默认使用时间初始化种子
    // 通常不需要手动设置种子

    // 如果需要可重复结果，手动设置种子
    rand.seed([u32(time.now().unix)])

    n := rand.intn(100)
    println('随机数: ${n}')
}
```

## 随机分布

### 均匀分布

```v
import rand

fn main() {
    // 均匀分布的随机整数
    mut counts := [0, 0, 0, 0, 0]
    for _ in 0 .. 10000 {
        n := rand.intn(5)
        counts[n]++
    }
    for i, count in counts {
        println('区间${i}: ${count}次')
    }
}
```

### 随机布尔

```v
import rand

fn main() {
    // 随机布尔值
    b := rand.intn(2) == 0
    println('随机布尔: ${b}')
}
```

## 随机序列操作

### 随机打乱

```v
import rand

fn main() {
    // 打乱数组
    mut arr := [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    rand.shuffle(mut arr)
    println('打乱后: ${arr}')
}
```

### 随机采样

```v
import rand

fn main() {
    items := ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

    // 随机选择多个不重复元素
    mut selected := []string{}
    mut remaining := items.clone()
    for _ in 0 .. 3 {
        if remaining.len == 0 {
            break
        }
        idx := rand.intn(remaining.len)
        selected << remaining[idx]
        remaining.delete(idx)
    }
    println('随机采样3个: ${selected}')
}
```

## 实用示例：随机密码生成器

```v
import rand
import strings

fn generate_password(length int, use_upper bool, use_digits bool, use_special bool) string {
    mut charset := 'abcdefghijklmnopqrstuvwxyz'
    if use_upper {
        charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    }
    if use_digits {
        charset += '0123456789'
    }
    if use_special {
        charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    }

    mut sb := strings.new_builder(length)
    for _ in 0 .. length {
        idx := rand.intn(charset.len)
        sb.write(charset[idx].ascii_str())
    }
    return sb.str()
}

fn main() {
    // 简单密码（仅小写字母）
    simple := generate_password(8, false, false, false)
    println('简单密码: ${simple}')

    // 标准密码（大小写+数字）
    standard := generate_password(12, true, true, false)
    println('标准密码: ${standard}')

    // 强密码（大小写+数字+特殊字符）
    strong := generate_password(16, true, true, true)
    println('强密码: ${strong}')

    // 生成多个密码
    println('\n批量生成5个强密码:')
    for i in 0 .. 5 {
        pwd := generate_password(16, true, true, true)
        println('  ${i + 1}. ${pwd}')
    }
}
```

## 小结

`rand` 模块提供了伪随机数生成功能：随机整数（int、intn、in_range）、随机浮点数（f64、f32、f64_in_range）、种子控制（seed）、随机序列操作（shuffle）。注意：rand模块生成伪随机数，不适合加密安全场景，安全场景请使用 `crypto.rand` 模块。
