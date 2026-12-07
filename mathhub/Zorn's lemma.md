# Zorn's Lemma

Zorn 引理用于证明**极大对象的存在性**. 核心思路是: 如果沿任意一条链扩张时都能在允许范围内找到上界, 那么存在一个不能再严格扩张的对象.

## 1. 基本概念

设 $(P,\preceq)$ 是偏序集, 即 $\preceq$ 满足自反性、反对称性和传递性.

- **链:** 子集 $C\subseteq P$ 中任意两个元素都可比较, 即对任意 $x,y\in C$, 有 $x\preceq y$ 或 $y\preceq x$.
- **上界:** 若 $u\in P$ 满足对所有 $c\in C$ 都有 $c\preceq u$, 则称 $u$ 为 $C$ 在 $P$ 中的上界. 不要求 $u\in C$.
- **极大元:** 若 $m\in P$ 满足 $m\preceq x\Rightarrow x=m$, 则称 $m$ 为极大元.

**极大元与最大元不同.** 极大元表示没有严格大于它的元素; 最大元则要求大于等于所有元素. 极大元可以不唯一, 不同极大元之间不可比较.

## 2. 定理与证明

> [!note] **定理.** (Zorn 引理)
>
> 设 $(P,\preceq)$ 是非空偏序集. 若 $P$ 中的每条链都在 $P$ 中有上界, 则 $P$ 至少存在一个极大元.

这里要求的是**任意链**, 包括不可数链; 只检查递增序列有上界并不够. 上界也不必是最小上界.

**证明.** 借助 [[Hausdorff原理]], 取 $P$ 中的一条极大链 $C$. 根据假设, $C$ 在 $P$ 中有上界 $u$.

由于每个 $c\in C$ 都满足 $c\preceq u$, 所以 $C\cup\{u\}$ 仍是链. 由 $C$ 的极大性, 必有 $u\in C$.

若存在 $v\in P$ 满足 $u\preceq v$ 且 $v\ne u$, 则所有 $c\in C$ 都满足 $c\preceq u\preceq v$, 因而 $C\cup\{v\}$ 仍是链. 又因为 $u$ 是 $C$ 的上界, $v$ 不可能属于 $C$, 这与 $C$ 的极大性矛盾. 因此 $u$ 是 $P$ 的极大元. $\square$

这里证明的是 **Hausdorff 极大原理 $\Rightarrow$ Zorn 引理**. 在 ZF 集合论中, Zorn 引理与 [[选择公理]] 等价. [参考: Cornell 讲义](https://pi.math.cornell.edu/~kbrown/old/4340/zorn.pdf)

## 3. 使用方法

核心有三步:

1. **建立偏序集.** 把满足要求的候选对象组成非空集合 $P$, 用包含关系或扩张关系定义偏序.
2. **验证链有上界.** 对任意链构造上界, 并验证它仍属于 $P$. 按包含关系排序时, 常取链中所有集合的并.
3. **利用极大性.** 得到极大元后, 假设它尚未达到目标, 再构造一个严格扩张, 导出矛盾.

关键是第二步: **并集必须仍满足候选对象的条件**, 才能作为 $P$ 中的上界.

## 4. 应用: 任意向量空间存在基

>**命题.** 任意域 $\mathbb F$ 上的线性空间 $V$ 都存在一组基.

**证明.** 令 $P$ 为 $V$ 的所有线性无关子集组成的集合, 按包含关系排序. 因为 $\varnothing$ 线性无关, 所以 $P\ne\varnothing$.

对任意链 $\mathcal C\subseteq P$, 令
$$
U=\bigcup_{A\in\mathcal C}A.
$$
若 $\mathcal C=\varnothing$, 则 $U=\varnothing\in P$. 否则, $U$ 中任意有限多个向量都属于链中的同一个集合: 因为只涉及有限多个成员, 且它们按包含关系两两可比.

因此, $U$ 中任意有限线性关系都发生在某个线性无关集合内, 系数只能全为零. 所以 $U$ 线性无关, 是 $\mathcal C$ 在 $P$ 中的上界.

由 Zorn 引理, $P$ 存在极大元 $B$. 若 $\operatorname{span}(B)\ne V$, 可取 $v\notin\operatorname{span}(B)$, 此时 $B\cup\{v\}$ 仍线性无关, 与 $B$ 的极大性矛盾. 故 $B$ 张成 $V$, 从而是 $V$ 的一组基. $\square$ [参考: UCLA 代数讲义](https://www.math.ucla.edu/~sharifi/notes/algebra-ch05.html)
