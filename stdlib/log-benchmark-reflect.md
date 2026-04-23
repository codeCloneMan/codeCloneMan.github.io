---
title: log/benchmark/reflect模块
---

# log/benchmark/reflect模块

V语言的 `log`、`benchmark` 和 `reflect` 模块分别提供日志记录、性能基准测试和运行时反射功能。这三个模块是开发、调试和优化V程序的重要工具。

## log模块

`log` 模块提供结构化日志记录功能，支持日志级别过滤和输出控制。与简单的 `println` 不同，log模块支持级别过滤（如生产环境只输出WARN以上级别）、格式化输出和日志分级管理。

### 导入方式

```v
import log
```

### 基本使用

```v
import log

fn main() {
    mut logger := log.new()
    logger.set_level(.info)  // 只输出INFO及以上级别

    logger.debug('调试信息')    // 不会输出（级别低于INFO）
    logger.info('应用启动')     // 输出
    logger.warn('配置缺失')     // 输出
    logger.error('连接失败')    // 输出

    // 带格式化
    port := 8080
    logger.info('服务器启动在端口 ${port}')
}
```

### 日志级别

```v
import log

fn main() {
    mut logger := log.new()

    // 设置日志级别
    logger.set_level(.debug)   // 输出所有级别
    // logger.set_level(.info)  // 输出 INFO, WARN, ERROR, FATAL
    // logger.set_level(.warn)  // 输出 WARN, ERROR, FATAL
    // logger.set_level(.error) // 只输出 ERROR, FATAL

    logger.debug('详细调试信息，仅在开发时使用')
    logger.info('一般信息，如服务启动、请求处理')
    logger.warn('警告信息，如配置缺失、性能下降')
    logger.error('错误信息，如连接失败、数据损坏')
    logger.fatal('致命错误，程序将退出')  // 输出后调用exit(1)
}
```

> **级别选择建议**：开发环境用 `.debug`，生产环境用 `.info` 或 `.warn`。DEBUG级别输出最详细，INFO记录关键事件，WARN记录异常但可恢复的情况，ERROR记录需要关注的错误，FATAL记录导致程序无法继续的错误。

### 自定义输出

```v
import log
import os

fn main() {
    mut logger := log.new()
    logger.set_level(.info)

    // 输出到文件
    mut file := os.create('app.log') or { panic(err) }
    defer { file.close() }
    logger.set_output(mut file)

    logger.info('这条日志会写入文件')
}
```

## benchmark模块

`benchmark` 模块提供性能基准测试工具，用于精确测量代码执行时间、内存分配和吞吐量。与 `time.StopWatch` 不同，benchmark模块专为性能对比设计，支持多次迭代、统计分析和格式化输出。

### 导入方式

```v
import benchmark
```

### 基本基准测试

```v
import benchmark

fn main() {
    mut b := benchmark.new_benchmark()
    for _ in 0 .. 1000 {
        b.start()
        // 被测量的代码
        mut sum := 0
        for i in 0 .. 100 {
            sum += i
        }
        b.stop()
    }
    println(b.report())  // 输出统计信息
}
```

### 对比测试

```v
import benchmark

fn main() {
    // 测试方法A
    mut b1 := benchmark.new_benchmark()
    for _ in 0 .. 10000 {
        b1.start()
        // 方法A的实现
        _ := 'hello'.to_upper()
        b1.stop()
    }

    // 测试方法B
    mut b2 := benchmark.new_benchmark()
    for _ in 0 .. 10000 {
        b2.start()
        // 方法B的实现
        _ := 'hello'.to_upper()
        b2.stop()
    }

    println('方法A: ${b1.report()}')
    println('方法B: ${b2.report()}')
}
```

### 步骤计时

```v
import benchmark

fn main() {
    mut b := benchmark.new_benchmark()
    b.set_total_steps(3)

    // 步骤1
    b.start()
    // 初始化操作...
    b.stop()
    b.step()

    // 步骤2
    b.start()
    // 处理操作...
    b.stop()
    b.step()

    // 步骤3
    b.start()
    // 清理操作...
    b.stop()
    b.step()

    println(b.report())
}
```

## reflect模块

`reflect` 模块提供运行时反射功能，可以在运行时检查类型信息、结构体字段和方法。反射是实现泛型序列化、ORM映射、依赖注入等高级功能的基础。

> **注意**：反射会带来运行时开销，且绕过了V语言的类型安全检查。仅在确实需要运行时类型信息时使用（如通用序列化框架），普通业务代码应避免使用。

### 导入方式

```v
import reflect
```

### 类型信息查询

```v
import reflect

struct User {
    name  string
    age   int
    email string
}

fn main() {
    // 获取类型名称
    type_name := reflect.type_name(User{})
    println('类型: ${type_name}')

    // 获取结构体字段信息
    fields := reflect.fields(User{})
    for field in fields {
        println('字段: ${field.name} 类型: ${field.typ}')
    }
}
```

### 动态方法调用

```v
import reflect

struct Calculator {
    value int
}

fn (c Calculator) add(n int) int {
    return c.value + n
}

fn (c Calculator) multiply(n int) int {
    return c.value * n
}

fn main() {
    calc := Calculator{value: 10}

    // 获取方法列表
    methods := reflect.methods(calc)
    for method in methods {
        println('方法: ${method.name}')
    }
}
```

## 实用示例：带日志的HTTP请求计时器

```v
import log
import net.http
import time

struct TimedRequest {
    logger log.Log
}

fn (mut tr TimedRequest) get(url string) !string {
    tr.logger.info('请求开始: GET ${url}')
    mut sw := time.new_stopwatch()

    resp := http.get(url) or {
        tr.logger.error('请求失败: ${url} - ${err}')
        return err
    }

    elapsed := sw.elapsed().milliseconds()
    tr.logger.info('请求完成: ${url} [${resp.status_code}] ${elapsed}ms')

    if resp.status_code != 200 {
        tr.logger.warn('非200状态码: ${resp.status_code}')
    }

    return resp.body
}

fn main() {
    mut tr := TimedRequest{
        logger: log.new()
    }
    tr.logger.set_level(.info)

    body := tr.get('https://vlang.io') or { panic(err) }
    println('响应长度: ${body.len}')
}
```

## 小结

`log` 模块提供结构化日志：级别过滤（debug/info/warn/error/fatal）、输出控制（终端/文件）、格式化输出。`benchmark` 模块提供性能基准测试：精确计时、多次迭代统计、步骤计时、对比报告。`reflect` 模块提供运行时反射：类型信息查询、字段遍历、方法列表，用于实现通用框架（ORM、序列化等），普通业务代码应避免使用。
