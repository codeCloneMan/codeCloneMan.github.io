---
title: mcp模块
---

# mcp模块

V语言的 `mcp` 模块提供了MCP（Model Context Protocol，模型上下文协议）的实现。MCP是Anthropic公司提出的开放标准协议，用于AI模型与外部工具、数据源之间的标准化通信。通过MCP，AI助手可以安全地访问文件系统、数据库、API等外部资源。

> MCP是什么：MCP定义了AI模型如何发现和调用外部工具的标准协议。类似于USB-C统一了设备连接，MCP统一了AI模型与工具的连接方式。V语言是少数原生支持MCP的编程语言。

## 导入方式

```v
import mcp
```

## 核心概念

MCP协议包含三个核心概念：

1. **工具（Tools）**：AI模型可以调用的函数（如读取文件、查询数据库）
2. **资源（Resources）**：AI模型可以读取的数据源（如文件内容、数据库记录）
3. **提示（Prompts）**：预定义的提示模板，帮助AI模型更好地使用工具

## 基本MCP服务端

```v
import mcp

fn main() {
    mut server := mcp.new_server('v-mcp-server', '1.0.0')

    // 注册工具
    server.add_tool(mcp.Tool{
        name:        'read_file'
        description: '读取文件内容'
        // 参数定义...
    })

    // 注册资源
    server.add_resource(mcp.Resource{
        name:        'config'
        description: '应用配置文件'
        uri:         'file:///config.json'
    })

    // 启动服务
    server.run() or { panic(err) }
}
```

## MCP客户端

```v
import mcp

fn main() {
    mut client := mcp.new_client()

    // 连接到MCP服务端
    client.connect('stdio') or { panic(err) }

    // 列出可用工具
    tools := client.list_tools() or { panic(err) }
    for tool in tools {
        println('工具: ${tool.name} - ${tool.description}')
    }

    // 调用工具
    result := client.call_tool('read_file', {'path': 'data.txt'}) or {
        panic(err)
    }
    println('结果: ${result}')
}
```

## 实用场景

MCP模块在以下场景中特别有用：

- **AI编程助手**：让AI读取项目文件、运行测试、查看文档
- **数据分析**：让AI查询数据库、读取CSV/JSON数据
- **自动化运维**：让AI执行系统命令、查看日志、管理服务
- **文档助手**：让AI搜索文档、生成报告

## 小结

mcp模块实现了Model Context Protocol（模型上下文协议），用于AI模型与外部工具/数据源的标准化通信。MCP定义了工具（Tools）、资源（Resources）和提示（Prompts）三种核心概念。V语言原生支持MCP，可以快速构建AI工具服务端和客户端，让AI助手安全地访问文件系统、数据库等外部资源。
