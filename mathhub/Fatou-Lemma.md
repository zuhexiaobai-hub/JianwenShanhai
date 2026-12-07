> [!note] **定理.** (Fatou Lemma)
> 对任意非负可测函数列 $f_n$，
>
>$$
>\int\liminf_{n\to\infty}f_n\,d\mu\le\liminf_{n\to\infty}\int f_n\,d\mu.
>$$

**Proof idea：把任意序列变成递增序列**。令 $g_k=\inf_{n\ge k}f_n$，则 $g_k\uparrow\liminf_n f_n$，且 $\int g_k\,d\mu\le\inf_{n\ge k}\int f_n\,d\mu$。应用 MCT 即得结论。

>特别地，若 $f_n\to f$ a.e. 且 $f\in L^+$，则 $\int f\,d\mu\le\liminf_n\int f_n\,d\mu$。

💡**MCT 在递增条件下给出等式; Fatou 在一般非负条件下保留一个方向的不等式.**