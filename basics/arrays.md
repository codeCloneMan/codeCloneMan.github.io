---
title: 数组
---

# 数组

数组是V语言中最常用的数据结构之一，用于存储一组相同类型的元素。

## 创建数组

```v
fn main() {
    // 字面量创建
    nums := [1, 2, 3, 4, 5]
    println(nums)  // [1, 2, 3, 4, 5]

    // 创建空数组
    mut empty := []int{}
    println(empty.len)  // 0

    // 创建指定长度和默认值的数组
    zeros := []int{len: 5, init: 0}
    println(zeros)  // [0, 0, 0, 0, 0]

    // 创建并初始化
    ones := []int{len: 3, init: 1}
    println(ones)  // [1, 1, 1]
}
```

## 访问和修改元素

```v
fn main() {
    mut fruits := ['苹果', '香蕉', '橙子']

    // 访问元素
    println(fruits[0])  // 苹果
    println(fruits[1])  // 香蕉

    // 修改元素
    fruits[0] = '葡萄'
    println(fruits)  // ['葡萄', '香蕉', '橙子']

    // 获取长度
    println(fruits.len)  // 3
}
```

## 添加和删除元素

```v
fn main() {
    mut nums := [1, 2, 3]

    // 追加元素
    nums << 4
    println(nums)  // [1, 2, 3, 4]

    // 追加多个元素
    nums << [5, 6]
    println(nums)  // [1, 2, 3, 4, 5, 6]

    // 插入元素
    nums.insert(0, 0)  // 在索引0处插入0
    println(nums)  // [0, 1, 2, 3, 4, 5, 6]

    // 删除元素
    nums.delete(0)  // 删除索引0的元素
    println(nums)  // [1, 2, 3, 4, 5, 6]

    // 删除最后一个
    nums.pop()
    println(nums)  // [1, 2, 3, 4, 5]
}
```

## 遍历数组

```v
fn main() {
    scores := [85, 90, 78, 92, 88]

    // 遍历值
    for score in scores {
        println(score)
    }

    // 遍历索引和值
    for i, score in scores {
        println('学生${i}: ${score}分')
    }
}
```

## 数组切片

```v
fn main() {
    nums := [0, 1, 2, 3, 4, 5]

    // 切片 [start:end]
    slice1 := nums[1..4]
    println(slice1)  // [1, 2, 3]

    // 从开始切片
    slice2 := nums[..3]
    println(slice2)  // [0, 1, 2]

    // 切片到末尾
    slice3 := nums[3..]
    println(slice3)  // [3, 4, 5]
}
```

## 常用操作

### 过滤

```v
fn main() {
    nums := [1, 2, 3, 4, 5, 6]

    // 过滤出偶数
    evens := nums.filter(it % 2 == 0)
    println(evens)  // [2, 4, 6]
}
```

### 映射

```v
fn main() {
    nums := [1, 2, 3, 4]

    // 每个元素乘以2
    doubled := nums.map(it * 2)
    println(doubled)  // [2, 4, 6, 8]
}
```

### 归约

```v
fn main() {
    nums := [1, 2, 3, 4, 5]

    // 求和
    sum := nums.reduce(fn (acc int, it int) int {
        return acc + it
    }, 0)
    println(sum)  // 15
}
```

## 多维数组

```v
fn main() {
    // 二维数组
    matrix := [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ]

    println(matrix[0][0])  // 1
    println(matrix[1][2])  // 6
}
```

## 数组排序

```v
import arrays

fn main() {
    mut nums := [3, 1, 4, 1, 5, 9, 2]

    // 原地排序
    nums.sort()
    println(nums)  // [1, 1, 2, 3, 4, 5, 9]

    // 降序排序
    nums.sort(a > b)
    println(nums)  // [9, 5, 4, 3, 2, 1, 1]
}
```

## 实战示例

### 计算平均分

```v
fn main() {
    scores := [85, 90, 78, 92, 88, 76]

    mut sum := 0
    for score in scores {
        sum += score
    }

    average := f64(sum) / scores.len
    println('平均分: ${average:.1f}')
}
```

## 小结

- `[1, 2, 3]` 创建数组字面量
- `arr[0]` 访问元素，`arr[0] = val` 修改元素
- `arr << val` 追加元素
- `arr.filter(...)` 过滤元素
- `arr.map(...)` 映射转换
- `arr.sort()` 排序

接下来学习 [映射](../basics/maps.md)！
