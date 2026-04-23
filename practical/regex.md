---
title: 正则表达式
---

# 正则表达式

正则表达式是强大的文本匹配工具。本章学习在V语言中使用正则表达式。

## 基本匹配

```v
import regex

fn main() {
    // 创建正则表达式
    re := regex.regex_opt(r'\d+') or {
        println('正则编译失败')
        return
    }

    // 检查是否匹配
    text := 'abc123def'
    if re.matches_string(text) {
        println('包含数字')
    }
}
```

## 查找匹配

```v
import regex

fn main() {
    re := regex.regex_opt(r'[a-z]+') or { return }

    text := 'Hello World 123'

    // 查找所有匹配
    matches := re.find_all(text)
    for match in matches {
        println('匹配: ${match}')
    }
}
```

## 替换文本

```v
import regex

fn main() {
    re := regex.regex_opt(r'\d+') or { return }

    text := 'Phone: 123-456-7890'
    result := re.replace(text, '***')
    println(result)  // Phone: ***-***-***
}
```

## 常用正则模式

```v
import regex

fn main() {
    // 邮箱验证
    email_re := regex.regex_opt(r'^[\w.-]+@[\w.-]+\.\w+$') or { return }
    println(email_re.matches_string('test@example.com'))  // true

    // 手机号验证（简单示例）
    phone_re := regex.regex_opt(r'^1\d{10}$') or { return }
    println(phone_re.matches_string('13800138000'))  // true
}
```

## 实战：日志解析

```v
import regex
import os

fn parse_log_line(line string) {
    // 匹配 IP 地址
    ip_re := regex.regex_opt(r'\d+\.\d+\.\d+\.\d+') or { return }

    // 匹配时间
    time_re := regex.regex_opt(r'\[([^\]]+)\]') or { return }

    ip_match := ip_re.find(line)
    time_match := time_re.find(line)

    println('IP: ${ip_match}')
    println('时间: ${time_match}')
}

fn main() {
    line := '192.168.1.1 - - [21/Apr/2026:14:30:00] "GET /index.html"'
    parse_log_line(line)
}
```

## 小结

- `regex.regex_opt()` 编译正则表达式
- `re.matches_string()` 检查是否匹配
- `re.find_all()` 查找所有匹配
- `re.replace()` 替换匹配内容

接下来学习 [网络请求](./http-requests.md)！
