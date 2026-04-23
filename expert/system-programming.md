---
title: 系统编程
---

# 系统编程

V语言适合系统级编程，可以直接进行系统调用、进程管理和网络编程。本章介绍V语言的系统编程能力。

## 系统调用

V语言通过 `os` 模块提供系统调用接口：

```v
import os

fn main() {
    // 获取当前进程ID
    pid := os.getpid()
    println('进程ID: ${pid}')

    // 获取父进程ID
    ppid := os.getppid()
    println('父进程ID: ${ppid}')
}
```

## 进程管理

### 执行外部命令

```v
import os

fn main() {
    // 执行命令并获取输出
    result := os.execute('ls -la') or {
        println('执行失败: ${err}')
        return
    }
    println(result.output)

    // 检查退出码
    if result.exit_code == 0 {
        println('命令执行成功')
    }
}
```

### 系统命令

```v
import os

fn main() {
    // 直接执行系统命令
    os.system('echo "Hello from system"')

    // 获取命令输出
    output := os.execute('date').output
    println('当前日期: ${output}')
}
```

## 环境变量

```v
import os

fn main() {
    // 获取环境变量
    home := os.getenv('HOME') or { os.home_dir() }
    println('主目录: ${home}')

    // 设置环境变量
    os.setenv('MY_VAR', 'hello')

    // 获取所有环境变量
    envs := os.environ()
    for key, value in envs {
        // println('${key}=${value}')
    }
}
```

## 命令行参数

```v
import os

fn main() {
    // 获取所有命令行参数
    args := os.args
    println('程序名: ${args[0]}')

    // 获取参数数量
    if args.len > 1 {
        println('第一个参数: ${args[1]}')
    }

    // 简单的命令行解析
    mut verbose := false
    mut filename := ''
    for i in 1 .. args.len {
        if args[i] == '-v' || args[i] == '--verbose' {
            verbose = true
        } else {
            filename = args[i]
        }
    }
    println('详细模式: ${verbose}')
    println('文件名: ${filename}')
}
```

## 网络编程

### TCP客户端

```v
import net

fn main() {
    // 连接TCP服务器
    mut conn := net.dial_tcp('127.0.0.1:8080') or {
        println('连接失败: ${err}')
        return
    }
    defer { conn.close() }

    // 发送数据
    conn.write_string('Hello, Server!') or {
        println('发送失败: ${err}')
        return
    }

    // 接收数据
    data := conn.read_line() or {
        println('接收失败: ${err}')
        return
    }
    println('收到: ${data}')
}
```

### TCP服务器

```v
import net

fn main() {
    // 创建TCP监听器
    mut listener := net.listen_tcp(.ip6, ':8080') or {
        println('监听失败: ${err}')
        return
    }

    println('服务器启动在 :8080')

    for {
        // 接受连接
        mut conn := listener.accept() or {
            println('接受连接失败: ${err}')
            continue
        }

        // 读取数据
        data := conn.read_line() or {
            println('读取失败')
            continue
        }
        println('收到: ${data}')

        // 发送响应
        conn.write_string('Echo: ${data}\n') or {}
    }
}
```

### HTTP客户端

```v
import net.http

fn main() {
    // GET请求
    resp := http.get('https://vlang.io') or {
        println('请求失败: ${err}')
        return
    }
    println('状态码: ${resp.status_code}')
    println('响应长度: ${resp.body.len}')

    // POST请求
    resp2 := http.post('https://httpbin.org/post', 'Hello') or {
        println('请求失败: ${err}')
        return
    }
    println('POST响应: ${resp2.status_code}')
}
```

## 文件系统监控

```v
import os

fn main() {
    // 遍历目录树
    os.walk('.', fn (path string) {
        if path.ends_with('.v') {
            println(path)
        }
    })
}
```

## 信号处理

```v
import os
import time

fn main() {
    // 设置信号处理
    os.signal(os.SIGINT, fn (sig os.Signal) {
        println('\n收到中断信号，退出...')
        exit(0)
    })

    println('运行中...按Ctrl+C退出')
    for {
        time.sleep(1 * time.second)
    }
}
```

## 实用示例：简单Shell

```v
import os
import readline

fn main() {
    mut rl := readline.Readline{}
    defer { rl.close() }

    for {
        // 读取用户输入
        line := rl.read_line('$ ') or { break }
        if line == '' {
            continue
        }
        if line == 'exit' {
            break
        }

        // 执行命令
        result := os.execute(line) or {
            println('错误: ${err}')
            continue
        }
        if result.output != '' {
            print(result.output)
        }
    }
}
```

## 小结

V语言的系统编程能力包括：系统调用（os模块）、进程管理（execute/system）、环境变量操作、命令行参数解析、网络编程（TCP/HTTP）、文件系统遍历、信号处理。V语言适合构建系统工具、网络服务和命令行应用。
