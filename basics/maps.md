---
title: 映射
---

# 映射

映射（Map）是一种键值对数据结构，用于存储和查找数据。

## 创建映射

```v
fn main() {
    // 字面量创建
    scores := {
        'Alice': 85
        'Bob': 90
        'Charlie': 78
    }
    println(scores)

    // 创建空映射
    mut empty := map[string]int{}
    println(empty.len)  // 0
}
```

## 增删改查

```v
fn main() {
    mut user := map[string]string{}

    // 添加键值对
    user['name'] = 'Alice'
    user['email'] = 'alice@example.com'
    println(user)

    // 读取值
    name := user['name']
    println(name)  // Alice

    // 检查键是否存在
    if 'age' in user {
        println(user['age'])
    } else {
        println('age 不存在')
    }

    // 删除键值对
    user.delete('email')
    println(user)
}
```

## 遍历映射

```v
fn main() {
    colors := {
        'red': '红色'
        'green': '绿色'
        'blue': '蓝色'
    }

    // 遍历键值对
    for key, value in colors {
        println('${key} -> ${value}')
    }

    // 只遍历键
    for key, _ in colors {
        println(key)
    }
}
```

## 实战示例

### 单词计数

```v
import strings

fn main() {
    text := 'apple banana apple orange banana apple'
    words := text.split(' ')

    mut count := map[string]int{}
    for word in words {
        count[word] += 1
    }

    for word, num in count {
        println('${word}: ${num}')
    }
}
```

## 小结

- `{'key': value}` 创建映射
- `map[key]` 读取或设置值
- `key in map` 检查键是否存在
- `map.delete(key)` 删除键值对
- `for key, value in map` 遍历映射

接下来学习 [实用技能](../practical/file-io.md)！
