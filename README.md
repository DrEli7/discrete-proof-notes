# 离散数学研究札记 · Discrete mathematics

**[第二卷 · 读完整证明（PDF）](output/pdf/discrete-proof-notes-ii.pdf)**　·　[第一卷（PDF）](output/pdf/discrete-proof-notes.pdf)　·　[第二卷复核记录](REVIEW-II.md)　·　[第一卷复核记录](REVIEW.md)

两卷共八篇英文研究稿。下文用中文列出问题、结论和证明思路。页码按各卷正文计算，封面目录可点击。文稿由 AI 辅助完成，尚未经过外部同行评审，未确立首创优先权。

The two volumes contain eight AI-assisted working notes. Each review record links the motivating papers and explains what was checked. The manuscripts are open to review. No priority claim is made.

## 第二卷　分离次数、组合证明、精确分母与禁团图

| 正文 | 原问题 | 这篇稿件证明了什么 |
| --- | --- | --- |
| [V · 第 1 页](papers/separation.tex) | [Kohls–Kraft，问题 1、2](https://arxiv.org/pdf/1001.5216#page=10) 与 [Elmer–Kohls，猜想 4.9](https://arxiv.org/pdf/1308.0991#page=15) | 刻画两种次数达到群阶的全部情形，给出其余情形的统一上界及子商判据 |
| [VI · 第 7 页](papers/bijections.tex) | [Kim–Stanton，问题 8.5、8.6](https://www.mat.univie.ac.at/~slc/wpapers/lattpath/KimStanton/KimStanton.pdf#page=24) | 用可逆的词变换和符号反转对合，分别证明两个已有解析恒等式 |
| [VII · 第 11 页](papers/denominators.tex) | [Kim–Stanton，猜想 8.3、8.4](https://www.mat.univie.ac.at/~slc/wpapers/lattpath/KimStanton/KimStanton.pdf#page=24) | 给出任意多个独立参数、非负整数移位时的最简分母，并证明每个因子的次数都不可降低 |
| [VIII · 第 14 页](papers/forbidden.tex) | [Kadrawi–Levit，问题 5.4](https://arxiv.org/pdf/2308.01685v1#page=15) | 在固定匹配数的解释下，确定无三角形图的修正项量级，给出两端常数和有限搜索范围。精确渐近系数仍待确定 |

### V　什么时候必须用到与群阶一样高的次数？

在代数闭域上，考虑有限群 $G$ 的所有有限维线性表示。用不变多项式分开任意两条不同的轨道，所需的统一次数上界记作 $\beta_{\mathrm{sep}}(G)$。若只要求分开零向量和每个非零向量，就得到 $\sigma(G)$。取特征 $p>0$ 时的 Sylow $p$ 子群 $P$，特征零时取平凡子群。文稿证明

$$
\sigma(G)=|G| \quad\Longleftrightarrow\quad
\beta_{\mathrm{sep}}(G)=|G| \quad\Longleftrightarrow\quad
P\triangleleft G\ \text{且}\ G/P\ \text{为循环群}.
$$

若结构条件不成立，记 $\ell$ 为群阶的最小素因子，则 $\sigma(G)\le |G|/\ell$。对于任意两条轨道，有

$$
\beta_{\mathrm{sep}}(G)\le
\begin{cases}
5|G|/8 & \text{群阶为奇数},\\
2|G|/3 & \text{群阶为偶数且特征为 2},\\
3|G|/4 & \text{其他情形}.
\end{cases}
$$

后两行都有取等例子。证明先把困难情形归结到两个素数阶循环群的非交换半直积，再用两条短整数关系恢复坐标比值。封面画的是模 7 乘 2、模 11 乘 5 时，非零剩余类各自分出的两条轨道。它们对应奇数阶上界中需要单独处理的两个小群。

[Lean 文件](formal/ShortRelations.lean)验证了引理 V.3 的全部整数构造。群论归约和分离论证见正文。

### VI　能否直接看出两个生成函数为何相等？

第一题把两种连分数展开成带权的词。沿特定字母切开、分块，再按相反顺序拼回去，得到保权双射。第二题从多连方的两条边界读出一条有高度限制的路径，把路径第一次自交处形成的回路移入标记集合，或者做相反操作。每对对象权重相同而符号相反，剩余对象恰好给出所求的多项式之比。第 9、10 页有图例。

### VII　公分母究竟还能约掉哪些因子？

原来的两个单下参数问题已有公开的整系数分子证明，见 [8.3 的证明记录](https://www.trureturing.org/research/ks2105-2phi1denom/) 和 [8.4 的证明记录](https://www.trureturing.org/research/ks2105-single-2phi1denom/)。第七篇研究约分后仍然存在的因子。

对正文定义的归一化基本超几何级数之商 $H/F$，各上、下参数的移位为非负整数，至少一个为正。设第 $j$ 个下参数 $c_j$ 的移位为 $h_j$。当所有参数和 $q$ 代数独立时，$\left[z^n\right]\, H/F$ 的最简分母恰为

$$
\prod_{j=1}^{s}\prod_{r=1}^{n+h_j}
 (1-c_jq^{r-1})^{\left\lfloor(n+\min(h_j,r))/r\right\rfloor}.
$$

例如只有一个下参数、移位为 1 时，第 4 次系数的分母为 $(1-c)^5(1-cq)^2(1-cq^2)(1-cq^3)(1-cq^4)$。给参数赋特殊值后可能出现相消。[有限域检验](checks/contiguous.test.mjs)包含这样的例子。

### VIII　禁止三角形后，湮灭数最多能高估多少？

记 $a(G)$ 为按度从小到大取顶点、度数和不超过边数时能取的最多顶点数，$\alpha(G)$ 为独立数，$\mu$ 为匹配数。在无三角形图中固定 $\mu$，令 $f_3(\mu)$ 为 $a(G)-\alpha(G)$ 的最大值。取 $L=\mu^{2/3}(\log\mu)^{1/3}$，则

$$
\sqrt[3]{18}\le\liminf_{\mu\to\infty}\frac{2\mu-f_3(\mu)}{L}
\le\limsup_{\mu\to\infty}\frac{2\mu-f_3(\mu)}{L}\le\sqrt[3]{36}.
$$

要求连通时上述界仍成立。若允许三角形、只禁止固定的 $K_r$（$r\ge4$），修正项变为 $\sqrt{\mu}$ 量级，文中用一个图论极值给出极限常数。对不要求连通的无三角形图，要判定 $f_3(\mu)\ge k$，只需搜索至多 $4\mu-k$ 个顶点。这个有限归约没有给出高效算法。

[第二卷 LaTeX 入口](papers/second.tex)　·　[出处、证明范围与复现步骤](REVIEW-II.md)

---

## 第一卷　共轭类、平面网络、参数反推与图的极值

**[阅读完整证明集（PDF）](output/pdf/discrete-proof-notes.pdf)**　·　[英文 LaTeX 源码](papers/notes.tex)　·　[Lean 验证范围](formal/Threshold.lean)　·　[文献与复核记录](REVIEW.md)

这四篇短文分别研究有限群、平面网络、概率分布的参数反推和图的极值。每篇都给出适用范围和一般证明，可独立阅读。下表页码指正文印刷页，封面不计页码。

| 正文 | 问题与出处 | 文稿给出的结果 |
| --- | --- | --- |
| [I · 第 1 页](papers/groups.tex) | [Davila，附录 C，猜想 23、24](https://doi.org/10.21203/rs.3.rs-8493329/v1) | 证明共轭类数上界，推广到任意有限群，并刻画等号条件 |
| [II · 第 4 页](papers/paths.tex) | [Zeng，第 13 节第 3 问](https://arxiv.org/pdf/2610.28691v2#page=38) | 构造仅用显式权重的平面网络，处理任意阶子式，并给出有限矩阵版本 |
| [III · 第 7 页](papers/inverse.tex) | [Lundow 与 Rosengren，第 III 节](https://arxiv.org/pdf/1001.2903v1#page=10) | 求出参数可识别的完整区间，证明严格单调性并修正迭代方法 |
| [IV · 第 10 页](papers/graphs.tex) | [Kadrawi 与 Levit，第 4、6 节及第 40 页](https://arxiv.org/pdf/2607.01438v1#page=40) | 求出连通图的精确极值，并对二分图实数界的取等图按同构计数 |

### I　有限群能有多少个共轭类？

对任意有限群 $G$，记 $k(G)$ 为共轭类数，$G'$ 为导出子群，$Z(G)$ 为中心。第一篇证明

$$
4k(G)\le |G|+2|G/G'|+2|Z(G)|.
$$

取等当且仅当 $G$ 非阿贝尔，且满足 $|G'|=2$ 或存在指数为 2 的阿贝尔子群。对任意素数 $p$ 和有限 $p$ 群，还得到

$$
p^2 k(G)\le |G|+(p^2-p)|G/G'|+p(p-1)|Z(G)|.
$$

后一式的等号条件将前述两个 2 换成 $p$。证明让一次特征标群作用在不可约特征标上，分析每条轨道对次数平方和的贡献。两个猜想共享同一条主定理。

### II　能否不求贝塞尔函数的零点，直接计算矩阵子式？

可以。取 $0<q<1$、$\theta>-1$、$c=q^{\theta+1}$。在平面网格中，一次上升跨过两列，第 $i$ 列出发的斜边权重为

$$
w_i=\frac{cq^i}{(1-cq^i)(1-cq^{i+1})}.
$$

两次上升不能从相邻列出发。这个约束恰好实现了基本超几何级数的递推。再接上几何级数对应的边，就能把子式写成互不相交的路径族的权重和。文中还给出四变量 Toeplitz 矩阵的系数非负性。行列缩放会影响系数符号，Zeng 的猜想 12.8 另需证明。

### III　只知道相邻两个概率，能否反推出两个参数？

对称 $(p,q)$ 二项分布满足 $p\ge q>0$，观测位置为 $1\le k\le\lfloor n/2\rfloor$。固定 $P_{k-1}/P_k$ 后，当 $n\ge4$ 时，$P_k$ 随较小参数 $q$ 严格增加，因而在可行区间内唯一确定参数对。对 $n=2,3$，相邻概率不足以唯一识别参数。

例如 $n=4,k=2$，若两个概率相等，则 $1/5<P_2\le 16/75$。上端点为 $p=q=2/3$。接近对角线时，概率与上端点的差只有参数差的四次方量级。这解释了为什么观测误差很小，参数估计仍可能不稳定。

### IV　要求图连通，湮灭数与独立数最多能差多少？

按度数从小到大排列顶点，度数和不超过总边数的最长前缀长度叫作湮灭数 $a(G)$。记 $\alpha(G)$ 为独立数。固定匹配数 $\mu\ge1$，在所有有限简单连通图中，

$$
\max (a(G)-\alpha(G))=2\mu-\left\lceil\sqrt{6\mu-4}\right\rceil.
$$

上界对每个 $\mu$ 都能达到。比如 $\mu=5$ 时，在一个六顶点完全图上选一个顶点，分别用一条边连接两个互不相交的三角形，就得到 $a=7$、$\alpha=3$ 的取等图。后半篇处理另一个计数问题，给出二分图实数界取等时的同构分类、精确轨道计数与固定参数下的渐近主项。

### 状态与复核

这是 2026 年 12 月 12 日的 AI 辅助研究稿。文献检索和证明复读都有范围限制，尚未经过外部同行评审，未确立首创优先权。第四篇中的整数优化由 Lean 验证。其余证明和图论结构论证请按正文逐步核查。

The [English manuscript](output/pdf/discrete-proof-notes.pdf) contains four independent proofs. The [review record](REVIEW.md) lists the precise source versions, related work, verification commands and limitations. These are AI-assisted working notes open to review.
