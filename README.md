# 离散数学四题 · Four notes on discrete mathematics

**[阅读完整证明集（PDF）](output/pdf/discrete-proof-notes.pdf)**　·　[英文 LaTeX 源码](papers/notes.tex)　·　[Lean 验证范围](formal/Threshold.lean)　·　[文献与复核记录](REVIEW.md)

这四篇短文分别研究有限群、平面网络、概率分布的参数反推和图的极值。每篇都给出适用范围和一般证明，可独立阅读。下表页码指正文印刷页，封面不计页码。

| 正文 | 问题与出处 | 文稿给出的结果 |
| --- | --- | --- |
| [I · 第 1 页](papers/groups.tex) | [Davila，附录 C，猜想 23、24](https://doi.org/10.21203/rs.3.rs-8493329/v1) | 证明共轭类数上界，推广到任意有限群，并刻画等号条件 |
| [II · 第 4 页](papers/paths.tex) | [Zeng，第 13 节第 3 问](https://arxiv.org/pdf/2610.28691v2#page=38) | 构造仅用显式权重的平面网络，处理任意阶子式，并给出有限矩阵版本 |
| [III · 第 7 页](papers/inverse.tex) | [Lundow 与 Rosengren，第 III 节](https://arxiv.org/pdf/1001.2903v1#page=10) | 求出参数可识别的完整区间，证明严格单调性并修正迭代方法 |
| [IV · 第 10 页](papers/graphs.tex) | [Kadrawi 与 Levit，第 4、6 节及第 40 页](https://arxiv.org/pdf/2607.01438v1#page=40) | 求出连通图的精确极值，并对二分图实数界的取等图按同构计数 |

## I　有限群能有多少个共轭类？

对任意有限群 $G$，记 $k(G)$ 为共轭类数，$G'$ 为导出子群，$Z(G)$ 为中心。第一篇证明

$$
4k(G)\le |G|+2|G/G'|+2|Z(G)|.
$$

取等当且仅当 $G$ 非阿贝尔，且满足 $|G'|=2$ 或存在指数为 2 的阿贝尔子群。对任意素数 $p$ 和有限 $p$ 群，还得到

$$
p^2 k(G)\le |G|+(p^2-p)|G/G'|+p(p-1)|Z(G)|.
$$

后一式的等号条件将前述两个 2 换成 $p$。证明让一次特征标群作用在不可约特征标上，分析每条轨道对次数平方和的贡献。两个猜想共享同一条主定理。

## II　能否不求贝塞尔函数的零点，直接计算矩阵子式？

可以。取 $0<q<1$、$\theta>-1$、$c=q^{\theta+1}$。在平面网格中，一次上升跨过两列，第 $i$ 列出发的斜边权重为

$$
w_i=\frac{cq^i}{(1-cq^i)(1-cq^{i+1})}.
$$

两次上升不能从相邻列出发。这个约束恰好实现了基本超几何级数的递推。再接上几何级数对应的边，就能把子式写成互不相交的路径族的权重和。文中还给出四变量 Toeplitz 矩阵的系数非负性。行列缩放会影响系数符号，Zeng 的猜想 12.8 另需证明。

## III　只知道相邻两个概率，能否反推出两个参数？

对称 $(p,q)$ 二项分布满足 $p\ge q>0$，观测位置为 $1\le k\le\lfloor n/2\rfloor$。固定 $P_{k-1}/P_k$ 后，当 $n\ge4$ 时，$P_k$ 随较小参数 $q$ 严格增加，因而在可行区间内唯一确定参数对。对 $n=2,3$，相邻概率不足以唯一识别参数。

例如 $n=4,k=2$，若两个概率相等，则 $1/5<P_2\le 16/75$。上端点为 $p=q=2/3$。接近对角线时，概率与上端点的差只有参数差的四次方量级。这解释了为什么观测误差很小，参数估计仍可能不稳定。

## IV　要求图连通，湮灭数与独立数最多能差多少？

按度数从小到大排列顶点，度数和不超过总边数的最长前缀长度叫作湮灭数 $a(G)$。记 $\alpha(G)$ 为独立数。固定匹配数 $\mu\ge1$，在所有有限简单连通图中，

$$
\max (a(G)-\alpha(G))=2\mu-\left\lceil\sqrt{6\mu-4}\right\rceil.
$$

上界对每个 $\mu$ 都能达到。比如 $\mu=5$ 时，在一个六顶点完全图上选一个顶点，分别用一条边连接两个互不相交的三角形，就得到 $a=7$、$\alpha=3$ 的取等图。后半篇处理另一个计数问题，给出二分图实数界取等时的同构分类、精确轨道计数与固定参数下的渐近主项。

## 状态与复核

这是 2026 年 12 月 12 日的 AI 辅助研究稿。文献检索和证明复读都有范围限制，尚未经过外部同行评审，未确立首创优先权。第四篇中的整数优化由 Lean 验证。其余证明和图论结构论证请按正文逐步核查。

The [English manuscript](output/pdf/discrete-proof-notes.pdf) contains four independent proofs. The [review record](REVIEW.md) lists the precise source versions, related work, verification commands and limitations. These are AI-assisted working notes open to review.
