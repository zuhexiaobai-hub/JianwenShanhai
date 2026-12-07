# 非负函数的 Lebesgue 积分

### 先有限求和, 再取上确界

>[!note] **定义**.(非负简单函数的积分)
>设 $\phi=\sum_{j=1}^m a_j\chi_{E_j}$ 是标准表示，其中 $a_j$ 是有限的非负数，$E_j$ 是相应的可测水平集，彼此不交。定义
>
>$$
>    \int\phi\,\mathrm{d}\mu=\sum_{j=1}^m a_j\mu(E_j),\qquad 0\cdot\infty:=0.
>$$

💡定义保证：即使某个集合测度无限，函数在其上恒为 $0$ 时，对积分的贡献仍是 $0$。
通过对集合取[共同细分](methods/共同细分.md)，可以验证积分不依赖具体的简单函数表示。

>[! NOTE] **定义.**(一般非负可测函数的积分)
>对 $f\in L^+$，定义
>
>$$
>\int f\,\mathrm{d}\mu=\sup\left\{\int\phi\,\mathrm{d}\mu:\ \phi\text{ 是简单函数},\ 0\le\phi\le f\right\}.
>$$

对 $A\in\mathcal M$，约定 $\int_A f\,\mathrm{d}\mu:=\int_{X} f\chi_A\,\mathrm{d}\mu$。

**非负可测函数 ${}f{}$ 可积:** $\int f\,\mathrm{d}\mu < +\infty$
**关键区分:** 每个 $f\in L^+$ 的积分都有定义, 取值在 $[0,\infty]$; 但称其“可积”时, 要求 $\int f\,\mathrm{d}\mu<\infty$.

---

### 4条基本性质: 直接从定义得到

**Proof idea.** 把 $\phi,\psi$ 的水平集细分为 $E_j\cap F_k$，然后使用测度的可加性。推广到一般 $f,g\in L^+$ 后，**单调性与非负齐次性可直接从上确界定义得到；可加性则在单调收敛定理之后证明。**这是 Folland 的重要逻辑顺序。





