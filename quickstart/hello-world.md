---
title: Hello World
---

# Hello World

按照编程界的传统，第一个程序从输出 "Hello, World!" 开始。

## 第一个V程序

创建文件 `hello.v`：

```v
fn main() {
    println('Hello, World!')
}
```

运行程序：

```bash
v run hello.v
```

输出：

```
Hello, World!
```

## 代码解析

```v
fn main() {
    println('Hello, World!')
}
```

- `fn` - 定义函数的关键字（function的缩写）
- `main` - 程序入口函数，每个V程序都必须有
- `println` - 输出字符串并换行
- `'Hello, World!'` - 字符串示例；V 社区更常用单引号，双引号在当前版本中也可用于字符串

## 尝试修改

试着修改程序，输出不同的内容：

```v
fn main() {
    println('你好，V语言！')
    println('我正在学习编程')
}
```

## 打印与输出

V语言提供三种输出方式：

```v
fn main() {
    // println - 输出并换行
    println('第一行')
    println('第二行')

    // print - 输出不换行
    print('Hello ')
    print('World')
    println('') // 手动换行

    // eprintln - 输出到标准错误
    eprintln('这是一条错误信息')
}
```

## 字符串插值

在字符串中嵌入变量或表达式：

```v
fn main() {
    name := 'V语言'
    version := 0.5

    // 使用 ${} 插入变量
    println('语言: ${name}')
    println('版本: ${version}')

    // 也可以插入表达式
    a := 10
    b := 20
    println('${a} + ${b} = ${a + b}')
}
```

输出：

```
语言: V语言
版本: 0.5
10 + 20 = 30
```

## 注释

注释是写给开发者看的说明，编译器会忽略：

```v
fn main() {
    // 这是单行注释

    /*
       这是多行注释
       可以写很多行
    */

    println('Hello') // 行尾注释也可以
}
```

## 练习

1. 修改Hello World程序，输出你的名字
2. 使用字符串插值，输出 "今天是2026年4月21日"（使用固定值即可）
3. 尝试同时输出多行文本

## 小结

- V程序入口是 `main` 函数
- `println` 输出并换行，`print` 输出不换行
- 字符串通常写作单引号 `'...'`；双引号在当前版本中也可用于字符串
- `${变量}` 可以在字符串中插入变量值
- `//` 是单行注释，`/* */` 是多行注释

接下来学习 [变量与数据类型](./variables-types.md)！
