---
title: 待办事项应用
---

# 项目四：待办事项应用

本项目创建一个命令行待办事项管理工具，支持添加、列出、完成、删除任务。

## 完整代码

```v
import os
import json
import time

struct Task {
    id        int
    title     string
    completed bool
    created_at string
}

const data_file = 'tasks.json'

fn main() {
    if os.args.len < 2 {
        show_help()
        return
    }

    command := os.args[1]

    match command {
        'add' { add_task() }
        'list' { list_tasks() }
        'done' { complete_task() }
        'delete' { delete_task() }
        'clear' { clear_completed() }
        'help' { show_help() }
        else {
            println('未知命令: ${command}')
            show_help()
        }
    }
}

fn show_help() {
    println('待办事项应用 v1.0')
    println('')
    println('用法: todo <命令> [参数]')
    println('')
    println('命令:')
    println('  add <标题>      添加任务')
    println('  list           列出所有任务')
    println('  done <ID>      标记完成')
    println('  delete <ID>    删除任务')
    println('  clear          清除已完成')
    println('  help           显示帮助')
}

fn load_tasks() []Task {
    if !os.exists(data_file) {
        return []
    }

    content := os.read_file(data_file) or { return [] }
    if content.trim_space() == '' {
        return []
    }

    tasks := json.decode([]Task, content) or { return [] }
    return tasks
}

fn save_tasks(tasks []Task) {
    json_str := json.encode_pretty(tasks)
    os.write_file(data_file, json_str) or {
        println('保存失败')
    }
}

fn add_task() {
    if os.args.len < 3 {
        println('用法: todo add <任务标题>')
        return
    }

    mut tasks := load_tasks()

    // 获取新ID
    mut max_id := 0
    for task in tasks {
        if task.id > max_id {
            max_id = task.id
        }
    }

    title := os.args[2]
    now := time.now().format('2006-01-02 15:04')

    new_task := Task{
        id: max_id + 1
        title: title
        completed: false
        created_at: now
    }

    tasks << new_task
    save_tasks(tasks)

    println('已添加任务 #${new_task.id}: ${title}')
}

fn list_tasks() {
    tasks := load_tasks()

    if tasks.len == 0 {
        println('暂无任务')
        return
    }

    println('')
    println('ID\t状态\t创建时间\t\t标题')
    println('--\t----\t----------\t\t----')

    for task in tasks {
        status := if task.completed { '[x]' } else { '[ ]' }
        println('${task.id}\t${status}\t${task.created_at}\t${task.title}')
    }
    println('')
}

fn complete_task() {
    if os.args.len < 3 {
        println('用法: todo done <任务ID>')
        return
    }

    id := os.args[2].int()
    mut tasks := load_tasks()

    mut found := false
    for i := 0; i < tasks.len; i++ {
        if tasks[i].id == id {
            tasks[i].completed = true
            found = true
            println('任务 #${id} 已完成')
            break
        }
    }

    if !found {
        println('未找到任务 #${id}')
        return
    }

    save_tasks(tasks)
}

fn delete_task() {
    if os.args.len < 3 {
        println('用法: todo delete <任务ID>')
        return
    }

    id := os.args[2].int()
    mut tasks := load_tasks()

    mut new_tasks := []Task{}
    mut found := false

    for task in tasks {
        if task.id == id {
            found = true
            continue
        }
        new_tasks << task
    }

    if !found {
        println('未找到任务 #${id}')
        return
    }

    save_tasks(new_tasks)
    println('已删除任务 #${id}')
}

fn clear_completed() {
    mut tasks := load_tasks()
    mut new_tasks := []Task{}

    for task in tasks {
        if !task.completed {
            new_tasks << task
        }
    }

    removed := tasks.len - new_tasks.len
    save_tasks(new_tasks)
    println('已清除 ${removed} 个已完成任务')
}
```

## 运行示例

```bash
v main.v -o todo

# 添加任务
./todo add "学习V语言"
./todo add "写项目代码"
./todo add "复习笔记"

# 列出任务
./todo list

# 标记完成
./todo done 1

# 删除任务
./todo delete 2

# 清除已完成
./todo clear
```

## 学到的技能

- JSON数据持久化
- CRUD操作
- 数据结构组合
- 命令行交互设计

接下来学习 [简易HTTP服务器](./http-server.md)！
