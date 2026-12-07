# Lebesgue 积分基本性质


> **1. 线性：保证通常的代数运算仍然成立** 
> 若 $f,g$ 可积，$a,b\in\mathbb C$，则
> $$
> |af+bg|\le |a||f|+|b||g|;
> \qquad af+bg\text{ 可积},
> \qquad
> \boxed{\int(af+bg)=a\int f+b\int g.}
> $$
 
**Proof idea.** 证明实值函数的可加性时，有一个值得掌握的技巧：不能写 $(f+g)^+=f^++g^+$，这个等式一般不成立。令 $h=f+g$，正确的恒等式是
$$
h^++f^-+g^-=h^-+f^++g^+.
$$
两边都是非负函数，可以使用上一节的可加性；各项积分又都有限，因此积分后移项，就得到 $\int h=\int f+\int g$。复值情形分别处理实部和虚部即可。

---

>**2. 积分三角不等式：负责估计大小**
> 对任何可积函数，
> $$
> \boxed{\left|\int f\right|\le\int|f|.}
> $$
 
**Proof idea.** 实值情形由 $\left|\int f^+-\int f^-\right|\le\int f^++\int f^-$ 直接得到。复值情形的证明技巧是“旋转”：若 $z=\int f\ne0$，取 $\alpha=\overline z/|z|$，则 $|\alpha|=1$、$\alpha z=|z|$，所以
$$
\left|\int f\right|=\operatorname{Re}\!\left(\alpha\int f\right) = \int\operatorname{Re}(\alpha f)
\le\int|\alpha f| = \int|f|.
$$
这个证明把复数的模转化成了实数之间的比较。

---

>**3. 几乎处处相等：说明积分忽略零测集上的差异**
> 对可积函数，
> $$
> \boxed{\int|f-g|=0\iff f=g\quad\mu\text{-a.e.}}
> $$

**Proof idea.** “积分为零推出几乎处处为零”的理由是：令 $h=|f-g|$，则
$$
\frac1n\mu\{h>1/n\}\le\int h=0,\qquad \{h>0\}=\bigcup_{n=1}^{\infty}\{h>1/n\}.
$$
每个集合都是零测集，可数并仍是零测集。注意，必须对**非负函数 $h$** 使用这个结论；一般函数的积分为零，可能只是正负抵消。

教材还给出一个更强的识别方式：
$$
f=g\quad\mu\text{-a.e.} \iff \int_Ef=\int_Eg\quad\text{对每个可测集 }E.
$$
💡为什么要求“每个 $E$”？因为这样就能单独检查差值为正的区域，不能再让别处的负值抵消它。复值函数则分别检查实部和虚部。

