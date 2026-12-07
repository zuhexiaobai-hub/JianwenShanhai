# Fibonacci 搜索法

定义相对区间精度
$$
\delta = \frac{b_{\mathrm{final}} - a_{\mathrm{final}}}{b_0 - a_0}.
$$

按计算规则, 选择满足 $F_n \ge \frac{1}{\delta}$ 的最小 $n$.

首次选择的两个试点为
$$
u = a_0 + \frac{F_{n-2}}{F_n}(b_0 - a_0),
$$
$$
v = a_0 + \frac{F_{n-1}}{F_n}(b_0 - a_0).
$$

随后通过比较函数值缩短区间, 并复用已有的试点.
