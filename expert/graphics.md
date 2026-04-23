---
title: 图形编程
---

# 图形编程

V语言内置了图形编程支持，使用sokol图形库。本章介绍V语言的图形编程能力。

## gg 模块（2D绘图）

`gg` 是V语言内置的2D图形模块，基于sokol_gfx：

```v
import gg
import gx

struct App {
    gg.Context
}

fn main() {
    mut app := &App{}
    app = gg.new_context(
        width:  600
        height: 400
        window_title: 'V图形示例'
        bg_color: gx.white
        frame_fn: frame
        user_data: app
    )
    app.run()
}

fn frame(mut app App) {
    app.gg.begin()
    // 绘制矩形
    app.gg.draw_rect(50, 50, 200, 100, gx.blue)
    // 绘制文字
    app.gg.draw_text(100, 100, 'Hello, V!', gx.black)
    app.gg.end()
}
```

## 基本绘图操作

### 绘制矩形

```v
fn frame(mut app App) {
    app.gg.begin()

    // 填充矩形
    app.gg.draw_rect(10, 10, 100, 50, gx.red)
    app.gg.draw_rect(120, 10, 100, 50, gx.blue)

    app.gg.end()
}
```

### 绘制圆形

```v
fn frame(mut app App) {
    app.gg.begin()

    // 绘制圆形
    app.gg.draw_circle(150, 150, 50, gx.green)

    app.gg.end()
}
```

### 绘制线条

```v
fn frame(mut app App) {
    app.gg.begin()

    // 绘制线条
    app.gg.draw_line(10, 10, 200, 200, gx.black)

    app.gg.end()
}
```

### 绘制文字

```v
fn frame(mut app App) {
    app.gg.begin()

    // 绘制文字
    app.gg.draw_text(100, 100, 'V语言', gx.black)

    app.gg.end()
}
```

## 颜色

使用 `gx` 模块处理颜色：

```v
import gx

fn main() {
    // 预定义颜色
    red := gx.red
    green := gx.green
    blue := gx.blue
    white := gx.white
    black := gx.black

    // 自定义颜色（RGBA）
    custom := gx.Color{r: 128, g: 64, b: 255, a: 255}

    println(red)
    println(custom)
}
```

## 事件处理

### 鼠标事件

```v
import gg
import gx

struct App {
    gg.Context
    mut:
    mouse_x int
    mouse_y int
}

fn frame(mut app App) {
    app.gg.begin()
    app.gg.draw_text(10, 30, '鼠标: (${app.mouse_x}, ${app.mouse_y})', gx.black)
    app.gg.end()
}

fn on_click(mut app App, x int, y int, button gg.MouseButton, is_down bool, is_shift bool, is_ctrl bool, is_alt bool) {
    if is_down {
        app.mouse_x = x
        app.mouse_y = y
    }
}

fn main() {
    mut app := &App{}
    app = gg.new_context(
        width:  600
        height: 400
        window_title: '鼠标事件'
        bg_color: gx.white
        frame_fn: frame
        click_fn: on_click
        user_data: app
    )
    app.run()
}
```

### 键盘事件

```v
fn on_key(mut app App, code gg.KeyCode, modifier gg.Modifier, is_down bool) {
    if is_down {
        println('按键: ${code}')
    }
}
```

## sokol 图形库

V语言通过sokol提供底层图形API：

- **sokol_gfx** — 跨平台3D图形API
- **sokol_gp** — 2D绘图API
- **sokol_app** — 窗口和事件管理
- **sokol_time** — 时间管理

### 3D图形

```v
// V的sokol绑定可以直接进行3D图形编程
// 适合游戏开发和3D可视化
```

## 实用示例：简单画板

```v
import gg
import gx

struct App {
    gg.Context
    mut:
    points []gx.Point
}

fn frame(mut app App) {
    app.gg.begin()

    // 绘制所有点
    for point in app.points {
        app.gg.draw_circle(point.x, point.y, 5, gx.blue)
    }

    app.gg.end()
}

fn on_click(mut app App, x int, y int, button gg.MouseButton, is_down bool, is_shift bool, is_ctrl bool, is_alt bool) {
    if is_down {
        app.points << gx.Point{x: x, y: y}
    }
}

fn main() {
    mut app := &App{}
    app = gg.new_context(
        width:  800
        height: 600
        window_title: 'V画板'
        bg_color: gx.white
        frame_fn: frame
        click_fn: on_click
        user_data: app
    )
    app.run()
}
```

## 小结

V语言的图形编程通过gg模块（2D）和sokol库（3D）提供：基本绘图（矩形/圆形/线条/文字）、颜色处理（gx模块）、鼠标和键盘事件处理、窗口管理。V的图形编程适合游戏开发、数据可视化和GUI应用。
