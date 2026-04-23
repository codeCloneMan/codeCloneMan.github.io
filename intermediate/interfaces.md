---
title: 接口
---

# 接口

接口定义了一组方法签名，任何实现了这些方法的结构体都自动满足该接口。本章介绍V语言中接口的定义和使用。

> **新手提示**：接口是一种"契约"，它规定了一个类型必须提供哪些方法。想象一下，你有一个"动物"接口，规定了"speak()"方法。任何实现了speak()方法的类型（如Dog、Cat）都可以被当作"动物"使用。接口让你可以编写适用于多种类型的通用代码，这是多态的基础。

## 接口定义

```v
interface Speaker {
    speak() string
}
```

## 接口实现

V语言中接口实现是**隐式**的，不需要显式声明 `implements`：

```v
interface Speaker {
    speak() string
}

struct Dog {
    name string
}

struct Cat {
    name string
}

// Dog实现了speak()方法，自动满足Speaker接口
fn (d Dog) speak() string {
    return '${d.name}: 汪汪!'
}

// Cat也实现了speak()方法，自动满足Speaker接口
fn (c Cat) speak() string {
    return '${c.name}: 喵喵!'
}

fn make_sound(s Speaker) {
    println(s.speak())
}

fn main() {
    d := Dog{'旺财'}
    c := Cat{'咪咪'}

    make_sound(d)  // 旺财: 汪汪!
    make_sound(c)  // 咪咪: 喵喵!
}
```

## 接口组合

接口可以组合其他接口：

```v
interface Reader {
    read() string
}

interface Writer {
    write(data string)
}

interface ReadWriter {
    Reader
    Writer
}
```

## 接口方法变体

接口方法可以包含可变接收者：

```v
interface Mutable {
    mut:
    update()
}

struct Counter {
    mut:
    value int
}

fn (mut c Counter) update() {
    c.value += 1
}

fn main() {
    mut c := Counter{value: 0}
    c.update()
    println(c.value)  // 1
}
```

## 类型检查与转换

### is 运算符

使用 `is` 检查接口值的实际类型：

```v
interface Animal {}

struct Dog {
    name string
}

struct Cat {
    name string
}

fn describe(a Animal) string {
    if a is Dog {
        return '狗: ${(a as Dog).name}'
    } else if a is Cat {
        return '猫: ${(a as Cat).name}'
    }
    return '未知动物'
}

fn main() {
    d := Animal(Dog{'旺财'})
    println(describe(d))  // 狗: 旺财
}
```

### as 类型转换

使用 `as` 将接口值转换为具体类型：

```v
interface Shape {}

struct Circle {
    radius f64
}

fn main() {
    s := Shape(Circle{radius: 5.0})

    if s is Circle {
        c := s as Circle
        println(c.radius)  // 5.0
    }
}
```

## 联合类型（Sum Type）

V语言支持联合类型，类似于代数数据类型：

```v
struct Dog {
    name string
}

struct Cat {
    name string
}

struct Bird {
    name string
}

type Animal = Dog | Cat | Bird

fn describe(a Animal) string {
    return match a {
        Dog { '狗: ${a.name}' }
        Cat { '猫: ${a.name}' }
        Bird { '鸟: ${a.name}' }
    }
}

fn main() {
    a1 := Animal(Dog{'旺财'})
    a2 := Animal(Cat{'咪咪'})
    a3 := Animal(Bird{'小鸟'})

    println(describe(a1))  // 狗: 旺财
    println(describe(a2))  // 猫: 咪咪
    println(describe(a3))  // 鸟: 小鸟
}
```

## 空接口

V语言没有类似Go的空接口 `interface{}`。如果需要接受任意类型，可以使用联合类型或 `any` 类型：

```v
fn print_value(val any) {
    println(val)
}

fn main() {
    print_value(42)
    print_value('hello')
    print_value(3.14)
}
```

## 小结

V语言的接口支持：隐式实现、接口组合、可变接收者方法、类型检查（is）、类型转换（as）。V还支持联合类型（Sum Type），提供比传统接口更灵活的类型抽象方式。接口是V语言实现多态的核心机制。
