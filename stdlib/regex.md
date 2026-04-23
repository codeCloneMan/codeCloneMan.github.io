---
title: regex模块
---

# regex模块

V语言的 `regex` 模块提供了正则表达式功能，支持模式匹配、查找、替换和分组捕获等操作。

## 导入方式

```v
import regex
```

## 核心类型

### Regex

`regex.Regex` 是编译后的正则表达式对象：

```v
import regex

fn main() {
    re := regex.regex('a+b') or { panic(err) }
    matched := re.matches('aaab')
    println(matched)  // true
}
```

## 编译与匹配

### 编译正则表达式

```v
import regex

fn main() {
    // 编译正则表达式
    re := regex.regex('\\d+') or { panic(err) }

    // 匹配整个字符串
    println(re.matches('12345'))    // true
    println(re.matches('abc'))      // false

    // 匹配子串
    println(re.match_string('abc123'))  // 匹配 "123"
}
```

### 简便匹配

```v
import regex

fn main() {
    // 直接编译并匹配
    re := regex.regex('Hello, \\w+!') or { panic(err) }
    result := re.match_string('Hello, V!')
    println(result)  // 匹配成功

    // 不匹配
    result2 := re.match_string('Hi, V!')
    println(result2)  // 不匹配
}
```

## 查找与替换

### 查找匹配

```v
import regex

fn main() {
    re := regex.regex('\\d+') or { panic(err) }

    // 查找第一个匹配
    found := re.find('abc123def456')
    println(found)  // 123

    // 查找所有匹配
    all := re.find_all('abc123def456ghi789')
    println(all)  // ['123', '456', '789']
}
```

### 替换

```v
import regex

fn main() {
    re := regex.regex('\\d+') or { panic(err) }

    // 替换第一个匹配
    r1 := re.replace('abc123def456', 'NUM')
    println(r1)  // abcNUMdef456

    // 替换所有匹配
    r2 := re.replace_all('abc123def456', 'NUM')
    println(r2)  // abcNUMdefNUM
}
```

## 分组捕获

```v
import regex

fn main() {
    // 使用括号分组
    re := regex.regex('(\\w+)@(\\w+)\\.(\\w+)') or { panic(err) }

    text := 'user@example.com'
    result := re.match_string(text)
    if result != '' {
        // 获取分组数量
        group_count := re.group_count
        println('分组数: ${group_count}')

        // 获取各分组内容
        for i in 0 .. group_count {
            group := re.group(i)
            println('分组${i}: ${group}')
        }
    }
}
```

## 常用正则模式

```v
import regex

fn main() {
    // 邮箱验证
    email_re := regex.regex('^[\\w.+-]+@[\\w-]+\\.[\\w.]+$') or { panic(err) }
    println(email_re.matches('user@example.com'))  // true
    println(email_re.matches('invalid-email'))      // false

    // 手机号验证（中国大陆）
    phone_re := regex.regex('^1[3-9]\\d{9}$') or { panic(err) }
    println(phone_re.matches('13800138000'))  // true
    println(phone_re.matches('12345678901'))  // false

    // IP地址验证
    ip_re := regex.regex('^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$') or { panic(err) }
    println(ip_re.matches('192.168.1.1'))  // true

    // URL验证
    url_re := regex.regex('^https?://[\\w.-]+(/.*)?$') or { panic(err) }
    println(url_re.matches('https://vlang.io'))  // true
}
```

## 正则语法参考

| 语法 | 说明 | 示例 |
|------|------|------|
| `.` | 任意字符 | `a.b` 匹配 "acb"、"a1b" |
| `*` | 前一个字符0次或多次 | `ab*c` 匹配 "ac"、"abc"、"abbc" |
| `+` | 前一个字符1次或多次 | `a+b` 匹配 "ab"、"aab" |
| `?` | 前一个字符0次或1次 | `colou?r` 匹配 "color"、"colour" |
| `{n}` | 前一个字符恰好n次 | `a{3}` 匹配 "aaa" |
| `{n,m}` | 前一个字符n到m次 | `a{2,4}` 匹配 "aa"、"aaa"、"aaaa" |
| `^` | 行首 | `^Hello` |
| `$` | 行尾 | `end$` |
| `\\d` | 数字 | `\\d+` 匹配 "123" |
| `\\w` | 单词字符 | `\\w+` 匹配 "hello" |
| `\\s` | 空白字符 | `\\s+` 匹配空格 |
| `[abc]` | 字符集 | `[aeiou]` 匹配元音 |
| `(..)` | 分组 | `(ab)+` 匹配 "ab"、"abab" |
| `\\|` | 或 | `cat\\|dog` |

## 实用示例：日志格式校验器

```v
import regex
import os

struct LogEntry {
    timestamp string
    level     string
    message   string
}

fn parse_log_line(line string) !LogEntry {
    // 日志格式: [2026-04-18 10:30:00] [INFO] Application started
    re := regex.regex('\\[(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})\\] \\[(\\w+)\\] (.+)') or {
        return error('正则编译失败')
    }

    result := re.match_string(line)
    if result == '' {
        return error('日志格式不匹配: ${line}')
    }

    return LogEntry{
        timestamp: re.group(1)
        level: re.group(2)
        message: re.group(3)
    }
}

fn main() {
    log_lines := [
        '[2026-04-18 10:30:00] [INFO] Application started',
        '[2026-04-18 10:30:01] [WARN] Config file not found, using defaults',
        '[2026-04-18 10:30:02] [ERROR] Database connection failed',
        'invalid log line',
    ]

    for line in log_lines {
        entry := parse_log_line(line) or {
            println('跳过: ${err}')
            continue
        }
        println('[${entry.level}] ${entry.timestamp} - ${entry.message}')
    }
}
```

## 小结

`regex` 模块提供了正则表达式功能：编译/匹配（regex、matches、match_string）、查找/替换（find、find_all、replace、replace_all）、分组捕获（group、group_count）。V语言的正则模块API简洁，支持常用正则语法。对于简单字符串操作，建议优先使用 `strings` 模块的函数，正则表达式适用于复杂模式匹配场景。
