---
title: net.http模块
---

# net.http模块

V语言的 `net.http` 模块提供了HTTP客户端和服务端功能，支持HTTP请求、响应处理、路由和中间件等。

## 导入方式

```v
import net.http
```

## 核心类型

### Request

`http.Request` 表示HTTP请求：

```v
import net.http

fn main() {
    req := http.Request{
        url: 'https://vlang.io'
        method: .get
    }
    println(req)
}
```

### Response

`http.Response` 表示HTTP响应：

```v
import net.http

fn main() {
    resp := http.get('https://vlang.io') or { panic(err) }
    println('状态码: ${resp.status_code}')
    println('正文长度: ${resp.body.len}')
}
```

## 客户端请求

### GET请求

```v
import net.http

fn main() {
    // 简单GET请求
    resp := http.get('https://httpbin.org/get') or { panic(err) }
    println('状态码: ${resp.status_code}')
    println('正文: ${resp.body}')

    // 带查询参数
    resp2 := http.get('https://httpbin.org/get?name=V&version=0.5.1') or { panic(err) }
    println(resp2.body)
}
```

### POST请求

```v
import net.http

fn main() {
    // POST JSON数据
    resp := http.post('https://httpbin.org/post', 'application/json', '{"name":"V"}') or {
        panic(err)
    }
    println('状态码: ${resp.status_code}')
    println('正文: ${resp.body}')
}
```

### 自定义请求

```v
import net.http

fn main() {
    // 创建自定义请求
    mut req := http.Request{
        url: 'https://httpbin.org/headers'
        method: .get
    }
    req.add_header('User-Agent', 'V-Language/0.5.1')
    req.add_header('X-Custom', 'custom-value')

    resp := req.do() or { panic(err) }
    println('状态码: ${resp.status_code}')
    println('正文: ${resp.body}')
}
```

### 请求方法

```v
import net.http

fn main() {
    url := 'https://httpbin.org'

    // PUT请求
    resp_put := http.put('${url}/put', 'text/plain', 'update data') or { panic(err) }
    println('PUT: ${resp_put.status_code}')

    // DELETE请求
    resp_del := http.delete('${url}/delete') or { panic(err) }
    println('DELETE: ${resp_del.status_code}')

    // PATCH请求
    resp_patch := http.patch('${url}/patch', 'text/plain', 'patch data') or { panic(err) }
    println('PATCH: ${resp_patch.status_code}')
}
```

## 服务端处理

### 基本HTTP服务器

```v
import net.http

fn main() {
    mut app := &http.Server{
        port: 8080
    }
    app.run()
}
```

### 路由处理

```v
import net.http

@[get]
pub fn (mut app App) index() http.Result {
    return app.text('Hello, V!')
}

@[get]
pub fn (mut app App) hello(name string) http.Result {
    return app.text('Hello, ${name}!')
}

@[post]
pub fn (mut app App) create() http.Result {
    return app.text('Created!')
}

struct App {
    http.Server
}

fn main() {
    mut app := &App{}
    app.register_route(index, hello, create)
    app.run()
}
```

## 响应类型

```v
import net.http
import json

struct App {
    http.Server
}

// 文本响应
@[get]
pub fn (mut app App) text_endpoint() http.Result {
    return app.text('纯文本响应')
}

// JSON响应
@[get]
pub fn (mut app App) json_endpoint() http.Result {
    data := {'key': 'value'}
    return app.json(json.encode(data))
}

// HTML响应
@[get]
pub fn (mut app App) html_endpoint() http.Result {
    html := '<h1>Hello, V!</h1>'
    return app.html(html)
}

// 重定向
@[get]
pub fn (mut app App) redirect_endpoint() http.Result {
    return app.redirect('/')
}
```

## 中间件

```v
import net.http
import time

struct App {
    http.Server
}

// 日志中间件
fn log_middleware(req http.Request) bool {
    println('[${time.now().format()}] ${req.method} ${req.url}')
    return true  // 返回true继续处理，false中断
}

@[get]
pub fn (mut app App) index() http.Result {
    return app.text('Hello!')
}

fn main() {
    mut app := &App{}
    app.use(log_middleware)
    app.run()
}
```

## 静态文件服务

```v
import net.http

struct App {
    http.Server
}

fn main() {
    mut app := &App{
        port: 8080
    }
    // 服务静态文件
    app.serve_static('/static', './public')
    app.run()
}
```

## 实用示例：RESTful API服务

```v
import net.http
import json
import time

struct Todo {
    id        int
    title     string
    completed bool
    created   string
}

struct App {
    http.Server
mut:
    todos []Todo
}

@[get]
pub fn (mut app App) list_todos() http.Result {
    return app.json(json.encode(app.todos))
}

@[get]
pub fn (mut app App) get_todo(id int) http.Result {
    for todo in app.todos {
        if todo.id == id {
            return app.json(json.encode(todo))
        }
    }
    return app.status(404).text('Todo not found')
}

@[post]
pub fn (mut app App) create_todo() http.Result {
    title := app.form_value('title')
    if title == '' {
        return app.status(400).text('title is required')
    }
    todo := Todo{
        id: app.todos.len + 1
        title: title
        completed: false
        created: time.now().format()
    }
    app.todos << todo
    return app.status(201).json(json.encode(todo))
}

@[get]
pub fn (mut app App) index() http.Result {
    return app.text('Todo API - 使用 /todos 端点')
}

fn main() {
    mut app := &App{
        port: 8080
    }
    app.todos = [
        Todo{id: 1, title: '学习V语言', completed: false, created: time.now().format()},
        Todo{id: 2, title: '构建Web应用', completed: false, created: time.now().format()},
    ]
    println('RESTful API服务启动在 http://localhost:8080')
    app.run()
}
```

## 小结

`net.http` 模块提供了HTTP通信功能：客户端请求（get、post、put、delete、patch，支持自定义Header）、服务端处理（Server、路由注册、属性标签`@[get]`/`@[post]`）、响应类型（text、json、html、redirect）、中间件（use）、静态文件服务（serve_static）。V语言的HTTP模块支持构建RESTful API服务，API简洁高效。
