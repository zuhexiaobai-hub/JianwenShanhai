# 矩阵Lie代数

**矩阵 Lie 代数, 就是以矩阵为元素、以交换子 $[A,B]=AB-BA$ 为 Lie 括号的 Lie 代数.** 对照你现在的框架, 我建议放在**第一部分: Lie代数的基本结构**中, 作为贯穿基本定义的具体例子.

### 1. 什么是矩阵 Lie 代数?

设 $L$ 是矩阵空间 $M_n(\mathbb F)$ 的一个线性子空间. 如果对任意 $A,B\in L$, 都有

$AB-BA\in L$,

那么在括号 $[A,B]=AB-BA$ 下, $L$ 就是一个矩阵 Lie 代数.

也就是说, 需要检查两件事:
- $L$ 对矩阵加法和数乘封闭.
- $L$ 对交换子封闭.

双线性、交替性和 Jacobi 恒等式由矩阵交换子的性质自动保证.

**注意: 不要求 $AB\in L$, 只要求 $AB-BA\in L$.** 因而矩阵 Lie 代数不一定是矩阵乘法下的结合子代数.

### 2. 两个基本例子

- **所有矩阵组成的 Lie 代数:** $\mathfrak{gl}_n(\mathbb F)=M_n(\mathbb F)$.
你笔记里已经写了这个例子. 这里包含所有 $n$ 阶矩阵, **不是只有可逆矩阵**.

- **所有迹为零的矩阵组成的 Lie 代数:** $\mathfrak{sl}_n(\mathbb F)=\{A\in M_n(\mathbb F):\operatorname{tr}(A)=0\}$. 
它对交换子封闭, 因为
$$
\operatorname{tr}([A,B])=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0.
$$
所以 $\mathfrak{sl}_n(\mathbb F)$ 是 $\mathfrak{gl}_n(\mathbb F)$ 的子 Lie 代数.

---

到了**第三部分: 表示理论**, 再讨论另一个问题: 对抽象 Lie 代数 $G$, 如何通过同态 $\rho:G\to\mathfrak{gl}(V)$, 用线性变换来表示它的元素; 选定基后, 就能把这些线性变换写成矩阵.

简言之: **第一部分学习“矩阵本身构成的 Lie 代数”, 第三部分学习“如何用矩阵表示抽象 Lie 代数”.**