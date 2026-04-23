---
title: 日志分析器
---

# 项目三：日志分析器

本项目创建一个日志分析工具，可以统计日志中的错误、警告数量，按时间分布等。

## 完整代码

```v
import os
import regex
import time

struct LogStats {
mut:
    total_lines   int
    error_count   int
    warn_count    int
    info_count    int
    unique_ips    map[string]int
    hourly_counts map[string]int
}

fn main() {
    if os.args.len < 2 {
        println('用法: loganalyzer <日志文件>')
        return
    }

    log_file := os.args[1]
    analyze(log_file)
}

fn analyze(path string) {
    lines := os.read_lines(path) or {
        println('无法读取文件: ${err}')
        return
    }

    mut stats := LogStats{
        unique_ips: map[string]int{}
        hourly_counts: map[string]int{}
    }

    // 编译正则表达式
    ip_re := regex.regex_opt(r'\d+\.\d+\.\d+\.\d+') or {
        println('正则编译失败')
        return
    }

    time_re := regex.regex_opt(r'\[(\d{2})/\w+/\d{4}:(\d{2}):') or {
        println('正则编译失败')
        return
    }

    for line in lines {
        stats.total_lines++

        // 统计日志级别
        if line.contains('ERROR') {
            stats.error_count++
        } else if line.contains('WARN') {
            stats.warn_count++
        } else if line.contains('INFO') {
            stats.info_count++
        }

        // 统计IP
        ip_match := ip_re.find(line)
        if ip_match != '' {
            stats.unique_ips[ip_match]++
        }

        // 统计每小时请求
        time_match := time_re.find(line)
        if time_match != '' {
            hour := extract_hour(time_match)
            stats.hourly_counts[hour]++
        }
    }

    print_report(stats)
}

fn extract_hour(time_str string) string {
    // 从 [21/Apr/2026:14: 提取小时
    parts := time_str.split(':')
    if parts.len >= 2 {
        return parts[parts.len - 1].trim_space()
    }
    return 'unknown'
}

fn print_report(stats LogStats) {
    println('')
    println('========== 日志分析报告 ==========')
    println('')
    println('总日志行数: ${stats.total_lines}')
    println('')
    println('--- 日志级别统计 ---')
    println('ERROR: ${stats.error_count}')
    println('WARN:  ${stats.warn_count}')
    println('INFO:  ${stats.info_count}')
    println('')

    println('--- 活跃IP TOP 5 ---')
    // 简单排序输出
    mut ip_list := []string{}
    for ip, count in stats.unique_ips {
        ip_list << '${count}\t${ip}'
    }
    ip_list.sort(a > b)
    for i := 0; i < ip_list.len && i < 5; i++ {
        println(ip_list[i])
    }

    println('')
    println('--- 每小时请求分布 ---')
    mut hours := []string{}
    for hour, count in stats.hourly_counts {
        hours << '${hour}:00 - ${count}'
    }
    hours.sort()
    for hour in hours {
        println(hour)
    }
    println('')
    println('===================================')
}
```

## 示例日志格式

```
192.168.1.1 - - [21/Apr/2026:14:30:00] "GET /index.html" 200 INFO
192.168.1.2 - - [21/Apr/2026:14:31:00] "GET /api/data" 500 ERROR
192.168.1.1 - - [21/Apr/2026:14:32:00] "POST /login" 200 INFO
192.168.1.3 - - [21/Apr/2026:15:00:00] "GET /admin" 403 WARN
```

## 运行

```bash
v main.v -o loganalyzer
./loganalyzer access.log
```

## 学到的技能

- 正则表达式解析
- 数据统计分析
- Map数据结构使用
- 格式化报告输出

接下来学习 [待办事项应用](./todo-app.md)！
