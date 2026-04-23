---
title: Web开发
---

# Web开发

> **注意**：根据 GitHub 上 V 官方最新文档，`v new --web` 当前使用的是 **veb 模板**。这说明对新项目来说，`veb` 已是更贴近官方推荐路径的 Web 框架。本章保留部分 `vweb` 示例，主要用于理解既有资料；实际使用时请优先参考 `veb` 与官方文档。

V 语言当前的官方 Web 项目模板基于 `veb`。本章先借助较易理解的 `vweb` 风格示例介绍基础概念，并建议你在实际项目中同步了解 `veb`。

## vweb / veb 概览

`vweb`/`veb` 是 V 语言生态中的内置 Web 框架方案。若你是新建项目，建议优先查看 `veb`；若你在阅读旧示例或维护历史项目，仍可能看到 `vweb`。

```v
import vweb

struct App {
    vweb.Context
}

fn main() {
    mut app := App{}
    vweb.run(&mut app, 8080)
}

pub fn (app &App) index() vweb.Result {
    return app.text('Hello, Vweb!')
}
```

运行：

```bash
v run main.v
```

访问 `http://localhost:8080/` 将显示 "Hello, Vweb!"

## 路由定义

vweb使用方法名约定定义路由：

```v
import vweb

struct App {
    vweb.Context
}

fn main() {
    mut app := App{}
    vweb.run(&mut app, 8080)
}

// GET /
pub fn (app &App) index() vweb.Result {
    return app.text('首页')
}

// GET /hello
pub fn (app &App) hello() vweb.Result {
    return app.text('Hello!')
}

// GET /user/:id
@['/user/:id']
pub fn (app &App) user(id int) vweb.Result {
    return app.text('用户ID: ${id}')
}
```

### 路由属性

使用属性标签定义路由路径和HTTP方法：

```v
@['/api/users'; method: .get]
pub fn (app &App) get_users() vweb.Result {
    return app.json({'users': []})
}

@['/api/users'; method: .post]
pub fn (app &App) create_user() vweb.Result {
    return app.json({'status': 'created'})
}

@['/api/users/:id'; method: .delete]
pub fn (app &App) delete_user(id int) vweb.Result {
    return app.json({'deleted': id})
}
```

## 请求处理

### 获取查询参数

```v
@['/search']
pub fn (app &App) search() vweb.Result {
    query := app.query['q'] or { '' }
    return app.text('搜索: ${query}')
}
```

### 获取表单数据

```v
@['/login'; method: .post]
pub fn (app &App) login() vweb.Result {
    username := app.form['username'] or { '' }
    password := app.form['password'] or { '' }
    return app.text('用户: ${username}')
}
```

### 获取请求头

```v
pub fn (app &App) info() vweb.Result {
    content_type := app.header.get('Content-Type') or { 'unknown' }
    return app.text('Content-Type: ${content_type}')
}
```

## 响应类型

### 文本响应

```v
pub fn (app &App) text_response() vweb.Result {
    return app.text('纯文本响应')
}
```

### JSON响应

```v
import vweb

struct App {
    vweb.Context
}

struct User {
    name string
    age  int
}

@['/api/user']
pub fn (app &App) get_user() vweb.Result {
    user := User{name: 'Alice', age: 30}
    return app.json(user)
}
```

### HTML响应

```v
pub fn (app &App) html_response() vweb.Result {
    html := '<h1>Hello, Vweb!</h1>'
    return app.html(html)
}
```

## 模板渲染

vweb支持内置模板引擎：

```v
// 在项目根目录创建templates目录
// templates/index.html
// <h1>Hello, {{ name }}!</h1>

pub fn (app &App) index() vweb.Result {
    return ${vweb.html}()
}
```

## 静态文件

vweb自动提供静态文件服务：

```v
fn main() {
    mut app := App{}
    // 静态文件放在public/目录下
    app.serve_static_files_at('/', 'public')
    vweb.run(&mut app, 8080)
}
```

## RESTful API 示例

```v
import vweb
import json

struct App {
    vweb.Context
}

struct Item {
    id   int
    name string
}

mut items := []Item{}

@['/api/items'; method: .get]
pub fn (app &App) list_items() vweb.Result {
    return app.json(items)
}

@['/api/items/:id'; method: .get]
pub fn (app &App) get_item(id int) vweb.Result {
    for item in items {
        if item.id == id {
            return app.json(item)
        }
    }
    app.set_status(404)
    return app.json({'error': 'not found'})
}

@['/api/items'; method: .post]
pub fn (app &App) create_item() vweb.Result {
    body := app.body
    new_item := json.decode(Item, body) or {
        app.set_status(400)
        return app.json({'error': 'invalid body'})
    }
    items << new_item
    return app.json(new_item)
}

fn main() {
    items << Item{id: 1, name: '苹果'}
    items << Item{id: 2, name: '香蕉'}

    mut app := App{}
    vweb.run(&mut app, 8080)
}
```

## 中间件

```v
import vweb

struct App {
    vweb.Context
}

// 日志中间件
pub fn (app &App) before_request() {
    println('${app.req.method} ${app.req.url}')
}

pub fn (app &App) index() vweb.Result {
    return app.text('Hello!')
}

fn main() {
    mut app := App{}
    vweb.run(&mut app, 8080)
}
```

## 小结

V语言的vweb框架提供：路由定义（方法名约定和属性标签）、请求处理（查询参数/表单/请求头）、多种响应类型（text/json/html）、模板渲染、静态文件服务、RESTful API支持、中间件。vweb是构建Web应用的高效选择。
