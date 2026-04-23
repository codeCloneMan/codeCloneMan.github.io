---
title: 命令行参数
---

# 命令行参数

本章学习如何处理命令行参数，构建交互式CLI工具。

## 基础参数

```v
import os

fn main() {
    // os.args[0] 是程序名
    println('程序名: ${os.args[0]}')

    // 遍历所有参数
    for i, arg in os.args {
        println('args[${i}] = ${arg}')
    }
}
```

运行：
```bash
v run args.v hello world
# 输出:
# 程序名: args.v
# args[0] = args.v
# args[1] = hello
# args[2] = world
```

## 参数检查

```v
import os

fn main() {
    if os.args.len < 2 {
        println('用法: greet <名字>')
        return
    }

    name := os.args[1]
    println('你好, ${name}!')
}
```

## 实现子命令

```v
import os

fn main() {
    if os.args.len < 2 {
        println('用法: tool <命令> [参数]')
        println('命令:')
        println('  greet <名字>   - 打招呼')
        println('  add <a> <b>   - 加法')
        println('  version       - 显示版本')
        return
    }

    command := os.args[1]

    match command {
        'greet' {
            if os.args.len < 3 {
                println('用法: greet <名字>')
                return
            }
            println('你好, ${os.args[2]}!')
        }
        'add' {
            if os.args.len < 4 {
                println('用法: add <数字1> <数字2>')
                return
            }
            a := os.args[2].int()
            b := os.args[3].int()
            println('${a} + ${b} = ${a + b}')
        }
        'version' {
            println('v1.0.0')
        }
        else {
            println('未知命令: ${command}')
        }
    }
}
```

## 实战：带选项的工具

```v
import os

struct Options {
    verbose bool
    output  string
    input   string
}

fn parse_args() Options {
    mut opts := Options{}

    mut i := 1
    for i < os.args.len {
        arg := os.args[i]

        match arg {
            '-v', '--verbose' {
                opts.verbose = true
            }
            '-o', '--output' {
                if i + 1 < os.args.len {
                    i++
                    opts.output = os.args[i]
                }
            }
            else {
                if !arg.starts_with('-') {
                    opts.input = arg
                }
            }
        }
        i++
    }

    return opts
}

fn main() {
    opts := parse_args()

    if opts.verbose {
        println('详细模式开启')
        println('输入: ${opts.input}')
        println('输出: ${opts.output}')
    }

    if opts.input == '' {
        println('请指定输入文件')
        return
    }

    println('处理文件: ${opts.input}')
}
```

运行：
```bash
v run tool.v -v input.txt -o output.txt
```

## 小结

- `os.args` 获取所有命令行参数
- `os.args[0]` 是程序名
- 手动解析参数实现子命令和选项
- 对于复杂CLI，可以使用 `flag` 模块

接下来学习 [时间日期](./time.md)！
