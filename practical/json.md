---
title: JSON处理
---

# JSON处理

JSON是最常用的数据交换格式。本章学习在V语言中解析和生成JSON。

## 解析JSON

### 解析为结构体

```v
import json

struct User {
    name   string
    age    int
    email  string
    active bool
}

fn main() {
    data := '{
        "name": "Alice",
        "age": 25,
        "email": "alice@example.com",
        "active": true
    }'

    user := json.decode(User, data) or {
        println('解析失败: ${err}')
        return
    }

    println('姓名: ${user.name}')
    println('年龄: ${user.age}')
}
```

### 解析未知结构

```v
import json

fn main() {
    data := '{
        "name": "Bob",
        "scores": [85, 90, 78],
        "meta": {"level": 5}
    }'

    // 解析为通用map
    raw := json.decode(map[string]json.Any, data) or {
        println('解析失败')
        return
    }

    println(raw['name'])
}
```

## 生成JSON

```v
import json

struct Product {
    id    int
    name  string
    price f64
}

fn main() {
    product := Product{
        id: 1
        name: '笔记本电脑'
        price: 5999.99
    }

    // 编码为JSON字符串
    json_str := json.encode(product)
    println(json_str)
    // {"id":1,"name":"笔记本电脑","price":5999.99}
}
```

## 美化输出

```v
import json

struct Config {
    app_name string
    version  string
    debug    bool
}

fn main() {
    config := Config{
        app_name: 'MyApp'
        version: '1.0.0'
        debug: false
    }

    // 格式化输出
    json_str := json.encode_pretty(config)
    println(json_str)
}
```

输出：
```json
{
  "app_name": "MyApp",
  "version": "1.0.0",
  "debug": false
}
```

## 实战：配置文件读写

```v
import os
import json

struct Config {
    database_url string
    port         int
    debug        bool
}

fn load_config(path string) Config {
    content := os.read_file(path) or {
        println('使用默认配置')
        return Config{
            database_url: 'localhost:5432'
            port: 8080
            debug: false
        }
    }

    config := json.decode(Config, content) or {
        println('配置解析失败，使用默认配置')
        return Config{
            database_url: 'localhost:5432'
            port: 8080
            debug: false
        }
    }

    return config
}

fn save_config(path string, config Config) {
    json_str := json.encode_pretty(config)
    os.write_file(path, json_str) or {
        println('保存配置失败')
        return
    }
}

fn main() {
    config := load_config('config.json')
    println('数据库: ${config.database_url}')
    println('端口: ${config.port}')
    println('调试模式: ${config.debug}')
}
```

## 实战：JSON日志分析

```v
import os
import json
import time

struct LogEntry {
    timestamp string
    level     string
    message   string
}

fn analyze_logs(path string) {
    lines := os.read_lines(path) or {
        println('无法读取日志文件')
        return
    }

    mut error_count := 0
    mut warn_count := 0

    for line in lines {
        entry := json.decode(LogEntry, line) or { continue }

        match entry.level {
            'ERROR' { error_count++ }
            'WARN'  { warn_count++ }
            else {}
        }
    }

    println('日志分析结果:')
    println('错误数: ${error_count}')
    println('警告数: ${warn_count}')
}

fn main() {
    analyze_logs('app.log')
}
```

## 小结

- `json.decode(Type, json_str)` 解析JSON为结构体
- `json.encode(obj)` 编码为JSON字符串
- `json.encode_pretty(obj)` 格式化编码
- 结构体字段名自动映射JSON键

接下来学习 [错误处理](./error-handling.md)！
