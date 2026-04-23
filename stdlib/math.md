---
title: math模块
---

# math模块

V语言的 `math` 模块提供了数学函数库，包括三角函数、对数函数、取整函数和数学常量等。

## 导入方式

```v
import math
```

## 三角函数

### 基本三角函数

```v
import math

fn main() {
    // 正弦、余弦、正切
    println(math.sin(math.pi / 6))    // 0.5 (30度)
    println(math.cos(math.pi / 3))    // 0.5 (60度)
    println(math.tan(math.pi / 4))    // 1.0 (45度)

    // 反三角函数
    println(math.asin(0.5))           // π/6
    println(math.acos(0.5))           // π/3
    println(math.atan(1.0))           // π/4

    // atan2（四象限反正切）
    angle := math.atan2(1.0, 1.0)
    println('atan2(1,1) = ${angle}')  // π/4
}
```

### 双曲函数

```v
import math

fn main() {
    println(math.sinh(1.0))
    println(math.cosh(1.0))
    println(math.tanh(1.0))
}
```

## 对数与指数

```v
import math

fn main() {
    // 自然对数
    println(math.log(math.e))       // 1.0

    // 以2为底的对数
    println(math.log2(8.0))         // 3.0

    // 以10为底的对数
    println(math.log10(1000.0))     // 3.0

    // 指数函数
    println(math.exp(1.0))          // e ≈ 2.718

    // 幂运算
    println(math.pow(2.0, 10.0))    // 1024.0

    // 平方根
    println(math.sqrt(144.0))       // 12.0

    // 立方根
    println(math.cbrt(27.0))        // 3.0
}
```

## 取整函数

```v
import math

fn main() {
    // 向下取整
    println(math.floor(3.7))    // 3.0
    println(math.floor(-3.7))   // -4.0

    // 向上取整
    println(math.ceil(3.2))     // 4.0
    println(math.ceil(-3.2))    // -3.0

    // 四舍五入
    println(math.round(3.5))    // 4.0
    println(math.round(3.4))    // 3.0

    // 截断（向零取整）
    println(math.trunc(3.7))    // 3.0
    println(math.trunc(-3.7))   // -3.0
}
```

## 其他数学函数

```v
import math

fn main() {
    // 绝对值
    println(math.fabs(-42.5))   // 42.5

    // 取模
    println(math.fmod(10.0, 3.0))  // 1.0

    // 最大值和最小值
    println(math.fmax(3.14, 2.71))  // 3.14
    println(math.fmin(3.14, 2.71))  // 2.71

    // gamma函数
    println(math.tgamma(5.0))   // 24.0 (4!)

    // 误差函数
    println(math.erf(1.0))
}
```

## 数学常量

```v
import math

fn main() {
    // 圆周率
    println('π = ${math.pi}')           // 3.141592653589793

    // 自然对数的底
    println('e = ${math.e}')            // 2.718281828459045

    // 2的自然对数
    println('ln2 = ${math.ln2}')

    // 10的自然对数
    println('ln10 = ${math.ln10}')

    // 无穷大
    println('inf = ${math.inf}')

    // 非数字
    println('nan = ${math.nan}')

    // 最大/最小浮点值
    println('max_f64 = ${math.max_f64}')
    println('min_f64 = ${math.min_f64}')
}
```

## 特殊值判断

```v
import math

fn main() {
    // 判断是否为NaN
    println(math.is_nan(math.nan))       // true
    println(math.is_nan(42.0))           // false

    // 判断是否为无穷大
    println(math.is_inf(math.inf))       // true
    println(math.is_inf(42.0))           // false

    // 判断是否为有限值
    println(math.is_finite(42.0))        // true
    println(math.is_finite(math.inf))    // false
}
```

## 实用示例：科学计算小工具

```v
import math

// 计算两点之间的欧几里得距离
fn distance(x1 f64, y1 f64, x2 f64, y2 f64) f64 {
    dx := x2 - x1
    dy := y2 - y1
    return math.sqrt(dx * dx + dy * dy)
}

// 角度转弧度
fn deg_to_rad(deg f64) f64 {
    return deg * math.pi / 180.0
}

// 弧度转角度
fn rad_to_deg(rad f64) f64 {
    return rad * 180.0 / math.pi
}

// 计算正态分布概率密度
fn normal_pdf(x f64, mean f64, stddev f64) f64 {
    z := (x - mean) / stddev
    return math.exp(-0.5 * z * z) / (stddev * math.sqrt(2.0 * math.pi))
}

fn main() {
    // 距离计算
    d := distance(0.0, 0.0, 3.0, 4.0)
    println('距离: ${d}')  // 5.0

    // 角度转换
    println('90度 = ${deg_to_rad(90.0)} 弧度')
    println('π/2 = ${rad_to_deg(math.pi / 2)} 度')

    // 正态分布
    pdf := normal_pdf(0.0, 0.0, 1.0)
    println('标准正态分布在x=0处的值: ${pdf:.4f}')
}
```

