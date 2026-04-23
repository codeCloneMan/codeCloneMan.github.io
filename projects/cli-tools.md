---
title: CLI工具集
---

# 项目一：CLI工具集

本项目将创建一个实用的命令行工具集，包含多个小工具。

## 项目结构

```
cli-tools/
├── main.v
├── tools/
│   ├── calc.v    # 计算器
│   ├── greet.v   # 问候工具
│   └── convert.v # 单位转换
```

## 完整代码

### main.v

```v
import os

fn main() {
    if os.args.len < 2 {
        show_help()
        return
    }

    command := os.args[1]

    match command {
        'calc' { run_calc() }
        'greet' { run_greet() }
        'convert' { run_convert() }
        'help' { show_help() }
        else {
            println('未知命令: ${command}')
            show_help()
        }
    }
}

fn show_help() {
    println('CLI工具集 v1.0')
    println('')
    println('用法: cli <命令> [参数]')
    println('')
    println('命令:')
    println('  calc <a> <op> <b>    计算器')
    println('  greet <名字>          问候')
    println('  convert <值> <单位>   单位转换')
    println('  help                 显示帮助')
}

fn run_calc() {
    if os.args.len < 5 {
        println('用法: calc <数字1> <运算符> <数字2>')
        println('运算符: + - * /')
        return
    }

    a := os.args[2].f64()
    op := os.args[3]
    b := os.args[4].f64()

    mut result := 0.0
    match op {
        '+' { result = a + b }
        '-' { result = a - b }
        '*' { result = a * b }
        '/' {
            if b == 0 {
                println('错误: 除数不能为零')
                return
            }
            result = a / b
        }
        else {
            println('未知运算符: ${op}')
            return
        }
    }

    println('${a} ${op} ${b} = ${result}')
}

fn run_greet() {
    if os.args.len < 3 {
        println('用法: greet <名字>')
        return
    }

    name := os.args[2]
    hour := 14  // 简化示例

    mut greeting := ''
    if hour < 12 {
        greeting = '早上好'
    } else if hour < 18 {
        greeting = '下午好'
    } else {
        greeting = '晚上好'
    }

    println('${greeting}, ${name}!')
}

fn run_convert() {
    if os.args.len < 4 {
        println('用法: convert <值> <单位>')
        println('单位: c2f(摄氏转华氏) f2c(华氏转摄氏) km2mi(公里转英里)')
        return
    }

    value := os.args[2].f64()
    unit := os.args[3]

    mut result := 0.0
    mut result_unit := ''

    match unit {
        'c2f' {
            result = value * 9/5 + 32
            result_unit = '°F'
        }
        'f2c' {
            result = (value - 32) * 5/9
            result_unit = '°C'
        }
        'km2mi' {
            result = value * 0.621371
            result_unit = 'miles'
        }
        'mi2km' {
            result = value * 1.60934
            result_unit = 'km'
        }
        else {
            println('未知单位转换: ${unit}')
            return
        }
    }

    println('${value} -> ${result:.2} ${result_unit}')
}
```

## 运行示例

```bash
# 编译
v main.v -o cli

# 计算器
./cli calc 10 + 5      # 15
./cli calc 20 - 8      # 12
./cli calc 6 '*' 7     # 42

# 问候
./cli greet Alice      # 下午好, Alice!

# 单位转换
./cli convert 100 c2f  # 212.00 °F
./cli convert 100 km2mi # 62.14 miles

# 帮助
./cli help
```

## 学到的技能

- 命令行参数解析
- 子命令设计
- 错误处理
- 模块化代码组织

接下来学习 [文件批处理工具](./file-batch.md)！
