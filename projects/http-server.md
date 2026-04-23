---
title: 简易HTTP服务器
---

# 项目五：简易HTTP服务器

本项目创建一个简单的HTTP文件服务器，可以浏览目录和查看文件。

## 完整代码

```v
import net.http
import os
import time

fn main() {
    mut server := http.Server{
        addr: ':8080'
    }

    server.router.get('/', fn (mut ctx http.Context) {
        ctx.html(generate_index('.'))
    })

    server.router.get('/browse/*path', fn (mut ctx http.Context) {
        path := ctx.params['path']
        safe_path := sanitize_path(path)

        if os.is_dir(safe_path) {
            ctx.html(generate_index(safe_path))
        } else if os.is_file(safe_path) {
            content := os.read_file(safe_path) or {
                ctx.status(404)
                ctx.text('File not found')
                return
            }
            ctx.text(content)
        } else {
            ctx.status(404)
            ctx.text('Not found')
        }
    })

    println('服务器启动在 http://localhost:8080')
    server.run()
}

fn sanitize_path(path string) string {
    // 防止目录遍历攻击
    mut safe := path.replace('..', '')
    safe = safe.replace('//', '/')
    if safe.starts_with('/') {
        safe = safe[1..]
    }
    return safe
}

fn generate_index(dir string) string {
    mut html := '<!DOCTYPE html>'
    html += '<html><head><title>Index of ${dir}</title></head><body>'
    html += '<h1>Index of ${dir}</h1><hr><ul>'

    if dir != '.' {
        parent := os.dir(dir)
        html += '<li><a href="/browse/${parent}">../</a></li>'
    }

    entries := os.ls(dir) or {
        return '<h1>Error reading directory</h1>'
    }

    for entry in entries {
        path := os.join_path(dir, entry)
        if os.is_dir(path) {
            html += '<li>[DIR] <a href="/browse/${path}">${entry}/</a></li>'
        } else {
            size := os.stat(path) or { continue }.size
            html += '<li>[FILE] <a href="/browse/${path}">${entry}</a> (${size} bytes)</li>'
        }
    }

    html += '</ul><hr>'
    html += '<p>Server time: ${time.now()}</p>'
    html += '</body></html>'

    return html
}
```

## 运行

```bash
v main.v
./main
```

访问 `http://localhost:8080` 即可浏览文件。

## 学到的技能

- HTTP服务器创建
- 路由处理
- 安全防护（路径过滤）
- HTML生成

接下来学习 [数据转换工具](./data-converter.md)！
