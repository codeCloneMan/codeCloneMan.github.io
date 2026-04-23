---
title: 字符串处理
---

# 字符串处理

字符串是最常用的数据类型之一。本章学习V语言中的字符串操作。

## 基础操作

### 长度和索引

```v
fn main() {
    s := 'Hello, V!'

    println(s.len)        // 9 (字节数)
    println(s[0])         // 72 (H的ASCII码)
    println(s[0].ascii_str())  // H
}
```

### 连接和重复

```v
fn main() {
    // 连接
    greeting := 'Hello' + ' ' + 'World'
    println(greeting)

    // 重复
    line := '-' * 20
    println(line)  // --------------------
}
```

## 常用方法

### 查找和替换

```v
fn main() {
    s := 'Hello, World!'

    // 包含检查
    println(s.contains('World'))  // true

    // 查找位置
    println(s.index('World'))     // 7
    println(s.index('xyz'))       // -1 (不存在)

    // 替换
    new_s := s.replace('World', 'V')
    println(new_s)  // Hello, V!
}
```

### 分割和连接

```v
fn main() {
    // 分割
    csv := 'apple,banana,orange'
    fruits := csv.split(',')
    println(fruits)  // ['apple', 'banana', 'orange']

    // 连接
    words := ['Hello', 'World']
    sentence := words.join(' ')
    println(sentence)  // Hello World
}
```

### 大小写转换

```v
fn main() {
    s := 'Hello World'

    println(s.to_lower())  // hello world
    println(s.to_upper())  // HELLO WORLD
    println(s.to_title())  // Hello World (首字母大写)
}
```

### 去除空白

```v
fn main() {
    s := '  Hello World  '

    println(s.trim_space())       // 'Hello World'
    println(s.trim_left(' '))     // 'Hello World  '
    println(s.trim_right(' '))    // '  Hello World'
}
```

### 前后缀检查

```v
fn main() {
    s := 'hello.txt'

    println(s.starts_with('hello'))  // true
    println(s.ends_with('.txt'))     // true
}
```

## 字符串插值

```v
fn main() {
    name := 'V语言'
    version := 0.5

    // 基本插值
    println('${name} 版本 ${version}')

    // 格式化数字
    pi := 3.14159
    println('Pi = ${pi:.2}')  // Pi = 3.14

    // 对齐和宽度
    num := 42
    println('编号: ${num:6}')   // 编号:     42
    println('编号: ${num:-6}')  // 编号: 42
}
```

## 实战示例

### 解析CSV行

```v
fn parse_csv_line(line string) []string {
    return line.split(',')
}

fn main() {
    line := 'Alice,25,Engineer'
    fields := parse_csv_line(line)

    println('姓名: ${fields[0]}')
    println('年龄: ${fields[1]}')
    println('职业: ${fields[2]}')
}
```

### 生成报告

```v
fn main() {
    data := [
        ['产品', '销量', '收入'],
        ['A', '100', '5000'],
        ['B', '150', '7500'],
        ['C', '80', '4000'],
    ]

    println('产品报告')
    println('=' * 30)

    for row in data {
        line := row.join(' | ')
        println(line)
    }
}
```

## 小结

- `s.len` 获取长度
- `s.contains()` 检查包含
- `s.split()` 分割字符串
- `s.join()` 连接字符串数组
- `s.replace()` 替换文本
- `s.to_lower()` / `s.to_upper()` 大小写转换
- `s.trim_space()` 去除空白
- `${var:.2}` 格式化插值

接下来学习 [JSON处理](./json.md)！
