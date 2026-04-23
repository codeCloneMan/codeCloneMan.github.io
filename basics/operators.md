---
title: 运算符
---

# 运算符

本章介绍V语言支持的所有运算符，包括算术运算符、关系运算符、逻辑运算符、位运算符和赋值运算符。

## 算术运算符

```v
fn main() {
    a := 10
    b := 3

    println(a + b)   // 13  加法
    println(a - b)   // 7   减法
    println(a * b)   // 30  乘法
    println(a / b)   // 3   整数除法（截断）
    println(a % b)   // 1   取模

    // 浮点除法
    c := 10.0
    d := 3.0
    println(c / d)   // 3.333333...
}
```

### 自增与自减

V语言**不支持** `++` 和 `--` 作为独立运算符，使用 `+=` 和 `-=` 替代：

> **特例**：`i++` 和 `i--` 可以在C风格 `for` 循环中使用（如 `for i := 0; i < n; i++`），但不能作为独立语句使用。

```v
fn main() {
    mut i := 0
    i += 1   // 等价于 i = i + 1
    println(i)  // 1

    i -= 1   // 等价于 i = i - 1
    println(i)  // 0
}
```

## 关系运算符

```v
fn main() {
    a := 10
    b := 20

    println(a == b)  // false  等于
    println(a != b)  // true   不等于
    println(a > b)   // false  大于
    println(a < b)   // true   小于
    println(a >= b)  // false  大于等于
    println(a <= b)  // true   小于等于
}
```

### 字符串比较

```v
fn main() {
    s1 := 'hello'
    s2 := 'world'
    s3 := 'hello'

    println(s1 == s3)  // true
    println(s1 != s2)  // true
    println(s1 < s2)   // true  (按字典序比较)
    println(s1 > s2)   // false
}
```

## 逻辑运算符

```v
fn main() {
    a := true
    b := false

    println(a && b)  // false  逻辑与（AND）
    println(a || b)  // true   逻辑或（OR）
    println(!a)      // false  逻辑非（NOT）
    println(!b)      // true
}
```

### 短路求值

逻辑运算符支持短路求值：

```v
fn returns_false() bool {
    println('called')
    return false
}

fn main() {
    // && 短路：如果左边为false，右边不执行
    if false && returns_false() {
        println('never')
    }
    // 输出：无（returns_false未被调用）

    // || 短路：如果左边为true，右边不执行
    if true || returns_false() {
        println('short circuit')
    }
    // 输出：short circuit（returns_false未被调用）
}
```

## 位运算符

```v
fn main() {
    a := 0b1100  // 12
    b := 0b1010  // 10

    println(a & b)   // 8   (0b1000)  按位与
    println(a | b)   // 14  (0b1110)  按位或
    println(a ^ b)   // 6   (0b0110)  按位异或
    println(!a)      // -13           按位取反
    println(a >> 2)  // 3   (0b0011)  右移
    println(a << 2)  // 48  (0b110000) 左移
}
```

### 位运算应用示例

```v
fn main() {
    // 权限标志位
    read_perm := 0b0001   // 1
    write_perm := 0b0010  // 2
    exec_perm := 0b0100   // 4

    // 组合权限
    user_perms := read_perm | write_perm
    println(user_perms)  // 3

    // 检查权限
    can_read := (user_perms & read_perm) != 0
    can_exec := (user_perms & exec_perm) != 0
    println(can_read)   // true
    println(can_exec)   // false
}
```

## 赋值运算符

```v
fn main() {
    mut a := 10

    a += 5    // a = a + 5 = 15
    println(a)

    a -= 3    // a = a - 3 = 12
    println(a)

    a *= 2    // a = a * 2 = 24
    println(a)

    a /= 4    // a = a / 4 = 6
    println(a)

    a %= 4    // a = a % 4 = 2
    println(a)

    a &= 0b11 // a = a & 3 = 2
    println(a)

    a |= 0b01 // a = a | 1 = 3
    println(a)

    a ^= 0b01 // a = a ^ 1 = 2
    println(a)

    mut b := 1
    b <<= 3   // b = b << 3 = 8
    println(b)

    b >>= 1   // b = b >> 1 = 4
    println(b)
}
```

## 运算符优先级

从高到低排列：

| 优先级 | 运算符 | 说明 |
|--------|--------|------|
| 1 | `!` `~` | 逻辑非、按位取反（一元） |
| 2 | `*` `/` `%` | 乘、除、取模 |
| 3 | `+` `-` | 加、减 |
| 4 | `<<` `>>` | 左移、右移 |
| 5 | `&` | 按位与 |
| 6 | `^` | 按位异或 |
| 7 | `\|` | 按位或 |
| 8 | `==` `!=` `<` `>` `<=` `>=` | 关系运算符 |
| 9 | `&&` | 逻辑与 |
| 10 | `\|\|` | 逻辑或 |

### 使用括号明确优先级

```v
fn main() {
    // 不确定优先级时，使用括号
    a := 2 + 3 * 4     // 14（先乘后加）
    b := (2 + 3) * 4   // 20（括号优先）

    println(a)  // 14
    println(b)  // 20
}
```

## in 运算符

`in` 运算符用于检查元素是否在数组中：

```v
fn main() {
    nums := [1, 2, 3, 4, 5]
    println(3 in nums)    // true
    println(6 in nums)    // false
    println(6 !in nums)   // true（不在）

    // 字符串包含检查
    s := 'hello world'
    println('world' in s)  // true
}
```

## is 运算符

`is` 运算符用于运行时类型检查（主要用于联合类型和接口）：

```v
struct Dog {
    name string
}

struct Cat {
    name string
}

type Animal = Dog | Cat

fn main() {
    a := Animal(Dog{'Buddy'})
    println(a is Dog)   // true
    println(a is Cat)   // false
}
```

## 小结

V语言提供了完整的运算符体系：算术运算符（+、-、*、/、%）、关系运算符（==、!=、>、<、>=、<=）、逻辑运算符（&&、||、!）、位运算符（&、|、^、!、<<、>>）、赋值运算符（+=、-=等），以及特殊的 `in` 和 `is` 运算符。注意V不支持 `++` 和 `--`，使用 `+= 1` 和 `-= 1` 替代。
