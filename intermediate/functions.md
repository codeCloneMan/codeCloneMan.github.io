---
title: 函数深入
---

# 函数深入

本章深入介绍V语言中函数的高级特性，包括多返回值、可变参数、高阶函数和闭包等。

## 函数定义回顾

```v
fn greet(name string) {
    println('Hello, ${name}!')
}

fn main() {
    greet('V')  // Hello, V!
}
```

## 多返回值

V语言支持函数返回多个值：

```v
fn divmod(a int, b int) (int, int) {
    return a / b, a % b
}

fn main() {
    q, r := divmod(17, 5)
    println('商: ${q}, 余数: ${r}')  // 商: 3, 余数: 2
}
```

## 可变参数

使用 `...` 表示可变参数：

```v
fn sum(nums ...int) int {
    mut total := 0
    for num in nums {
        total += num
    }
    return total
}

fn main() {
    println(sum(1, 2, 3))       // 6
    println(sum(1, 2, 3, 4, 5)) // 15
}
```

## 函数参数可变性

函数参数默认不可变，使用 `mut` 声明可变参数：

```v
fn increment(mut n int) {
    n += 1
}

fn main() {
    mut x := 5
    increment(mut x)
    println(x)  // 6
}
```

## 高阶函数

V语言支持将函数作为参数传递：

```v
fn apply(arr []int, fn_cb fn (int) int) []int {
    mut result := []int{}
    for elem in arr {
        result << fn_cb(elem)
    }
    return result
}

fn double(n int) int {
    return n * 2
}

fn main() {
    nums := [1, 2, 3, 4]
    doubled := apply(nums, double)
    println(doubled)  // [2, 4, 6, 8]
}
```

## 闭包/匿名函数

V语言支持匿名函数（闭包）：

```v
fn main() {
    // 匿名函数
    double := fn (n int) int {
        return n * 2
    }

    println(double(5))  // 10

    // 闭包可以捕获外层变量
    x := 10
    add_x := fn (n int) int {
        return n + x  // 捕获x
    }
    println(add_x(5))  // 15
}
```

## 递归

V语言支持函数递归调用：

```v
fn factorial(n int) int {
    if n <= 1 {
        return 1
    }
    return n * factorial(n - 1)
}

fn main() {
    println(factorial(5))  // 120
}
```

## defer 语句

`defer` 用于在函数返回前执行清理操作：

```v
fn process() {
    println('开始处理')
    defer {
        println('清理资源')
    }
    println('处理中...')
}

fn main() {
    process()
    // 输出顺序：
    // 开始处理
    // 处理中...
    // 清理资源
}
```

## 函数重载

V语言**不支持**函数重载。每个函数名必须唯一。

## 小结

V语言的函数系统支持：基本函数定义、多返回值、可变参数、可变参数（mut）、高阶函数、匿名函数/闭包、递归、defer延迟执行。

接下来学习 [结构体与方法](./structs.md)！
