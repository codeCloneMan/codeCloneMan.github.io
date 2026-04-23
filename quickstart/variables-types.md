---
title: 变量与数据类型
---

# 变量与数据类型

本章介绍V语言中最基本的概念：变量和数据类型。

## 变量声明

### 基本声明

使用 `:=` 声明变量并赋值：

```v
fn main() {
    name := 'Alice'      // 字符串
    age := 25            // 整数
    score := 95.5        // 浮点数
    is_student := true   // 布尔值

    println('${name} 今年 ${age} 岁')
}
```

> 💡 **注意**：V会自动推断变量类型，不需要显式声明。

### 可变变量

默认情况下，V变量是不可变的（immutable）。如果需要修改，使用 `mut`：

```v
fn main() {
    mut count := 0
    println(count)  // 0

    count = 1       // 可以修改
    println(count)  // 1

    // 如果不加 mut，下面这行会报错
    // name := 'Tom'
    // name = 'Jerry'  // 错误！name是不可变的
}
```

### 同时声明多个变量

```v
fn main() {
    a, b, c := 1, 2, 3
    println('${a}, ${b}, ${c}')  // 1, 2, 3

    mut x, mut y := 10, 20
    x = 15
    y = 25
}
```

## 基本数据类型

### 整数

```v
fn main() {
    a := 42          // int（默认）
    b := i8(100)     // 8位有符号整数
    c := i64(1000)   // 64位有符号整数
    d := u32(500)    // 32位无符号整数

    println('a = ${a}, b = ${b}')
}
```

| 类型 | 范围 | 说明 |
|------|------|------|
| `int` | 平台相关 | 默认整数类型 |
| `i8` | -128 ~ 127 | 8位有符号 |
| `i16` | -32768 ~ 32767 | 16位有符号 |
| `i32` | 约-21亿 ~ 21亿 | 32位有符号 |
| `i64` | 很大 | 64位有符号 |
| `u8` | 0 ~ 255 | 8位无符号 |
| `u16` | 0 ~ 65535 | 16位无符号 |
| `u32` | 0 ~ 约42亿 | 32位无符号 |
| `u64` | 很大 | 64位无符号 |

### 浮点数

```v
fn main() {
    pi := 3.14159       // f64（默认）
    price := f32(9.99)  // f32

    println('pi = ${pi}')
    println('保留2位小数: ${pi:.2}')  // 3.14
}
```

### 布尔值

```v
fn main() {
    is_active := true
    is_deleted := false

    println('激活: ${is_active}')
}
```

布尔值只有两个：`true`（真）和 `false`（假）。

### 字符串

```v
fn main() {
    name := 'V语言'
    description := "一种简单的编程语言"

    // 字符串长度
    println(name.len)  // 6（UTF-8字节数）

    // 字符串连接
    greeting := 'Hello, ' + name
    println(greeting)
}
```

### 类型转换

不同类型之间需要显式转换：

```v
fn main() {
    i := 42
    f := f64(i)      // int 转 f64
    println(f)       // 42.0

    pi := 3.14
    n := int(pi)     // f64 转 int（截断小数）
    println(n)       // 3

    s := '123'
    // 字符串转数字需要 strconv 模块（后面会讲）
}
```

## 常量

使用 `const` 定义常量：

```v
const pi = 3.14159
const app_name = 'MyApp'
const max_users = 1000

fn main() {
    println('应用: ${app_name}')
    println('最大用户数: ${max_users}')
}
```

常量在编译时确定，运行期间不能修改。

## 实战示例

计算圆的面积：

```v
const pi = 3.14159

fn main() {
    radius := 5.0
    area := pi * radius * radius

    println('半径: ${radius}')
    println('面积: ${area:.2}')
}
```

## 练习

1. 声明一个变量存储你的年龄，并打印
2. 声明两个数字变量，计算并输出它们的和、差、积、商
3. 使用字符串插值，格式化输出 "商品：XXX，价格：XXX元"

## 小结

- `:=` 声明变量，V自动推断类型
- `mut` 使变量可变
- 基本类型：int、i8/i16/i32/i64、u8/u16/u32/u64、f32/f64、bool、string
- 类型转换需要显式进行
- `const` 定义编译期常量

接下来学习 [输入输出](./input-output.md)！
