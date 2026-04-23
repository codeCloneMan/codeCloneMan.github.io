---
title: term模块
---

# term模块

V语言的 `term` 模块提供了终端颜色和样式控制功能，用于创建美观的命令行界面输出。

## 导入方式

```v
import term
```

## 颜色输出

### 前景色

```v
import term

fn main() {
    // 彩色文本
    println(term.red('红色文本'))
    println(term.green('绿色文本'))
    println(term.yellow('黄色文本'))
    println(term.blue('蓝色文本'))
    println(term.magenta('品红文本'))
    println(term.cyan('青色文本'))
    println(term.gray('灰色文本'))
    println(term.white('白色文本'))
}
```

### 背景色

```v
import term

fn main() {
    // 彩色背景
    println(term.bg_red('红色背景'))
    println(term.bg_green('绿色背景'))
    println(term.bg_yellow('黄色背景'))
    println(term.bg_blue('蓝色背景'))
    println(term.bg_magenta('品红背景'))
    println(term.bg_cyan('青色背景'))
}
```

### 组合颜色

```v
import term

fn main() {
    // 前景色+背景色组合
    msg := term.bg_blue(term.white(' 白字蓝底 '))
    println(msg)

    // 使用format组合
    header := term.format('重要通知', .bold, .green)
    println(header)
}
```

## 样式控制

### 基本样式

```v
import term

fn main() {
    // 粗体
    println(term.bold('粗体文本'))

    // 下划线
    println(term.underline('下划线文本'))

    // 斜体
    println(term.italic('斜体文本'))

    // 暗淡
    println(term.dim('暗淡文本'))

    // 闪烁
    // println(term.blink('闪烁文本'))

    // 反转前景/背景
    println(term.reverse('反转文本'))
}
```

### 组合样式

```v
import term

fn main() {
    // 粗体+颜色
    println(term.bold(term.green('成功!')))

    // 粗体+下划线+颜色
    msg := term.bold(term.underline(term.cyan('重要信息')))
    println(msg)

    // 使用format方法组合多个样式
    styled := term.format('警告', .bold, .yellow, .underline)
    println(styled)
}
```

## 光标操作

### 清屏

```v
import term

fn main() {
    // 清除屏幕
    // term.clear()

    // 清除当前行
    // term.clear_line()
}
```

### 光标移动

```v
import term

fn main() {
    // 移动光标到指定位置
    // term.move_cursor(row: 5, col: 10)

    // 隐藏光标
    // term.hide_cursor()

    // 显示光标
    // term.show_cursor()
}
```

## 终端信息

```v
import term

fn main() {
    // 检查终端是否支持颜色
    can_color := term.can_show_color()
    println('支持彩色输出: ${can_color}')

    // 获取终端大小
    w, h := term.get_terminal_size() or { 80, 24 }
    println('终端宽度: ${w}')
    println('终端高度: ${h}')
}
```

## 进度指示

```v
import term

fn progress_bar(current int, total int, width int) string {
    ratio := f64(current) / f64(total)
    filled := int(ratio * f64(width))
    mut bar := ''
    for _ in 0 .. filled {
        bar += '█'
    }
    for _ in filled .. width {
        bar += '░'
    }
    percent := int(ratio * 100.0)
    return term.green('[${bar}] ${percent}%')
}

fn main() {
    total := 100
    for i in 0 .. total + 1 {
        bar := progress_bar(i, total, 30)
        print('\r${bar}')
        // 模拟工作
    }
    println('')
}
```

## 实用示例：彩色日志输出器

```v
import term
import time

enum LogLevel {
    debug
    info
    warn
    error
}

fn (l LogLevel) str() string {
    return match l {
        .debug { 'DEBUG' }
        .info { 'INFO ' }
        .warn { 'WARN ' }
        .error { 'ERROR' }
    }
}

fn (l LogLevel) color() fn (string) string {
    return match l {
        .debug { term.dim }
        .info { term.green }
        .warn { term.yellow }
        .error { term.red }
    }
}

fn log(level LogLevel, message string) {
    timestamp := time.now().format('HH:mm:ss')
    level_str := level.color()(term.bold(level.str()))
    println('${timestamp} [${level_str}] ${message}')
}

fn main() {
    log(.debug, '应用程序启动')
    log(.info, '服务器监听在端口 8080')
    log(.warn, '配置文件未找到，使用默认值')
    log(.error, '数据库连接失败')

    // 带变量的日志
    port := 3000
    log(.info, '开发服务器运行在 http://localhost:${port}')

    // 分隔线
    println(term.bold(term.cyan('═══════════════════════════════════════')))
    log(.info, term.green('所有系统正常运行'))
}
```

## 小结

`term` 模块提供了终端输出控制功能：颜色输出（red、green、yellow、blue、magenta、cyan、gray、white）、背景色（bg_red、bg_green等）、样式控制（bold、underline、italic、dim、reverse）、光标操作（clear、move_cursor、hide_cursor、show_cursor）、终端信息（can_show_color、get_terminal_size）。使用term模块可以创建美观的命令行界面。
