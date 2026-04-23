---
title: context/runtime模块
---

# context/runtime模块

V语言的 `context` 和 `runtime` 模块分别提供上下文传递和运行时信息查询功能。`context` 模块类似Go语言的context，用于在协程间传递截止时间、取消信号和请求范围的值；`runtime` 模块提供编译器选项、内存统计等运行时信息。

## context模块

`context` 模块实现了上下文传递模式，这是并发编程中传递请求范围数据的标准方式。每个HTTP请求可以有自己的context，携带超时时间、取消信号和请求ID等信息，沿着调用链向下传递。

> **为什么需要context**：在并发服务中，一个请求可能触发多个协程（如并行查询数据库和缓存）。当请求被取消或超时时，所有相关协程都应该及时终止，避免浪费资源。context模块提供了这种"级联取消"机制。

### 导入方式

```v
import context
```

### 创建上下文

```v
import context
import time

fn main() {
    // 创建背景上下文（最基础的上下文，永不取消）
    bg := context.background()

    // 创建带超时的上下文（5秒后自动取消）
    ctx, cancel := context.with_timeout(bg, 5 * time.second)
    defer { cancel() }  // 始终调用cancel释放资源

    // 检查上下文是否已取消
    if ctx.done() {
        println('上下文已取消')
    } else {
        println('上下文活跃')
    }

    // 获取截止时间
    deadline, ok := ctx.deadline()
    if ok {
        println('截止时间: ${deadline}')
    }
}
```

### 取消传播

```v
import context
import time

fn worker(ctx context.Context, name string) {
    for {
        // 检查上下文是否已取消
        if ctx.done() {
            println('${name}: 收到取消信号，退出')
            return
        }
        // 模拟工作
        time.sleep(100 * time.millisecond)
    }
}

fn main() {
    bg := context.background()
    ctx, cancel := context.with_timeout(bg, 500 * time.millisecond)
    defer { cancel() }

    // 启动多个协程，共享同一个context
    go worker(ctx, 'worker-1')
    go worker(ctx, 'worker-2')
    go worker(ctx, 'worker-3')

    // 等待超时
    time.sleep(1 * time.second)
    println('主协程退出')
}
```

### 带值的上下文

```v
import context

fn main() {
    bg := context.background()

    // 添加请求范围的值
    ctx := context.with_value(bg, 'request_id', 'req-12345')
    ctx2 := context.with_value(ctx, 'user_id', 'user-42')

    // 获取值
    req_id := ctx2.value('request_id') or { 'unknown' }
    user_id := ctx2.value('user_id') or { 'unknown' }
    println('请求ID: ${req_id}')
    println('用户ID: ${user_id}')
}
```

## runtime模块

`runtime` 模块提供运行时信息查询，包括编译器选项、内存统计和平台信息。主要用于调试、性能分析和条件编译辅助。

### 导入方式

```v
import runtime
```

### 基本使用

```v
import runtime

fn main() {
    // 获取V编译器版本
    println('V版本: ${runtime.v_version()}')

    // 获取编译器选项
    println('是否调试构建: ${runtime.is_debug()}')

    // 获取平台信息
    println('操作系统: ${runtime.os}')
    println('架构: ${runtime.arch}')

    // 获取可执行文件路径
    println('程序路径: ${runtime.executable()}')
}
```

### 内存信息

```v
import runtime

fn main() {
    // 获取内存统计
    println('堆已分配: ${runtime.mem_stats().total_allocated} 字节')

    // 强制垃圾回收（V使用boehm GC）
    runtime.gc_v1()

    // 获取GC统计
    stats := runtime.gc_stats()
    println('GC运行次数: ${stats.nr_runs}')
}
```

> **V语言的GC**：V默认使用Boehm垃圾收集器（保守式GC），也支持-autofree模式（自动内存管理，无需GC）。使用`runtime.gc_v1()`可以手动触发GC，通常不需要手动调用。

## 实用示例：带超时的HTTP请求

```v
import context
import net.http
import time

fn fetch_with_timeout(url string, timeout time.Duration) !string {
    bg := context.background()
    ctx, cancel := context.with_timeout(bg, timeout)
    defer { cancel() }

    // 在实际应用中，这里会检查ctx.done()来提前终止请求
    resp := http.get(url) or {
        return error('请求失败: ${err}')
    }

    if ctx.done() {
        return error('请求超时')
    }

    return resp.body
}

fn main() {
    // 设置3秒超时
    body := fetch_with_timeout('https://vlang.io', 3 * time.second) or {
        println('错误: ${err}')
        return
    }
    println('响应长度: ${body.len}')
}
```

## 小结

`context` 模块提供上下文传递机制：background（背景上下文）、with_timeout（带超时）、with_cancel（带取消）、with_value（带值），支持级联取消和请求范围数据传递。`runtime` 模块提供运行时信息：V版本、编译选项、平台信息、内存统计、GC控制。context模块是构建超时控制和取消传播的标准模式，runtime模块用于调试和性能分析。
