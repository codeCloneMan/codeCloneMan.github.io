---
title: 变量与常量
---

# 变量与常量

本章介绍V语言中变量和常量的声明方式、可变性以及作用域规则。

## 变量声明

### 使用 := 声明变量

V语言使用 `:=` 声明并初始化变量（类似Go语言的短变量声明）：

```v
fn main() {
    name := 'V'
    age := 10
    pi := 3.14

    println(name)  // V
    println(age)   // 10
    println(pi)    // 3.14
}
```

> **新手提示**：`:=` 是V语言的短变量声明运算符，它同时完成两件事：声明变量并赋予初始值。编译器会根据右侧的值自动推断变量类型。例如，`name := 'V'` 会被推断为 `string` 类型，`age := 10` 会被推断为 `int` 类型。这与Python的赋值语法类似，但V是静态类型语言，类型在编译时就已确定。

> **注意**：`:=` 只能用于声明新变量，且变量必须初始化。V语言不允许声明未初始化的变量。

### 使用 = 赋值

`=` 用于给**已声明的可变变量**赋值：

```v
fn main() {
    mut age := 10
    println(age)  // 10

    age = 20      // 修改可变变量
    println(age)  // 20
}
```

## 可变与不可变变量

V语言中变量**默认不可变**，这是V的重要设计理念，有助于编写更安全的代码。

> **新手提示**：不可变意味着一旦变量被赋值，就不能再修改它。这听起来可能有些限制，但实际上这是一个非常好的设计。不可变变量可以防止意外修改数据导致的bug，使代码更容易理解和维护。如果你需要修改变量，必须显式使用 `mut` 关键字声明它为可变的。

### 不可变变量（默认）

```v
fn main() {
    x := 10
    // x = 20  // 编译错误：x是不可变的

    println(x)
}
```

### 可变变量（使用mut关键字）

```v
fn main() {
    mut count := 0
    count = 1       // 正确：count是可变的
    count += 1      // 正确：等价于 count = count + 1

    println(count)  // 2
}
```

> **新手提示**：`mut` 是 "mutable"（可变的）的缩写。当你需要在程序运行过程中修改变量的值时，必须在声明时加上 `mut` 关键字。这是一种显式声明，让其他开发者一眼就能看出这个变量会被修改。

> **重要**：`mut` 关键字必须放在变量名之前，不能放在类型之前。

### 函数参数的可变性

函数参数默认也是不可变的，需要修改时使用 `mut`：

```v
fn increment(mut n int) {
    n += 1
}

fn main() {
    mut num := 5
    increment(mut num)
    println(num)  // 6
}
```

## 常量

使用 `const` 关键字声明常量。常量在编译时确定值，且不可修改：

```v
const pi = 3.14159
const max_size = 100
const default_name = 'V'

fn main() {
    println(pi)           // 3.14159
    println(max_size)     // 100
    println(default_name) // V

    // pi = 3.14  // 编译错误：不能修改常量
}
```

### 常量与变量的区别

| 特性 | 常量 (const) | 变量 (:=) |
|------|-------------|-----------|
| 可修改 | 否 | 可变变量可以 |
| 声明位置 | 模块级别 | 函数内或模块级别 |
| 初始化 | 必须在声明时 | 必须在声明时 |
| 命名约定 | 小写蛇形 | 小写蛇形 |

### 编译时常量

常量的值必须在编译时可计算：

```v
const seconds_per_minute = 60
const minutes_per_hour = 60
const seconds_per_hour = seconds_per_minute * minutes_per_hour

fn main() {
    println(seconds_per_hour)  // 3600
}
```

## 变量作用域

变量的作用域由其声明的位置决定：

```v
const global_const = 100

fn outer() {
    outer_var := 1

    if true {
        inner_var := 2
        println(outer_var)  // 正确：可以访问外层变量
        println(inner_var)  // 正确：可以访问同层变量
    }

    // println(inner_var)  // 编译错误：inner_var不在作用域内
    println(outer_var)     // 正确
}

fn main() {
    println(global_const)  // 正确：可以访问模块级常量
    outer()
}
```

### 块作用域

`if`、`for` 等语句块会创建新的作用域：

```v
fn main() {
    x := 1

    if x == 1 {
        y := 2
        println(y)  // 正确
    }

    // println(y)  // 编译错误：y不在作用域内

    for i in 0 .. 3 {
        println(i)  // i的作用域在for循环内
    }

    // println(i)  // 编译错误：i不在作用域内
}
```

## 遮蔽（Shadowing）

V语言**不允许**变量遮蔽（与Go不同）：

```v
fn main() {
    x := 1
    // x := 2  // 编译错误：不允许遮蔽外层变量

    if true {
        // x := 3  // 编译错误：不允许遮蔽外层变量
    }
}
```

## 短变量声明与类型

```v
fn main() {
    // 自动推断类型
    a := 42         // int
    b := 3.14       // f64
    c := 'hello'    // string
    d := true       // bool

    // 显式类型声明（使用类型转换语法）
    e := int(42)    // int
    f := f32(3.14)  // f32

    // 使用typeof查看类型
    println(typeof(a).name)  // int
    println(typeof(b).name)  // f64
    println(typeof(c).name)  // string
}
```

## 小结

V语言的变量系统设计强调安全性：变量默认不可变，需要修改时必须显式使用 `mut` 关键字；不允许变量遮蔽；变量必须初始化。常量使用 `const` 声明，在编译时确定值。这些设计帮助开发者避免许多常见的编程错误。
