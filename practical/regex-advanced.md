---
title: 正则表达式
---

# 正则表达式

本章介绍V语言中正则表达式的使用。

## 基本使用

V语言通过 `regex` 模块提供正则表达式支持：

```v
import regex

fn main() {
    // 创建正则表达式
    re := regex.regex_opt(r'\d+') or {
        println('正则表达式错误: ${err}')
        return
    }

    // 检查是否匹配
    println(re.matches('123'))    // true
    println(re.matches('abc'))    // false
    println(re.matches('abc123')) // true
}
```

## 正则表达式语法

V语言支持标准正则表达式语法：

| 语法 | 说明 |
|------|------|
| `.` | 匹配任意字符 |
| `\d` | 匹配数字 |
| `\w` | 匹配单词字符 |
| `\s` | 匹配空白字符 |
| `^` | 匹配行首 |
| `$` | 匹配行尾 |
| `*` | 零次或多次 |
| `+` | 一次或多次 |
| `?` | 零次或一次 |
| `{n}` | 恰好n次 |
| `{n,m}` | n到m次 |
| `[abc]` | 字符集 |
| `[^abc]` | 排除字符集 |
| `(abc)` | 捕获组 |
| `\|` | 或 |

## 匹配与查找

```v
import regex

fn main() {
    re := regex.regex_opt(r'\w+@\w+\.\w+') or { return }

    // 检查是否匹配
    println(re.matches('user@example.com'))  // true
    println(re.matches('not-an-email'))      // false

    // 查找匹配
    str := 'Contact: user@example.com or admin@test.org'
    start, end := re.find(str) or { -1, -1 }
    if start >= 0 {
        println(str[start..end])  // user@example.com
    }
}
```

## 替换

```v
import regex

fn main() {
    re := regex.regex_opt(r'\d+') or { return }

    // 替换匹配内容
    result := re.replace('abc123def456', 'NUM')
    println(result)  // abcNUMdefNUM
}
```

## 捕获组

```v
import regex

fn main() {
    // 使用捕获组提取信息
    re := regex.regex_opt(r'(\w+)@(\w+)\.(\w+)') or { return }

    str := 'user@example.com'
    if re.matches(str) {
        // 获取捕获组
        groups := re.find_all(str)
        println(groups)
    }
}
```

## 实用示例

### 验证邮箱

```v
import regex

fn is_valid_email(email string) bool {
    re := regex.regex_opt(r'^[\w.+-]+@[\w-]+\.[\w.]+$') or { return false }
    return re.matches(email)
}

fn main() {
    println(is_valid_email('user@example.com'))   // true
    println(is_valid_email('invalid-email'))       // false
}
```

### 验证手机号

```v
import regex

fn is_valid_phone(phone string) bool {
    re := regex.regex_opt(r'^1[3-9]\d{9}$') or { return false }
    return re.matches(phone)
}

fn main() {
    println(is_valid_phone('13800138000'))  // true
    println(is_valid_phone('12345678901'))  // false
}
```

### 提取URL中的参数

```v
import regex

fn main() {
    url := 'https://example.com/page?id=42&name=test'
    re := regex.regex_opt(r'[?&](\w+)=([^&]+)') or { return }

    // 查找所有匹配
    mut start := 0
    for {
        s, e := re.find(url[start..]) or { break }
        println(url[start + s..start + e])
        start += e
    }
}
```

### 清理文本

```v
import regex

fn main() {
    text := 'Hello    World   !   '

    // 去除多余空格
    re := regex.regex_opt(r'\s+') or { return }
    cleaned := re.replace(text, ' ')
    println(cleaned.trim_space())  // Hello World !
}
```

## 小结

V语言通过 `regex` 模块提供正则表达式支持：regex_opt创建正则、matches检查匹配、find查找匹配位置、replace替换匹配内容、find_all查找所有匹配。支持标准正则语法，包括捕获组、字符集、量词等。
