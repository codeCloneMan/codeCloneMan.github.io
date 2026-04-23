---
title: strings模块
---

# strings模块

V语言的 `strings` 模块提供了字符串工具函数，包括字符串构建器、查找、替换、分割和大小写转换等功能。

## 导入方式

```v
import strings
```

## 核心类型

### Builder

`strings.Builder` 是高性能的字符串构建器，用于大量字符串拼接场景：

```v
import strings

fn main() {
    mut sb := strings.new_builder(100)
    sb.writeln('第一行')
    sb.writeln('第二行')
    result := sb.str()
    println(result)
}
```

## 构建器操作

### 基本用法

```v
import strings

fn main() {
    // 创建构建器（预分配100字节）
    mut sb := strings.new_builder(100)

    // 写入字符串
    sb.write('Hello')
    sb.write(', ')
    sb.writeln('V!')

    // 写入格式化内容
    for i in 0 .. 5 {
        sb.writeln('项目 ${i}')
    }

    // 获取结果
    result := sb.str()
    println(result)

    // 获取长度
    println('构建器长度: ${sb.len}')
}
```

### 性能对比

```v
import strings

fn main() {
    // 好的做法：使用Builder（高效）
    mut sb := strings.new_builder(10000)
    for i in 0 .. 10000 {
        sb.writeln('${i}')
    }
    result := sb.str()

    // 避免：频繁字符串拼接（低效，每次创建新字符串）
    // mut s := ''
    // for i in 0 .. 10000 {
    //     s += '${i}\n'
    // }
}
```

## 查找与包含

```v
import strings

fn main() {
    s := 'Hello, V Language!'

    // 包含检查
    println(strings.contains(s, 'V'))          // true
    println(strings.contains(s, 'Rust'))       // false

    // 前缀/后缀检查
    println(strings.has_prefix(s, 'Hello'))    // true
    println(strings.has_suffix(s, '!'))        // true

    // 查找位置
    idx := strings.index(s, 'V')
    println('V的位置: ${idx}')  // 7

    // 从右侧查找
    last_idx := strings.last_index(s, 'l')
    println('最后一个l的位置: ${last_idx}')

    // 查找所有匹配位置
    indices := strings.index_all(s, 'l')
    println('所有l的位置: ${indices}')
}
```

## 替换与分割

### 替换

```v
import strings

fn main() {
    s := 'Hello, World! World is great.'

    // 替换第一个匹配
    r1 := strings.replace(s, 'World', 'V', 1)
    println(r1)  // Hello, V! World is great.

    // 替换所有匹配
    r2 := strings.replace_each(s, [
        'World',
        'V',
    ])
    println(r2)  // Hello, V! V is great.
}
```

### 分割

```v
import strings

fn main() {
    s := 'apple,banana,cherry'

    // 按分隔符分割
    parts := s.split(',')
    println(parts)  // ['apple', 'banana', 'cherry']

    // 按行分割
    multiline := 'line1\nline2\nline3'
    lines := multiline.split('\n')
    println(lines)  // ['line1', 'line2', 'line3']

    // 分割为固定数量
    parts2 := s.split_n(',', 2)
    println(parts2)  // ['apple', 'banana,cherry']
}
```

## 大小写与修剪

### 大小写转换

```v
import strings

fn main() {
    s := 'Hello, V!'

    // 转大写
    println(strings.to_upper(s))  // HELLO, V!

    // 转小写
    println(strings.to_lower(s))  // hello, v!

    // 标题格式
    println(strings.title('hello world'))  // Hello World
}
```

### 修剪

```v
import strings

fn main() {
    s := '  Hello, V!  '

    // 去除两端空白
    println(strings.trim(s))           // "Hello, V!"
    println(strings.trim_space(s))     // "Hello, V!"

    // 去除左侧
    println(strings.trim_left(s, ' '))  // "Hello, V!  "

    // 去除右侧
    println(strings.trim_right(s, ' '))  // "  Hello, V!"

    // 去除指定字符
    println(strings.trim('***Hello***', '*'))  // Hello
}
```

## 其他实用函数

```v
import strings

fn main() {
    // 重复字符串
    println(strings.repeat('ab', 3))  // ababab

    // 反转字符串
    println(strings.reverse('Hello'))  // olleH

    // 字符串居中
    println(strings.center('V', 10))  // "    V     "

    // 左对齐/右对齐
    println(strings.align_left('V', 10))   // "V         "
    println(strings.align_right('V', 10))  // "         V"
}
```

## 实用示例：CSV行生成器

```v
import strings

struct CsvWriter {
    mut:
    sb     strings.Builder
    header bool
}

fn new_csv_writer() CsvWriter {
    return CsvWriter{
        sb: strings.new_builder(1024)
        header: true
    }
}

fn (mut cw CsvWriter) write_header(fields []string) {
    for i, field in fields {
        if i > 0 {
            cw.sb.write(',')
        }
        cw.sb.write(field)
    }
    cw.sb.writeln('')
    cw.header = false
}

fn (mut cw CsvWriter) write_row(values []string) {
    for i, val in values {
        if i > 0 {
            cw.sb.write(',')
        }
        // 如果值包含逗号或引号，用双引号包裹
        if val.contains(',') || val.contains('"') {
            escaped := val.replace('"', '""')
            cw.sb.write('"${escaped}"')
        } else {
            cw.sb.write(val)
        }
    }
    cw.sb.writeln('')
}

fn (mut cw CsvWriter) str() string {
    return cw.sb.str()
}

fn main() {
    mut csv := new_csv_writer()
    csv.write_header(['姓名', '年龄', '城市'])
    csv.write_row(['张三', '25', '北京'])
    csv.write_row(['李四', '30', '上海'])
    csv.write_row(['王五', '28', '广州,深圳'])
    print(csv.str())
}
```

## 小结

`strings` 模块提供了丰富的字符串工具：构建器（Builder，高性能拼接）、查找/包含（contains、index、has_prefix、has_suffix）、替换/分割（replace、replace_each、split、split_n）、大小写/修剪（to_upper、to_lower、trim、trim_left、trim_right）、其他（repeat、reverse、align）。对于大量字符串拼接，务必使用Builder而非`+=`操作。
