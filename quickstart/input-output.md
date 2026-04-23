---
title: 输入输出
---

# 输入输出

本章学习如何与用户交互：读取输入和格式化输出。

## 读取用户输入

V语言通过 `os` 模块获取用户输入：

```v
import os

fn main() {
    print('请输入你的名字: ')
    name := os.input('')
    println('你好, ${name}!')
}
```

运行示例：
```
请输入你的名字: Alice
你好, Alice!
```

### 读取数字输入

```v
import os

fn main() {
    print('请输入第一个数字: ')
    a_str := os.input('')
    a := a_str.int()  // 字符串转整数

    print('请输入第二个数字: ')
    b_str := os.input('')
    b := b_str.int()

    println('${a} + ${b} = ${a + b}')
}
```

## 命令行参数

程序可以接受命令行传入的参数：

```v
import os

fn main() {
    // os.args 是一个字符串数组
    // os.args[0] 是程序名
    // os.args[1] 是第一个参数

    if os.args.len < 2 {
        println('用法: greet <名字>')
        return
    }

    name := os.args[1]
    println('你好, ${name}!')
}
```

运行：
```bash
v run greet.v Alice
# 输出: 你好, Alice!
```

### 多个参数

```v
import os

fn main() {
    if os.args.len < 3 {
        println('用法: calc <数字1> <数字2>')
        return
    }

    a := os.args[1].int()
    b := os.args[2].int()

    println('和: ${a + b}')
    println('差: ${a - b}')
    println('积: ${a * b}')
}
```

## 格式化输出

### 字符串插值

```v
fn main() {
    name := 'V语言'
    version := 0.5

    // 基本插值
    println('语言: ${name}')

    // 数字格式化
    pi := 3.1415926
    println('Pi: ${pi:.2}')     // 保留2位小数: 3.14
    println('Pi: ${pi:.4}')     // 保留4位小数: 3.1416

    // 整数补零
    num := 42
    println('编号: ${num:04}')  // 0042
}
```

### 输出到文件

```v
import os

fn main() {
    content := '这是要写入文件的内容\n第二行'
    os.write_file('output.txt', content) or {
        println('写入失败')
        return
    }
    println('文件写入成功')
}
```

## 读取文件

```v
import os

fn main() {
    // 读取整个文件
    content := os.read_file('output.txt') or {
        println('读取失败')
        return
    }
    println(content)

    // 按行读取
    lines := os.read_lines('output.txt') or {
        println('读取失败')
        return
    }
    for line in lines {
        println('行: ${line}')
    }
}
```

## 实战：简易计算器

```v
import os

fn main() {
    if os.args.len < 4 {
        println('用法: calc <数字1> <运算符> <数字2>')
        println('示例: calc 10 + 5')
        return
    }

    a := os.args[1].int()
    op := os.args[2]
    b := os.args[3].int()

    mut result := 0
    match op {
        '+' { result = a + b }
        '-' { result = a - b }
        '*' { result = a * b }
        '/' { result = a / b }
        else {
            println('不支持的运算符: ${op}')
            return
        }
    }

    println('${a} ${op} ${b} = ${result}')
}
```

运行：
```bash
v run calc.v 10 + 5    # 15
v run calc.v 20 - 8    # 12
v run calc.v 6 '*' 7   # 42 (注意: * 需要引号)
```

## 练习

1. 写一个程序，读取用户输入的两个数字，输出较大的那个
2. 写一个程序，接受命令行参数（文件名），读取并显示文件内容
3. 写一个程序，读取用户输入的字符串，输出其长度

## 小结

- `os.input('')` 读取用户输入
- `os.args` 获取命令行参数数组
- `${变量:.2}` 格式化数字输出
- `os.read_file()` 读取文件，`os.write_file()` 写入文件
- 字符串转数字: `.int()`, `.f64()`

接下来学习 [条件与循环](./conditions-loops.md)！
