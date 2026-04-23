---
title: 枚举
---

# 枚举

枚举（enum）用于定义一组命名的常量值。本章介绍V语言中枚举的定义和使用。

> **新手提示**：枚举是一种特殊的数据类型，它包含一组固定的命名值。例如，表示星期几、颜色、状态等有限集合时，枚举比使用整数或字符串更安全、更清晰。使用枚举可以防止传入无效值，提高代码的可读性和可维护性。

## 枚举定义

```v
enum Color {
    red
    green
    blue
}

fn main() {
    c := Color.green
    println(c)  // green
}
```

## 枚举值

默认情况下，枚举值从0开始递增。也可以指定整数值：

```v
enum Status {
    pending   = 0
    active    = 1
    inactive  = 2
    deleted   = 3
}

fn main() {
    s := Status.active
    println(s)       // active
    println(int(s))  // 1
}
```

## 枚举与match

枚举与match配合使用是V语言中的常见模式：

```v
enum Direction {
    north
    south
    east
    west
}

fn direction_name(d Direction) string {
    return match d {
        .north { '北' }
        .south { '南' }
        .east  { '东' }
        .west  { '西' }
    }
}

fn main() {
    d := Direction.north
    println(direction_name(d))  // 北
}
```

> **注意**：match中使用 `.枚举值` 的简写形式，不需要写完整路径。

## 枚举方法

可以为枚举定义方法：

```v
enum Season {
    spring
    summer
    autumn
    winter
}

fn (s Season) is_warm() bool {
    return match s {
        .spring { true }
        .summer { true }
        else { false }
    }
}

fn (s Season) name() string {
    return match s {
        .spring { '春天' }
        .summer { '夏天' }
        .autumn { '秋天' }
        .winter { '冬天' }
    }
}

fn main() {
    s := Season.summer
    println(s.name())     // 夏天
    println(s.is_warm())  // true
}
```

## 枚举遍历

V语言支持遍历枚举的所有值：

```v
enum Size {
    small
    medium
    large
}

fn main() {
    // 遍历枚举值
    for s in Size.values {
        println(s)
    }
    // 输出：small medium large
}
```

## 枚举的字符串表示

```v
enum HttpStatus {
    ok       = 200
    not_found = 404
    server_error = 500
}

fn main() {
    h := HttpStatus.ok
    println(h)         // ok
    println(int(h))    // 200
}
```

## 位标志枚举

使用 `_flag` 后缀可以创建位标志枚举：

```v
enum Permission_flag {
    read    = 0b0001
    write   = 0b0010
    execute = 0b0100
}

fn main() {
    p := Permission_flag.read | Permission_flag.write
    println(p)  // read, write

    // 检查标志
    has_read := (p & Permission_flag.read) != 0
    println(has_read)  // true
}
```

## 实用示例

### 状态机

```v
enum State {
    idle
    running
    paused
    stopped
}

fn (mut s State) transition(action string) {
    s = match action {
        'start'  { State.running }
        'pause'  { State.paused }
        'resume' { State.running }
        'stop'   { State.stopped }
        else     { s }
    }
}

fn main() {
    mut state := State.idle
    println(state)  // idle

    state.transition('start')
    println(state)  // running

    state.transition('pause')
    println(state)  // paused

    state.transition('resume')
    println(state)  // running

    state.transition('stop')
    println(state)  // stopped
}
```

## 小结

V语言的枚举支持：基本定义、指定整数值、与match配合使用、枚举方法、枚举遍历（.values）、位标志枚举（_flag后缀）。枚举是V语言中实现有限状态和分类的推荐方式。
