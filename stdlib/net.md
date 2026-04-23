---
title: net模块
---

# net模块

V语言的 `net` 模块提供了网络编程功能，包括TCP连接、UDP通信和地址解析等底层网络操作。

## 导入方式

```v
import net
```

## 核心类型

### TcpConn

`net.TcpConn` 表示一个TCP连接：

```v
import net

fn main() {
    mut conn := net.dial('127.0.0.1:8080') or { panic(err) }
    defer { conn.close() }
    // 使用连接...
}
```

### UdpConn

`net.UdpConn` 表示一个UDP连接：

```v
import net

fn main() {
    mut conn := net.dial_udp('127.0.0.1:0', '127.0.0.1:9090') or { panic(err) }
    defer { conn.close() }
    // 使用UDP连接...
}
```

## TCP连接

### TCP客户端

```v
import net

fn main() {
    // 连接到TCP服务器
    mut conn := net.dial('127.0.0.1:8080') or {
        println('连接失败: ${err}')
        return
    }
    defer { conn.close() }

    // 发送数据
    conn.write('Hello, Server!'.bytes()) or { panic(err) }

    // 接收数据
    mut buf := []u8{len: 1024}
    n := conn.read(mut buf) or { panic(err) }
    println('收到: ${buf[..n].bytestr()}')
}
```

### TCP服务器

```v
import net

fn main() {
    // 监听端口
    mut listener := net.listen_tcp(.ip, ':8080') or { panic(err) }
    defer { listener.close() }
    println('TCP服务器启动在 :8080')

    // 接受连接
    for {
        mut conn := listener.accept() or {
            println('接受连接失败: ${err}')
            continue
        }
        // 处理连接
        go handle_connection(mut conn)
    }
}

fn handle_connection(mut conn net.TcpConn) {
    defer { conn.close() }
    mut buf := []u8{len: 1024}
    for {
        n := conn.read(mut buf) or { break }
        if n == 0 {
            break
        }
        // 回显数据
        conn.write(buf[..n]) or { break }
    }
}
```

## UDP通信

### UDP客户端

```v
import net

fn main() {
    // 创建UDP连接
    mut conn := net.dial_udp('127.0.0.1:0', '127.0.0.1:9090') or { panic(err) }
    defer { conn.close() }

    // 发送数据
    conn.write('Hello, UDP!'.bytes()) or { panic(err) }

    // 接收数据
    mut buf := []u8{len: 1024}
    n := conn.read(mut buf) or { panic(err) }
    println('收到: ${buf[..n].bytestr()}')
}
```

### UDP服务器

```v
import net

fn main() {
    // 监听UDP端口
    mut server := net.listen_udp(.ip, ':9090') or { panic(err) }
    defer { server.close() }
    println('UDP服务器启动在 :9090')

    mut buf := []u8{len: 1024}
    for {
        // 接收数据
        n, addr := server.recv_from(mut buf) or { continue }
        println('从 ${addr} 收到: ${buf[..n].bytestr()}')

        // 发送响应
        server.send_to(buf[..n], addr) or { continue }
    }
}
```

## 地址解析

### IP地址

```v
import net

fn main() {
    // 解析IP地址
    ip := net.parse_ip('192.168.1.1') or { panic(err) }
    println('IP: ${ip}')

    // 解析IPv6地址
    ip6 := net.parse_ip('::1') or { panic(err) }
    println('IPv6: ${ip6}')

    // 解析地址（IP+端口）
    addr := net.resolve_ipaddr('127.0.0.1:8080') or { panic(err) }
    println('地址: ${addr}')
}
```

### DNS解析

```v
import net

fn main() {
    // 解析主机名
    addrs := net.resolve_ipaddr8('localhost') or { panic(err) }
    for addr in addrs {
        println('地址: ${addr}')
    }
}
```

## 连接选项

```v
import net
import time

fn main() {
    // 设置连接超时
    mut conn := net.dial_timeout('127.0.0.1:8080', 5 * time.second) or {
        println('连接超时: ${err}')
        return
    }
    defer { conn.close() }

    // 设置读写超时
    conn.set_read_timeout(10 * time.second) or {}
    conn.set_write_timeout(10 * time.second) or {}
}
```

## 实用示例：简易TCP回声服务

```v
import net
import time

fn server() {
    mut listener := net.listen_tcp(.ip, ':8080') or { panic(err) }
    defer { listener.close() }
    println('[服务器] 启动在 :8080')

    for {
        mut conn := listener.accept() or { continue }
        go handle_client(mut conn)
    }
}

fn handle_client(mut conn net.TcpConn) {
    defer { conn.close() }
    mut buf := []u8{len: 1024}
    mut client_addr := '${conn.addr()}'
    println('[服务器] 客户端连接: ${client_addr}')

    for {
        n := conn.read(mut buf) or { break }
        if n == 0 {
            break
        }
        msg := buf[..n].bytestr()
        println('[服务器] 收到: ${msg}')

        // 回显
        response := '回声: ${msg}'
        conn.write(response.bytes()) or { break }
    }
    println('[服务器] 客户端断开: ${client_addr}')
}

fn client() {
    time.sleep(100 * time.millisecond)  // 等待服务器启动

    mut conn := net.dial('127.0.0.1:8080') or { panic(err) }
    defer { conn.close() }
    println('[客户端] 已连接到服务器')

    messages := ['Hello', 'V Language', 'Goodbye']
    mut buf := []u8{len: 1024}

    for msg in messages {
        conn.write(msg.bytes()) or { panic(err) }
        println('[客户端] 发送: ${msg}')

        n := conn.read(mut buf) or { panic(err) }
        println('[客户端] 收到: ${buf[..n].bytestr()}')
    }
}

fn main() {
    go server()
    client()
}
```

## 小结

`net` 模块提供了底层网络编程功能：TCP连接（dial、listen_tcp、accept、read、write）、UDP通信（dial_udp、listen_udp、send_to、recv_from）、地址解析（parse_ip、resolve_ipaddr）、连接选项（超时设置）。V语言的net模块API简洁，支持并发网络编程。对于HTTP通信，建议使用更高层的 `net.http` 模块。
