# Lie代数同态



> [!note] **定义** (Lie代数同态)
> 设 $G$ 和 $H$ 是同一域 $\mathbb{F}$ 上的两个 [[../moc/Lie代数|Lie代数]]. 若映射 $\varphi:G\to H$ 是 $\mathbb{F}$-线性映射, 且对任意 $x,y\in G$, 都有
>
> $\varphi([x,y]_G)=[\varphi(x),\varphi(y)]_H$,
>
> 则称 $\varphi$ 为从 $G$ 到 $H$ 的 **Lie代数同态**.
>
> 其中线性性是指: 对任意 $a,b\in\mathbb{F}$ 及 $x,y\in G$, 有 $\varphi(ax+by)=a\varphi(x)+b\varphi(y)$. 下标 $G,H$ 用于区分两个 Lie 代数中的括号, 不致混淆时可以省略.

> [!note] **定义** (同态的核与像)
> 设 $\varphi:G\to H$ 是Lie代数同态.
>
> - **核**: $\ker\varphi=\{x\in G:\varphi(x)=0_H\}$. 即 $G$ 中所有被映射到 $H$ 的零元素的元素所组成的集合.
> - **像**: $\operatorname{Im}\varphi=\varphi(G)=\{\varphi(x):x\in G\}\subseteq H$. 即 $H$ 中所有能由 $G$ 中元素通过 $\varphi$ 得到的元素所组成的集合.

>**结论**
>${}\ker\varphi{}$ 是 ${}G{}$ 的理想, ${}\mathrm{Im}\varphi{}$ 是 $H$ 的子代数.



直观上, Lie代数同态同时保持向量空间的线性结构和 Lie 括号运算: 先取括号再映射, 与先映射再取括号, 结果相同.

---

#### 理想也是同态自然产生的对象

如果 $\varphi:G\to L$ 是李代数同态, 那么对任意 $h\in\ker\varphi$, $x\in G$,

$$\varphi([x,h])=[\varphi(x),\varphi(h)]=[\varphi(x),0]=0.$$

所以 $[x,h]\in\ker\varphi$, 即**同态的核一定是理想**.

反过来, 每个理想 $I$ 都是自然投影 $G\to G/I$ 的核.

