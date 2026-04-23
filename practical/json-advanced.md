---
title: JSON处理
---

# JSON处理

本章介绍V语言中JSON的序列化和反序列化。

## JSON序列化

使用 `json.encode()` 将结构体转换为JSON字符串：

```v
import json

struct User {
    name  string
    age   int
    email string
}

fn main() {
    u := User{name: 'Alice', age: 30, email: 'alice@example.com'}
    s := json.encode(u)
    println(s)  // {"name":"Alice","age":30,"email":"alice@example.com"}
}
```

## JSON反序列化

使用 `json.decode()` 将JSON字符串转换为结构体：

```v
import json

struct User {
    name  string
    age   int
    email string
}

fn main() {
    s := '{"name":"Bob","age":25,"email":"bob@example.com"}'
    u := json.decode(User, s) or {
        println('解析失败: ${err}')
        return
    }
    println(u.name)   // Bob
    println(u.age)    // 25
    println(u.email)  // bob@example.com
}
```

## JSON标签

使用结构体属性控制JSON字段名和行为：

```v
import json

struct User {
    name  string @[json: name]
    age   int    @[json: age]
    email string @[json: email, omitempty]
}

fn main() {
    u := User{name: 'Alice', age: 30, email: ''}
    s := json.encode(u)
    println(s)  // omitempty: 空字符串email字段可能被省略
}
```

### 常用JSON标签

| 标签 | 说明 |
|------|------|
| `@[json: name]` | 指定JSON字段名 |
| `@[json: omitempty]` | 空值时省略该字段 |
| `@[json: -]` | 忽略该字段 |

## 嵌套JSON

```v
import json

struct Address {
    city    string
    country string
}

struct Person {
    name    string
    age     int
    address Address
}

fn main() {
    p := Person{
        name: 'Alice'
        age: 30
        address: Address{city: '北京', country: '中国'}
    }

    s := json.encode(p)
    println(s)
    // {"name":"Alice","age":30,"address":{"city":"北京","country":"中国"}}

    // 反序列化嵌套JSON
    p2 := json.decode(Person, s) or { return }
    println(p2.address.city)  // 北京
}
```

## JSON数组

```v
import json

struct Item {
    name  string
    price f64
}

fn main() {
    items := [
        Item{'苹果', 5.5},
        Item{'香蕉', 3.2},
        Item{'橙子', 4.8},
    ]

    s := json.encode(items)
    println(s)
    // [{"name":"苹果","price":5.5},{"name":"香蕉","price":3.2},{"name":"橙子","price":4.8}]

    // 反序列化JSON数组
    items2 := json.decode([]Item, s) or { return }
    for item in items2 {
        println('${item.name}: ${item.price}')
    }
}
```

## JSON映射

```v
import json

fn main() {
    // 编码映射
    m := {
        'name':  'V'
        'type':  'language'
    }
    s := json.encode(m)
    println(s)  // {"name":"V","type":"language"}

    // 解码为映射
    m2 := json.decode(map[string]string, s) or { return }
    println(m2['name'])  // V
}
```

## 处理任意JSON

```v
import json

fn main() {
    s := '{"name":"V","features":["fast","simple","safe"],"version":0.4}'

    // 解码为any类型
    data := json.decode(json.Any, s) or { return }

    // 访问字段
    println(data)
}
```

## 实用示例：配置文件

```v
import json
import os

struct Config {
    host    string
    port    int
    debug   bool
    version string
}

fn load_config(path string) !Config {
    content := os.read_file(path) or {
        return error('无法读取配置文件: ${err}')
    }
    config := json.decode(Config, content) or {
        return error('配置文件格式错误: ${err}')
    }
    return config
}

fn save_config(config Config, path string) ! {
    content := json.encode_pretty(config)
    os.write_file(path, content) or {
        return error('无法写入配置文件: ${err}')
    }
}

fn main() {
    config := Config{host: 'localhost', port: 8080, debug: true, version: '1.0'}

    // 保存配置（格式化输出）
    content := json.encode_pretty(config)
    println(content)
    // {
    //   "host": "localhost",
    //   "port": 8080,
    //   "debug": true,
    //   "version": "1.0"
    // }
}
```

## 小结

V语言的JSON处理通过 `encoding.json` 模块提供：json.encode序列化、json.decode反序列化、json.encode_pretty格式化输出、结构体标签控制字段映射。支持嵌套结构体、数组、映射的JSON编解码。
