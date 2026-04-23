---
title: crypto模块
---

# crypto模块

V语言的 `crypto` 模块提供了加密算法，包括哈希计算、AES加解密和HMAC等功能，用于数据安全保护。

## 导入方式

```v
import crypto.sha256
import crypto.sha512
import crypto.md5
import crypto.blake2b
import crypto.aes
import crypto.hmac
```

## 哈希计算

### SHA-256

```v
import crypto.sha256

fn main() {
    // 计算SHA-256哈希
    data := 'Hello, V!'
    hash := crypto.sha256.sum(data.bytes())
    println(hash.hex())  // 哈希值的十六进制表示
}
```

### SHA-512

```v
import crypto.sha512

fn main() {
    data := 'Hello, V!'
    hash := crypto.sha512.sum(data.bytes())
    println(hash.hex())
}
```

### MD5

```v
import crypto.md5

fn main() {
    data := 'Hello, V!'
    hash := crypto.md5.sum(data.bytes())
    println(hash.hex())

    // MD5不安全，仅用于兼容旧系统
    // 新项目应使用SHA-256或更强的算法
}
```

### BLAKE2b

```v
import crypto.blake2b

fn main() {
    data := 'Hello, V!'
    hash := crypto.blake2b.sum(data.bytes())
    println(hash.hex())
}
```

### 流式哈希计算

```v
import crypto.sha256

fn main() {
    // 创建哈希写入器
    mut digest := crypto.sha256.new()
    digest.write('Hello'.bytes())
    digest.write(', '.bytes())
    digest.write('V!'.bytes())
    hash := digest.sum([])
    println(hash.hex())
}
```

## AES加解密

### AES-256加密

```v
import crypto.aes
import crypto.rand

fn main() {
    // 生成32字节密钥（AES-256）
    key := crypto.rand.bytes(32) or { panic(err) }

    // 明文
    plaintext := 'Hello, V Language!'

    // 加密
    ciphertext := crypto.aes.encrypt(key, plaintext.bytes()) or { panic(err) }
    println('密文长度: ${ciphertext.len}')

    // 解密
    decrypted := crypto.aes.decrypt(key, ciphertext) or { panic(err) }
    println('解密: ${decrypted.bytestr()}')
}
```

### AES-CBC模式

```v
import crypto.aes
import crypto.rand

fn main() {
    key := crypto.rand.bytes(32) or { panic(err) }
    iv := crypto.rand.bytes(16) or { panic(err) }

    plaintext := 'Secret message for AES-CBC'

    // CBC模式加密
    ciphertext := crypto.aes.encrypt_cbc(key, iv, plaintext.bytes()) or { panic(err) }

    // CBC模式解密
    decrypted := crypto.aes.decrypt_cbc(key, iv, ciphertext) or { panic(err) }
    println('解密: ${decrypted.bytestr()}')
}
```

## HMAC

```v
import crypto.hmac
import crypto.sha256

fn main() {
    // 计算HMAC-SHA256
    key := 'secret_key'.bytes()
    message := 'Hello, V!'.bytes()
    mac := crypto.hmac.new(key, message, crypto.sha256.sum, crypto.sha256.block_size)
    println('HMAC: ${mac.hex()}')

    // 验证HMAC
    expected := crypto.hmac.new(key, message, crypto.sha256.sum, crypto.sha256.block_size)
    is_valid := mac == expected
    println('验证: ${is_valid}')
}
```

## 随机数（加密安全）

```v
import crypto.rand

fn main() {
    // 生成随机字节
    random_bytes := crypto.rand.bytes(32) or { panic(err) }
    println('随机字节: ${random_bytes.hex()}')

    // 生成随机整数
    n := crypto.rand.int() or { panic(err) }
    println('随机整数: ${n}')

    // 生成指定范围的随机整数
    n_range := crypto.rand.intn(100) or { panic(err) }
    println('0-99随机数: ${n_range}')
}
```

## 实用示例：文件完整性校验

```v
import crypto.sha256
import os
import crypto.md5

// 计算文件的SHA-256哈希
fn file_sha256(path string) !string {
    content := os.read_file(path) or {
        return error('无法读取文件: ${err}')
    }
    hash := crypto.sha256.sum(content.bytes())
    return hash.hex()
}

// 计算文件的MD5哈希（快速但不够安全）
fn file_md5(path string) !string {
    content := os.read_file(path) or {
        return error('无法读取文件: ${err}')
    }
    hash := crypto.md5.sum(content.bytes())
    return hash.hex()
}

fn main() {
    // 创建测试文件
    os.write_file('test.txt', 'Hello, V Language! This is a test file.') or { panic(err) }

    // 计算哈希
    sha := file_sha256('test.txt') or { panic(err) }
    println('SHA-256: ${sha}')

    md5_hash := file_md5('test.txt') or { panic(err) }
    println('MD5: ${md5_hash}')

    // 验证文件完整性
    os.write_file('test_copy.txt', 'Hello, V Language! This is a test file.') or { panic(err) }
    sha_copy := file_sha256('test_copy.txt') or { panic(err) }

    if sha == sha_copy {
        println('文件完整性验证通过')
    } else {
        println('文件已被修改!')
    }
}
```

## 安全建议

1. **哈希算法选择**：新项目使用SHA-256或更强的算法，避免使用MD5和SHA-1
2. **密钥管理**：密钥不应硬编码在源码中，使用环境变量或密钥管理服务
3. **随机数**：安全场景使用 `crypto.rand` 而非 `rand` 模块
4. **加密模式**：优先使用AES-GCM（提供认证加密），避免ECB模式
5. **密钥长度**：AES至少使用256位密钥

## 小结

