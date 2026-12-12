# Log-concavity of big descents and a sharp weight bound

*Research note XIX. AI-assisted working draft. No claim of priority or external peer review.*

## 1. The missing case

A **big descent** of a permutation $\pi$ is an index $i$ such that $\pi_i>\pi_{i+1}+1$. Let $b_{n,k}(\Pi)$ count permutations of length $n$ avoiding all classical patterns in $\Pi$ and having $k$ big descents. Write $B_n(t;\Pi)=\sum_k b_{n,k}(\Pi)t^k$.

[Elizalde, Rivera Jr. and Zhuang (ERZ), Conjecture 4.6](https://link.springer.com/article/10.1007/s00026-026-00805-1) asks whether these coefficient sequences are log-concave whenever $\Pi$ consists of one or two patterns of length three. The [open-problem list at SymCat](https://www.symmetricfunctions.com/realRootedOpenProblems.htm) and [Lee's account of Conjecture 4.4](https://github.com/kpcpark/big-descents-real-rooted) identify the remaining distribution as the one for $\{123,132\}$. Its polynomial can have nonreal zeros.

**Theorem 1.** For $\Pi=\{123,132\}$ and $n\ge1$, the support is $0\le k\le\lfloor(2n-2)/3\rfloor$. Throughout the interior of this interval,

$$
 b_{n,k}(\Pi)^2>b_{n,k-1}(\Pi)b_{n,k+1}(\Pi).
$$

The same holds for $\{123,213\}$ and $\{132,213\}$. Together with the previous results detailed in Section 6 this proves ERZ Conjecture 4.6 in full.

For example, the row at $n=7$ is $(2,14,31,16,1)$. The three differences are $134,737,225$. We prove the theorem by comparing the two products in each such difference after grouping pairs of tilings by the total number of dominoes. The comparison has one possible negative term. Quantifying it also yields the sharp parameter range in Theorem 2.

## 2. A weighted row

Use $\binom ab=0$ unless $0\le b\le a$ for integers $a,b$. Define the tiling polynomials

$$
 F_d(x)=\sum_{j\ge0} c_j(d)x^j,\qquad
 c_j(d)=\binom{d-j}{j}.
$$

Here $d\ge0$ and $c_j(d)=0$ also for $j<0$. The polynomial counts tilings of a length-$d$ board by unit tiles and dominoes with weight $x$ per domino. Thus $F_0=F_1=1$ and $F_d=F_{d-1}+xF_{d-2}$ for $d\ge2$.

For $n\ge1$ put

$$
 b_k(\lambda)=\sum_{j\ge0}c_j(k+2)\binom{n-k-2+j}{k}\lambda^j .
\tag{1}
$$

One interpretation assigns cost two to a unit tile and three to a domino. Tile a board of length $k+2$, then distribute the unused part of a budget of $n+2$ among $k+1$ labeled boxes in nonnegative integer amounts. For $j$ dominoes the cost is $2k+4-j$, giving (1) by stars and bars.

**Theorem 2.** Let $\alpha$ be the unique positive root of

$$
 \alpha^3=4\alpha^2+4\alpha+1 .
$$

Among $\lambda\ge0$, the range in which **every** row (1) is log-concave is exactly $[0,\alpha]$. For every such $\lambda$, each inequality with a positive central entry and $k\ge1$ is strict, including at $\lambda=\alpha$.

To connect (1) to the question, set $B=\sum_{n\ge0}B_n(t;\{123,132\})x^n$. By [ERZ, Theorem 3.5](https://arxiv.org/pdf/2408.15111v2#page=21),

$$
 B-1=\frac{x(1-x^2+tx^2)}{(1-x)^2-tx^2(1-x)-t^2x^3}.
$$

Consequently

$$
 [t^k](B-1)=\frac{x^{2k+2}F_{k+2}(1/x)}{(1-x)^{k+1}} .
\tag{2}
$$

For $k=0,1$ this gives $x(1+x)/(1-x)$ and $x^3(2+x)/(1-x)^2$. For $k\ge2$ multiplication by the denominator gives exactly the recurrence for $F_{k+2}$. Extraction of $x^n$ proves that $b_k(1)=b_{n,k}(\{123,132\})$.

There is also a direct permutation statistic for this weight. Use [ERZ, Lemma 3.6](https://arxiv.org/pdf/2408.15111v2#page=22), which encodes these avoiders bijectively by binary words $w$ of length $n$ ending in one. The bit $w_i$ records whether the **value** $i$ is a right-to-left maximum. The big descent count is the number of contiguous occurrences of $10$ plus those of $011$. Then (1) gives precisely the weighted distribution for the weight

$$
 \lambda^{\operatorname{occ}_{011}(w)+w_1}.
$$

Indeed, let $a$ be the number of runs of ones and $\ell=\operatorname{occ}_{011}(w)$. Then $k=a-1+\ell$. When the word starts with zero there are $a$ positive zero runs, and $\ell$ of the $a$ runs of ones have length at least two. Choose those runs in $\binom a\ell$ ways. The minimum length is $2a+\ell$, and $a+\ell=k+1$ runs can be extended. When the word starts with one, the initial run of ones has arbitrary positive length. Choose $\ell$ long runs from the other $a-1$ runs of ones. The minimum length is $2a-1+\ell$, and again $k+1$ runs can be extended. Putting $j=\ell$ in the first case and $j=\ell+1$ in the second, both have minimum length $2k+2-j$. Their choice counts add to

$$
 \binom{k+1-j}{j}+\binom{k+1-j}{j-1}=\binom{k+2-j}{j}
$$

on the possible range of $j$. Distributing the excess length gives the other factor of (1).

For $\lambda>0$ the largest allowed $j=\lfloor(k+2)/2\rfloor$ determines the support, giving the interval in Theorem 1. For $\lambda=0$ and $n\ge2$ the support is $0\le k\le\lfloor(n-2)/2\rfloor$, and the row at $n=1$ is zero. These are intervals, so an inequality at a zero entry is automatic. The empty permutation gives the separate unweighted row $(1)$.

## 3. Two comparisons on a fixed diagonal

Write $P(\lambda)=b_k(\lambda)^2-b_{k-1}(\lambda)b_{k+1}(\lambda)$, with $n$ fixed. It suffices to take $1\le k\le n-3$, since $b_j=0$ for $j>n-2$ when $n\ge2$. Put $d=k+2$, $m=n-k-2\ge1$. Fix $r\ge0$ and set

$$
\begin{aligned}
 q_h&=[x^hy^{r-h}]F_d(x)F_d(y),\\
 p_h&=[x^hy^{r+1-h}]\,xF_{d-1}(x)F_{d+1}(y),\\
 v_h&=\binom{m+h}{k}\binom{m+r-h}{k},\\
 u_h&=\binom{m+h}{k-1}\binom{m+r-h}{k+1}.
\end{aligned}
$$

All coefficient arrays are zero beyond their polynomial supports. In $p_h$ the two tilings have $h-1$ and $r+1-h$ dominoes. This shift aligns the upper binomial arguments in the two products, so

$$
 C_r:=[\lambda^r]P(\lambda)=\sum_h q_h(v_h-u_h)+\sum_h(q_h-p_h)u_h .
\tag{3}
$$

**First comparison.** The first sum in (3) is nonnegative. In fact, for $0\le i\le r/2$ one has

$$
 \sum_{h=i}^{r-i}(v_h-u_h)
 =\frac{r-2i+1}{k+1}
 \binom{m+i}{k}\binom{m+r-i+1}{k}.
\tag{4}
$$

Indeed $u_h-v_h=D_h-D_{h-1}$ by Pascal's identity for

$$
 D_h=\binom{m+h+1}{k}\binom{m+r-h}{k+1}.
$$

Subtracting $D_{r-i}$ from $D_{i-1}$ gives (4), including zero binomial coefficients. The weights $q_h=c_h(d)c_{r-h}(d)$ are symmetric and unimodal because the successive positive ratios

$$
 \frac{c_{j+1}(d)}{c_j(d)}
 =\frac{(d-2j)(d-2j-1)}{(j+1)(d-j)}
$$

decrease. Thus $q$ is a nonnegative sum of indicators of intervals $[i,r-i]$, with weights $q_i-q_{i-1}$, proving the claim by (4).

**Second comparison.** To compare $p$ and $q$ consider

$$
 \Delta_d=xF_{d-1}(x)F_{d+1}(y)-yF_d(x)F_d(y).
$$

Twice using the tiling recurrence gives, for $d\ge3$,

$$
 \Delta_d=(x-y)F_{d-1}(x)F_d(y)+xy\Delta_{d-2}.
$$

The initial values are $\Delta_1=x-y+xy$ and $\Delta_2=(x-y)(1+y)-xy^2$. It follows that

$$
\begin{aligned}
 \Delta_d&=(x-y)A_d+R_d,\\
 A_d&=\sum_{\ell=0}^{\lfloor(d-1)/2\rfloor}
 (xy)^\ell F_{d-1-2\ell}(x)F_{d-2\ell}(y),\\
 R_{2s}&=-y(xy)^s,\qquad R_{2s+1}=(xy)^{s+1}.
\end{aligned}
\tag{5}
$$

Set $a_h=[x^hy^{r-h}]A_d$. We claim

$$
 \sum_{h=0}^r a_h(u_h-u_{h+1})\ge0 .
\tag{6}
$$

The key is that the successive entries in the order

$$
 a_r,\ a_0,\ a_{r-1},\ a_1,\ a_{r-2},\ a_2,\ \ldots
$$

are nondecreasing, stopping once all indices have been visited. For a summand of $A_d$ put $M=d-2\ell$, $j=h-\ell$ and $R=r-2\ell$. We are comparing $w_j=c_j(M-1)c_{R-j}(M)$, with zero padding on both sides. For $j\le R/2$, $w_{R-j}\le w_j$ follows from the decreasing ratio

$$
 \frac{c_j(M-1)}{c_j(M)}=\frac{M-2j}{M-j}.
$$

For $j\le (R-1)/2$ we have $w_j\le w_{R-1-j}$ by the increasing ratio

$$
 \frac{c_j(M-1)}{c_{j+1}(M)}=\frac{j+1}{M-1-2j}.
$$

For this second comparison take ratios at $j$ and $R-1-j$. If $w_j>0$, both denominators are nonzero since $0\le j<j+1\le R-j\le\lfloor M/2\rfloor$. The first comparison likewise only requires division when its left side is positive. Summing proves the asserted order.

Thus each nonempty set $\{h:a_h\ge t\}$ for $t>0$ is $[i,r-i]$ or $[i,r-1-i]$. On either interval the sum in (6) with indicator weights telescopes to a nonnegative difference. To see this put $X=m+i\le Y=m+r-i$. Then

$$
 u_i\ge u_{r-i}\ge u_{r+1-i}.
$$

The first comparison follows because $\binom{X}{k+1}/\binom{X}{k-1}$ is nondecreasing for $X\ge k-1$. For $X<k-1$ both sides vanish. In the second, when the right side is positive, its ratio to the left side is

$$
 \frac{(Y+1)(X-k-1)}{(Y-k+2)X}\le1.
$$

This proves (6).

## 4. The only possible deficit

By (5), $p_h-q_h=a_{h-1}-a_h+[x^h y^{r+1-h}]R_d$. Define

$$
 L_r=\sum_h q_h(v_h-u_h)\ge0 .
$$

It follows from (3) and (6) that $C_r\ge L_r$ for all $r$ when $d$ is even. When $d$ is odd the same holds except at $r=d$.

Put $s=\lfloor d/2\rfloor$, $N=m+s$. At $r=2s$ only the central entry of $q$ is nonzero. Thus

$$
 L_{2s}=c_s(d)^2\,\frac{1}{k+1}\binom Nk\binom{N+1}k .
\tag{7}
$$

This is positive whenever $b_k(\lambda)>0$ for $\lambda>0$. At $\lambda=0$, use (4) instead at $r=i=0$, giving $C_0\ge\binom mk\binom{m+1}k/(k+1)>0$ when $b_k(0)>0$.

For odd $d=2s+1$ one has $k=2s-1$. Only the product of the two largest tiling degrees in $b_{k-1}b_{k+1}$ can contribute to degree $d$, so

$$
 C_d=-H,\qquad H=\binom{N+1}{k-1}\binom N{k+1}.
$$

There are no terms of higher degree. We need only consider $H>0$, or $u=N-k\ge1$. From (7) we have

$$
 \frac{C_{d-1}}{H}\ \ge\ A\left(1+\frac2u\right),
 \qquad A=\frac{(s+1)^2}{2s-1}.
\tag{8}
$$

Already $A\ge3$, since $(s+1)^2-3(2s-1)=(s-2)^2$. Hence the term of degree $d-1$ strictly absorbs the loss at degree $d$ whenever $0<\lambda\le3$. This proves Theorem 1 for the indicated pair, without needing the sharper estimates below.

## 5. The sharp endpoint

The polynomial $x^3-4x^2-4x-1$ has one positive root $\alpha$, by the single sign change and its values at four and five. Since the lower coefficients $C_r$ are nonnegative, to handle $H>0$ it suffices to prove

$$
 \frac{P(\alpha)}{H\alpha^{d-1}}
 =\sum_{r<d}\frac{C_r}{H}\alpha^{r-d+1}-\alpha>0 .
\tag{9}
$$

Indeed the corresponding expression is decreasing for positive arguments.

At $r=d-2=2s-1$ the array $q$ has just the two entries at $s-1,s$, both equal to $s(s+1)^2(s+2)/6$. Applying (4) and dividing by $H$ yields

$$
 \frac{C_{d-2}}{H}\ \ge\
 \frac{s(s+1)^2(s+2)}{3(k+1)H}\binom{N-1}k\binom{N+1}k
 = A\,\frac{s(s+2)(u+2)}{3N}.
\tag{10}
$$

**Case $s\ge3$.** By (8), (10) and $\alpha<5$, the sum on the right of (9) before subtracting $\alpha$ is at least

$$
 A\left(1+\frac2u+\frac{s(s+2)(u+2)}{15N}\right).
$$

For $s\ge4$, $A\ge25/7$ and $(u+2)/N=(u+2)/(u+2s-1)\ge3/(2s)$. This gives at least $(25/7)(1+(s+2)/10)>5$. For $s=3$ the first bound (8) suffices at $u=1$. At $u\ge2$ use $(u+2)/N\ge4/7$, giving at least $(16/5)(1+4/7)>5$.

**Case $s=2$.** Now $k=3$ and $N\ge4$. At $r=2$ the vector $q=(3,16,3)$ is the sum of three copies of the full interval and thirteen copies of its midpoint. Formula (4) gives

$$
 \frac{C_2}{H}\ge
 \frac{3(N-4)}N+\frac{13}3\frac{(N-1)(N-2)}{N(N+1)}
 \ge\frac{22}3\left(1-\frac4N\right).
$$

The last inequality uses $(N-1)(N-2)/(N(N+1))=1-4/N+6/(N(N+1))$. Combining with (8) and (10), the positive part in (9) is at least

$$
 3+\frac8\alpha+\frac{22}{3\alpha^2}
 +\frac1N\left(6-\frac8\alpha-\frac{88}{3\alpha^2}\right).
$$

The parenthesis is positive since $\alpha>4$. The first three terms minus $\alpha$ equal $-1+4/\alpha+19/(3\alpha^2)>0$ since $\alpha<5$.

**Case $s=1$.** Here $k=1$, $N\ge2$. Equation (4) with $r=0$ gives $C_0/H\ge1$ since $m=N-1$ and $H=\binom N2$. By (8) and (10) the positive part in (9) exceeds

$$
 4+\frac4\alpha+\frac1{\alpha^2}=\alpha .
$$

This proves the sufficiency and strictness assertions. Finally fix $k=1$ and let $n$ tend to infinity, keeping $\lambda$ fixed. From (1),

$$
 \lim_{n\to\infty}\frac{P(\lambda)}{n^2/2}
 =2F_3(\lambda)^2-F_2(\lambda)F_4(\lambda)
 =1+4\lambda+4\lambda^2-\lambda^3 .
$$

For every $\lambda>\alpha$ this is negative, so the first log-concavity inequality fails for all sufficiently large $n$. This proves Theorem 2. $\square$

## 6. Completing the list of pattern sets

[ERZ, Theorems 1.1 and 1.2](https://arxiv.org/pdf/2408.15111v2#page=4) group the one-pattern and two-pattern sets into four and seven classes respectively, according to equality of the entire distribution. The class treated in Theorem 1 consists precisely of $\{123,132\},\{123,213\},\{132,213\}$. Here is the short deduction for the other ten classes. We give one representative per class.

* For $\{123\}$, [ERZ, Theorem 2.13](https://arxiv.org/pdf/2408.15111v2#page=15) gives $2\binom{n+1}{k+2}\binom{n-2}k/(n+1)$ for $n\ge2$. This is log-concave by the successive ratios of binomial coefficients. The same argument works for $\{213,231\}$ using $\binom n{2k+1}$ for $n\ge1$ from [ERZ, Theorem 3.1](https://arxiv.org/pdf/2408.15111v2#page=19).
* For $\{231\}$ use [ERZ, Theorem 4.5](https://arxiv.org/pdf/2408.15111v2#page=27). For $\{132\}$ and $\{231,321\}$ use [Lee, Main Theorems 1A and 2](https://github.com/kpcpark/big-descents-real-rooted/blob/main/paper/Main.tex#L86-L105), also [archived with the formalization](https://doi.org/10.5281/zenodo.24854628). Each gives real-rootedness, hence log-concavity by Newton's inequalities.
* For $\{321\}$ use [Alexandersson's real-rootedness result](https://github.com/PerAlexandersson/RealRooted/blob/main/RealRooted/CombinatorialExamples/BigDescents321.lean#L87). To check that its [recurrence](https://github.com/PerAlexandersson/RealRooted/blob/main/RealRooted/CombinatorialExamples/BigDescents321/Basic.lean#L12-L27) counts the required permutations, write $M=1+2xM+tx^2M^2$. Then $1/(1-x-x^2-tx^2(M-1))$ is exactly the series in [ERZ, Theorem 2.8](https://arxiv.org/pdf/2408.15111v2#page=12) after substituting the branch with $M(0)=1$. Newton's inequalities again apply.
* For $\{123,231\},\{132,321\},\{231,312\}$ and $\{123,321\}$, [ERZ, Propositions 3.12–3.15](https://arxiv.org/pdf/2408.15111v2#page=25) give only polynomials of degree at most one, the polynomial $(1+t)^2$, or zero.

The cases $n=0,1$ are immediate for all these unweighted rows. This proves the stated consequence for Conjecture 4.6. The new argument concerns coefficients and does not require real-rootedness in the exceptional class.
