---
title: datatypes/arrays/maps模块
---

# datatypes/arrays/maps模块

V语言的 `datatypes`、`arrays` 和 `maps` 模块提供了高级数据结构和集合操作扩展。`datatypes` 包含有限状态机和无锁数据结构等特殊数据结构；`arrays` 提供数组的函数式操作（映射、过滤、分组、并行处理等）；`maps` 提供Map的扩展操作。这些模块是V语言内置集合类型（`[]T` 和 `map[K]V`）的有力补充。

> **与内置类型的区别**：V语言的 `[]T` 和 `map[K]V` 已经提供了基本的数组/映射操作（push、filter、map、keys等）。这三个模块提供的是更高级、更专业的操作——如数组的分组、并行处理、差异比较，以及无锁队列等并发数据结构。

## 导入方式

```v
import datatypes
import datatypes.fsm
import datatypes.lockfree
import arrays
import arrays.diff
import arrays.parallel
import maps
```

## arrays模块

### 函数式操作

`arrays` 模块提供了类似函数式编程的数组操作，让数据处理更简洁：

```v
import arrays

fn main() {
    nums := [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    // 分组：按条件将数组分为两组
    evens, odds := arrays.partition(nums, fn (n int) bool {
        return n % 2 == 0
    })
    println('偶数: ${evens}')  // [2, 4, 6, 8, 10]
    println('奇数: ${odds}')  // [1, 3, 5, 7, 9]

    // 去重
    dup := [1, 2, 2, 3, 3, 3, 4]
    unique := arrays.unique(dup)
    println('去重: ${unique}')  // [1, 2, 3, 4]

    // 展平嵌套数组
    nested := [[1, 2], [3, 4], [5, 6]]
    flat := arrays.flatten(nested)
    println('展平: ${flat}')  // [1, 2, 3, 4, 5, 6]
}
```

### 分组与排序

```v
import arrays

fn main() {
    struct Person { name string; age int }
    people := [
        Person{name: 'Alice', age: 30},
        Person{name: 'Bob', age: 25},
        Person{name: 'Charlie', age: 30},
        Person{name: 'Dave', age: 25},
    ]

    // 按年龄分组
    groups := arrays.group(people, fn (p Person) int {
        return p.age
    })
    for age, group in groups {
        println('年龄${age}: ${group.len}人')
    }
}
```

### 数组差异比较

`arrays.diff` 模块提供数组差异计算，类似Git的diff算法：

```v
import arrays.diff

fn main() {
    old := ['line1', 'line2', 'line3', 'line4']
    new_ := ['line1', 'line2_modified', 'line3', 'line5']

    // 计算差异
    changes := diff.diff(old, new_)
    for change in changes {
        println(change)
    }
}
```

### 并行处理

`arrays.parallel` 模块提供数组的并行处理，利用多核加速计算密集型任务：

```v
import arrays.parallel

fn main() {
    data := [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    // 并行映射（每个元素在独立线程中处理）
    results := parallel.map(data, fn (n int) int {
        return n * n  // 计算平方
    })
    println('平方: ${results}')

    // 并行过滤
    big := parallel.filter(data, fn (n int) bool {
        return n > 5
    })
    println('大于5: ${big}')
}
```

## maps模块

`maps` 模块提供Map的扩展操作：

```v
import maps

fn main() {
    m := {
        'a': 1
        'b': 2
        'c': 3
    }

    // 反转键值
    inverted := maps.invert(m)
    println(inverted)  // {1: 'a', 2: 'b', 3: 'c'}

    // 过滤
    filtered := maps.filter(m, fn (k string, v int) bool {
        return v > 1
    })
    println(filtered)  // {'b': 2, 'c': 3}
}
```

## datatypes模块

### 有限状态机（FSM）

`datatypes.fsm` 提供有限状态机实现，适用于协议解析、工作流引擎、游戏AI等场景：

```v
import datatypes.fsm

fn main() {
    mut machine := fsm.new_machine()

    // 定义状态
    machine.add_state('idle')
    machine.add_state('running')
    machine.add_state('paused')
    machine.add_state('stopped')

    // 定义转换规则
    machine.add_transition('idle', 'start', 'running')
    machine.add_transition('running', 'pause', 'paused')
    machine.add_transition('paused', 'resume', 'running')
    machine.add_transition('running', 'stop', 'stopped')

    // 设置初始状态
    machine.set_initial_state('idle')

    // 执行状态转换
    machine.event('start') or { panic(err) }
    println('当前状态: ${machine.current_state()}')  // running

    machine.event('pause') or { panic(err) }
    println('当前状态: ${machine.current_state()}')  // paused

    machine.event('resume') or { panic(err) }
    println('当前状态: ${machine.current_state()}')  // running
}
```

> **FSM应用场景**：网络协议状态管理（TCP连接状态）、订单状态流转（待支付->已支付->已发货->已完成）、游戏角色状态（站立->行走->奔跑->跳跃）、正则表达式引擎。

### 无锁数据结构

`datatypes.lockfree` 提供无锁（lock-free）并发数据结构，使用原子操作而非互斥锁实现线程安全，性能更高：

```v
import datatypes.lockfree

fn main() {
    // 无锁队列（多生产者多消费者安全）
    mut queue := lockfree.new_queue[int]()
    queue.push(1)
    queue.push(2)
    queue.push(3)

    val := queue.pop() or { 0 }
    println('弹出: ${val}')  // 1

    println('队列长度: ${queue.len}')
}
```

> **无锁 vs 加锁**：无锁数据结构在高并发场景下性能更好（不需要获取/释放锁），但实现更复杂，功能有限（通常只支持push/pop等简单操作）。对于复杂的并发访问模式，仍建议使用 `sync.Mutex`。

## 实用示例：数据分析管道

```v
import arrays
import math

fn main() {
    // 模拟销售数据
    struct Sale { product string; amount f64; region string }
    sales := [
        Sale{product: 'A', amount: 100.0, region: 'north'},
        Sale{product: 'B', amount: 200.0, region: 'south'},
        Sale{product: 'A', amount: 150.0, region: 'north'},
        Sale{product: 'C', amount: 300.0, region: 'east'},
        Sale{product: 'B', amount: 250.0, region: 'north'},
        Sale{product: 'A', amount: 180.0, region: 'south'},
    ]

    // 按产品分组
    groups := arrays.group(sales, fn (s Sale) string {
        return s.product
    })

    // 计算每组的总销售额
    for product, group in groups {
        mut total := 0.0
        for sale in group {
            total += sale.amount
        }
        println('产品${product}: 总额 ${total:.2f}')
    }

    // 所有销售额
    amounts := sales.map(fn (s Sale) f64 { return s.amount })
    mut sum := 0.0
    for a in amounts { sum += a }
    avg := sum / f64(amounts.len)
    println('平均销售额: ${avg:.2f}')
}
```

## 小结

`arrays` 模块提供数组高级操作：partition（分组）、unique（去重）、flatten（展平）、group（按键分组）、diff（差异比较）、parallel（并行处理）。`maps` 模块提供Map扩展：invert（反转键值）、filter（过滤）。`datatypes` 模块提供特殊数据结构：fsm（有限状态机，用于状态流转管理）、lockfree（无锁并发数据结构，高场景性能优于加锁方案）。这些模块是V语言内置集合类型的专业级补充。
