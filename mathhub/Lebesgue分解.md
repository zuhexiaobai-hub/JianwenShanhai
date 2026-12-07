# Lebesgue 分解

> [!note] **Lebesgue 分解定理**
> 设 $(X, \mathcal{A}, \mu)$ 是一个 $\sigma$-有限测度空间,$\nu$ 是 $\mathcal{A}$ 上的另一个 $\sigma$-有限测度.则 $\nu$ 可以**唯一地**分解为:
> 
> $$\nu = \nu_a + \nu_s$$
> 
> 其中:
> - $\nu_a \ll \mu$($\nu_a$ 关于 $\mu$ **绝对连续**,即 $\mu(E)=0 \Rightarrow \nu_a(E)=0$)
> - $\nu_s \perp \mu$($\nu_s$ 与 $\mu$ **相互奇异**,即存在集合 $N$ 使 $\mu(N)=0$ 而 $\nu_s$ 集中在 $N$ 上,也就是存在 $X$ 的分割 $X = A \sqcup B$,使 $\nu_s$ 在 $A$ 上为零、$\mu$ 在 $B$ 上为零)

结合 **Radon–Nikodym 定理**,绝对连续部分还可以写成:

$$\nu_a(E) = \int_E f \, \mathrm{d}\mu$$

其中 $f$ 是关于 $\mu$ 几乎处处唯一确定的可积函数(称为 Radon–Nikodym 导数,记作 $f = \dfrac{\mathrm{d}\nu_a}{\mathrm{d}\mu}$).

===

例如,在 $\mathbb R$ 上令 $m$ 为 Lebesgue 测度,
$$
    \nu(E)=\int_E \mathbf1_{[0,1]}\,\mathrm{d}m+\delta_0(E).
$$
第一项有密度 $\mathbf1_{[0,1]}$;第二项把单位质量集中在点 $0$,而 $m(\{0\})=0$,所以是奇异部分.两部分都是正测度,可见这种分解与正负分解不同.

---

### 直观理解

- **绝对连续部分**:"跟着 $\mu$ 走"的部分,可以用密度函数表示;
- **奇异部分**:全部质量堆积在 $\mu$ 测度为零的集合上(例如 Dirac 测度相对于 Lebesgue 测度).

### 经典例子:分布函数的分解

$\mathbb{R}$ 上的单调增右连续函数(如概率分布函数 $F$)可分解为三部分:

$$F = F_{ac} + F_{sc} + F_d$$

即绝对连续部分 + 奇异连续部分(如 Cantor 函数)+ 离散跳跃部分.这正是 Lebesgue 分解在分布函数上的体现.

**注意**:条件中 $\mu$、$\nu$ 的 $\sigma$-有限性很关键,去掉后结论一般不成立.

需要证明过程(通常用 Hahn 分解或用 Hilbert 空间/极大函数技巧)或者更多例子吗?