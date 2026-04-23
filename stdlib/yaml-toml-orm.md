---
title: yaml/toml/orm模块
---

# yaml/toml/orm模块

V语言的 yaml、toml 和 orm 模块分别提供YAML格式处理、TOML格式处理和ORM对象关系映射功能。YAML和TOML是流行的配置文件格式，ORM则提供数据库表与V结构体之间的自动映射。

## yaml模块

yaml模块提供YAML格式的编解码功能。YAML（YAML Ain't Markup Language）是最易读的配置文件格式，广泛用于CI/CD配置（GitHub Actions、GitLab CI）、Kubernetes配置和Docker Compose。

> YAML vs JSON vs TOML：YAML最易读但解析最复杂；JSON最通用但注释支持差；TOML介于两者之间，适合简单配置。V语言三种格式都支持。

### 导入方式

```v
import yaml
```

### 解析YAML

```v
import yaml

fn main() {
    yaml_data := 'name: V Language
version: 0.5.1
features:
  - fast compilation
  - memory safe
  - cross platform
database:
  host: localhost
  port: 5432'

    // 解析为map
    data := yaml.parse(yaml_data) or { panic(err) }
    println(data)
}
```

### YAML与结构体

```v
import yaml

struct Config {
    name    string
    version string
    debug   bool
}

fn main() {
    yaml_str := 'name: MyApp
version: 1.0.0
debug: true'

    // 解析并映射到结构体
    cfg := yaml.decode(Config, yaml_str) or { panic(err) }
    println('名称: ${cfg.name}')
    println('版本: ${cfg.version}')
    println('调试: ${cfg.debug}')
}
```

## toml模块

toml模块提供TOML格式的编解码功能。TOML（Tom's Obvious Minimal Language）是Rust社区推崇的配置格式（Cargo.toml），也被Python（pyproject.toml）和V语言自身（v.mod）采用。TOML的设计目标是"显而易见的最小化配置语言"——比YAML简单，比JSON更易读。

> V语言自身使用TOML：V模块的元数据文件v.mod就是TOML格式，包含模块名称、版本、依赖等信息。

### 导入方式

```v
import toml
```

### 解析TOML

```v
import toml

fn main() {
    toml_data := '[package]
name = "myapp"
version = "1.0.0"

[database]
host = "localhost"
port = 5432
name = "mydb"

[server]
port = 8080
debug = true'

    // 解析TOML
    doc := toml.parse(toml_data) or { panic(err) }

    // 读取值
    name := doc.value('package.name').string() or { '' }
    version := doc.value('package.version').string() or { '' }
    db_host := doc.value('database.host').string() or { '' }
    db_port := doc.value('database.port').int() or { 0 }

    println('包名: ${name}')
    println('版本: ${version}')
    println('数据库: ${db_host}:${db_port}')
}
```

### TOML与结构体

```v
import toml

struct Package {
    name    string
    version string
}

struct Database {
    host string
    port int
    name string
}

struct AppConfig {
    package  Package
    database Database
}

fn main() {
    toml_str := '[package]
name = "myapp"
version = "2.0.0"

[database]
host = "192.168.1.1"
port = 3306
name = "production"'

    cfg := toml.decode(AppConfig, toml_str) or { panic(err) }
    println('包: ${cfg.package.name} v${cfg.package.version}')
    println('数据库: ${cfg.database.host}:${cfg.database.port}/${cfg.database.name}')
}
```

### TOML子模块

toml模块内部结构完整，包含以下子模块：
- toml.ast - 抽象语法树
- toml.checker - 语义检查
- toml.decoder - 解码器
- toml.parser - 解析器
- toml.scanner - 词法扫描
- toml.token - Token定义
- toml.util - 工具函数

## orm模块

orm模块提供V语言内置的ORM（对象关系映射）框架，用V结构体定义数据库表结构，自动生成建表SQL和CRUD操作。V是少数内置ORM的语言之一。

> ORM的优势：用V结构体定义表，编译器会检查类型安全；自动生成SQL减少样板代码；切换数据库只需改连接配置，业务代码不变。

### 导入方式

```v
import orm
```

### 定义模型

```v
import orm

struct User {
    id    int    @[primary; sql: auto_increment]
    name  string
    email string @[sql: unique]
    age   int
}
```

ORM标签说明：
- @[primary] - 主键
- @[sql: auto_increment] - 自增
- @[sql: unique] - 唯一约束
- @[sql: references('table.column')] - 外键引用
- @[sql: default('value')] - 默认值
- @[sql: skip] - 跳过此字段

### CRUD操作

```v
import orm
import db.sqlite

struct User {
    id    int    @[primary; sql: auto_increment]
    name  string
    email string
    age   int
}

fn main() {
    mut db := sqlite.connect('app.db') or { panic(err) }
    defer { db.close() }

    // 建表
    orm.create_table(mut db, User{}) or { panic(err) }

    // 插入
    user := User{id: 0, name: 'Alice', email: 'alice@example.com', age: 30}
    orm.insert(mut db, user) or { panic(err) }

    // 查询所有
    users := orm.select[User](mut db, orm.QueryConfig{}) or { panic(err) }
    for u in users {
        println('${u.id}: ${u.name}')
    }

    // 条件查询
    adults := orm.select[User](mut db, orm.QueryConfig{
        where: 'age >= 18'
    }) or { panic(err) }

    // 更新
    mut alice := adults[0]
    alice.age = 31
    orm.update(mut db, alice) or { panic(err) }

    // 删除
    orm.delete(mut db, alice) or { panic(err) }
}
```

## 实用示例：多格式配置管理器

```v
import toml
import json
import os

struct AppConfig {
    name    string
    version string
    port    int
    debug   bool
}

fn load_config(path string) !AppConfig {
    content := os.read_file(path) or { return err }
    ext := os.ext(path)

    match ext {
        '.toml' { return toml.decode(AppConfig, content) or { return err } }
        '.json' { return json.decode(AppConfig, content) or { return err } }
        else { return error('不支持的配置格式: ${ext}') }
    }
}

fn main() {
    // 创建TOML配置
    os.write_file('app.toml', 'name = "MyApp"
version = "1.0.0"
port = 8080
debug = true') or { panic(err) }

    cfg := load_config('app.toml') or { panic(err) }
    println('应用: ${cfg.name} v${cfg.version}')
    println('端口: ${cfg.port}')
    println('调试: ${cfg.debug}')
}
```

## 小结

yaml模块提供YAML格式编解码，适合CI/CD和K8s配置；toml模块提供TOML格式编解码，V语言自身的v.mod就是TOML格式，内部实现完整（含ast、parser、checker等子模块）；orm模块提供内置ORM框架，用结构体标签定义表结构，自动生成SQL，支持CRUD操作。V语言对配置格式和数据库操作都有原生支持，无需第三方库。
