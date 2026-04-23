---
title: db模块（数据库）
---

# db模块（数据库）

V语言的 `db` 模块族提供了关系型数据库和Redis的客户端接口，包括PostgreSQL（`db.pg`）、MySQL（`db.mysql`）、SQLite（`db.sqlite`）和Redis（`db.redis`）。配合 `orm` 模块，V语言还提供了内置的ORM（对象关系映射）框架，可以用V结构体直接操作数据库表，无需手写SQL。

> **V语言数据库特色**：V是少数内置ORM的语言之一。ORM模块让你用V结构体定义表结构，自动生成建表SQL和CRUD操作，大幅减少样板代码。同时，你也可以直接使用原始SQL查询，灵活度很高。

## 导入方式

```v
import db.pg        // PostgreSQL
import db.mysql     // MySQL
import db.sqlite    // SQLite
import db.redis     // Redis
import orm          // ORM框架
```

## db.sqlite

SQLite是最简单的嵌入式数据库，无需安装数据库服务，数据库就是一个文件。适合桌面应用、小型Web服务、测试和原型开发。

### 连接与基本操作

```v
import db.sqlite

fn main() {
    // 打开（或创建）SQLite数据库
    mut db := sqlite.connect('myapp.db') or { panic(err) }
    defer { db.close() }

    // 创建表
    db.exec('CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        email TEXT
    )') or { panic(err) }

    // 插入数据
    db.exec("INSERT INTO users (name, age, email) VALUES ('Alice', 30, 'alice@example.com')") or { panic(err) }
    db.exec("INSERT INTO users (name, age, email) VALUES ('Bob', 25, 'bob@example.com')") or { panic(err) }

    // 查询数据
    res := db.exec('SELECT * FROM users') or { panic(err) }
    for row in res {
        println(row)
    }
}
```

### 参数化查询（防SQL注入）

```v
import db.sqlite

fn main() {
    mut db := sqlite.connect('myapp.db') or { panic(err) }
    defer { db.close() }

    // 使用参数化查询（?占位符）
    db.exec('INSERT INTO users (name, age, email) VALUES (?, ?, ?)',
        'Charlie', 28, 'charlie@example.com') or { panic(err) }

    // 查询
    name_to_find := 'Alice'
    res := db.exec('SELECT * FROM users WHERE name = ?', name_to_find) or { panic(err) }
    for row in res {
        println(row)
    }
}
```

> **安全提示**：永远不要用字符串拼接构造SQL语句（如 `"SELECT * FROM users WHERE name = '${name}'"`），这会导致SQL注入漏洞。始终使用参数化查询。

## db.pg

PostgreSQL是最强大的开源关系型数据库，支持JSON、全文搜索、GIS等高级特性：

```v
import db.pg

fn main() {
    // 连接PostgreSQL
    mut db := pg.connect(pg.Config{
        host:     'localhost'
        port:     5432
        user:     'postgres'
        password: 'password'
        dbname:   'myapp'
    }) or { panic(err) }
    defer { db.close() }

    // 查询
    res := db.exec('SELECT version()') or { panic(err) }
    println(res)

    // 参数化查询
    res2 := db.exec('SELECT * FROM users WHERE age > $1', 25) or { panic(err) }
    for row in res2 {
        println(row)
    }
}
```

> **注意**：PostgreSQL使用 `$1, $2, $3...` 作为参数占位符，与SQLite的 `?` 不同。

## db.mysql

MySQL是最流行的开源关系型数据库，广泛用于Web应用：

```v
import db.mysql

fn main() {
    // 连接MySQL
    mut db := mysql.connect(mysql.Config{
        host:     'localhost'
        port:     3306
        user:     'root'
        password: 'password'
        dbname:   'myapp'
    }) or { panic(err) }
    defer { db.close() }

    // 查询
    res := db.exec('SELECT * FROM users') or { panic(err) }
    for row in res {
        println(row)
    }
}
```

## db.redis

Redis是最流行的内存键值数据库，常用于缓存、会话存储和消息队列：

