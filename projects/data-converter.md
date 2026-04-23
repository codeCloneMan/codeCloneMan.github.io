---
title: 数据转换工具
---

# 项目六：数据转换工具

本项目创建一个数据格式转换工具，支持CSV、JSON、表格格式之间的转换。

## 完整代码

```v
import os
import json
import strings

struct Record {
mut:
    fields map[string]string
}

fn main() {
    if os.args.len < 4 {
        show_help()
        return
    }

    input_file := os.args[1]
    output_file := os.args[2]
    format := os.args[3]

    content := os.read_file(input_file) or {
        println('无法读取文件: ${err}')
        return
    }

    mut records := []Record{}

    // 根据输入格式解析
    if input_file.ends_with('.csv') {
        records = parse_csv(content)
    } else if input_file.ends_with('.json') {
        records = parse_json(content)
    } else {
        println('不支持的输入格式')
        return
    }

    // 根据输出格式生成
    mut output := ''
    match format {
        'csv' { output = to_csv(records) }
        'json' { output = to_json(records) }
        'table' { output = to_table(records) }
        else {
            println('不支持的输出格式: ${format}')
            return
        }
    }

    os.write_file(output_file, output) or {
        println('写入失败')
        return
    }

    println('转换完成: ${input_file} -> ${output_file}')
}

fn show_help() {
    println('数据转换工具 v1.0')
    println('')
    println('用法: convert <输入文件> <输出文件> <输出格式>')
    println('')
    println('支持格式:')
    println('  输入: .csv, .json')
    println('  输出: csv, json, table')
    println('')
    println('示例:')
    println('  convert data.csv output.json json')
    println('  convert data.json report.csv csv')
}

fn parse_csv(content string) []Record {
    mut records := []Record{}
    lines := content.split('\n')

    if lines.len < 2 {
        return records
    }

    headers := lines[0].split(',')

    for i := 1; i < lines.len; i++ {
        if lines[i].trim_space() == '' {
            continue
        }

        values := lines[i].split(',')
        mut record := Record{fields: map[string]string{}}

        for j := 0; j < headers.len && j < values.len; j++ {
            record.fields[headers[j]] = values[j]
        }

        records << record
    }

    return records
}

fn parse_json(content string) []Record {
    // 简化为map数组
    raw_data := json.decode([]map[string]string, content) or { return [] }

    mut records := []Record{}
    for item in raw_data {
        records << Record{fields: item}
    }

    return records
}

fn to_csv(records []Record) string {
    if records.len == 0 {
        return ''
    }

    // 获取所有字段名
    mut headers := []string{}
    for key, _ in records[0].fields {
        headers << key
    }

    mut lines := []string{}
    lines << headers.join(',')

    for record in records {
        mut values := []string{}
        for header in headers {
            values << record.fields[header]
        }
        lines << values.join(',')
    }

    return lines.join('\n')
}

fn to_json(records []Record) string {
    mut data := []map[string]string{}
    for record in records {
        data << record.fields
    }
    return json.encode_pretty(data)
}

fn to_table(records []Record) string {
    if records.len == 0 {
        return '无数据'
    }

    // 获取所有字段名
    mut headers := []string{}
    for key, _ in records[0].fields {
        headers << key
    }

    mut lines := []string{}

    // 表头
    lines << '| ' + headers.join(' | ') + ' |'
    lines << '|' + strings.repeat('-', 20) * headers.len + '|'

    // 数据行
    for record in records {
        mut values := []string{}
        for header in headers {
            values << record.fields[header]
        }
        lines << '| ' + values.join(' | ') + ' |'
    }

    return lines.join('\n')
}
```

## 运行示例

```bash
v main.v -o convert

# CSV 转 JSON
./convert users.csv users.json json

# JSON 转 CSV
./convert data.json report.csv csv

# CSV 转 表格
./convert data.csv table.txt table
```

## 学到的技能

- 多格式数据解析
- 数据转换逻辑
- 文件读写
- 命令行工具设计

项目实战部分完成了！接下来可以学习 [进阶提升](../intermediate/functions.md)。
