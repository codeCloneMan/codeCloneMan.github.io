---
title: time模块
---

# time模块

V语言的 `time` 模块提供了时间日期处理功能，包括时间创建、格式化、解析、计时和定时器等。

> **新手提示**：`time` 模块用于处理所有与时间相关的操作。你可以获取当前时间、格式化时间显示、计算时间差、设置延时等。在日志记录、性能分析、定时任务等场景中，时间处理是必不可少的。

## 导入方式

```v
import time
```

## 核心类型

### Time

`time.Time` 表示一个时间点：

```v
import time

fn main() {
    now := time.now()
    println(now)  // 2026-04-18 10:30:00
}
```

### Duration

`time.Duration` 表示时间间隔：

```v
import time

fn main() {
    d := time.duration(5 * time.second)
    println(d)  // 5s
}
```

### StopWatch

`time.StopWatch` 用于精确计时：

```v
import time

fn main() {
    mut sw := time.new_stopwatch()
    // ... 执行一些操作
    elapsed := sw.elapsed()
    println('耗时: ${elapsed.milliseconds()}ms')
}
```

## 时间创建

### 当前时间

```v
import time

fn main() {
    // 当前本地时间
    now := time.now()
    println(now)

    // 当前UTC时间
    utc := time.utc()
    println(utc)

    // 时间戳（秒）
    unix_time := time.now().unix
    println('Unix时间戳: ${unix_time}')

    // 时间戳（纳秒）
    unix_nano := time.now().unix_timestamp_nano()
    println('纳秒时间戳: ${unix_nano}')
}
```

### 指定时间

```v
import time

fn main() {
    // 从年月日创建
    t := time.new(year: 2026, month: 4, day: 18)
    println(t)

    // 从时间戳创建
    t2 := time.unix(1713427200)
    println(t2)
}
```

## 格式化与解析

### 格式化输出

```v
import time

fn main() {
    now := time.now()

    // 默认格式
    println(now.format())

    // 自定义格式
    println(now.format('YYYY-MM-DD'))
    println(now.format('YYYY-MM-DD HH:mm:ss'))
    println(now.format('YYYY/MM/DD HH:mm'))

    // 带毫秒
    println(now.format_ss())

    // 带微秒
    println(now.format_ss_micro())
}
```

### 解析时间字符串

```v
import time

fn main() {
    // 解析标准格式
    t := time.parse('2026-04-18 10:30:00') or { panic(err) }
    println(t)

    // 解析日期
    t2 := time.parse('2026-04-18') or { panic(err) }
    println(t2)

    // 解析自定义格式
    t3 := time.parse_format('18/04/2026', 'DD/MM/YYYY') or { panic(err) }
    println(t3)
}
```

## 时间组件访问

```v
import time

fn main() {
    now := time.now()

    println('年: ${now.year}')
    println('月: ${now.month}')
    println('日: ${now.day}')
    println('时: ${now.hour}')
    println('分: ${now.minute}')
    println('秒: ${now.second}')
    println('毫秒: ${now.microsecond}')

    // 星期几（0=周日，1=周一，...）
    weekday := now.weekday()
    println('星期: ${weekday}')
}
```

## 时间运算

```v
import time

fn main() {
    now := time.now()

    // 加减时间
    tomorrow := now.add_days(1)
    yesterday := now.add_days(-1)
    next_hour := now.add(time.hour)

    println('明天: ${tomorrow}')
    println('昨天: ${yesterday}')
    println('下一小时: ${next_hour}')

    // 时间差
    diff := tomorrow - now
    println('差值: ${diff.hours()} 小时')

    // 比较时间
    println(now < tomorrow)  // true
    println(now > yesterday)  // true
}
```

## 计时

### StopWatch

```v
import time

fn main() {
    mut sw := time.new_stopwatch()

    // 模拟耗时操作
    mut sum := 0
    for i in 0 .. 1000000 {
        sum += i
    }

    elapsed := sw.elapsed()
    println('耗时: ${elapsed.milliseconds()}ms')
    println('耗时: ${elapsed.microseconds()}us')
    println('耗时: ${elapsed.seconds():.3f}s')
}
```

### sleep

```v
import time

fn main() {
    println('开始...')
    time.sleep(1 * time.second)
    println('1秒后')
    time.sleep(500 * time.millisecond)
    println('又0.5秒后')
}
```

## 定时器

```v
import time

fn main() {
    // 获取当前tick数
    t1 := time.ticks()
    time.sleep(100 * time.millisecond)
    t2 := time.ticks()
    println('间隔: ${t2 - t1}ms')
}
```

## 实用示例：任务耗时统计器

```v
import time

struct TaskTimer {
    name string
    start time.Time
}

fn start_task(name string) TaskTimer {
    println('[开始] ${name}')
    return TaskTimer{
        name: name
        start: time.now()
    }
}

fn (t TaskTimer) finish() {
    elapsed := time.now() - t.start
    println('[完成] ${t.name} - 耗时: ${elapsed.milliseconds()}ms')
}

fn slow_task() {
    time.sleep(150 * time.millisecond)
}

fn fast_task() {
    time.sleep(30 * time.millisecond)
}

fn main() {
    mut t1 := start_task('慢任务')
    slow_task()
    t1.finish()

    mut t2 := start_task('快任务')
    fast_task()
    t2.finish()

    mut t3 := start_task('总耗时')
    slow_task()
    fast_task()
    t3.finish()
}
```

## 小结

`time` 模块提供了完整的时间处理功能：时间创建（now、utc、new、unix）、格式化/解析（format、parse、parse_format）、时间组件访问（year、month、day、hour等）、时间运算（add、add_days、比较）、计时（StopWatch、elapsed）、定时（sleep、ticks）。V语言的时间模块API简洁直观，支持链式调用。
