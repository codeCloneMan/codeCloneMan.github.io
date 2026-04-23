---
title: 结构体与方法
---

# 结构体与方法

结构体是V语言中组织数据的核心方式。本章介绍结构体的定义、实例化、方法、嵌入等特性。

## 结构体定义

```v
struct Point {
    x int
    y int
}

fn main() {
    p := Point{x: 3, y: 4}
    println(p.x)  // 3
    println(p.y)  // 4
}
```

## 结构体实例化

### 基本实例化

```v
struct User {
    name string
    age  int
}

fn main() {
    // 使用字段名初始化
    u1 := User{name: 'Alice', age: 30}

    // 简写（变量名与字段名相同时）
    name := 'Bob'
    age := 25
    u2 := User{name, age}

    println(u1)  // User{name: 'Alice', age: 30}
    println(u2)  // User{name: 'Bob', age: 25}
}
```

### 默认值

```v
struct Config {
    host    string = 'localhost'
    port    int    = 8080
    debug   bool   = false
}

fn main() {
    c := Config{}
    println(c.host)   // localhost
    println(c.port)   // 8080
    println(c.debug)  // false

    // 覆盖默认值
    c2 := Config{port: 3000}
    println(c2.port)  // 3000
}
```

## 可变结构体

```v
struct Counter {
mut:
    count int
}

fn main() {
    mut c := Counter{count: 0}
    c.count += 1
    c.count += 1
    println(c.count)  // 2
}
```

## 方法

V语言使用函数语法定义方法，第一个参数为接收者：

```v
struct Rect {
    width  f64
    height f64
}

// 值接收者方法
fn (r Rect) area() f64 {
    return r.width * r.height
}

fn (r Rect) perimeter() f64 {
    return 2 * (r.width + r.height)
}

fn main() {
    r := Rect{width: 10.0, height: 5.0}
    println(r.area())       // 50
    println(r.perimeter())  // 30
}
```

### 可变接收者方法

```v
struct Stack {
mut:
    items []int
}

fn (mut s Stack) push(item int) {
    s.items << item
}

fn (mut s Stack) pop() ?int {
    if s.items.len == 0 {
        return none
    }
    last := s.items.last()
    s.items = s.items[..s.items.len - 1]
    return last
}

fn main() {
    mut s := Stack{}
    s.push(1)
    s.push(2)
    s.push(3)
    println(s.items)  // [1, 2, 3]

    val := s.pop() or { 0 }
    println(val)       // 3
    println(s.items)   // [1, 2]
}
```

## 结构体嵌入

V语言支持结构体嵌入（组合）：

```v
struct Animal {
    name string
    age  int
}

struct Dog {
    Animal
    breed string
}

fn main() {
    d := Dog{
        Animal: Animal{name: 'Buddy', age: 3}
        breed:   'Golden Retriever'
    }

    // 可以直接访问嵌入结构体的字段
    println(d.name)   // Buddy
    println(d.age)    // 3
    println(d.breed)  // Golden Retriever
}
```

## 结构体更新语法

使用 `...` 语法基于已有结构体创建新实例：

```v
struct Point {
    x int
    y int
}

fn main() {
    p1 := Point{x: 1, y: 2}

    // 基于p1创建新实例，只修改x
    p2 := Point{...p1, x: 10}
    println(p2)  // Point{x: 10, y: 2}
}
```

## 公开字段

使用 `pub` 关键字使字段在模块外可访问：

```v
pub struct User {
pub:
    name string
    age  int
pub mut:
    score int
mut:
    internal string
}
```

- `pub:` — 公开只读字段
- `pub mut:` — 公开可变字段
- `mut:` — 模块内可变字段

## 小结

V语言的结构体支持：字段定义与默认值、可变字段（mut）、方法（值接收者和可变接收者）、结构体嵌入（组合）、更新语法（...）、公开字段（pub）。

接下来学习 [枚举](./enums.md)！
