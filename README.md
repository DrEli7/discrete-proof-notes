# 离散数学研究札记 · Discrete mathematics

**[最新研究稿与复核记录](REVIEW-III.md)**　·　[第二卷 PDF](output/pdf/discrete-proof-notes-ii.pdf)　·　[第一卷 PDF](output/pdf/discrete-proof-notes.pdf)

英文研究稿，附中文导读。原问题、已有进展、适用范围和可复现的检查分别列在各篇和复核记录中。这些是 AI 辅助研究稿，尚未经过外部同行评审，未确立首创优先权。

These are AI-assisted mathematical working notes. Proofs, limitations, primary sources and verification records are open to inspection. No claim of publication priority is made.

## 新稿 · 2026 年 12 月 13 日

| 正文 | 文献中的问题 | 本稿结论 |
| --- | --- | --- |
| [IX · 四个 Narayana 矩阵](papers/paired-minors.md) | [Zeng，猜想 12.8、问题 13(2)](https://arxiv.org/pdf/2610.28691v2#page=34) | 对四个矩阵的任意三阶子式证明逐系数非负。更高阶仍待解决 |
| [X · 斐波那契铺砖](papers/fibonacci.md) | [Bergeron 等，问题 4.3、5.4](https://sigma-journal.com/2020/076/sigma20-076.pdf) 与 [Connelly 等，问题 5.7、5.8](https://arxiv.org/html/2605.12822v1#S5.SS3) | 在原路径骨牌铺砖上构造有理、普通及 Fuss 型 $q$-斐波那契 Catalan 数的组合解释，推广到任意最大公因数的归一化情形 |
| [XI · 无限无三角形图](papers/andrasfai.md) | [Łuczak、Polcyn、Reiher，猜想 5.6、5.7](https://arxiv.org/pdf/2406.10745v1#page=39) | 证明不含 Mycielski–Grötzsch 子图的分支，求出给定顶点数下的最优上界 |
| [XII · 元素平均阶](papers/hereditary.md) | [Tărnăuceanu，第 3 节条件 (2)](https://arxiv.org/pdf/2608.10036v1#page=4) | 给出有限群的局部检验、最小障碍群分类及取等构造。已查到 Chen 同题工作题录，重合范围待核实 |
| [XIII · 无限图的局部结构](papers/vega.md) | [Łuczak、Polcyn、Reiher，猜想 5.6、5.7](https://arxiv.org/pdf/2406.10745v1#page=39) | 补全含 Vega 图的情形，给出两个猜想的证明，求出每个指定点数对应的最优上界 |
| [XIV · 有限禁图刻画](papers/hexagon.md) | [Łuczak、Polcyn、Reiher，猜想 5.2](https://arxiv.org/pdf/2406.10745v1#page=37) 的修正版 | 证明使有限禁图刻画成立的最小邻接条件是 $\mathcal D_2$。此时至多检查 13 个顶点，在 $\mathcal D_3$ 下至多 12 个 |
| [XV · Stanley 与 Sokal 的正性问题](papers/elementary.md) | [Stanley 的问题](https://mathoverflow.net/questions/475478/an-m-positivity-conjecture-related-to-bivariate-jacobi-trudi-matrices) 与 [Angarone 等，猜想 1.1、1.2、5.2、5.3](https://arxiv.org/pdf/2511.08969v1#page=2) | 证明 Stanley 猜想中最大部件不超过 3 的全部情形，推出 Sokal 猜想的所有三阶子式。给出三阶 immanant 的正性结论，并指出允许不同形状时的失效范围 |
| [XVI · 素数阶子群的计数与分类](papers/prime-subgroups.md) | [Asboei，第 4 节问题 (1)、(3)](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5) | 对奇素数 $p$ 和 $2\le k\le p$，分类恰有 $1+kp$ 个 $p$ 阶子群的有限群。给出中心扩张、环境群的构造和同构判据 |
| [XVII · 恰有 $p^3-1$ 个 $p$ 阶元素](papers/prime-cube.md) | [Asboei，第 4 节问题 (1)、(3)](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5) 中的 $k=p+1$ | 分类恰有 $p^3-1$ 个 $p$ 阶元素的有限群。证明混合情形必分裂出一个中央直因子，给出指定商群和作用时的存在判据 |
| [XVIII · 围长至少八的图](papers/girth-eight.md) | [Büyükçolak 与 Kuenzel，猜想 5.5](https://arxiv.org/pdf/2612.08962v1#page=19) | 证明最小度至少为二且围长至少为八的连通 well-ve-covered 图只能是九边形 |
| [XIX · 排列中的大下降](papers/big-descents.md) | [Elizalde、Rivera Jr. 与 Zhuang，猜想 4.6](https://arxiv.org/pdf/2408.15111v2#page=28) | 证明剩余三个模式集的大下降数分布在支撑内部严格对数凹，结合已有结果覆盖整个猜想。另给加权推广的最佳常数 |
| [XX · 线性 RSK 的整数谱](papers/rsk-prefixes.md) | [Stelzer 与 Yong，猜想 5.8、5.5](https://arxiv.org/pdf/2410.23009#page=25) | 给出所有二行权空间的整数谱判据，证明猜想 5.8 的二行情形。对两侧均至少三项的权，证明前两项和相等时必有非实特征值 |
| [XXI · 最小度至少三时的围长上界](papers/girth-seven.md) | [Büyükçolak 与 Kuenzel，猜想 5.6](https://arxiv.org/pdf/2612.08962v1#page=20) | 证明最小度至少为三的非空 well-ve-covered 图必有长度至多六的圈，并给出围长至少七时关于有效支配集的结构定理 |
| [XXII · 围长至少七时的完整分类](papers/three-graphs.md) | [Büyükçolak 与 Kuenzel，表 1 和第 5 节](https://arxiv.org/pdf/2612.08962v1#page=18) | 最小度至少为二、围长至少为七的连通 well-ve-covered 图恰有三种。三者均为 well-ve-dominated，故 proper 子类的围长上界可降到六 |
| [XXIII · B 型 Narayana 奇数卷积幂](papers/odd-narayana.md) | [Zeng，第 4.1 节末](https://arxiv.org/pdf/2610.19548v3#page=11) | 对所有奇数幂 $m\ge3$ 和非负移位给出 Hankel 行列式的有界阶求值公式，求出归一化后在每个复参数下的最小递推多项式 |
| [XXIV · 群中的互异幂](papers/distinct-powers.md) | [孙智伟，Kourovka 问题 20.100](https://arxiv.org/pdf/1401.0300#page=173) 与 [Ma，第 9 节](https://arxiv.org/pdf/2611.13582v1#page=16) | 对任意群证明猜想在所有充分大的 $n$ 成立。对每个非平凡有限循环子群至多有九个生成元被选入的情形，证明覆盖所有 $n$ |
| [XXV · 广义蜘蛛图的 Schur 正性](papers/line-graphs.md) | [Shelburne 与 van Willigenburg，第 5 节末](https://arxiv.org/pdf/2409.00943v2#page=23) 及 [Sokal，猜想 5.1](https://arxiv.org/pdf/2511.08969v1#page=27) | 证明任意腿长的广义蜘蛛图均 Schur 正，求出原文余下三个系数的闭式。给出带阶乘行列式在任意阶下的三类非负系数 |
| [XXVI · 无爪图的倒根](papers/compatible.md) | [Siegl，问题 6.1、6.2](https://arxiv.org/pdf/2610.25036v1#page=26) | 肯定回答问题 6.1。在任意团上证明斜 Schur 函数逐系数非负，给出问题 6.2 的一类充分条件。另证双向无限序列的 Toeplitz 子式判据 |

### XXVI　增大顶点权重后，哪些根的乘积会增大？

[定理与证明](papers/compatible.md)　·　[Siegl，问题 6.1](https://arxiv.org/pdf/2610.25036v1#page=26)　·　[带权独立多项式的实根定理](https://www.numdam.org/item/ALCO_2019__2_5_781_0.pdf#page=11)

给图的每个顶点一个非负权重。挑出一些互不相邻的顶点，把它们的权重相乘，再乘上 $t$ 的相应次幂。对所有选法求和，就得到带权独立多项式。对无爪图，它能分解成若干个 $1+u_i t$，这里的 $u_i$ 就是倒根。

三个顶点排成一条路径，两个端点权重都是 $1$，中点权重为 $x$。这时两个倒根之和是 $2+x$，积恒为 $1$。增大 $x$ 时，较小的根反而会下降。第 1 个定理证明，在任意无爪图中，只要各顶点的权重都不降低，把倒根从大到小排列，**前 $k$ 项的乘积就不会下降**，对每个 $k$ 都成立。

证明把权重的变化集中在矩阵的最后一行。给这一行的元素随机换符号，平均后便能恢复权重较小时的矩阵。再看各阶子式组成的矩阵，便得到全部乘积不等式。第 4 节进一步给出同一个团上各权重的联合系数结论。第 5 节证明，对有限族双向无限序列，只需检查每两条序列的非负线性组合，就能判断整个线性组合的每个 Toeplitz 子式是否逐系数非负。

### XXV　从三项待定系数到任意腿长

[定理与证明](papers/line-graphs.md)　·　[原文中的三项系数](https://arxiv.org/pdf/2409.00943v2#page=23)　·　[带阶乘的行列式问题](https://arxiv.org/pdf/2511.08969v1#page=27)

在完全图的若干不同顶点上各接一条路径，就得到一个广义蜘蛛图。对它的顶点作合法染色，让相邻顶点颜色不同，再按每种颜色用了多少次来计数，得到色对称函数。

Shelburne 和 van Willigenburg 证明了每条腿都长一时的 Schur 正性，并列出了其中一条腿长二时还需要处理的三项系数。第 XXV 稿给出这三项的闭式，还证明了每条腿可以独立取任意正整数长度，所有 Schur 系数仍然非负。

证明把完全图的顶点看作一棵星形树的边，把腿变成树枝的延长。对更一般的森林，式 (1) 把每个 Schur 系数写成一个矩阵范数的平方乘上正数。原树的每条边也可以换成任意多条平行边。

第 5 节刻画了二分图的匹配生成函数何时具有式 (5) 的行列式表示。第 6 节由此证明 Sokal 带阶乘猜想中三类单项式系数的非负性，矩阵阶数不限。该猜想的一般情形仍未解决。

### XXIV　能否把群元素排好，让取幂后的结果互不相同？

[定理与证明](papers/distinct-powers.md)　·　[孙智伟的猜想 4.1](https://arxiv.org/pdf/1811.10503v6#page=14)　·　[Ma 的近期进展](https://arxiv.org/pdf/2611.13582v1#page=1)

从一个群里选出 $n$ 个不同元素。假设群中没有阶在 $2$ 到 $n+1$ 之间的元素，能否把选出的元素排成一列，让第一项的一次幂、第二项的二次幂，直到最后一项的 $n$ 次幂都不同？

第 XXIV 稿证明，对于所有充分大的 $n$，答案是肯定的，群可以无限，也可以不交换。还有一个不依赖大数门槛的判据。把生成同一个非平凡有限循环子群的元素分在一类，只要每类至多九个，任何 $n$ 都成立。这特别包括所有 $n\le9$ 的情形。

证明把不同类的冲突分开处理，再把同一类的幂排列转成乘法表里选取互不冲突的格子。九元素证明的关键是两次计数。假如每个排列都有碰撞，行对之间的碰撞总权重至少为 80，而大模数下的比值图给出上界 79。小模数通过整数递推和一张手验表处理。

[七元素情形](https://www.trureturing.org/research/ma-2026-distinct-powers-seven/)和[每类至多四个的情形](https://www.trureturing.org/research/ma-2026-distinct-powers-four/)已有独立的 Lean 证明记录。本文还使用了已发表的小阶拉丁数组计算分类。大数门槛尚无实用数值，第 10 节把剩余问题归约到有限多个有限阿贝尔群，尚未解决所有中间规模。

### XXIII　一个任意大的行列式，能缩到多小？

[完整公式与证明](papers/odd-narayana.md)　·　[原问题](https://arxiv.org/pdf/2610.19548v3#page=11)　·　[相关的正交多项式方法](https://arxiv.org/abs/2101.04225)

把各行二项式系数的平方写成多项式，再把这列多项式的生成函数升到 $m$ 次幂。将所得系数依次填入各条反对角线，就得到 Zeng 在第 4.1 节研究的 B 型 Hankel 矩阵。偶数幂时，原论文已经证明超过 $m$ 阶的行列式都为零。奇数幂时，每一阶行列式都是非零多项式。

对于奇数 $m\ge3$，无论原行列式多大，定理 1 都把求值化成显式乘积和一个至多 $m-1$ 阶的行列式。比如三次幂只需算二阶，五次幂只需算四阶。若从第 $\ell$ 个系数开始填表（从零计），阶数上界相应变成 $m-1+\ell$。

定理 4 还求出了归一化后的最短常系数线性递推。以无移位的三次幂为例，一般情形需要十阶，参数取 $-1$ 时只需七阶，取 $1$ 时只需二阶。证明覆盖所有复参数，包括单位根处的抵消。文中处理的是 B 型端点，连续插值族的其余参数仍待研究。

### XXII　七边形、九边形之外，还有哪一种图？

[完整分类与证明](papers/three-graphs.md)　·　[原论文的围长上界](https://arxiv.org/pdf/2612.08962v1#page=3)　·　[所用的结构定理](papers/girth-seven.md)

在连通图中选取两两不相邻的顶点，要求每条边至少有一个端点被选中或邻接某个选中点。如果所有不能再删点的选法都选了同样多的点，图就称为 well-ve-covered 图。第 XXII 稿证明，在每个顶点至少有两个邻点、每个圈至少有七条边的条件下，这样的图恰好有三种。

| 图 | 顶点数 | 最短圈长度 | 每个极小选法的大小 |
| --- | --- | --- | --- |
| 七边形 $C_7$ | 7 | 7 | 2 |
| 九边形 $C_9$ | 9 | 9 | 3 |
| 完全图 $K_4$ 的特殊细分 $J$ | 14 | 7 | 4 |

要构造 $J$，在四个顶点的完全图中取两条没有公共端点的边，把它们分别换成长五和长三的路径，其余四条边都换成长二的路径。各路径的内部顶点互不重合。证明先从二度顶点的相邻关系推出这个结构，再逐类排除外部连接。

即使允许选中相邻的点，三种图的所有极小选法仍有表中相同的大小。因此，只有加上独立性限制才满足等大条件的图，也就是原论文中的 proper 子类，在最小度至少为二时必有长度不超过六的圈。这里没有断言六一定能达到。

### XXI　为什么最小度至少为三时一定有六条边以内的圈？

[完整证明](papers/girth-seven.md)　·　[原猜想](https://arxiv.org/pdf/2612.08962v1#page=20)　·　[相关的猜想 5.5](papers/girth-eight.md)

在图中选出一些两两不相邻的顶点，使每条边至少有一个端点被选中或邻接某个选中点。若所有无法继续删点的这种选法都选了同样多的点，图就称为 well-ve-covered 图。Büyükçolak 和 Kuenzel 证明了最小度至少为三时，最短圈的长度至多为七。第 XXI 稿把上界降到六，给出了猜想 5.6 的肯定证明。六能否达到，这篇稿件没有结论。

证明分两步。先假设没有长度小于七的圈，在所有极小选法中取覆盖顶点最多的一种。若仍有顶点未覆盖，可以在一个七圈上轮换选中的两个顶点。逐一排除圈与外部的连接后，得到这个七圈必须独自构成一个连通分量。最小度至少为三时排除了这种例外，此时所有选中点的闭邻域恰好把图分块。再把两次局部替换合并，构造出比允许的最小值还少选一个点的方案，从而导出矛盾。

第 10 节还给出了计数结论。对没有孤立点、围长至少七的这类图，所有极小选法的共同大小等于通常的支配数减去七圈分量的个数。

### XX　只看第一行和第一列，就能判断特征值是否全是整数吗？

[完整证明](papers/rsk-prefixes.md)　·　[原论文](https://link.springer.com/article/10.1007/s00029-026-01191-5)　·　[Zhang 的对称平方结果](https://zenodo.org/records/23655610)

给一个非负整数表，逐列读出行号，用 RSK 插入得到一对杨表，再把两张表对应的列变成行列式并相乘。固定各行、列的和，这就定义了一个线性算子。第 XX 稿证明，对恰有两行、至少三列且行列和均为正的表，算子的特征值全是整数，当且仅当**第一行和不超过第一列和**。这个判据也适用于未约化的权。

这里需要区分非整数与非实数。行和为 $(2,2)$、列和为 $(1,2,1)$ 时，特征值全是实数，但其中有 $-(\sqrt5-1)/2$。第 4 节算出包含这个例子的无穷族。第 3 节则把另一族算子化为弱合成的循环轮换，给出特征多项式和正特征下的 Jordan 块。

当行列均至少有三项，若前两行的和等于前两列的和，无论剩余部分怎样分配，必有非实特征值。关键一步是算出一个商算子逆平方的迹为负。两项和不等时，第 1 节列出已经证明的范围。两个猜想的一般情形仍待解决。

### XIX　排列中的大下降在什么条件下对数凹？

[完整证明](papers/big-descents.md)　·　[原猜想](https://link.springer.com/article/10.1007/s00026-026-00805-1)　·　[已知进展](https://www.symmetricfunctions.com/realRootedOpenProblems.htm)

如果排列中后一个数比前一个数至少小 2，就记一次大下降。把避开指定模式的排列按大下降次数分组，令 $b_k$ 表示恰有 $k$ 次的排列数。原猜想要求对所有长度、任意一到两个长度为三的禁用模式，都有 $b_k^2\ge b_{k-1}b_{k+1}$。

剩下的难点是同时避开 123 和 132 的排列及两个等分布的模式集。长度为 7 时，计数为 $(2,14,31,16,1)$，生成多项式已经有非实根。第 XIX 稿用铺砖和二项式恒等式直接比较相邻三项，证明了所有长度下非零支撑内部的严格不等式。第 6 节逐类列出覆盖其余情形所需的已有定理。

把右向左极大值编码为二进制词后，还可以按连续片段 011 的出现次数及首位是否为 1 给排列加权。所有长度都保持对数凹的非负权重恰为 $0\le\lambda\le\alpha$，其中 $\alpha\approx4.86454$ 是 $x^3-4x^2-4x-1$ 的唯一正根。超过它时，长度充分大就会在第一条不等式失效。

### XVIII　为什么围长八不可能出现？

[完整证明](papers/girth-eight.md)　·　[原猜想](https://arxiv.org/pdf/2612.08962v1#page=19)

选出一个独立点集，要求每条边至少有一个端点在所选点的闭邻域内。如果所有满足条件且不能再删点的独立集大小都相同，这个图就称为 well-ve-covered 图。Büyükçolak 和 Kuenzel 已证明，最小度至少为二时，连通图的围长不超过九，且围长九时只有九边形。第 XVIII 稿排除了剩下的围长八，回答了两位作者的猜想 5.5。

关键是替换三个中心后，同时删去所有失去私有边的中心。每个被删中心的全部邻点仍受新选顶点支配。用极小集的大小反推，恰有一个中心会被删去。它只能以两种方式出现，先分析含两个二度中心的构型，就能处理原证明中可能形成八圈的情形。

### XVII　恰有 $p^3-1$ 个 $p$ 阶元素，会出现哪些群？

[分类与证明](papers/prime-cube.md)　·　[原问题](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5)　·　[上一阶段的分类](papers/prime-subgroups.md)

这个数对应 $p^2+p+1$ 个 $p$ 阶子群，其中 $p$ 为奇素数。在这个边界上，Sylow $p$ 子群可以不再循环，全部 $p$ 阶元素生成的特征子群 $L$ 的指数也可以被任意高次的 $p$ 幂整除。第 XVII 稿把 $L$ 的可能结构分为仿射群、三维初等交换群、Heisenberg 群和一类直积。直积的证明从数平面入手，找出每个平面都包含的同一条中心线，再用两次转移证明它是一个直因子。第 9 节还补全了 $k=1$ 的情形，与第 XVI 稿合起来覆盖全部 $1\le k\le p+1$。

文中还给出从商群构造原群的条件。一个特殊现象发生在 $L$ 是三维初等交换群时。若 $p\ge5$，商群中任一 Sylow $p$ 子群至多有 $p^2+p+1$ 个 $p$ 阶子群，这个界可以达到。若 $p=3$，相应数量没有上界，但初等交换 $3$ 子群的秩仍然至多为三。

### XVI　恰有 $2p+1$ 个 $p$ 阶子群的有限群有哪些？

[完整证明](papers/prime-subgroups.md)　·　[原问题](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5)　·　[已知的存在性定理](https://arxiv.org/pdf/2610.35643v1#page=2)　·　[约化群分类](https://doi.org/10.1515/jgth-2025-0052)

设 $p$ 是奇素数。Chinyere 与 Bainson 已证明，这样的群存在当且仅当 $n=2p+1$ 是素数幂。第 XVI 稿进一步写出所有这类群的结构。由全部 $p$ 阶元素生成的特征子群恰为 $\mathbb F_n^+\rtimes C_p$，其余部分是任意阶数与 $p$ 互素的群，通过符号变换和域自同构作用。第 5 节给出判断两个构造何时同构的条件。

把 $2p+1$ 换成 $1+kp$，同一分类覆盖 $2\le k\le p$。例如恰有 16 个五阶子群时，上述特征子群有三种可能，阶依次为 80、160、320。这三种群除去中心后完全相同。第 3、4 节用有限域上的迹和范数写出乘法，区分这些中心扩张。第 6 节还给出了几乎单群的分类。

### XV　哪些逐项乘积仍有非负系数？

[完整证明](papers/elementary.md)　·　[Stanley 原题](https://mathoverflow.net/questions/475478/an-m-positivity-conjecture-related-to-bivariate-jacobi-trudi-matrices)　·　[相关猜想原文](https://arxiv.org/pdf/2511.08969v1#page=27)

把初等对称函数 $e_j$ 替换为任意多组独立变量上 $e_j$ 的乘积。若分拆 $\lambda$ 的每个部件都不超过 3，替换后 $m_\lambda$ 的所有单项式系数都非负。分拆的长度和总大小可以任意大。由此得到 Sokal 猜想的全部一至三阶子式，行列下标可以任意选。更高阶的完整问题仍待解决。

证明的关键是一个三变量封闭性定理。两个对称多项式若都能写成 $e_1,e_2,e_3$ 的非负多项式，把相同单项式的系数逐项相乘，结果仍能这样表示。证明将常数项提取化为一系列二次因子，再用一个二阶矩阵的幂迹证明每个因子的正性。

第 7 节还研究了不同形状的矩阵。三阶时，除行列式之外的四种 Temperley–Lieb immanant 都具有更强的 Schur 正性。行列式在两个形状不同时可以出现负系数，文中给出无穷族和精确算例。这个例子不涉及 Sokal 要求各因子使用相同行列下标的原猜想。

### XIV　加什么条件，才能用有限个禁图判定 $\mathcal D_4$？

[原猜想已有公开反例](https://the-omega-institute.github.io/trureturing-mdbook/Problems/luczak-polcyn-reiher-conjecture-5-2.html)。在所有极大无三角形图中，即使用无限多个禁诱导子图，也无法刻画 $\mathcal D_4$。

[第 XIV 篇](papers/hexagon.md)给出一个正面结果。只须先要求每个诱导六圈中，有一组交替的三个顶点拥有公共邻点。满足这个条件后，固定任一 11 点 Mycielski–Grötzsch 子图，查看其他顶点在它上面的邻居。正文的表格把每种邻居集合对应到五个候选位置中的若干个。要求每个顶点至少有一个候选位置，每两个顶点至少有一个共同候选位置，并对每份这样的 11 点子图进行检查。这恰好刻画了 $\mathcal D_4$。

记 $\mathcal D_j$ 为下文的邻接条件，将其中的 $m$ 限定为 $1$ 到 $j$。若只用这类条件作前提，最小可取 $j=2$。此时所需禁图至多有 13 个顶点。若已知 $\mathcal D_3$，可把上界降到 12。这两个顶点数上界的最优性仍待确定。

### XIII　指定 12 个顶点，为什么有时必须补到 29 个？

[完整证明](papers/vega.md)　·　[原文猜想 5.6、5.7](https://arxiv.org/pdf/2406.10745v1#page=39)　·　[复核范围](REVIEW-III.md)

设图是极大无三角形图，可以有任意多个顶点。条件 $\mathcal D_4$ 要求，对 $m=1,2,3,4$，任取允许重复的 $3m$ 个顶点，总有某个顶点与其中至少 $m+1$ 项相邻，按出现次数计数。

本稿给出两个猜想的肯定证明。只要满足 $\mathcal D_4$，同样的邻接条件就对所有正整数 $m$ 成立。把 4 降到 3 则不成立。给定 $s$ 个顶点，还可以在原图中找到包含它们的有限诱导子图，恰为 Andrásfai 图或 Vega 图的吹胀。最坏情形所需的总顶点数为

$$
f(s)=
\begin{cases}
2 & s=0,1,\\
3 & s=2,\\
2s+5 & s\ge3,\quad 3\mid s,\\
2s+4 & s\ge3,\quad 3\nmid s.
\end{cases}
$$

例如 $s=3,4,5,6,12$ 时，答案依次为 $11,12,14,17,29$。每一个数值都有有限图和无限图达到。关键在于固定一个六圈，把每对相对顶点的公共邻点按颜色和邻域分组，再将这些组排成全序。这样即使图里有任意大的 Vega 子图，也能按给定点选取有限多个组，补齐所缺的颜色。

### IX　从二阶到三阶，行列下标可以任意选择

设 $G(n,k)$ 为高斯二项式，令 $A(n,k)=G(n+1,k)G(n,k)/[k+1]_q$，$B(n,k)=G(n,k)^2$。四个矩阵分别取 $A(n,k), B(n,k), A(n+k,k), B(n+k,k)$ 为元素。原文已证明一、二阶情形。这里用一个三阶行列式恒等式处理 B 型，用平面网络和六个位置的排列处理 A 型。证明的有限部分只涉及路径条数，与行列下标的大小无关。

[整数运算证明程序](formal/paired_minors.py)　·　[独立的多项式样例检验](checks/endpoints.test.mjs)

### X　哪些铺砖计入有理 Catalan 多项式？

令 $F_j$ 为斐波那契数，$H=F_{m+n}$，$G=F_{\gcd(m,n)}$。可以将原矩形中的全部路径骨牌铺砖分块，每块恰有 $H/G$ 个对象，对应的权指数依次为

$$
d,\ d+G,\ d+2G,\ \ldots,\ d+H-G.
$$

每块取指数最小的一个。当两边长的最大公因数是 1 或 2 时，所得生成函数正是原问题中的有理 Catalan 多项式。一般情形多出因子 $[G]_q$。选择规则使用有限匹配，匹配的存在性由代数论证保证。文中给出了完整逆操作与实例。

### XI　无限图里能用多小的有限子图包住指定顶点？

在至少有两个顶点、没有诱导六圈的极大无三角形图中，任给 $s\ge1$ 个顶点，考虑包含它们的有限诱导子图，要求它由某个 Andrásfai 图的每个顶点替换成非空独立集得到，原图的每条边替换为对应两集之间的全部边。令 $K=\lfloor(2s+1)/3\rfloor$，最坏情形下所需的顶点数恰为

$$
s+\left\lfloor\frac{3K-1}{2}\right\rfloor .
$$

比如给定 3、4、5 个顶点时分别需要至多 5、8、9 个顶点。每个 $s$ 都有达到上界的无限图。含 Mycielski–Grötzsch 图的情形见[第 XIII 篇](papers/vega.md)。

### XII　要判断每个非平凡子群的非单位元素平均阶是否为整数，需要检查多少类子群？

只需检查至多由两个元素生成、导长至多为 3 的可解子群。这两个限制分别都不能再降低。证明列出全部极小障碍，并构造一个阶为 $3^7\cdot 7$ 的群说明导长 2 不够。原作者的[文献目录](https://www.math.uaic.ro/~martar/articles.html)列出了 X. Chen 研究同一条件的工作，暂未取得正文，因此这里将分类作为独立推导呈现。

---

## 第二卷　分离次数、组合证明、精确分母与禁团图

**[阅读完整证明集（PDF）](output/pdf/discrete-proof-notes-ii.pdf)**　·　[英文 LaTeX 源码](papers/second.tex)　·　[文献与复核记录](REVIEW-II.md)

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
