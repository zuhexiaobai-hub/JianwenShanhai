# Radon–Nikodym Theorem

> [!note] **定理**
> 设 $\mu$ 是 $\sigma$-有限正测度，$\nu$ 是 $\sigma$-有限符号测度。若 $\nu\ll\mu$，则存在实值可测函数 $f$，使
> $$
>     \nu(E)=\int_E f\,\mathrm{d}\mu,\qquad E\in\mathcal M.
> $$
> 这里的积分允许单侧无穷，但不能出现 $\infty-\infty$；若 $\nu$ 有限，则 $f\in L^1(\mu)$。
> 
> ---
> 
> 这个 $f$ 在 $\mu$-a.e. 意义下唯一，称为 **Radon–Nikodym 导数**，记为
> $$
>     f=\frac{\mathrm{d}\nu}{\mathrm{d}\mu}.
> $$

“在 $\mu$-a.e. 意义下唯一”就是说：两个函数若产生同一个测度，￼￼￼￼那么 ${}\mu(\{ x : f(x) \ne g(x) \}) = 0{}$。

所以，在上述 $\sigma$-有限条件下，**“$\nu\ll\mu$”与“$\nu$ 能用相对于 $\mu$ 的密度表示”是等价的。**

