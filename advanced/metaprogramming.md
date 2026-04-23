---
title: 元编程
---

# 元编程

元编程（Metaprogramming）允许程序在编译时操作和生成代码。本章介绍V语言的元编程能力。

## $for 编译时遍历

`$for` 可以在编译时遍历结构体的所有字段：

```v
struct User {
    name  string
    age   int
    email string
}

fn print_struct(u User) {
    $for field in User.fields {
        println('${field.name}: ${u.${field}}')
    }
}

fn main() {
    u := User{name: 'Alice', age: 30, email: 'alice@example.com'}
    print_struct(u)
    // name: Alice
    // age: 30
    // email: alice@example.com
}
```

### 字段信息

`$for` 中可以访问字段的元信息：

```v
struct Product {
    name  string
    price f64
    count int
}

fn main() {
    $for field in Product.fields {
        println('字段: ${field.name}, 类型: ${field.typ}')
    }
    // 字段: name, 类型: string
    // 字段: price, 类型: f64
    // 字段: count, 类型: int
}
```

## 编译时反射

V语言提供有限的编译时反射能力：

### 获取类型信息

```v
fn main() {
    x := 42
    println(typeof(x).name)  // int

    s := 'hello'
    println(typeof(s).name)  // string

    arr := [1, 2, 3]
    println(typeof(arr).name)  // []int
}
```

### 类型判断

```v
struct Dog {
    name string
}

struct Cat {
    name string
}

type Animal = Dog | Cat

fn describe(a Animal) string {
    // 使用is进行类型判断
    if a is Dog {
        d := a as Dog
        return '狗: ${d.name}'
    }
    c := a as Cat
    return '猫: ${c.name}'
}

fn main() {
    a := Animal(Dog{'旺财'})
    println(describe(a))  // 狗: 旺财
}
```

## 编译时字符串处理

### $env 环境变量

```v
fn main() {
    // 在编译时读取环境变量
    version := $env('V_VERSION')
    println('V版本: ${version}')
}
```

### $embed 嵌入文件

```v
fn main() {
    // 在编译时嵌入文件内容
    config := $embed('config.txt')
    println(config)
}
```

## 代码生成模式

V语言可以通过编译时特性实现代码生成：

### 通用序列化

```v
import json

fn serialize_struct<T>(obj T) string {
    return json.encode(obj)
}

struct User {
    name string
    age  int
}

struct Product {
    name  string
    price f64
}

fn main() {
    u := User{name: 'Alice', age: 30}
    println(serialize_struct(u))

    p := Product{name: '苹果', price: 5.5}
    println(serialize_struct(p))
}
```

### 通用验证器

```v
struct Validator {
    mut:
    errors []string
}

fn (mut v Validator) validate_struct<T>(obj T) bool {
    v.errors = []
    $for field in T.fields {
        val := obj.${field}
        $if field.typ is string {
            if val == '' {
                v.errors << '${field.name} 不能为空'
            }
        }
    }
    return v.errors.len == 0
}

struct User {
    name string
    age  int
}

fn main() {
    mut v := Validator{}
    u := User{name: '', age: 25}
    if v.validate_struct(u) {
        println('验证通过')
    } else {
        println('验证失败:')
        for err in v.errors {
            println('  ${err}')
        }
    }
}
```

## AST 操作

V编译器提供了AST（抽象语法树）访问能力，可以用于：

- 代码格式化（`v fmt`）
- 代码静态分析（`v vet`）
- 自定义lint规则

```bash
# 代码格式化
v fmt main.v

# 代码静态检查
v vet main.v
```

## V编译器插件

V编译器支持通过AST进行代码转换：

```bash
# 使用v fmt格式化代码
v fmt -w main.v  # 原地修改

# 使用v vet检查代码
v vet main.v
```

## 实用示例：ORM风格查询

```v
struct Query<T> {
    table string
    where_expr string
}

fn new_query<T>() Query<T> {
    return Query<T>{table: typeof<T>().name}
}

fn (q Query<T>) where(expr string) Query<T> {
    return Query<T>{table: q.table, where_expr: expr}
}

fn (q Query<T>) sql() string {
    mut s := 'SELECT * FROM ${q.table}'
    if q.where_expr != '' {
        s += ' WHERE ${q.where_expr}'
    }
    return s
}

struct User {
    name string
    age  int
}

fn main() {
    q := new_query<User>().where('age > 18')
    println(q.sql())  // SELECT * FROM User WHERE age > 18
}
```

## 元编程注意事项

1. **V的元编程仍在发展中**：某些高级特性可能尚未稳定
2. **优先使用泛型**：能用泛型解决的不要用元编程
3. **注意编译时间**：复杂的编译时计算会增加编译时间
4. **保持可读性**：元编程代码应添加充分注释

## 小结

V语言的元编程能力包括：`$for` 编译时遍历结构体字段、`typeof` 获取类型信息、`is`/`as` 类型判断和转换、`$env`/`$embed` 编译时字符串处理、泛型代码生成。V的元编程仍在持续发展中，目前支持基本的编译时反射和代码生成模式。
