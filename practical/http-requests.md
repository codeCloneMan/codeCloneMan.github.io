---
title: 网络请求
---

# 网络请求

本章学习如何在V语言中进行HTTP请求，调用API获取数据。

## 发送GET请求

```v
import net.http

fn main() {
    // 发送GET请求
    resp := http.get('https://api.github.com/users/vlang') or {
        println('请求失败: ${err}')
        return
    }

    println('状态码: ${resp.status_code}')
    println('响应体: ${resp.body}')
}
```

## 发送POST请求

```v
import net.http

fn main() {
    data := '{"name": "test", "value": 123}'

    resp := http.post('https://httpbin.org/post', data) or {
        println('请求失败: ${err}')
        return
    }

    println('响应: ${resp.body}')
}
```

## 自定义请求

```v
import net.http

fn main() {
    mut req := http.Request{
        url: 'https://api.example.com/data'
        method: .get
    }

    // 添加请求头
    req.add_header('Authorization', 'Bearer token123')
    req.add_header('Accept', 'application/json')

    resp := req.do() or {
        println('请求失败')
        return
    }

    println(resp.body)
}
```

## 解析JSON响应

```v
import net.http
import json

struct GithubUser {
    login     string
    id        int
    avatar_url string
    html_url  string
}

fn main() {
    resp := http.get('https://api.github.com/users/vlang') or {
        println('请求失败')
        return
    }

    user := json.decode(GithubUser, resp.body) or {
        println('解析失败')
        return
    }

    println('用户名: ${user.login}')
    println('ID: ${user.id}')
    println('主页: ${user.html_url}')
}
```

## 实战：天气查询工具

```v
import net.http
import json
import os

struct Weather {
    city    string
    temp    f64
    weather string
}

fn get_weather(city string) !Weather {
    // 使用免费的天气API示例
    url := 'https://api.example.com/weather?q=${city}'

    resp := http.get(url)!
    data := json.decode(Weather, resp.body)!

    return data
}

fn main() {
    if os.args.len < 2 {
        println('用法: weather <城市名>')
        return
    }

    city := os.args[1]
    weather := get_weather(city) or {
        println('获取天气失败')
        return
    }

    println('城市: ${weather.city}')
    println('温度: ${weather.temp}°C')
    println('天气: ${weather.weather}')
}
```

## 小结

- `http.get(url)` 发送GET请求
- `http.post(url, data)` 发送POST请求
- `http.Request` 自定义请求
- 结合 `json.decode()` 解析API响应

你已经学完了实用技能！接下来可以开始 [项目实战](../projects/cli-tools.md) 了。