`crypto` 模块提供了加密安全功能：哈希计算（sha256、sha512、md5、blake2b，支持流式计算）、AES加解密（encrypt、decrypt、CBC模式）、HMAC（消息认证码）、加密安全随机数（crypto.rand）。V语言的crypto模块封装了C语言加密库，性能优秀。安全场景务必使用crypto.rand而非普通rand模块。

## 更多crypto子模块

V语言的crypto模块族非常丰富，除了前面介绍的sha256/sha512/md5/blake2b/aes/hmac之外，还有以下子模块：

### 密码哈希

密码存储绝不能用普通哈希（如MD5/SHA256），因为攻击者可以用彩虹表快速破解。密码哈希算法内置了"盐值"和"迭代次数"，大幅增加破解成本：

```v
import crypto.bcrypt

fn main() {
    password := 'my_password_123'

    // 生成bcrypt哈希（自动加盐，cost=10表示2^10次迭代）
    hash := bcrypt.hash(password) or { panic(err) }
    println('哈希: ${hash}')

    // 验证密码
    valid := bcrypt.verify(password, hash) or { false }
    println('验证: ${valid}')  // true

    // 错误密码
    invalid := bcrypt.verify('wrong_password', hash) or { false }
    println('错误密码验证: ${invalid}')  // false
}
```

> **密码存储规则**：永远不要明文存储密码，也不要用MD5/SHA256+盐（容易被GPU暴力破解）。使用bcrypt/argon2/scrypt，它们内置了"工作因子"（迭代次数），可以随硬件升级而增加，保持安全性。

### crypto.argon2 - Argon2密码哈希

Argon2是2015年密码哈希竞赛的冠军，比bcrypt更抗GPU/ASIC攻击：

```v
import crypto.argon2

fn main() {
    password := 'my_password'.bytes()
    salt := 'unique_salt_16byt'.bytes()  // 至少16字节

    // Argon2id（推荐模式）
    hash := argon2.hash(password, salt, 3, 65536, 4, 32) or { panic(err) }
    println('Argon2哈希: ${hash.hex()}')
}
```

### crypto.ed25519 - Ed25519签名

Ed25519是现代数字签名算法，比RSA更快更安全：

```v
import crypto.ed25519

fn main() {
    // 生成密钥对
    priv, pub := ed25519.generate_key() or { panic(err) }

    // 签名
    message := 'Hello, V!'.bytes()
    signature := ed25519.sign(priv, message) or { panic(err) }

    // 验证签名
    valid := ed25519.verify(pub, message, signature) or { false }
    println('签名验证: ${valid}')  // true
}
```

### crypto.ecdsa - ECDSA椭圆曲线签名

```v
import crypto.ecdsa

fn main() {
    // 生成P-256曲线密钥对
    priv_key := ecdsa.generate_key() or { panic(err) }

    // 签名
    message := 'Important document'.bytes()
    signature := priv_key.sign(message) or { panic(err) }

    // 验证
    pub_key := priv_key.public_key()
    valid := pub_key.verify(message, signature) or { false }
    println('ECDSA验证: ${valid}')
}
```

### 其他哈希算法

```v
import crypto.sha1
import crypto.sha3
import crypto.ripemd160
import crypto.blake2s
import crypto.blake3

fn main() {
    data := 'Hello, V!'.bytes()

    // SHA-1（不安全，仅用于兼容旧系统）
    h1 := sha1.sum(data)
    println('SHA-1: ${h1.hex()}')

    // SHA-3（最新SHA标准）
    h3 := sha3.sum(data)
    println('SHA-3: ${h3.hex()}')

    // BLAKE3（比SHA-3更快）
    hb := blake3.sum(data)
    println('BLAKE3: ${hb.hex()}')

    // RIPEMD-160（比特币地址使用）
    hr := ripemd160.sum(data)
    println('RIPEMD-160: ${hr.hex()}')
}
```

### crypto.pem - PEM格式

PEM是证书和密钥的常用存储格式（Base64编码+头尾标记）：

```v
import crypto.pem

fn main() {
    // 解析PEM数据
    pem_data := '-----BEGIN RSA PRIVATE KEY-----
MIIBOgIBAAJBALRiMLAHudeSA...
-----END RSA PRIVATE KEY-----'

    blocks := pem.decode(pem_data) or { panic(err) }
    for block in blocks {
        println('类型: ${block.type}')
        println('数据长度: ${block.data.len}')
    }
}
```

### crypto.pbkdf2 / crypto.scrypt - 密钥派生

```v
import crypto.pbkdf2
import crypto.scrypt

fn main() {
    password := 'my_password'.bytes()
    salt := 'random_salt_16bytes'.bytes()

    // PBKDF2密钥派生
    key1 := pbkdf2.derive(password, salt, 100000, 32) or { panic(err) }
    println('PBKDF2: ${key1.hex()}')

    // scrypt密钥派生（比PBKDF2更抗GPU攻击）
    key2 := scrypt.derive(password, salt, 16384, 8, 1, 32) or { panic(err) }
    println('scrypt: ${key2.hex()}')
}
```

### 安全算法选择指南

| 场景 | 推荐算法 | 不推荐 |
|------|----------|--------|
| 密码存储 | bcrypt, argon2id | MD5, SHA256+盐 |
| 数据完整性 | SHA-256, BLAKE3 | MD5, SHA-1 |
| 数字签名 | Ed25519, ECDSA P-256 | RSA-1024 |
| 对称加密 | AES-256-GCM | AES-ECB, DES |
| 密钥派生 | scrypt, argon2id | PBKDF2-HMAC-SHA1 |
| 随机数 | crypto.rand | rand模块 |
