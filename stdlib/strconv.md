---
title: strconv模块
---

# strconv模块

V语言的 `strconv` 模块提供了字符串与数值之间的转换功能，是处理用户输入和配置解析的基础工具。

## 导入方式

```v
import strconv
```

## 整数转换

### 字符串转整数

```v
import strconv

fn main() {
    // 字符串转整数
    n := strconv.atoi('42') or { panic(err) }
    println(n)  // 42

    // 字符串转i64
    n64 := strconv.parse_int('123456789', 10) or { panic(err) }
    println(n64)  // 123456789

    // 指定进制解析
    hex_val := strconv.parse_int('ff', 16) or { panic(err) }
    println(hex_val)  // 255

    bin_val := strconv.parse_int('1010', 2) or { panic(err) }
    println(bin_val)  // 10
}
```

### 整数转字符串

```v
import strconv

fn main() {
    // 整数转字符串
    s := strconv.itoa(42)
    println(s)  // "42"

    // i64转字符串
    s64 := strconv.i64_to_str(123456789)
    println(s64)  // "123456789"

    // 指定进制转换
    hex_str := strconv.format_int(255, 16)
    println(hex_str)  // "ff"

    bin_str := strconv.format_int(10, 2)
    println(bin_str)  // "1010"
}
```

## 浮点转换

### 字符串转浮点

```v
import strconv

fn main() {
    // 字符串转f64
    f := strconv.atof('3.14') or { panic(err) }
    println(f)  // 3.14

    // 字符串转f32
    f32_val := strconv.f32_from_str('2.71')
    println(f32_val)  // 2.71

    // 科学计数法
    sci := strconv.atof('1.5e3') or { panic(err) }
    println(sci)  // 1500.0
}
```

### 浮点转字符串

```v
import strconv

fn main() {
    // f64转字符串
    s := strconv.f64_to_str(3.14)
    println(s)  // "3.14"

    // 指定小数位数
    s2 := strconv.f64_to_str_with_dot(3.14159, 2)
    println(s2)  // "3.14"

    // f32转字符串
    s3 := strconv.f32_to_str(2.71)
    println(s3)  // "2.71"
}
```

## 布尔转换

```v
import strconv

fn main() {
    // 字符串转布尔
    b1 := strconv.parse_bool('true') or { panic(err) }
    println(b1)  // true

    b2 := strconv.parse_bool('false') or { panic(err) }
    println(b2)  // false

    // 布尔转字符串
    s1 := strconv.bool_to_str(true)
    println(s1)  // "true"

    s2 := strconv.bool_to_str(false)
    println(s2)  // "false"
}
```

## 通用转换

```v
import strconv

fn main() {
    // 任意类型转字符串（使用V的字符串插值更推荐）
    num := 42
    s := '${num}'
    println(s)  // "42"

    // 字符转整数（Unicode码点）
    code := `A`
    println(code)  // 65

    // 整数转字符
    ch := u8(65)
    println(ch.ascii_str())  // "A"
}
```

## 进制转换

```v
import strconv

fn main() {
    // 十进制转十六进制
    hex := strconv.format_int(255, 16)
    println('255的十六进制: ${hex}')  // ff

    // 十进制转八进制
    oct := strconv.format_int(255, 8)
    println('255的八进制: ${oct}')  // 377

    // 十进制转二进制
    bin := strconv.format_int(255, 2)
    println('255的二进制: ${bin}')  // 11111111

    // 十六进制转十进制
    dec := strconv.parse_int('ff', 16) or { 0 }
    println('0xff的十进制: ${dec}')  // 255
}
```

## 实用示例：配置解析器

```v
import strconv
import os

struct Config {
    port    int
    debug   bool
    timeout f64
    workers int
}

fn parse_config(path string) !Config {
    content := os.read_file(path) or {
        return error('无法读取配置文件: ${err}')
    }
    mut cfg := Config{
        port: 8080
        debug: false
        timeout: 30.0
        workers: 4
    }
    lines := content.split('\n')
    for line in lines {
        line = line.trim_space()
        if line.len == 0 || line.starts_with('#') {
            continue
        }
        parts := line.split('=')
        if parts.len != 2 {
            continue
        }
        key := parts[0].trim_space()
        val := parts[1].trim_space()
        match key {
            'port' { cfg.port = strconv.atoi(val) or { cfg.port } }
            'debug' { cfg.debug = strconv.parse_bool(val) or { cfg.debug } }
            'timeout' { cfg.timeout = strconv.atof(val) or { cfg.timeout } }
            'workers' { cfg.workers = strconv.atoi(val) or { cfg.workers } }
            else {}
        }
    }
    return cfg
}

fn main() {
    // 创建示例配置文件
    os.write_file('app.conf', '# 应用配置
port=3000
debug=true
timeout=60.5
workers=8') or { panic(err) }

    cfg := parse_config('app.conf') or { panic(err) }
    println('端口: ${cfg.port}')
    println('调试: ${cfg.debug}')
    println('超时: ${cfg.timeout}s')
    println('工作线程: ${cfg.workers}')
}
```

## 小结

`strconv` 模块提供了字符串与数值之间的转换功能：整数转换（atoi、itoa、parse_int、format_int）、浮点转换（atof、f64_to_str、f32_from_str）、布尔转换（parse_bool、bool_to_str）、进制转换（format_int支持2-36进制）。在V语言中，简单的类型转换推荐使用字符串插值 `${var}`，复杂解析使用strconv模块。
