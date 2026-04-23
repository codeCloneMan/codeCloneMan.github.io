---
title: net扩展模块
---

# net扩展模块

V语言的net模块族除了基础的TCP/UDP（net）和HTTP（net.http）之外，还提供了URL解析（net.urllib）、WebSocket（net.websocket）、FTP（net.ftp）、SMTP邮件（net.smtp）和SSL/TLS（net.ssl、net.openssl、net.mbedtls）等网络协议支持。

## net.urllib

net.urllib模块提供URL解析和构建功能，类似Python的urllib.parse。可以解析URL的各个组成部分（协议、主机、端口、路径、查询参数、片段），也可以安全地构建URL。

> 为什么用urllib而不是手动拼接：手动拼接URL容易出错（忘记编码特殊字符、路径拼接缺少/等）。urllib模块自动处理URL编码和各组件的拼接。

### 导入方式

```v
import net.urllib
```

### 解析URL

```v
import net.urllib

fn main() {
    url := urllib.parse('https://example.com:8080/api/users?page=1&limit=10#section') or {
        panic(err)
    }

    println('协议: ${url.scheme}')      // https
    println('主机: ${url.hostname}')    // example.com
    println('端口: ${url.port}')        // 8080
    println('路径: ${url.path}')        // /api/users
    println('查询: ${url.query}')       // page=1&limit=10
    println('片段: ${url.fragment}')    // section
}
```

### 构建URL

```v
import net.urllib

fn main() {
    mut u := urllib.URL{
        scheme:   'https'
        hostname: 'api.example.com'
        port:     443
        path:     '/v1/users'
    }
    u.query = urllib.Values{}
    u.query.add('page', '1')
    u.query.add('limit', '20')

    println(u.str())  // https://api.example.com:443/v1/users?page=1&limit=20
}
```

### URL编码

```v
import net.urllib

fn main() {
    // 编码查询参数中的特殊字符
    encoded := urllib.query_escape('hello world&foo=bar')
    println(encoded)  // hello+world%26foo%3Dbar

    // 解码
    decoded := urllib.query_unescape(encoded) or { panic(err) }
    println(decoded)  // hello world&foo=bar
}
```

## net.websocket

net.websocket模块提供WebSocket协议支持，用于构建实时双向通信应用（聊天室、实时数据推送、在线协作等）。

> WebSocket vs HTTP：HTTP是请求-响应模式，客户端发起请求后服务端才返回响应。WebSocket建立连接后，客户端和服务端可以随时互相发送消息，适合实时场景。

### 导入方式

```v
import net.websocket
```

### WebSocket客户端

```v
import net.websocket

fn main() {
    mut ws := websocket.new('ws://localhost:8080/ws')

    ws.on_open(fn (mut ws websocket.Client) {
        println('WebSocket已连接')
        ws.send('Hello, Server!'.bytes()) or { panic(err) }
    })

    ws.on_message(fn (mut ws websocket.Client, msg websocket.Message) {
        println('收到消息: ${msg.payload.bytestr()}')
    })

    ws.on_close(fn (mut ws websocket.Client) {
        println('WebSocket已关闭')
    })

    ws.connect() or { panic(err) }
}
```

### WebSocket服务端

```v
import net.websocket

fn main() {
    mut server := websocket.new_server(8080)

    server.on_open(fn (mut ws websocket.Server, id int) {
        println('客户端 ${id} 已连接')
    })

    server.on_message(fn (mut ws websocket.Server, id int, msg websocket.Message) {
        println('收到客户端 ${id} 消息: ${msg.payload.bytestr()}')
        // 广播给所有客户端
        ws.broadcast(msg.payload) or {}
    })

    server.on_close(fn (mut ws websocket.Server, id int) {
        println('客户端 ${id} 已断开')
    })

    println('WebSocket服务启动在 ws://localhost:8080')
    server.run()
}
```

## net.ftp

net.ftp模块提供FTP（文件传输协议）客户端，用于上传和下载文件到FTP服务器。

### 导入方式

```v
import net.ftp
```

### 基本使用

```v
import net.ftp

fn main() {
    mut client := ftp.new() or { panic(err) }
    client.connect('ftp.example.com', 21) or { panic(err) }
    client.login('username', 'password') or { panic(err) }
    defer { client.close() }

    // 列出目录
    files := client.list('/') or { panic(err) }
    for file in files {
        println(file)
    }

    // 下载文件
    data := client.get('/remote/file.txt') or { panic(err) }
    println('下载了 ${data.len} 字节')

    // 上传文件
    client.put('/remote/uploaded.txt', 'local_file.txt') or { panic(err) }
}
```

## net.smtp

net.smtp模块提供SMTP邮件发送功能，用于从V程序发送电子邮件。

### 导入方式

```v
import net.smtp
```

### 发送邮件

```v
import net.smtp

fn main() {
    mut client := smtp.new_client(
        host:     'smtp.example.com'
        port:     587
        username: 'user@example.com'
        password: 'app-password'
    ) or { panic(err) }

    client.send(
        from:    'sender@example.com'
        to:      ['recipient@example.com']
        subject: 'V语言邮件测试'
        body:    '这是一封从V语言程序发送的邮件。'
    ) or { panic(err) }

    println('邮件已发送')
}
```

## SSL/TLS模块

V语言提供多个SSL/TLS实现：

| 模块 | 说明 |
|------|------|
| net.ssl | V语言自有的SSL/TLS实现 |
| net.openssl | OpenSSL封装（最广泛使用） |
| net.mbedtls | mbed TLS封装（嵌入式友好，体积小） |

> 选择建议：桌面/服务端应用用net.openssl（兼容性最好），嵌入式/移动应用用net.mbedtls（体积小），简单场景用net.ssl。

## 小结

net扩展模块提供了丰富的网络协议支持：net.urllib（URL解析和构建，自动处理URL编码）、net.websocket（WebSocket实时双向通信，支持客户端和服务端）、net.ftp（FTP文件传输）、net.smtp（SMTP邮件发送）、net.ssl/net.openssl/net.mbedtls（SSL/TLS加密通信）。这些模块覆盖了常见的网络通信需求，从URL处理到实时通信到安全传输。
