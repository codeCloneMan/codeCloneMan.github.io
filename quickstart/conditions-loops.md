---
title: 条件与循环
---

# 条件与循环

本章学习控制程序流程的条件语句和循环语句。

## 条件语句

### if 语句

```v
fn main() {
    age := 18

    if age >= 18 {
        println('成年人')
    }
}
```

### if-else 语句

```v
fn main() {
    score := 75

    if score >= 60 {
        println('及格')
    } else {
        println('不及格')
    }
}
```

### 多条件判断

```v
fn main() {
    score := 85

    if score >= 90 {
        println('优秀')
    } else if score >= 80 {
        println('良好')
    } else if score >= 60 {
        println('及格')
    } else {
        println('不及格')
    }
}
```

### 逻辑运算符

```v
fn main() {
    age := 25
    has_id := true

    // && 表示"与"（两者都满足）
    if age >= 18 && has_id {
        println('可以进入')
    }

    is_vip := false
    // || 表示"或"（满足其一）
    if is_vip || age >= 60 {
        println('享受优惠')
    }

    // ! 表示"非"（取反）
    if !is_vip {
        println('普通用户')
    }
}
```

### if 作为表达式

```v
fn main() {
    a := 10
    b := 20

    // if 可以返回值
    max := if a > b { a } else { b }
    println('最大值: ${max}')
}
```

## match 语句

`match` 是多分支选择语句：

```v
fn main() {
    day := 3

    match day {
        1 { println('星期一') }
        2 { println('星期二') }
        3 { println('星期三') }
        4 { println('星期四') }
        5 { println('星期五') }
        6, 7 { println('周末') }
        else { println('无效日期') }
    }
}
```

## 循环

### for 循环

```v
fn main() {
    // 循环5次
    for i in 0 .. 5 {
        println('第 ${i} 次')
    }
}
```

输出：
```
第 0 次
第 1 次
第 2 次
第 3 次
第 4 次
```

### 遍历数组

```v
fn main() {
    fruits := ['苹果', '香蕉', '橙子']

    for fruit in fruits {
        println(fruit)
    }
}
```

### 带索引的遍历

```v
fn main() {
    names := ['Alice', 'Bob', 'Charlie']

    for i, name in names {
        println('${i}: ${name}')
    }
}
```

### 条件循环

```v
fn main() {
    mut count := 0

    for count < 5 {
        println(count)
        count += 1
    }
}
```

### 无限循环

```v
fn main() {
    mut i := 0

    for {
        if i >= 5 {
            break  // 退出循环
        }
        println(i)
        i += 1
    }
}
```

### break 和 continue

```v
fn main() {
    for i in 0 .. 10 {
        if i == 3 {
            continue  // 跳过当前迭代
        }
        if i == 7 {
            break     // 完全退出循环
        }
        println(i)
    }
}
```

输出：0, 1, 2, 4, 5, 6（跳过了3，到7时退出）

## 实战示例

### 猜数字游戏

```v
import os
import rand

fn main() {
    secret := rand.int_in_range(1, 101) or { 50 }
    mut attempts := 0

    println('猜数字游戏！我想了一个1-100之间的数字。')

    for {
        print('请输入你的猜测: ')
        guess_str := os.input('')
        guess := guess_str.int()
        attempts += 1

        if guess < secret {
            println('太小了！')
        } else if guess > secret {
            println('太大了！')
        } else {
            println('恭喜你猜对了！答案是 ${secret}')
            println('你用了 ${attempts} 次猜中')
            break
        }
    }
}
```

### 九九乘法表

```v
fn main() {
    for i in 1 .. 10 {
        for j in 1 .. (i + 1) {
            print('${j}x${i}=${i*j}\t')
        }
        println('')
    }
}
```

## 练习

1. 写一个程序，判断输入的年份是否是闰年
2. 写一个程序，计算1到100所有奇数的和
3. 写一个程序，打印一个直角三角形图案

## 小结

- `if` 进行条件判断，支持 `else if` 链
- `&&` 表示与，`||` 表示或，`!` 表示非
- `match` 是多分支选择语句
- `for i in 0 .. n` 循环n次
- `for item in array` 遍历数组
- `break` 退出循环，`continue` 跳过当前迭代

现在你已经掌握了V语言的基础，可以开始写 [第一个实用程序](./first-program.md) 了！
