---
title: 数据类型
---

# 数据类型

V语言是静态类型语言，每个变量在编译时都有确定的类型。本章详细介绍V语言支持的所有数据类型。

## 基本类型

### 整数类型

```v
fn main() {
    // 有符号整数
    a := i8(1)     // 8位有符号整数: -128 到 127
    b := i16(1)    // 16位有符号整数: -32768 到 32767
    c := int(1)    // 32位有符号整数（平台相关，通常32位）
    d := i64(1)    // 64位有符号整数

    // 无符号整数
    e := u8(1)     // 8位无符号整数: 0 到 255
    f := u16(1)    // 16位无符号整数
    g := u32(1)    // 32位无符号整数
    h := u64(1)    // 64位无符号整数

    // int是最常用的整数类型
    x := 42        // 自动推断为int
    println(x)
}
```

### 浮点类型

```v
fn main() {
    f1 := f32(3.14)   // 32位浮点数
    f2 := 3.14        // 自动推断为f64（64位浮点数）
    f3 := f64(2.718)  // 64位浮点数

    println(f1)
    println(f2)
    println(f3)
}
```

### 布尔类型

```v
fn main() {
    b1 := true
    b2 := false

    println(b1)   // true
    println(b2)   // false

    // 布尔运算
    println(b1 && b2)  // false (逻辑与)
    println(b1 || b2)  // true  (逻辑或)
    println(!b1)       // false (逻辑非)
}
```

### 字符串类型

```v
fn main() {
    s1 := 'Hello'
    s2 := 'V'

    // 字符串拼接
    s3 := s1 + ' ' + s2
    println(s3)  // Hello V

    // 字符串插值
    name := 'World'
    println('Hello, ${name}!')

    // 字符串长度
    println(s1.len)  // 5

    // 多行字符串（暂不支持三引号，使用拼接）
    multi := 'Line 1\n' +
        'Line 2\n' +
        'Line 3'
    println(multi)
}
```

## 特殊数值类型

### byte 类型

`byte` 是 `u8` 的别名，表示单个字节：

```v
fn main() {
    b := byte(65)
    println(b)       // 65
    println(char(b)) // A (转换为字符)
}
```

### rune 类型

`rune` 表示一个Unicode码点，类似于Go语言的rune：

```v
fn main() {
    r := rune(`€`)   // 使用反引号表示rune字面量
    println(r)        // 8364 (Unicode码点)

    // 字符串中的rune
    s := 'Hello'
    for r in s.runes() {
        println(r)
    }
}
```

### voidptr 类型

`voidptr` 用于C语言互操作，表示C的 `void*` 指针：

```v
fn main() {
    // voidptr主要用于C互操作
    // 一般编程中很少使用
    p := voidptr(0)
    println(p) // 0
}
```

> **说明**：`voidptr` 是V语言中与C代码交互时使用的特殊类型，对应C语言中的 `void*` 指针。在日常V编程中几乎不会用到，只有当你需要调用C语言编写的库时才会接触它。

## 类型推断

V语言支持类型推断，大多数情况下不需要显式声明类型：

```v
fn main() {
    // 自动推断类型
    a := 42          // int
    b := 3.14        // f64
    c := 'hello'     // string
    d := true        // bool

    // 显式指定类型（当推断不符合需求时）
    e := f32(3.14)   // f32 而非 f64
    f := i64(42)     // i64 而非 int

    println(typeof(a).name)  // int
    println(typeof(b).name)  // f64
    println(typeof(c).name)  // string
    println(typeof(d).name)  // bool
}
```

## 类型转换

V语言中类型转换使用 `Type(value)` 语法：

```v
fn main() {
    // 整数之间转换
    i := 42
    i64_val := i64(i)
    u32_val := u32(i)

    // 整数转浮点
    f := f64(i)
    println(f)  // 42.0

    // 浮点转整数（截断小数部分）
    pi := 3.14
    int_val := int(pi)
    println(int_val)  // 3

    // 整数转字符串
    s := i.str()
    println(s)  // "42"

    // 字符串转整数
    num := '123'.int()
    println(num)  // 123

    // 字符串转浮点
    fval := '3.14'.f64()
    println(fval)  // 3.14
}
```

## 数值字面量

```v
fn main() {
    // 十进制
    a := 42

    // 十六进制（0x前缀）
    b := 0xFF

    // 二进制（0b前缀）
    c := 0b1010

    // 八进制（0o前缀）
    d := 0o755

    // 数字分隔符（使用_提高可读性）
    e := 1_000_000

    println(a)  // 42
    println(b)  // 255
    println(c)  // 10
    println(d)  // 493
    println(e)  // 1000000
}
```

## 类型大小

```v
fn main() {
    // 使用sizeof获取类型大小（字节）
    println(sizeof(i8))    // 1
    println(sizeof(i16))   // 2
    println(sizeof(int))   // 4 (32位平台) 或 8 (64位平台)
    println(sizeof(i64))   // 8
    println(sizeof(f32))   // 4
    println(sizeof(f64))   // 8
    println(sizeof(bool))  // 1
}
```

## Option 类型

V语言没有 `null` 值，而是使用 `Option` 类型来处理可能为空的情况。`Option` 类型用 `?T` 表示，其中 `T` 是具体类型。可以使用 `none` 表示空值。

```v
fn main() {
    // V没有null，使用Option类型处理可能为空的情况
    // Option类型用 ?T 表示，其中T是具体类型
    // 可以使用 none 表示空值
    a := ?int(42)
    println(a) // Option(42)

    b := ?int(none)
    println(b) // none

    // 数组越界访问会在编译时或运行时检查
    arr := [1, 2, 3]
    println(arr[0]) // 1
    // println(arr[10]) // 运行时panic
}
```

## 小结

V语言提供了丰富的数据类型：整数类型（i8/u8/i16/u16/int/u32/i64/u64）、浮点类型（f32/f64）、布尔类型（bool）、字符串类型（string），以及特殊的byte、rune、voidptr类型。V支持类型推断和显式类型转换，数值字面量支持多种进制表示。
