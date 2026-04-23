---
title: 时间日期
---

# 时间日期

本章学习V语言中时间日期的处理。

## 获取当前时间

```v
import time

fn main() {
    now := time.now()
    println('当前时间: ${now}')
    println('年: ${now.year}')
    println('月: ${now.month}')
    println('日: ${now.day}')
    println('时: ${now.hour}')
    println('分: ${now.minute}')
    println('秒: ${now.second}')
}
```

## 格式化时间

```v
import time

fn main() {
    now := time.now()

    // 格式化为字符串
    println(now.format('2006-01-02'))           // 2026-04-21
    println(now.format('15:04:05'))             // 14:30:00
    println(now.format('2006-01-02 15:04:05'))  // 2026-04-21 14:30:00
}
```

## 时间戳

```v
import time

fn main() {
    // 当前时间戳（秒）
    now := time.now()
    println('Unix时间戳: ${now.unix}')

    // 时间戳转时间
    t := time.unix(1713682800)
    println(t)
}
```

## 计时

```v
import time

fn main() {
    // 记录开始时间
    start := time.now()

    // 执行一些操作
    mut sum := 0
    for i in 0 .. 1000000 {
        sum += i
    }

    // 计算耗时
    elapsed := time.since(start)
    println('耗时: ${elapsed}')
    println('毫秒: ${elapsed.milliseconds()}')
}
```

## 延时

```v
import time

fn main() {
    println('开始')
    time.sleep(2 * time.second)
    println('2秒后')
}
```

## 实战：日志时间戳

```v
import os
import time

fn log(message string) {
    now := time.now()
    timestamp := now.format('2006-01-02 15:04:05')
    line := '[${timestamp}] ${message}\n'
    os.append_file('app.log', line) or {
        println('日志写入失败')
    }
}

fn main() {
    log('应用启动')
    log('处理请求 #1')
    log('处理请求 #2')
    log('应用关闭')
    println('日志已写入 app.log')
}
```

## 小结

- `time.now()` 获取当前时间
- `time.format()` 格式化时间字符串
- `time.unix()` 时间戳转换
- `time.since()` 计算时间差
- `time.sleep()` 延时

接下来学习 [正则表达式](./regex.md)！
