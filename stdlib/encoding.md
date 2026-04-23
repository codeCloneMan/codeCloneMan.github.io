---
title: encoding模块
---

# encoding模块

V语言的 `encoding` 模块族提供了多种数据编码/解码功能，涵盖Base64、CSV、XML、TOML、Hex等常用格式。这些模块是数据交换、配置管理和文件解析的基础工具。V语言将不同编码格式组织在 `encoding` 命名空间下，每个子模块对应一种编码格式。

> **设计理念**：V语言的encoding模块遵循"一个模块做一件事"的Unix哲学。每种编码格式是独立的子模块，按需导入，不会引入不需要的依赖。

## 导入方式

```v
import encoding.base64
import encoding.base32
import encoding.base58
import encoding.hex
import encoding.csv
import encoding.xml
import encoding.utf8
import encoding.html
import encoding.binary
```

## encoding.base64

Base64是最常用的二进制到文本编码方案，用于在文本协议（如HTTP、邮件）中传输二进制数据。它将每3个字节编码为4个ASCII字符（A-Z, a-z, 0-9, +, /），数据量增加约33%。

### 编码与解码

```v
import encoding.base64

fn main() {
    // 编码
    encoded := base64.encode('Hello, V!'.bytes())
    println(encoded)  // SGVsbG8sIFYh

    // 解码
    decoded := base64.decode(encoded) or { panic(err) }
    println(decoded.bytestr())  // Hello, V!

    // URL安全的Base64（用-替换+，用_替换/，去掉=填充）
    url_encoded := base64.url_encode('Hello, V!'.bytes())
    println(url_encoded)
}
```

### 实用场景：Data URL

```v
import encoding.base64
import os

fn main() {
    // 将图片编码为Data URL
    image_data := os.read_file('logo.png') or { panic(err) }
    encoded := base64.encode(image_data.bytes())
    data_url := 'data:image/png;base64,${encoded}'
    println('Data URL长度: ${data_url.len}')
}
```

## encoding.base32

Base32编码使用A-Z和2-7共32个字符，适用于不区分大小写的环境（如人类手动输入的验证码）：

```v
import encoding.base32

fn main() {
    encoded := base32.encode('Hello'.bytes())
    println(encoded)  // JBSWY3DP

    decoded := base32.decode(encoded) or { panic(err) }
    println(decoded.bytestr())  // Hello
}
```

## encoding.hex

十六进制编码将每个字节表示为两个十六进制字符（0-9, a-f），常用于显示二进制数据（如哈希值、密钥）：

```v
import encoding.hex

fn main() {
    // 编码
    data := [u8(0x48), 0x65, 0x6c, 0x6c, 0x6f]
    encoded := hex.encode(data)
    println(encoded)  // 48656c6c6f

    // 解码
    decoded := hex.decode(encoded) or { panic(err) }
    println(decoded.bytestr())  // Hello

    // 常用于显示哈希值
    hash_bytes := [u8(0xde), 0xad, 0xbe, 0xef]
    println('哈希: ${hex.encode(hash_bytes)}')  // 哈希: deadbeef
}
```

## encoding.csv

CSV（逗号分隔值）是最通用的表格数据交换格式。V语言的 `encoding.csv` 提供了符合RFC 4180标准的读写功能：

### 读取CSV

```v
import encoding.csv

fn main() {
    csv_data := '姓名,年龄,城市
张三,25,北京
李四,30,上海
王五,28,广州'

    // 解析CSV
    records := csv.parse(csv_data) or { panic(err) }
    for i, record in records {
        println('行${i}: ${record}')
    }
}
```

### 写入CSV

```v
import encoding.csv
import strings

fn main() {
    mut sb := strings.new_builder(256)

    // 写入表头
    sb.writeln(csv.escape(['姓名', '年龄', '城市']))

    // 写入数据行
    sb.writeln(csv.escape(['张三', '25', '北京']))
    sb.writeln(csv.escape(['李四', '30', '上海']))
    // 包含逗号的字段会被自动加引号
    sb.writeln(csv.escape(['王五', '28', '广州,深圳']))

    println(sb.str())
}
```

## encoding.xml

XML格式广泛用于配置文件、Web服务（SOAP、RSS）和文档格式（SVG、XHTML）：

```v
import encoding.xml

fn main() {
    xml_data := '<?xml version="1.0"?>
<root>
    <name>V Language</name>
    <version>0.5</version>
</root>'

    // 解析XML
    doc := xml.parse(xml_data) or { panic(err) }
    name := doc.element('name') or { '' }
    println('名称: ${name}')
}
```

## encoding.html

HTML实体编解码，用于安全地在HTML中显示用户输入（防止XSS攻击）：

```v
import encoding.html

fn main() {
    // 编码HTML特殊字符
    unsafe_input := '<script>alert("xss")</script>'
    safe := html.escape(unsafe_input)
    println(safe)  // &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

    // 解码HTML实体
    original := html.unescape(safe)
    println(original)  // <script>alert("xss")</script>
}
```

> **安全提示**：在Web应用中显示用户输入时，务必使用 `html.escape()` 进行转义，否则可能导致XSS（跨站脚本攻击）漏洞。

## encoding.utf8

UTF-8编码工具，用于处理Unicode字符串：

```v
import encoding.utf8

fn main() {
    // 验证UTF-8有效性
    valid := utf8.validate_str('你好，世界')
    println('有效UTF-8: ${valid}')  // true

    // 获取UTF-8字符数（而非字节数）
    s := '你好V'
    println('字节数: ${s.len}')       // 7 (2+2+1+2)
    println('字符数: ${s.runes().len}')  // 3
}
```

## encoding.binary

二进制数据编解码，支持大端序和小端序：

```v
import encoding.binary

fn main() {
    // 将整数编码为字节（大端序）
    mut buf := []u8{len: 4}
    binary.big_endian_put_u32(mut buf, 0x12345678)
    println('大端序: ${buf.hex()}')  // 12345678

    // 从字节解码为整数
    val := binary.big_endian_u32(buf)
    println('值: 0x${val:08x}')  // 0x12345678
}
```

## 实用示例：配置文件格式转换器

```v
import encoding.base64
import encoding.hex
import os

fn encode_file(path string, format string) !string {
    content := os.read_file(path) or { return err }
    match format {
        'base64' { return base64.encode(content.bytes()) }
        'hex' { return hex.encode(content.bytes()) }
        else { return error('不支持的格式: ${format}') }
    }
}

fn main() {
    // 创建测试文件
    os.write_file('test.txt', 'Hello, V Language!') or { panic(err) }

    // Base64编码
    b64 := encode_file('test.txt', 'base64') or { panic(err) }
    println('Base64: ${b64}')

    // Hex编码
    h := encode_file('test.txt', 'hex') or { panic(err) }
    println('Hex: ${h}')
}
```

## 小结

V语言的 `encoding` 模块族提供了丰富的编解码功能：base64（二进制到文本，支持URL安全变体）、base32（不区分大小写的编码）、base58（比特币等加密货币地址常用）、hex（十六进制，常用于哈希值显示）、csv（表格数据读写，符合RFC 4180）、xml（XML解析）、html（HTML实体转义，防XSS）、utf8（Unicode处理）、binary（二进制字节序处理）。按需导入，零冗余。
