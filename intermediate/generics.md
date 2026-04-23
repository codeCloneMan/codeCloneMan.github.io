---
title: 泛型
---

# 泛型

泛型允许编写与类型无关的代码，提高代码复用性。本章介绍V语言中泛型的使用。

> **新手提示**：泛型是编程中的高级概念，它允许你编写适用于多种类型的代码。想象一下，如果你需要为整数数组和字符串数组分别写一个排序函数，代码几乎一样，只是类型不同。泛型让你只写一次代码，然后可以用于任何类型。泛型用 `<T>` 表示，其中 `T` 是类型参数，可以是任何类型。

## 泛型函数

使用 `<T>` 声明泛型参数：

```v
fn identity<T>(x T) T {
    return x
}

fn main() {
    a := identity<int>(42)
    b := identity<string>('hello')
    c := identity<f64>(3.14)

    println(a)  // 42
    println(b)  // hello
    println(c)  // 3.14
}
```

## 泛型结构体

```v
struct Stack<T> {
    mut:
    items []T
}

fn (mut s Stack<T>) push(item T) {
    s.items << item
}

fn (mut s Stack<T>) pop() ?T {
    if s.items.is_empty {
        return none
    }
    last := s.items.last()
    s.items = s.items[..s.items.len - 1]
    return last
}

fn (s Stack<T>) is_empty() bool {
    return s.items.is_empty
}

fn main() {
    // 整数栈
    mut int_stack := Stack<int>{}
    int_stack.push(1)
    int_stack.push(2)
    int_stack.push(3)
    println(int_stack.items)  // [1, 2, 3]

    val := int_stack.pop() or { 0 }
    println(val)  // 3

    // 字符串栈
    mut str_stack := Stack<string>{}
    str_stack.push('hello')
    str_stack.push('world')
    println(str_stack.items)  // ['hello', 'world']
}
```

## 泛型方法

```v
struct Pair<T, U> {
    first  T
    second U
}

fn (p Pair<T, U>) swap() Pair<U, T> {
    return Pair<U, T>{p.second, p.first}
}

fn main() {
    p := Pair<string, int>{'age', 25}
    println(p.first)   // age
    println(p.second)  // 25

    s := p.swap()
    println(s.first)   // 25
    println(s.second)  // age
}
```

## 泛型约束

V语言的泛型目前不支持复杂的类型约束（如Rust的trait bounds），但可以通过接口实现类似效果：

```v
interface HasName {
    name() string
}

struct Person {
    n string
}

fn (p Person) name() string {
    return p.n
}

fn print_name<T>(item T) {
    // 需要T实现了HasName接口
    println(item.name())
}

fn main() {
    p := Person{'Alice'}
    print_name(p)  // Alice
}
```

## 泛型实用示例

### 通用数组工具

```v
fn contains<T>(arr []T, target T) bool {
    for item in arr {
        if item == target {
            return true
        }
    }
    return false
}

fn main() {
    nums := [1, 2, 3, 4, 5]
    println(contains<int>(nums, 3))   // true
    println(contains<int>(nums, 6))   // false

    strs := ['a', 'b', 'c']
    println(contains<string>(strs, 'b'))  // true
}
```

### 泛型Result类型

```v
struct Result<T, E> {
    value ?T
    error ?E
}

fn ok<T, E>(val T) Result<T, E> {
    return Result<T, E>{value: val}
}

fn err<T, E>(e E) Result<T, E> {
    return Result<T, E>{error: e}
}

fn main() {
    r1 := ok<int, string>(42)
    println(r1.value)  // Option(42)

    r2 := err<int, string>('not found')
    println(r2.error)  // Option('not found')
}
```

## 泛型注意事项

1. **类型推断**：V编译器可以在某些情况下自动推断泛型类型参数
2. **性能**：泛型在编译时单态化，不会产生运行时开销
3. **限制**：V的泛型系统仍在发展中，某些高级特性可能尚未支持
4. **废弃语法**：V 0.5.1起，旧的泛型调用语法 `f<T>()` 已被移除，请使用 `f(int)` 或依赖类型推断
5. **新泛型求解器**：V 0.5.1新增 `-new-generic-solver` 标志，改进泛型类型解析

## 小结

V语言的泛型支持：泛型函数、泛型结构体、泛型方法、多泛型参数。泛型在编译时单态化，无运行时开销。V的泛型系统仍在持续完善中，目前支持基本的泛型用法。
