---
title: 并发编程
---

# 并发编程

V语言提供了简单而强大的并发编程支持。本章介绍线程、通道和并发安全。

> **新手提示**：并发编程是指程序同时执行多个任务的能力。想象一下，你可以同时下载多个文件，而不是一个一个地下载。V语言使用 `spawn` 创建线程，使用通道（channel）在线程间通信。并发编程可以提高程序性能，但也引入了数据竞争等复杂问题，需要小心处理。

## spawn 创建线程

使用 `spawn` 关键字创建新线程：

```v
import time

fn task(name string, duration int) {
    println('${name} 开始')
    time.sleep(duration * time.millisecond)
    println('${name} 完成')
}

fn main() {
    // spawn创建新线程
    t1 := spawn task('任务1', 100)
    t2 := spawn task('任务2', 200)

    // 等待线程完成
    t1.wait()
    t2.wait()

    println('所有任务完成')
}
```

## 共享变量与锁

使用 `shared` 和 `lock` 实现线程间安全共享数据：

```v
import time

struct Counter {
    mut:
    count int
}

fn increment(mut c Counter, times int) {
    for _ in 0 .. times {
        lock c {
            c.count += 1
        }
    }
}

fn main() {
    mut c := Counter{count: 0}

    t1 := spawn increment(mut c, 1000)
    t2 := spawn increment(mut c, 1000)

    t1.wait()
    t2.wait()

    println(c.count)  // 2000
}
```

### rlock 读锁

使用 `rlock` 进行读锁定，允许多个线程同时读取：

```v
struct Cache {
    mut:
    data map[string]string
}

fn read_cache(c Cache, key string) string {
    rlock c {
        return c.data[key] or { '' }
    }
}

fn write_cache(mut c Cache, key string, value string) {
    lock c {
        c.data[key] = value
    }
}
```

## channel 通道

通道用于线程间通信，遵循Go语言的CSP模型。推荐使用 `<-` 运算符进行发送和接收：

```v
fn producer(ch chan int) {
    for i in 1 .. 6 {
        ch <- i  // 发送值到通道
    }
}

fn consumer(ch chan int) {
    for _ in 0 .. 5 {
        val := <-ch or { break }  // 从通道接收值
        println('收到: ${val}')
    }
}

fn main() {
    ch := chan int{cap: 10}

    t1 := spawn producer(ch)
    t2 := spawn consumer(ch)

    t1.wait()
    t2.wait()
}
```

> **说明**：`chan int{cap: 10}` 创建一个容量为10的整数类型通道。通道是V语言中线程间通信的重要机制，遵循"不要通过共享内存来通信，而应通过通信来共享内存"的并发哲学。`cap` 参数指定通道的缓冲区大小，当缓冲区满时，发送操作会阻塞；当缓冲区为空时，接收操作会阻塞。

### 通道属性

```v
fn main() {
    // 创建带缓冲的通道
    ch := chan int{cap: 5}

    // 通道容量
    println(ch.cap)  // 5

    // 使用 <- 发送值
    ch <- 42 or { panic('通道已满') }

    // 使用 <- 接收值
    val := <-ch or { panic('通道为空') }
    println(val)  // 42
}
```

## select 通道选择

`select` 用于同时等待多个通道操作：

```v
fn main() {
    ch1 := chan int{cap: 1}
    ch2 := chan int{cap: 1}

    ch1 <- 1 or {}
    ch2 <- 2 or {}

    select {
        val := <-ch1 {
            println('ch1: ${val}')
        }
        val := <-ch2 {
            println('ch2: ${val}')
        }
    }
}
```

## 线程返回值

spawn创建的线程可以返回值：

```v
fn compute(n int) int {
    mut sum := 0
    for i in 1 .. n + 1 {
        sum += i
    }
    return sum
}

fn main() {
    t := spawn compute(100)
    result := t.wait()
    println(result)  // 5050
}
```

## 并发安全注意事项

1. **避免数据竞争**：使用 `lock`/`rlock` 保护共享数据
2. **优先使用通道**：通道比共享内存更安全
3. **不要忘记wait**：确保所有线程完成后再访问结果

```v
import time

fn safe_example() {
    // 安全：使用通道通信
    ch := chan int{cap: 1}
    spawn fn () {
        ch <- 42 or {}
    }()
    val := <-ch or { 0 }
    println(val)
}

fn main() {
    safe_example()
}
```

## 实用示例：并发下载

```v
import time

struct Result {
    url  string
    time int
}

fn fetch(url string, ch chan Result) {
    // 模拟网络请求
    ms := 100 + int(url[0]) % 200
    time.sleep(ms * time.millisecond)
    ch <- Result{url, ms} or {}
}

fn main() {
    urls := ['url1', 'url2', 'url3', 'url4']
    ch := chan Result{cap: 10}

    // 并发请求
    mut threads := []thread int{}
    for url in urls {
        threads << spawn fetch(url, ch)
    }

    // 收集结果
    for _ in urls {
        result := <-ch or { break }
        println('${result.url}: ${result.time}ms')
    }

    // 等待所有线程
    for t in threads {
        t.wait()
    }
}
```

## 小结

V语言的并发编程支持：spawn创建线程、shared/lock/rlock共享变量与锁、channel通道通信、select通道选择。V遵循"不要通过共享内存来通信，而应通过通信来共享内存"的并发哲学。
