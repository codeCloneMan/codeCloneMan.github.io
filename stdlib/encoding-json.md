---
title: encoding.json模块
---

# encoding.json模块

V语言的 `encoding.json` 模块（通常使用 `import json` 导入）提供了JSON编解码功能，支持结构体与JSON之间的自动序列化和反序列化。

> **新手提示**：JSON（JavaScript Object Notation）是一种轻量级的数据交换格式，广泛用于Web API和配置文件。序列化是将V语言的数据结构转换为JSON字符串的过程，反序列化是将JSON字符串转换回V语言数据结构的过程。这个模块让你可以轻松地读取和保存JSON格式的数据。

## 导入方式

```v
import json
```

## 核心类型

### Any

`json.Any` 是JSON值的动态类型，可以表示任意JSON值：

```v
import json

fn main() {
    // 解析为Any类型
    any_val := json.decode(json.Any, '{"name":"V","version":0.5}') or { panic(err) }
    println(any_val)
}
```

## 序列化

### 基本序列化

```v
import json

struct User {
    name    string
    age     int
    active  bool
}

fn main() {
    user := User{
        name: 'Alice'
        age: 30
        active: true
    }

    // 序列化为JSON字符串
    s := json.encode(user)
    println(s)  // {"name":"Alice","age":30,"active":true}
}
```

### 格式化输出

```v
import json

struct Config {
    host    string
    port    int
    debug   bool
}

fn main() {
    cfg := Config{
        host: 'localhost'
        port: 8080
        debug: true
    }

    // 紧凑格式
    compact := json.encode(cfg)
    println(compact)

    // 美化格式（带缩进）
    pretty := json.encode_pretty(cfg)
    println(pretty)
    // {
    //   "host": "localhost",
    //   "port": 8080,
    //   "debug": true
    // }
}
```

## 反序列化

### 基本反序列化

```v
import json

struct User {
    name   string
    age    int
    active bool
}

fn main() {
    data := '{"name":"Bob","age":25,"active":false}'

    // 反序列化为结构体
    user := json.decode(User, data) or { panic(err) }
    println('姓名: ${user.name}')
    println('年龄: ${user.age}')
    println('活跃: ${user.active}')
}
```

### 嵌套结构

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
    data := '{"name":"Charlie","age":35,"address":{"city":"Beijing","country":"China"}}'

    person := json.decode(Person, data) or { panic(err) }
    println('姓名: ${person.name}')
    println('城市: ${person.address.city}')
    println('国家: ${person.address.country}')

    // 序列化回来
    s := json.encode_pretty(person)
    println(s)
}
```

### 数组反序列化

```v
import json

struct Item {
    id    int
    name  string
    price f64
}

fn main() {
    data := '[{"id":1,"name":"Apple","price":3.5},{"id":2,"name":"Banana","price":2.8}]'

    items := json.decode([]Item, data) or { panic(err) }
    for item in items {
        println('${item.id}: ${item.name} - ¥${item.price}')
    }
}
```

## 标签控制

### 字段名映射

```v
import json

struct ApiUser {
    name     string @[json: username]
    age      int    @[json: user_age]
    email    string
}

fn main() {
    data := '{"username":"Dave","user_age":28,"email":"dave@example.com"}'

    user := json.decode(ApiUser, data) or { panic(err) }
    println('姓名: ${user.name}')
    println('年龄: ${user.age}')

    // 序列化时使用JSON标签名
    s := json.encode(user)
    println(s)  // {"username":"Dave","user_age":28,"email":"dave@example.com"}
}
```

### omitempty

```v
import json

struct OptionalFields {
    name    string
    email   string @[json: omitempty]
    phone   string @[json: omitempty]
}

fn main() {
    // email和phone为空时，序列化结果中不包含这些字段
    user1 := OptionalFields{
        name: 'Eve'
    }
    println(json.encode(user1))  // {"name":"Eve"}

    user2 := OptionalFields{
        name: 'Eve'
        email: 'eve@example.com'
        phone: '1234567890'
    }
    println(json.encode(user2))  // {"name":"Eve","email":"eve@example.com","phone":"1234567890"}
}
```

### 跳过字段

```v
import json

struct SafeUser {
    name     string
    password string @[json: -]  // 序列化时跳过此字段
}

fn main() {
    user := SafeUser{
        name: 'Frank'
        password: 'secret123'
    }
    s := json.encode(user)
    println(s)  // {"name":"Frank"}  — password被跳过
}
```

## Option和Result类型

```v
import json

struct Product {
    id          int
    name        string
    description string
    price       f64
}

fn main() {
    // 解析可能失败
    result := json.decode(Product, 'invalid json')
    if result != none {
        product := result
        println(product.name)
    } else {
        println('JSON解析失败')
    }

    // 使用or块处理
    product := json.decode(Product, '{"id":1,"name":"Widget","description":"A widget","price":9.99}') or {
        println('解析错误: ${err}')
        return
    }
    println('产品: ${product.name} - ¥${product.price}')
}
```

## 实用示例：配置文件读写

```v
import json
import os

struct AppConfig {
    app_name string
    version  string
    port     int
    debug    bool
    database struct {
        host     string
        port     int
        name     string
        user     string
        password string @[json: -]
    }
}

fn load_config(path string) !AppConfig {
    content := os.read_file(path) or {
        return error('无法读取配置文件: ${err}')
    }
    cfg := json.decode(AppConfig, content) or {
        return error('配置文件格式错误: ${err}')
    }
    return cfg
}

fn save_config(cfg AppConfig, path string) ! {
    content := json.encode_pretty(cfg)
    os.write_file(path, content) or {
        return error('无法写入配置文件: ${err}')
    }
}

fn main() {
    cfg := AppConfig{
        app_name: 'MyApp'
        version: '1.0.0'
        port: 3000
        debug: true
    }
    cfg.database.host = 'localhost'
    cfg.database.port = 5432
    cfg.database.name = 'mydb'
    cfg.database.user = 'admin'
    cfg.database.password = 'secret'

    // 保存配置
    save_config(cfg, 'config.json') or { panic(err) }

    // 读取配置
    loaded := load_config('config.json') or { panic(err) }
    println('应用: ${loaded.app_name}')
    println('端口: ${loaded.port}')
    println('数据库: ${loaded.database.host}:${loaded.database.port}')
}
```

## 小结

`encoding.json` 模块（`import json`）提供了JSON编解码功能：序列化（`encode`、`encode_pretty`）、反序列化（`decode(Type, string)`）、标签控制（`@[json: name]`字段名映射、`@[json: omitempty]`空值省略、`@[json: -]`跳过字段）、嵌套结构和数组支持。V语言的JSON模块通过结构体属性实现灵活的序列化控制，API简洁高效。
