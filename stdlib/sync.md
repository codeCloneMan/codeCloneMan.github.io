---
title: sync模块
---

# sync模块

V语言的 `sync` 模块提供了并发同步原语，包括互斥锁（Mutex）、读写锁（RwMutex）、等待组（WaitGroup）和原子操作等，是编写线程安全并发程序的基础工具。V语言使用 `go` 关键字启动协程（类似Goroutine的轻量级线程），而 `sync` 模块则用于在多个协程之间协调共享资源的访问，避免数据竞争（data race）。

> **核心概念**：当多个协程同时访问同一块内存（尤其是写入），就会产生数据竞争。sync模块的锁机制通过"同一时刻只允许一个协程访问临界区"来保证线程安全。读写锁则进一步优化：允许多个读者同时读取，但写入时独占访问。

## 导入方式

```v
import sync
```

## 核心类型

### Mutex

`sync.Mutex` 是互斥锁，提供最基础的互斥访问控制。同一时刻只有一个协程能持有锁，其他协程必须等待：

```v
import sync

fn main() {
    mut m := sync.new_mutex()
    m.lock()
    // 临界区：同一时刻只有一个协程能执行到这里
    m.unlock()
}
```

### RwMutex

`sync.RwMutex` 是读写锁，区分读操作和写操作。多个读者可以同时持有读锁，但写锁是独占的——写锁被持有时，任何读锁和写锁都会被阻塞。适用于"读多写少"的场景（如缓存、配置中心）：

```v
import sync

fn main() {
    mut m := sync.new_rwmutex()
    // 读锁：允许多个读者同时进入
    m.rlock()
    // 读取共享数据...
    m.runlock()
    // 写锁：独占访问
    m.lock()
    // 修改共享数据...
    m.unlock()
}
```

### WaitGroup

`sync.WaitGroup` 用于等待一组协程全部完成，类似Go的 `sync.WaitGroup`。每启动一个协程调用 `add(1)`，协程完成时调用 `done()`，主协程调用 `wait()` 阻塞直到所有协程完成：

```v
import sync

fn main() {
    mut wg := sync.new_waitgroup()
    wg.add(3)  // 等待3个协程

    go fn (mut wg sync.WaitGroup) {
        defer { wg.done() }
        // 任务1...
    }(mut wg)

    go fn (mut wg sync.WaitGroup) {
        defer { wg.done() }
        // 任务2...
    }(mut wg)

    go fn (mut wg sync.WaitGroup) {
        defer { wg.done() }
        // 任务3...
    }(mut wg)

    wg.wait()  // 阻塞直到3个协程全部完成
    println('所有任务完成')
}
```

## 互斥锁详解

### 保护共享计数器

```v
import sync

struct Counter {
mut:
    value int
    lock  sync.Mutex
}

fn (mut c Counter) increment() {
    c.lock.lock()
    c.value++
    c.lock.unlock()
}

fn (mut c Counter) get() int {
    c.lock.lock()
    val := c.value
    c.lock.unlock()
    return val
}

fn main() {
    mut counter := Counter{
        value: 0
        lock: sync.new_mutex()
    }

    // 启动10个协程，每个增加1000次
    mut threads := []thread{}
    for _ in 0 .. 10 {
        t := spawn fn (mut c Counter) {
            for _ in 0 .. 1000 {
                c.increment()
            }
        }(mut counter)
        threads << t
    }

    // 等待所有协程完成
    threads.wait()

    // 结果应该是10000（如果没有锁，结果会小于10000）
    println('计数器值: ${counter.get()}')  // 10000
}
```

### 使用defer确保解锁

```v
import sync

struct SafeMap {
mut:
    data  map[string]int
    mutex sync.Mutex
}

fn (mut m SafeMap) set(key string, val int) {
    m.mutex.lock()
    defer { m.mutex.unlock() }  // 即使发生异常也能解锁
    m.data[key] = val
}

fn (mut m SafeMap) get(key string) ?int {
    m.mutex.lock()
    defer { m.mutex.unlock() }
    return m.data[key]
}

fn main() {
    mut sm := SafeMap{
        data: {}
        mutex: sync.new_mutex()
    }
    sm.set('count', 42)
    val := sm.get('count') or { 0 }
    println('count = ${val}')  // 42
}
```

## 读写锁详解

### 缓存系统示例

```v
import sync

struct Cache {
mut:
    data  map[string]string
    mutex sync.RwMutex
}

fn (mut c Cache) get(key string) ?string {
    c.mutex.rlock()         // 读锁：多个读者可同时进入
    defer { c.mutex.runlock() }
    return c.data[key]
}

fn (mut c Cache) set(key string, val string) {
    c.mutex.lock()          // 写锁：独占访问
    defer { c.mutex.unlock() }
    c.data[key] = val
}

fn main() {
    mut cache := Cache{
        data: {}
        mutex: sync.new_rwmutex()
    }
    cache.set('config', 'production')
    val := cache.get('config') or { 'default' }
    println('配置: ${val}')
}
```

## WaitGroup详解

### 并行下载示例

```v
import sync
import time

fn download(mut wg sync.WaitGroup, url string) {
    defer { wg.done() }
    println('开始下载: ${url}')
    time.sleep(100 * time.millisecond)  // 模拟下载
    println('完成下载: ${url}')
}

fn main() {
    urls := ['https://example.com/a', 'https://example.com/b', 'https://example.com/c']
    mut wg := sync.new_waitgroup()
    wg.add(urls.len)

    for url in urls {
        go download(mut wg, url)
    }

    wg.wait()
    println('所有下载完成')
}
```

## 原子操作

V语言通过 `sync.stdatomic` 模块提供C11原子操作支持，用于无锁编程：

```v
import sync.stdatomic

fn main() {
    // 原子整数
    mut x := atomic_int_new(0)
    x.add(1)       // 原子加
    x.sub(1)       // 原子减
    val := x.load() // 原子读取
    println('原子值: ${val}')
}
```

> **原子操作 vs 互斥锁**：原子操作不需要获取锁，性能更高，但只支持简单的读/写/加/减/比较交换等操作。对于复杂的临界区（涉及多个变量的复合操作），仍需使用互斥锁。

## 线程池

`sync.pool` 提供了可复用的协程池：

```v
import sync.pool

fn process_task(task_id int) {
    println('处理任务 ${task_id}')
}

fn main() {
    mut p := pool.new_pool()
    p.set_max_jobs(4)  // 最多4个并发任务

    for i in 0 .. 10 {
        p.work(fn [i] () {
            process_task(i)
        })
    }

    p.wait()  // 等待所有任务完成
}
```

## 常见陷阱与最佳实践

1. **忘记解锁**：始终使用 `defer { mutex.unlock() }` 确保解锁
2. **死锁**：避免在持有一个锁时再去获取另一个锁；如果必须获取多个锁，始终按相同顺序获取
3. **锁粒度**：锁的范围应尽可能小——只保护真正需要互斥的代码，不要把整个函数都锁住
4. **读写锁选择**：读多写少用 RwMutex，读写相当或写多用 Mutex（RwMutex 的写锁开销比 Mutex 更大）
5. **避免在锁内做IO**：文件读写、网络请求等耗时操作不应在锁内执行，否则会严重降低并发性能

## 小结

`sync` 模块提供了V语言的并发同步原语：Mutex（互斥锁，同一时刻只允许一个协程进入临界区）、RwMutex（读写锁，多读者并行+写者独占）、WaitGroup（等待一组协程完成）、原子操作（stdatomic，无锁编程）、线程池（pool，复用协程）。编写并发程序时，务必使用锁保护共享资源，并使用 `defer` 确保解锁。
