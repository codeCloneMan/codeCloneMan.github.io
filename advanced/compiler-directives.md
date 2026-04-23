---
title: 编译器指令
---

# 编译器指令

V语言提供编译时指令，用于条件编译、代码嵌入和编译时计算。本章介绍V语言的编译器指令。

## 编译时条件 $if

`$if` 用于根据编译条件包含或排除代码：

```v
fn main() {
    $if windows {
        println('Windows平台')
    } $else $if linux {
        println('Linux平台')
    } $else $if macos {
        println('macOS平台')
    }

    // 检查调试模式
    $if debug {
        println('调试模式')
    }

    // 检查生产模式
    $if prod {
        println('生产模式')
    }
}
```

### 内置编译条件

| 条件 | 说明 |
|------|------|
| `windows` | Windows平台 |
| `linux` | Linux平台 |
| `macos` | macOS平台 |
| `debug` | 调试模式 |
| `prod` | 生产模式 |
| `tinyc` | 使用tinyc编译器 |
| `gcc` | 使用GCC编译 |
| `msvc` | 使用MSVC编译 |
| `x64` | 64位架构 |
| `x32` | 32位架构 |
| `big_endian` | 大端序 |
| `little_endian` | 小端序 |

### 自定义编译条件

```bash
# 使用 -d 定义自定义条件
v -d use_ssl run main.v
```

```v
fn main() {
    $if use_ssl ? {
        println('使用SSL')
    } $else {
        println('不使用SSL')
    }
}
```

## $embed 嵌入文件

`$embed` 在编译时将文件内容嵌入到二进制文件中：

```v
fn main() {
    // 嵌入文件为字符串
    content := $embed('config.txt')
    println(content)

    // 嵌入文件为字节数组
    data := $embed('data.bin', .raw)
    println(data.len)
}
```

> **用途**：将配置文件、模板、静态资源等嵌入到可执行文件中，实现单文件部署。

## 编译时环境变量

```v
fn main() {
    // 读取编译时环境变量
    version := $env('V_VERSION')
    println('V版本: ${version}')
}
```

## 属性标签

V 语言支持为函数和结构体添加属性标签。当前教程统一使用 `@[attr]` 写法；若你在旧资料里看到 `[attr]`，请以当前官方文档与编译器行为为准。

### @[inline]

内联函数提示：

```v
@[inline]
fn fast_add(a int, b int) int {
    return a + b
}

fn main() {
    println(fast_add(1, 2))  // 3
}
```

### @[direct_array_access]

跳过数组越界检查：

```v
@[direct_array_access]
fn fast_get(arr []int, idx int) int {
    return arr[idx]  // 不检查越界
}

fn main() {
    arr := [1, 2, 3]
    println(fast_get(arr, 0))  // 1
}
```

> **警告**：跳过越界检查可能导致未定义行为。

### @[unsafe]

标记整个函数为unsafe：

```v
@[unsafe]
fn dangerous_operation() {
    // 不安全操作...
}

fn main() {
    unsafe {
        dangerous_operation()
    }
}
```

### @[trace]

函数调用追踪：

```v
@[trace]
fn my_function(x int) int {
    return x * 2
}

fn main() {
    println(my_function(5))
    // 输出包含函数进入/退出信息
}
```

### @[live]

热重载（开发时修改函数代码无需重启）：

```v
@[live]
fn render() {
    println('渲染中...')
}

fn main() {
    for {
        render()
    }
}
```

> 使用 `v -live run main.v` 启用热重载。

## $for 编译时遍历

`$for` 在编译时遍历结构体字段：

```v
struct User {
    name  string
    age   int
    email string
}

fn main() {
    u := User{name: 'Alice', age: 30, email: 'alice@example.com'}

    $for field in User.fields {
        println('${field.name}: ${u.${field}}')
    }
    // name: Alice
    // age: 30
    // email: alice@example.com
}
```

## 编译时字符串

```v
fn main() {
    // $vmodule 返回当前模块名
    // $vexe 返回V可执行文件路径
    // $vhash 返回V编译器git hash
    // $vmod_file 返回v.mod文件路径
}
```

## 小结

V语言的编译器指令提供强大的编译时能力：`$if` 条件编译、`$embed` 文件嵌入、`$env` 环境变量、`$for` 编译时遍历、属性标签（@[inline]、@[direct_array_access]、@[unsafe]、@[trace]、@[live]）。这些指令使V语言能够灵活应对不同平台和编译配置。
