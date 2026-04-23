---
title: vweb/veb模块
---

# vweb/veb模块

V语言的 `vweb`/`veb` 模块是内置的Web框架，提供了路由定义、模板渲染、中间件和RESTful API开发等功能。

> **迁移说明**：V 0.4起，`vweb` 正在迁移到 `veb`。目前 `vweb` 仍可使用，新项目建议使用 `veb`。本教程同时介绍两个模块的用法。

## 导入方式

```v
// 使用vweb（旧版，仍可用）
import vweb

// 使用veb（新版，推荐）
import veb
```

## 路由定义

### 基本路由

```v
import veb

struct App {
    veb.Context
}

@[get]
pub fn (mut app App) index() veb.Result {
    return app.text('Hello, V!')
}

@[get]
pub fn (mut app App) about() veb.Result {
    return app.text('关于页面')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

### 带参数的路由

```v
import veb

struct App {
    veb.Context
}

@[get]
pub fn (mut app App) hello(name string) veb.Result {
    return app.text('Hello, ${name}!')
}

@[get]
pub fn (mut app App) user(id int) veb.Result {
    return app.text('用户ID: ${id}')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

### POST路由

```v
import veb

struct App {
    veb.Context
}

@[get]
pub fn (mut app App) form() veb.Result {
    html := '<form method="POST" action="/submit">
        <input name="name" placeholder="姓名">
        <button type="submit">提交</button>
    </form>'
    return app.html(html)
}

@[post]
pub fn (mut app App) submit() veb.Result {
    name := app.form_value('name')
    return app.text('提交的姓名: ${name}')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

## 模板渲染

### HTML模板

```v
import veb

struct App {
    veb.Context
}

// 使用html方法返回HTML内容
@[get]
pub fn (mut app App) index() veb.Result {
    return app.html('<h1>欢迎</h1><p>这是V语言Web应用</p>')
}

// 使用模板文件
@[get]
pub fn (mut app App) page() veb.Result {
    // 模板文件放在 templates/ 目录下
    return app.page('page.html')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

### 模板语法

V语言的HTML模板支持嵌入V代码：

```html
<!-- templates/index.html -->
<html>
<head><title>${title}</title></head>
<body>
    <h1>${title}</h1>
    <ul>
        @for item in items {
            <li>${item.name} - ${item.price}</li>
        }
    </ul>
</body>
</html>
```

## 中间件

### before_request

```v
import veb
import time

struct App {
    veb.Context
}

// 每个请求前执行
pub fn (mut app App) before_request() {
    // 日志记录
    println('[${time.now().format()}] ${app.req.method} ${app.req.url}')

    // 设置公共Header
    app.set_header('X-Powered-By', 'V Language')
}

@[get]
pub fn (mut app App) index() veb.Result {
    return app.text('Hello!')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

### 认证中间件

```v
import veb

struct App {
    veb.Context
}

// 检查认证
fn (mut app App) require_auth() bool {
    token := app.get_header('Authorization')
    if token == '' {
        app.status = 401
        return false
    }
    return true
}

@[get]
pub fn (mut app App) protected() veb.Result {
    if !app.require_auth() {
        return app.text('未授权')
    }
    return app.text('受保护的内容')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

## 静态文件

```v
import veb

struct App {
    veb.Context
}

@[get]
pub fn (mut app App) index() veb.Result {
    return app.text('Hello!')
}

fn main() {
    mut app := &App{}
    // 服务静态文件目录
    app.serve_static('/assets', './public')
    veb.run(mut app, 8080)
}
```

## Cookie和Session

```v
import veb

struct App {
    veb.Context
}

@[get]
pub fn (mut app App) set_cookie() veb.Result {
    app.set_cookie(name: 'user', value: 'alice', max_age: 3600)
    return app.text('Cookie已设置')
}

@[get]
pub fn (mut app App) get_cookie() veb.Result {
    user := app.get_cookie('user') or { '未设置' }
    return app.text('Cookie值: ${user}')
}

fn main() {
    mut app := &App{}
    veb.run(mut app, 8080)
}
```

## RESTful API设计

```v
import veb
import json
import time

struct Article {
    id      int
    title   string
    content string
    created string
}

struct App {
    veb.Context
mut:
    articles []Article
}

// 列出所有文章
@[get]
pub fn (mut app App) articles() veb.Result {
    return app.json(json.encode(app.articles))
}

// 获取单篇文章
@[get]
pub fn (mut app App) article(id int) veb.Result {
    for article in app.articles {
        if article.id == id {
            return app.json(json.encode(article))
        }
    }
    app.status = 404
    return app.json('{"error":"not found"}')
}

// 创建文章
@[post]
pub fn (mut app App) create_article() veb.Result {
    title := app.form_value('title')
    content := app.form_value('content')
    article := Article{
        id: app.articles.len + 1
        title: title
        content: content
        created: time.now().format()
    }
    app.articles << article
    app.status = 201
    return app.json(json.encode(article))
}

// 删除文章
@[delete]
pub fn (mut app App) delete_article(id int) veb.Result {
    for i, article in app.articles {
        if article.id == id {
            app.articles.delete(i)
            return app.json('{"deleted":true}')
        }
    }
    app.status = 404
    return app.json('{"error":"not found"}')
}

fn main() {
    mut app := &App{}
    app.articles = [
        Article{id: 1, title: 'V语言入门', content: 'V语言简介...', created: time.now().format()},
    ]
    println('博客API服务启动在 http://localhost:8080')
    veb.run(mut app, 8080)
}
```

## vweb与veb的区别

| 特性 | vweb（旧版） | veb（新版） |
|------|-------------|-------------|
| 导入 | `import vweb` | `import veb` |
| Context | `vweb.Context` | `veb.Context` |
| 启动 | `vweb.run(mut app, port)` | `veb.run(mut app, port)` |
| 路由标签 | `@[get]`、`@[post]` | `@[get]`、`@[post]` |
| 状态 | 仍可用，但不再积极开发 | 推荐使用，持续改进 |

> **迁移建议**：新项目使用 `veb`，现有 `vweb` 项目可逐步迁移。主要差异在导入语句和Context类型，业务逻辑代码基本兼容。

## 小结

`vweb`/`veb` 模块是V语言的内置Web框架：路由定义（`@[get]`、`@[post]`、`@[delete]`等属性标签）、模板渲染（html方法、模板文件）、中间件（before_request）、静态文件服务（serve_static）、Cookie/Session、RESTful API设计。新项目推荐使用 `veb`，V 0.4起vweb正在迁移到veb。V语言的Web框架设计简洁，适合快速构建Web应用和API服务。