```v
import db.redis

fn main() {
    // 连接Redis
    mut r := redis.connect('localhost:6379') or { panic(err) }
    defer { r.close() }

    // 设置键值
    r.set('name', 'V Language') or { panic(err) }
    r.set('count', '42') or { panic(err) }

    // 获取值
    name := r.get('name') or { panic(err) }
    println('名称: ${name}')

    // 检查键是否存在
    exists := r.exists('name')
    println('存在: ${exists}')

    // 设置过期时间（秒）
    r.set_with_ttl('session', 'abc123', 3600) or { panic(err) }

    // 删除键
    r.del('count') or { panic(err) }
}
```

## ORM模块

V语言的ORM模块让你用结构体定义数据库表，自动生成SQL：

### 定义模型

```v
import orm
import db.sqlite

// @[table: 'users'] 指定表名（默认使用结构体名的小写）
struct User {
    id    int    @[primary; sql: auto_increment]
    name  string
    age   int
    email string @[sql: unique]
}

fn main() {
    mut db := sqlite.connect('myapp.db') or { panic(err) }
    defer { db.close() }

    // 自动创建表（根据结构体定义）
    orm.create_table(mut db, User{}) or { panic(err) }

    // 插入记录
    user := User{
        name: 'Alice'
        age: 30
        email: 'alice@example.com'
    }
    orm.insert(mut db, user) or { panic(err) }

    // 查询所有记录
    users := orm.select[User](mut db, orm.QueryConfig{}) or { panic(err) }
    for u in users {
        println('${u.id}: ${u.name} (${u.age})')
    }

    // 条件查询
    young_users := orm.select[User](mut db, orm.QueryConfig{
        where: 'age < 30'
    }) or { panic(err) }
    println('30岁以下: ${young_users.len}人')
}
```

### ORM标签

```v
struct Article {
    id         int    @[primary; sql: auto_increment]
    title      string
    content    string
    author_id  int    @[sql: references('users.id')]  // 外键
    created_at string @[sql: default('NOW()')]
    updated_at string
}
```

ORM标签说明：
- `@[primary]`：主键
- `@[sql: auto_increment]`：自增
- `@[sql: unique]`：唯一约束
- `@[sql: references('table.column')]`：外键引用
- `@[sql: default('value')]`：默认值
- `@[sql: skip]`：跳过此字段（不映射到数据库）

## 实用示例：用户管理系统

```v
import db.sqlite
import json

struct User {
    id    int    @[primary; sql: auto_increment]
    name  string
    age   int
    email string @[sql: unique]
}

fn main() {
    mut db := sqlite.connect('users.db') or { panic(err) }
    defer { db.close() }

    // 建表
    db.exec('CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        email TEXT UNIQUE
    )') or { panic(err) }

    // 插入用户
    users := [
        User{id: 0, name: '张三', age: 25, email: 'zhang@example.com'},
        User{id: 0, name: '李四', age: 30, email: 'li@example.com'},
        User{id: 0, name: '王五', age: 28, email: 'wang@example.com'},
    ]
    for user in users {
        db.exec('INSERT OR IGNORE INTO users (name, age, email) VALUES (?, ?, ?)',
            user.name, user.age, user.email) or { println('插入失败: ${err}') }
    }

    // 查询所有用户
    res := db.exec('SELECT id, name, age, email FROM users ORDER BY age') or { panic(err) }
    println('用户列表:')
    for row in res {
        println('  ${row}')
    }

    // 统计
    count_res := db.exec('SELECT COUNT(*) as cnt FROM users') or { panic(err) }
    println('总用户数: ${count_res}')
}
```

## 小结

V语言的数据库模块提供了完整的数据库支持：SQLite（嵌入式，零配置，适合小型应用和测试）、PostgreSQL（功能最强大的开源数据库，支持JSON/GIS等高级特性）、MySQL（最流行的Web数据库）、Redis（内存键值数据库，用于缓存和会话）。ORM模块提供内置的对象关系映射，用结构体标签定义表结构，自动生成SQL。始终使用参数化查询防止SQL注入。
