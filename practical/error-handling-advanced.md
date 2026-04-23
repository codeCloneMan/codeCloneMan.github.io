---
title: 错误处理
---

# 错误处理

V语言使用Option和Result类型处理错误，而非异常（exception）。本章介绍V语言的错误处理机制。

> **新手提示**：错误处理是编程中不可或缺的部分。在Python、Java等语言中，错误通过"异常"（try/except）处理。V语言采用不同的方式：使用Option类型表示"可能有值也可能没有值"，使用Result类型表示"可能成功也可能失败"。这种方式让错误处理更加显式和类型安全，编译器会强制你处理可能的错误情况。

## Option 类型

Option类型用 `?` 表示，表示一个值可能存在也可能不存在：

```v
fn find_user(id int) ?string {
    if id == 1 {
        return 'Alice'
    }
    return none
}

fn main() {
    // 使用 or 块处理 none
    name := find_user(1) or { 'Unknown' }
    println(name)  // Alice

    name2 := find_user(2) or { 'Unknown' }
    println(name2)  // Unknown
}
```

### none 值

`none` 表示Option类型的空值：

```v
fn main() {
    // 使用 or 块提供默认值处理 none 情况
    val := ?int(none) or { 0 }
    println(val)  // 0

    // 检查是否有值
    result := ?int(42)
    println(result)  // Option(42)
}
```

> **说明**：`?int(none)` 创建一个空的Option整数，`?int(42)` 创建一个包含值42的Option整数。在实际编程中，你通常不会直接构造Option值，而是从返回Option类型的函数中获得它们。

## or 块

`or` 块用于处理Option和Result类型的错误情况：

```v
fn main() {
    // or 块提供默认值
    result := ?int(none) or { 0 }
    println(result)  // 0

    // or 块中可以执行复杂逻辑
    value := ?int(none) or {
        println('值为空')
        return
    }
    println(value)
}
```

### or 块中的 err 变量

在or块中，`err` 变量包含错误信息：

```v
fn read_file(path string) ?string {
    if path == '' {
        return error('路径不能为空')
    }
    return 'file content'
}

fn main() {
    content := read_file('') or {
        println('错误: ${err}')
        'default content'
    }
    println(content)  // default content
}
```

## Result 类型

Result类型同时包含成功值和错误信息：

```v
fn divide(a int, b int) !int {
    if b == 0 {
        return error('除数不能为零')
    }
    return a / b
}

fn main() {
    result := divide(10, 2) or {
        println('错误: ${err}')
        return
    }
    println(result)  // 5

    result2 := divide(10, 0) or {
        println('错误: ${err}')  // 错误: 除数不能为零
        return
    }
}
```

> **注意**：`!T` 是 `Result<T>` 的简写，`?T` 是 `Option<T>` 的简写。

## 错误传播

使用 `?` 运算符传播错误：

```v
fn read_config() ?string {
    // 如果read_file返回none，?会直接传播
    content := read_file('config.txt') ?
    return content
}

fn read_file(path string) ?string {
    if path == 'config.txt' {
        return 'config content'
    }
    return none
}

fn main() {
    config := read_config() or {
        println('无法读取配置')
        'default'
    }
    println(config)
}
```

## error() 函数

`error()` 创建一个错误值：

```v
fn validate_age(age int) !int {
    if age < 0 {
        return error('年龄不能为负数')
    }
    if age > 150 {
        return error('年龄不合理')
    }
    return age
}

fn main() {
    age := validate_age(-5) or {
        println('验证失败: ${err}')
        return
    }
    println(age)
}
```

## 自定义错误类型

V语言支持自定义错误结构体：

```v
struct NotFoundError {
    path string
}

fn (e NotFoundError) msg() string {
    return '文件未找到: ${e.path}'
}

fn open_file(path string) !string {
    if path == '' {
        return NotFoundError{path: path}
    }
    return 'content'
}

fn main() {
    content := open_file('') or {
        println(err.msg())
        return
    }
    println(content)
}
```

## panic

`panic` 用于不可恢复的错误，会终止程序：

```v
fn main() {
    arr := [1, 2, 3]
    // arr[10]  // 运行时panic：数组越界

    // 手动触发panic
    // panic('严重错误')
}
```

## assert

`assert` 用于调试断言：

```v
fn factorial(n int) int {
    assert n >= 0  // 断言n非负
    if n <= 1 {
        return 1
    }
    return n * factorial(n - 1)
}

fn main() {
    println(factorial(5))  // 120
    // factorial(-1)  // 断言失败，程序终止
}
```

## 错误处理最佳实践

1. **使用Option**：当值可能不存在但没有错误信息时
2. **使用Result**：当需要返回错误信息时
3. **使用?传播**：在中间层传播错误
4. **使用or处理**：在调用层处理错误
5. **避免panic**：只在不可恢复的情况下使用

```v
// 好的做法：使用Option/Result
fn find_item(id int) ?Item {
    // ...
}

// 不好的做法：使用panic
fn find_item(id int) Item {
    // if not found { panic('not found') }
}
```

## 小结

V语言的错误处理基于Option（?T）和Result（!T）类型，而非异常。使用 `or` 块处理错误，使用 `?` 运算符传播错误，使用 `error()` 创建错误，使用 `none` 表示空值。这种设计使错误处理显式且类型安全。
