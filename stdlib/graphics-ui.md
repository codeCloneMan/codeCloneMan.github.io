---
title: gg/sokol/term.ui模块
---

# gg/sokol/term.ui模块

V语言的 gg、sokol 和 term.ui 模块分别提供2D图形绘制、底层图形API封装和终端UI框架。gg是V语言的高级2D图形库，sokol是对Sokol图形头文件的封装，term.ui是终端用户界面框架。

> 模块选择：需要2D绘图/简单游戏用gg；需要底层GPU控制/3D图形用sokol；需要终端TUI界面用term.ui。

## gg模块

gg模块是V语言的高级2D图形库，基于sokol_gfx实现，提供窗口创建、图形绘制、文字渲染和事件处理。适合2D游戏、数据可视化和图形工具开发。

### 导入方式

```v
import gg
import gx
```

gx模块提供图形基础类型（Color、Point、Rect等），通常与gg一起使用。

### 基本窗口与绘制

```v
import gg
import gx

fn main() {
    mut ctx := gg.new_context(
        width: 800
        height: 600
        title: 'V Graphics Demo'
        bg_color: gx.white
    )
    ctx.run()
}
```

### 颜色

```v
import gx

fn main() {
    // 预定义颜色
    red := gx.red
    green := gx.green
    blue := gx.blue

    // 自定义颜色（RGBA）
    custom := gx.Color{r: 128, g: 64, b: 255, a: 200}

    // 十六进制颜色
    hex_color := gx.hex(0xff6600)
}
```

## sokol模块

sokol模块是对Sokol单头文件C库的封装，提供跨平台的底层图形、音频和应用生命周期管理。Sokol是V语言图形系统的基石，gg模块就基于sokol构建。

> Sokol是什么：Sokol是Andre Weissflog开发的一系列单头文件C库，提供跨平台（Windows/macOS/Linux/iOS/Android/WebAssembly）的GPU图形、音频、窗口管理等API。体积小、无外部依赖、性能优秀。

### 导入方式

```v
import sokol.sapp
import sokol.gfx
import sokol.audio
```

### 子模块说明

| 子模块 | 功能 | 说明 |
|--------|------|------|
| sokol.sapp | 应用窗口 | 窗口创建、事件循环、输入处理 |
| sokol.gfx | 图形渲染 | GPU渲染管线、着色器、缓冲区 |
| sokol.sgl | 简易GL | 类似OpenGL 1.x的即时模式绘制 |
| sokol.audio | 音频 | 音频播放和流式音频 |
| sokol.sfons | 字体渲染 | 基于Fontstash的字体渲染 |
| sokol.c | C绑定 | Sokol C头文件的直接访问 |

## term.ui模块

term.ui模块提供终端用户界面（TUI）框架，用于构建交互式终端应用（类似htop、vim的界面风格）。支持键盘/鼠标事件、布局管理和自定义绘制。

> TUI vs GUI：TUI运行在终端中，不需要图形环境，适合服务器管理工具和系统监控。GUI需要图形环境，适合桌面应用。

### 导入方式

```v
import term.ui
```

### 基本TUI应用

```v
import term.ui

fn main() {
    mut ui := ui.init() or { panic(err) }
    defer { ui.cleanup() }

    mut counter := 0
    for {
        ui.frame()
        event := ui.event() or { break }

        match event.typ {
            .key_down {
                if event.key == .q || event.key == .esc {
                    break
                }
                if event.key == .space {
                    counter++
                }
            }
            else {}
        }

        ui.clear()
        ui.draw_text(0, 0, 'Press SPACE to count, Q to quit')
        ui.draw_text(0, 2, 'Count: ${counter}')
    }
}
```

## 小结

gg模块是V语言的高级2D图形库，提供窗口创建、图形绘制和动画支持；sokol模块是底层图形API封装（sapp窗口管理、gfx GPU渲染、audio音频、sgl简易绘制），是gg模块的基石；term.ui模块提供终端UI框架，支持键盘/鼠标事件和自定义绘制。2D游戏和数据可视化用gg，底层GPU控制用sokol，终端工具用term.ui。