## 小结

`math` 模块提供了丰富的数学函数：三角函数（sin、cos、tan、asin、acos、atan、atan2）、对数/指数（log、log2、log10、exp、pow、sqrt）、取整（floor、ceil、round、trunc）、数学常量（pi、e、inf、nan）、特殊值判断（is_nan、is_inf、is_finite）。V语言的math模块直接封装了C数学库，性能接近C语言。

## math子模块

V语言的math模块还提供了以下专业子模块，适用于科学计算、金融和工程领域：

### math.big - 大整数运算

当int/i64不够用时，math.big提供任意精度的整数运算：

```v
import math.big

fn main() {
    // 创建大整数
    a := big.from_int(123456789)
    b := big.from_string('9876543210123456789') or { panic(err) }

    // 大整数运算
    sum := a + b
    product := a * b
    println('和: ${sum}')
    println('积: ${product}')
}
```

> **何时用math.big**：密码学（RSA密钥通常2048位以上）、精确金融计算（避免浮点误差）、大数组合计算。

### math.complex - 复数运算

```v
import math.complex

fn main() {
    // 创建复数 (1 + 2i)
    c1 := complex.new(1.0, 2.0)
    c2 := complex.new(3.0, 4.0)

    // 复数运算
    sum := c1 + c2       // (4 + 6i)
    product := c1 * c2   // (-5 + 10i)
    println('和: ${sum}')
    println('积: ${product}')
}
```

### math.decimal - 高精度十进制

```v
import math.decimal

fn main() {
    // 精确的十进制运算（无浮点误差）
    a := decimal.from_string('0.1') or { panic(err) }
    b := decimal.from_string('0.2') or { panic(err) }
    sum := a + b
    println('0.1 + 0.2 = ${sum}')  // 0.3（不是0.30000000000000004）
}
```

> **为什么需要decimal**：浮点数0.1+0.2在二进制中无法精确表示，结果是0.30000000000000004。decimal模块用十进制存储，确保金融计算等场景的精确性。

### math.bits - 位操作

```v
import math.bits

fn main() {
    x := u32(0b10101010)
    // 统计1的个数
    ones := bits.ones_32(x)
    println('1的个数: ${ones}')  // 4

    // 找最高位
    len := bits.len_32(x)
    println('位长度: ${len}')
}
```

### math.stats - 统计函数

```v
import math.stats

fn main() {
    data := [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0]

    // 均值
    mean := stats.mean(data)
    println('均值: ${mean}')

    // 标准差
    stddev := stats.standard_deviation(data)
    println('标准差: ${stddev:.4f}')
}
```

### math.fractions - 分数运算

```v
import math.fractions

fn main() {
    // 创建分数
    f1 := fractions.from_integers(1, 3)  // 1/3
    f2 := fractions.from_integers(2, 3)  // 2/3

    // 分数运算（精确，无浮点误差）
    sum := f1 + f2
    println('1/3 + 2/3 = ${sum}')  // 1/1
}
```

### math.easing - 缓动函数

缓动函数用于动画和UI过渡效果，定义了从0到1的非线性变化曲线：

```v
import math.easing

fn main() {
    // 线性缓动
    v1 := easing.linear(0.5)  // 0.5

    // 缓入（慢开始，快结束）
    v2 := easing.ease_in(0.5)

    // 缓出（快开始，慢结束）
    v3 := easing.ease_out(0.5)

    // 缓入缓出
    v4 := easing.ease_in_out(0.5)

    println('线性: ${v1}')
    println('缓入: ${v2}')
    println('缓出: ${v3}')
    println('缓入缓出: ${v4}')
}
```

### math.vec - 向量运算

```v
import math.vec

fn main() {
    // 2D向量
    v1 := vec.Vec2{e: [1.0, 0.0]}
    v2 := vec.Vec2{e: [0.0, 1.0]}

    // 向量加法
    sum := v1 + v2
    println('和: ${sum}')

    // 向量长度
    length := v1.length()
    println('长度: ${length}')
}
```
