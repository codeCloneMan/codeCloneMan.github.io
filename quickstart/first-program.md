---
title: 第一个实用程序
---

# 第一个实用程序

恭喜！你已经学完了V语言的基础知识。现在让我们综合运用所学，写一个实用的命令行工具。

## 目标：文件内容统计工具

我们将创建一个程序，可以统计指定文件的：
- 行数
- 单词数
- 字符数

## 完整代码

```v
import os

fn main() {
    // 检查参数
    if os.args.len < 2 {
        println('用法: wc <文件路径>')
        println('示例: wc story.txt')
        return
    }

    filename := os.args[1]

    // 读取文件
    content := os.read_file(filename) or {
        println('错误: 无法读取文件 "${filename}"')
        println('原因: ${err}')
        return
    }

    // 统计
    lines := content.split('\n')
    words := content.split(' ')
    chars := content.len

    // 输出结果
    println('文件: ${filename}')
    println('===================')
    println('行数:  ${lines.len}')
    println('单词数: ${words.len}')
    println('字符数: ${chars}')
}
```

## 代码解析

### 1. 参数检查

```v
if os.args.len < 2 {
    println('用法: wc <文件路径>')
    return
}
```

检查用户是否提供了文件路径，如果没有就显示用法提示。

### 2. 读取文件

```v
content := os.read_file(filename) or {
    println('错误: 无法读取文件')
    return
}
```

`or` 块处理可能的错误（如文件不存在）。

### 3. 统计逻辑

```v
lines := content.split('\n')  // 按换行分割得到行
words := content.split(' ')    // 按空格分割得到单词
chars := content.len           // 字符串长度即字符数
```

### 4. 输出结果

使用字符串插值格式化输出统计结果。

## 运行程序

```bash
# 编译
v wc.v

# 运行
./wc hello.v
```

输出示例：
```
文件: hello.v
===================
行数:  3
单词数: 6
字符数: 45
```

## 扩展功能

### 支持多个文件

```v
import os

fn count_file(filename string) {
    content := os.read_file(filename) or {
        println('错误: ${err}')
        return
    }

    lines := content.split('\n').len
    words := content.split(' ').len
    chars := content.len

    println('${lines}\t${words}\t${chars}\t${filename}')
}

fn main() {
    if os.args.len < 2 {
        println('用法: wc <文件1> [文件2] ...')
        return
    }

    println('行数\t单词\t字符\t文件名')
    println('----\t----\t----\t------')

    for i := 1; i < os.args.len; i++ {
        count_file(os.args[i])
    }
}
```

## 你还能做什么？

现在你已经能写实用程序了，可以尝试：

1. **文件查找工具** - 在目录中查找包含特定文字的文件
2. **批量重命名** - 按规则批量重命名文件
3. **日志过滤器** - 从日志文件中提取特定日期的记录
4. **文本替换工具** - 批量替换文件中的文字

## 下一步

- 学习 [核心语法](../basics/syntax.md) 深入理解V语言
- 学习 [实用技能](../practical/file-io.md) 掌握更多实用操作
- 查看 [项目实战](../projects/cli-tools.md) 跟着完整项目练习

你已经迈出了第一步，继续加油！
