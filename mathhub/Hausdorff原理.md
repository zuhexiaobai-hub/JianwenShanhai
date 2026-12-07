# Hausdorff 极大原理

> [!note] **定理.** (Hausdorff maximal principle)
>
> 设 $(P, \preceq)$ 是偏序集，则 $P$ 中的每一条链都包含于某条极大链。

即对于任意链 $C \subseteq P$，存在极大链 $M$，使得

$$
    C \subseteq M \subseteq P.
$$

其中，**链**是指任意两个元素都可以比较的子集；**极大链**是指不能再加入其他元素而仍然保持为链的链。换言之，若 $D$ 是链且满足

$$
    M \subseteq D \subseteq P,
$$

则必有 $D = M$。