# XXVI. Inverted roots of claw-free graphs and coefficientwise positivity of Toeplitz minors

**13 December 2026 · Research draft** &nbsp; [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

[Siegl, Problem 6.1](https://arxiv.org/pdf/2610.25036v1#page=26) asks whether increasing the vertex weights of a claw-free graph weakly increases every initial product of the inverted roots of its independence polynomial, taken in decreasing order. **The answer is yes.** We give a proof by averaging signs in a matrix with just one varying row. In fact, every skew Schur function of the inverted roots has nonnegative coefficients in the weights of any one clique, with arbitrary nonnegative weights fixed off that clique.

The second result concerns linear combinations of sequences. To prove coefficientwise total nonnegativity of the Toeplitz matrix of a linear combination with indeterminate coefficients, it suffices to check numerical total nonnegativity for every nonnegative combination of **two** members at a time. We prove this first for polynomials and then for arbitrary doubly infinite sequences.

## 1. The question

For a finite simple graph $G$ and nonnegative vertex weights $w$, write

$$
I_G(w,t)=\sum_{S\text{ independent}}t^{|S|}\prod_{v\in S}w_v.
$$

A claw is an induced copy of $K_{1,3}$. For a claw-free graph, $I_G(w,t)$ has only real zeros. This is the weighted result of Engström as given in [Leake and Ryder, Theorem 3.5 and Corollary 3.6](https://www.numdam.org/item/ALCO_2019__2_5_781_0.pdf#page=11). A zero weight deletes that vertex. Thus we can write

$$
I_G(w,t)=\prod_{i=1}^n(1+u_i(w)t),\qquad
u_1(w)\ge\cdots\ge u_n(w)\ge0
$$

with $n=|V(G)|$, padding by zeros. The $u_i$ are the inverted roots, the negative reciprocals of the zeros along with this padding.

**Theorem 1.** For every claw-free graph and all $r\ge s\ge0$ coordinatewise,

$$
\prod_{i=1}^k u_i(r)\ \ge\ \prod_{i=1}^k u_i(s)
\qquad (1\le k\le n).
\tag{1}
$$

This is log-majorization in [Siegl's Definition 2.14](https://arxiv.org/pdf/2610.25036v1#page=10), often called weak log-majorization. Equality at $k=n$ is not required. [Siegl's Corollary 3.6](https://arxiv.org/pdf/2610.25036v1#page=17) includes the case of claw-free incomparability graphs. By [his Theorem 3.1](https://arxiv.org/pdf/2610.25036v1#page=16), (1) also gives the evaluation inequalities for every monomial symmetric function.

For an example, give the middle vertex of a three-vertex path weight $x$ and the ends weight one. The two nonzero inverted roots have sum $2+x$ and product $1$. As $x$ increases from zero the smaller root decreases. This illustrates why a statement about products is useful.

## 2. A common diagonal and one varying row

Call a finite family $f_1,\ldots,f_m\in\mathbb R_{\ge0}[t]$ **pairwise compatible** if every nonnegative linear combination involving at most two members is real-rooted or zero. We count nonzero constants as real-rooted. All zero members can be omitted.

**Lemma 2.** Suppose the family is pairwise compatible, of maximum degree $d\ge1$, and at least one constant term is positive. Put $c_j=f_j(0)$. There are common numbers $\delta_1\ge\cdots\ge\delta_d=0$ and numbers $b_{ji}\ge0$ such that

$$
f_j(t)=c_j\prod_{i=1}^d(1+\delta_i t)
+t\sum_{i=1}^d b_{ji}\prod_{h\ne i}(1+\delta_h t).
\tag{2}
$$

**Proof.** Suppose first all $c_j>0$. Set

$$
p_j(z)=z^d f_j(-1/z)/c_j=\prod_{i=1}^d(z-a_{ji}),
\qquad a_{j1}\ge\cdots\ge a_{jd}\ge0.
$$

The transformation carries nonnegative combinations to transformed nonnegative combinations, with the appropriate positive rescalings. The $p_j$ are pairwise compatible. By common interlacing we may take

$$
a_{j1}\ge\delta_1\ge a_{j2}\ge\delta_2\ge\cdots\ge a_{jd}\ge\delta_d=0
\quad\text{for all }j.
\tag{3}
$$

For completeness, here is the root-count argument behind this use of [Chudnovsky and Seymour, §3, especially 3.6](https://www.math.u-szeged.hu/~hajnal/seminars/kombszem/cikkek/sz_indep.pdf#page=6). For any pair $p_j,p_k$, the ratio $p_j/p_k$ avoids the negative real ray in the open upper half-plane, by compatibility. The difference

$$
\sum_i\arg(z-a_{ji})-\sum_i\arg(z-a_{ki})
$$

with each argument in $(0,\pi)$ is continuous and tends to zero along $z=iR$ as $R\to\infty$. Hence it stays in $(-\pi,\pi)$. Boundary limits at real nonroots show that the two counts of roots above any such point differ by at most one. Consequently $\max_j a_{j,i+1}\le\min_j a_{ji}$ for $i<d$, since a strict gap in the other direction would give counts differing by at least two. Choose $\delta_i=\min_j a_{ji}$ for $i<d$.

Put $P(z)=\prod_i(z-\delta_i)$ and $P_i=P/(z-\delta_i)$. Under strict interlacing, interpolation at the $\delta_i$ gives

$$
c_j p_j=c_jP-\sum_i b_{ji}P_i,\qquad
b_{ji}=-c_j\,p_j(\delta_i)/P_i(\delta_i)>0.
$$

Indeed the two evaluations have signs $(-1)^i$ and $(-1)^{i-1}$. The leading terms cancel, so interpolation at $d$ points suffices. For weak interlacing add $(2(d-i)+1)\eta$ to $a_{ji}$ and $2(d-i)\eta$ to $\delta_i$ for $\eta>0$. This makes all inequalities strict while keeping $\delta_d=0$. The sum of the new $b_{ji}$ over $i$ is $c_j\sum_i(a_{ji}-\delta_i)$ in the perturbed data, by the coefficients of $z^{d-1}$. The nonnegative parameters thus stay bounded. Take a common convergent subsequence as $\eta\downarrow0$ and transform back to obtain (2).

To remove the assumption of positive constants, replace every nonzero $f_j$ by $f_j(t+\varepsilon)$, $\varepsilon>0$. This preserves pairwise compatibility and makes all constants positive. In the resulting representation,

$$
f'_j(\varepsilon)=f_j(\varepsilon)\sum_i\delta_i+\sum_i b_{ji}.
$$

The member with $f_j(0)>0$ bounds every $\delta_i$ uniformly near zero. Then all $b_{ji}$ are bounded as well. A subsequential limit proves (2) including the zero constant terms. $\square$

For $y_i\ge0$, let $C(y)$ be the $d\times d$ matrix whose first $d-1$ rows are $\sqrt{\delta_i}\,e_i^{\mathsf T}$ and whose last row is $v^{\mathsf T}$, where $v_i=\sqrt{y_i}$. Here $e_i$ is the $i$th coordinate vector. Thus $H(y)=C(y)^*C(y)=\operatorname{diag}(\delta_i)+vv^{\mathsf T}$. The determinant lemma gives

$$
L(y,t):=\det(I+tH(y))=
\prod_i(1+\delta_i t)+t\sum_i y_i\prod_{h\ne i}(1+\delta_h t).
\tag{4}
$$

Define $c(x)=\sum_j c_jx_j$ and $Y_i(x)=\sum_j b_{ji}x_j$. For $c(x)>0$, formula (2) reads

$$
\sum_j x_j f_j(t)=c(x)L(Y(x)/c(x),t).
\tag{5}
$$

When $c(x)=1$ and we increase the variables with $c_j=0$, only the last row of $C$ changes and it increases entrywise.

## 3. Proof of Theorem 1

In fact let $p$ be any multiaffine polynomial with nonnegative coefficients and $p(0)=1$ such that $p(tw)$ has only real zeros for every $w\ge0$. This is the same-phase stability condition with the boundary included by continuity. The polynomial $p(w)=I_G(w,1)$ satisfies it when $G$ is claw-free.

Fix the weights outside a set $K$ such that no monomial uses two different variables in $K$. A clique has this property, as does any singleton. With $x_j=w_j$ on $K$ we have

$$
p(tw)=A(t)+\sum_{j\in K}x_j F_j(t),\qquad A(0)=1,\quad F_j(0)=0.
\tag{6}
$$

For a graph, $A=I_{G-K}$ and $F_j=t I_{G-N[j]}$ in the remaining weights, with $N[j]$ the closed neighborhood of $j$. Every nonnegative combination of $A$ and the $F_j$ is real-rooted or zero. For positive coefficient on $A$, divide by it to apply the hypothesis. For zero coefficient, take a limit in bounded degree, using closure of real-rootedness. This is the compatibility step in [Leake and Ryder, Theorem 2.18](https://www.numdam.org/item/ALCO_2019__2_5_781_0.pdf#page=7).

By Lemma 2 and (5) with the coefficient of $A$ set to one, the inverted roots are the eigenvalues of $H(y)$ up to zero padding, with

$$
y_i=b_{0i}+\sum_{j\in K}b_{ji}x_j
$$

for nonnegative constants. The case of degree zero is immediate. Increasing $x$ gives $y'\ge y$. Put $v_i'=\sqrt{y_i'}$. Choose random signs $\sigma_i$ so that $\mathbb E(\sigma_i v_i')=v_i$ for every $i$, possible also when $v_i'=0$. Let $C_\sigma$ be $C(y')$ with last row $(\sigma_i v_i')_i$. Changing the signs of its columns and of the first $d-1$ rows by the corresponding $\sigma_i$ gives $C(y')$. Thus $C_\sigma$ has the same singular values as $C(y')$.

Every entry of $\bigwedge^k C_\sigma$ is a minor, hence affine in the varying row. Therefore

$$
\left\|\bigwedge^k C(y)\right\|_{\rm op}
=\left\|\mathbb E\bigwedge^k C_\sigma\right\|_{\rm op}
\le \mathbb E\left\|\bigwedge^k C_\sigma\right\|_{\rm op}
=\left\|\bigwedge^k C(y')\right\|_{\rm op}.
$$

By singular value decomposition, the square of this norm is the product of the $k$ largest eigenvalues of $C^*C$. For $k>d$ both padded products vanish. Changing the weights one coordinate at a time proves (1), for the general polynomial as well as for graphs. $\square$

## 4. A coefficientwise theorem

Write $T(f)_{ij}=[t^{j-i}]f(t)$ for $i,j\ge0$, taking out-of-range coefficients to be zero. Total nonnegativity means that every finite minor is nonnegative. For a polynomial matrix we use **coefficientwise** to require this for each coefficient of each minor separately.

**Theorem 3.** For a finite family of polynomials with nonnegative real coefficients, the following are equivalent.

1. The family is pairwise compatible.
2. Every nonnegative linear combination is real-rooted or zero.
3. The matrix $T(\sum_j x_j f_j)$ is coefficientwise totally nonnegative in the independent indeterminates $x_j$.

The implication from 3 to 2 follows by specialization and the finite Aissen–Schoenberg–Whitney theorem, also the polynomial case of [the formula in Sokal, (2.1)](https://arxiv.org/pdf/2105.05583v2#page=11). Clearly 2 implies 1. The equivalence of 1 and 2 is classical. We prove 1 implies 3.

**Proof.** Discard zero members. If all members are divisible by $t$, first cancel their largest common power $t^a$. This preserves compatibility and restoring the power just inserts $a$ zero columns at the left of the Toeplitz matrix. The empty family and the case of constants are immediate. We can now use Lemma 2.

**A square norm.** For a partition $\lambda$ of $q$, write $s_\lambda[H]$ for evaluation of the Schur function at the eigenvalues of $H$. Let $P_\lambda$ be the orthogonal projector onto the $\lambda$-isotypic space for the permutation action of $S_q$ on $(\mathbb C^d)^{\otimes q}$. By Schur–Weyl duality, with $f^\lambda$ the Specht dimension,

$$
f^\lambda s_\lambda[H(y)]
=\operatorname{Tr}(P_\lambda H(y)^{\otimes q})
=\| C(y)^{\otimes q} P_\lambda\|_{\rm HS}^{\,2}.
\tag{7}
$$

The second equality uses $P_\lambda^2=P_\lambda=P_\lambda^*$. This also covers $\ell(\lambda)>d$ with both sides zero. The empty shape has value one.

The sign of every coefficient can be read from (7). The central projector is a linear combination of permutations of tensor positions. Fix a row word and a column word in the tensor basis and denote their multiplicities by $r_i$ and $s_i$, respectively. In each contributing permutation every occurrence of row $i<d$ must be paired with column $i$. The other positions use the last row. Hence every nonzero summand of this matrix entry is a constant times the **same** monomial

$$
\prod_{i<d}(\sqrt{\delta_i})^{r_i}
\prod_{i<d}(\sqrt{y_i})^{s_i-r_i}
(\sqrt{y_d})^{s_d}.
$$

A negative exponent means the entry is zero. Squaring its modulus thus gives a nonnegative multiple of a monomial in $\delta,y$. Summing proves coefficientwise nonnegativity of $s_\lambda[H]$. Littlewood–Richardson gives the same for all skew Schur functions.

This is a special use of the tensor projections that occur in [Siegl, §5](https://arxiv.org/pdf/2610.25036v1#page=24). There is also a graph interpretation of (4). Take a clique with weights $y_i$ and attach to each vertex a private leaf of weight $\delta_i$. Its independence polynomial is $L$. The graph is the line graph of a subdivided star, relating (7) to the [forest calculation in XXV](line-graphs.md).

**From the norm to the minors.** An order-$h$ minor of $T(L)$ with increasing row indices $r_i$ and column indices $s_i$ is zero when some $r_i>s_i$, since the first $i$ columns can then use only the first $i-1$ rows. Otherwise take $M$ sufficiently large and set $\lambda_i=M-r_i+i$ and $\mu_i=M-s_i+i$. These are partitions with $\mu\subseteq\lambda$. As $[t^j]L=e_j[H]$, dual Jacobi–Trudi gives

$$
\det(e_{s_j-r_i}[H])_{i,j=1}^h=s_{\lambda'/\mu'}[H].
$$

The prime denotes partition conjugation. Thus the minor is $\sum_\alpha d_\alpha y^\alpha$ with $d_\alpha\ge0$. Its total degree in $y$ is at most $h$ since (4) is affine in $y$. By (5) the original minor equals

$$
\sum_{|\alpha|\le h} d_\alpha c(x)^{h-|\alpha|}
\prod_iY_i(x)^{\alpha_i}.
\tag{8}
$$

This identity on the positive orthant is polynomial and holds everywhere. Every linear form on the right has nonnegative coefficients. This proves 3. $\square$

**Earlier weighted deletion result.** The coefficientwise assertion for the normal form before the linear substitution in (8) is equivalent by reversal to [Ferudun, *Weighted Root Deletions and Coefficientwise Toeplitz Positivity*](https://eulersolve.org/papers/aim-linear-algebra-0012/) ([preprint](https://doi.org/10.5281/zenodo.23012273)). Indeed let

$$
B(z)=a\prod_i(1+X_i z)+\sum_i V_i\prod_{h\ne i}(1+X_h z).
$$

Set $X_i=1/\delta_i$, $V_i=Y_i/\delta_i$ with all $\delta_i$ temporarily formal. Then

$$
\left(\prod_i\delta_i\right)t^d B(1/t)
=a\prod_i(1+\delta_i t)+t\sum_iY_i\prod_{h\ne i}(1+\delta_h t).
$$

Reversal with specified degree $d$ transposes the doubly infinite Toeplitz matrix up to an index shift. The same minors can be taken with nonnegative indices by simultaneous translation. The monomial substitutions preserve nonnegative Laurent coefficients, and the final minors are polynomials, so zero parameters are allowed too. Conversely, to obtain $d$ independent $\delta_i$ in the square-norm proof, work in dimension $d+1$ and set $\delta_{d+1}=Y_{d+1}=0$. The last factor is then one and the extra summand vanishes. The inverse substitution is $\delta_i=1/X_i$, $Y_i=V_i/X_i$. Thus one can invoke the earlier result after (2). We included the short square-norm argument to exhibit the coefficients directly. The step that handles *arbitrary* compatible families is the common representation in Lemma 2.

**Corollary 4.** In (6), with $u$ the inverted roots of $p(tw)$, we have

$$
s_{\lambda/\mu}(u)\in\mathbb R_{\ge0}[x_j:j\in K]
\qquad\text{for every skew shape }\lambda/\mu.
\tag{9}
$$

Indeed apply (7) with the affine forms from Section 3. Only total degree at most one in $K$ is needed, with no degree restriction on the other variables. In that generality pad to the total degree of $p$. In particular, all mixed partial derivatives of $s_{\lambda/\mu}(u)$ in a clique of a claw-free graph are nonnegative at every nonnegative point. For $x,h\ge0$ on $K$, write $u_S$ for the inverted roots after adding $h_i$ to $x_i$ for $i\in S$. Then

$$
\sum_{S\subseteq K}(-1)^{|K|-|S|}s_{\lambda/\mu}(u_S)\ge0.
$$

This gives a sufficient class in [Siegl, Problem 6.2](https://arxiv.org/pdf/2610.25036v1#page=27). Each monomial in (9) contributes a product of ordinary nonnegative one-variable differences.

There is a second way to recover (1) from (9). For decreasing $u\ge0$ of length $n$, count semistandard tableaux of rectangular shape $(m^k)$ to get

$$
(u_1\cdots u_k)^m\le s_{(m^k)}(u)
\le (m+1)^{kn}(u_1\cdots u_k)^m.
$$

Filling row $i$ with $i$ attains the first bound. Each column uses distinct entries, and the $kn$ row multiplicities determine the tableau. Take $m$th roots and pass to the limit after applying (9) one coordinate at a time.

**Why the restriction on the variables matters.** Joint coefficientwise positivity in *all* graph weights would imply Schur positivity of the chromatic symmetric function $X_G$. Indeed, in $\prod_b I_G(w,z_b)$ the coefficient of $\prod_v w_v$ counts proper colorings and is $X_G(z)$. Dual Cauchy expands the product as $\sum_\lambda s_\lambda(u)s_{\lambda'}(z)$. The [claw-free examples of Matherne and Morales](https://arxiv.org/pdf/2607.21508#page=2) and [Prajapati](https://arxiv.org/pdf/2607.26364v2#page=2) rule out that unrestricted conclusion. Inequality (1) holds even for those graphs.

## 5. No finite support assumption is needed

For a real sequence $a=(a_k)_{k\in\mathbb Z}$ use $T(a)=(a_{j-i})_{i,j\in\mathbb Z}$. Write **PF** when every finite minor is nonnegative, including the zero sequence by convention. A one-sided sequence is extended by zeros. For such sequences allowing negative row and column indices makes no difference, by simultaneous translation.

**Theorem 5.** Let $a^{(1)},\ldots,a^{(m)}$ be any finite collection of doubly infinite real sequences. The following are equivalent.

1. Every nonnegative linear combination of at most two members is PF.
2. Every nonnegative linear combination is PF.
3. Every minor of $T(\sum_j x_j a^{(j)})$ has nonnegative coefficients in $x_1,\ldots,x_m$.

Here the hypothesis is only on the ordinary pencil of each pair. For comparison, [Dyachenko, Theorem 3](https://arxiv.org/pdf/1608.04440#page=3) uses an additional shifted pencil in a criterion for a different matrix, a Hurwitz-type matrix.

**Proof.** Only 1 implies 3 needs proof. Discard zero sequences. If none remain, the result is immediate. The remaining sequences have nonnegative entries by the order-one minors.

### A common circle of convergence

We recall the common-annulus step of [Dyachenko, Lemma 13](https://arxiv.org/pdf/1608.04440#page=7). By [Edrei's theorem, stated there as Theorem 1](https://arxiv.org/pdf/1608.04440#page=2), a nonzero PF sequence either has a convergent Laurent series on a nonempty open annulus or has the form $a_k=C\rho^k$ on all of $\mathbb Z$, with $C,\rho>0$.

If a member $a$ is geometric and $b$ is any other member, log-concavity of $a+\varepsilon b$ for $\varepsilon>0$ at first order gives

$$
2b_k/a_k\ge b_{k-1}/a_{k-1}+b_{k+1}/a_{k+1}.
$$

A nonnegative concave sequence on all of $\mathbb Z$ is constant, by monotonicity of its successive differences. Hence all members are proportional, and 3 follows. The same argument applied to $a+b$ and $a$ shows that two nongeometric members cannot have geometric sum.

For every pair, the convergence annulus of its sum is therefore nonempty and lies in the convergence domains of both summands, by nonnegativity. The finitely many open intervals of radii intersect pairwise, so they have a common point $R>0$. Multiplying the $k$th term of each member by $R^k$ changes each minor by a positive factor. We may assume that every member is summable, with the unit circle in the common annulus.

### All poles agree with multiplicities

For each member and each nonzero nonnegative combination of a pair, the generating function has the form

$$
F(z)=Cz^\ell e^{Az+B/z}
\prod_{i\ge1}
\frac{(1+\alpha_i z)(1+\alpha'_i/z)}
{(1-\beta_i z)(1-\beta'_i/z)}.
\tag{10}
$$

Here $C>0$, $\ell\in\mathbb Z$, $A,B\ge0$, and the four parameter sequences are nonnegative and summable, with $\beta_i,\beta'_i<1$. See [Kwaśnicki and Wszoła, §2.4, (2.14)](https://link.springer.com/article/10.1007/s00209-025-03829-0#Equ14). Thus $F$ extends meromorphically to $\mathbb C\setminus\{0\}$, with its poles positive and its zeros negative. Linear relations persist there by analytic continuation from the common annulus.

Suppose that at $r>0$ two members $F,G$ have pole orders $a>b\ge0$, allowing order zero at a regular point. In a small disk around $r$ missing the nonpositive axis and every other pole of either function,

$$
(z-r)^a(G(z)+\varepsilon F(z))
$$

is holomorphic and zero-free for every $\varepsilon>0$. At $r$ this follows from the leading Laurent coefficient. Elsewhere it follows from (10) for the combination. Yet its locally uniform limit as $\varepsilon\downarrow0$ has a zero at $r$ and is not identically zero, contrary to Hurwitz's theorem. Moreover, any nonzero combination of the pair itself forms a PF pencil with $F$, so has the same pole orders too.

Consequently all denominators in (10) can be taken to be the same product $\Delta(z)$. Poles outside the unit circle determine the factors $1-\beta_i z$ and those inside determine $1-\beta'_i/z$. Each $g_j=\Delta F_j$ and each nonzero nonnegative combination of two $g_j$ has the numerator form in (10). Each is holomorphic on the punctured plane and a locally uniform limit there of Laurent polynomials with nonnegative coefficients and only negative nonzero roots. Indeed truncate the products and approximate each exponential by powers of its linear approximation, for example $(1+Az/L)^L$.

**A further restriction on the family.** Even the two exponential parameters in (10) must agree across the family. To see this, write $g=\Delta F$. For $\phi=0$ and $2\pi/3$,

$$
\lim_{r\to\infty}r^{-1}\log|g(re^{i\phi})|=A\cos\phi.
$$

Indeed $|\log|1+u e^{i\phi}||\le C_\phi u$ for $u\ge0$, by continuity of the ratio at zero, its decay at infinity and absence of a zero along the ray. After division by $r$, each numerator factor contributes a term tending to zero, dominated for $r\ge1$ by a constant times its summable parameter. The other factors give the stated limit. If two $A$ values differ, then along the positive ray the sum of the two functions has the larger exponential rate, while along the second ray the function with the smaller $A$ dominates exponentially. The sum has the same numerator form, so its $A$ would have to equal both values. Replacing $z$ by $1/z$ proves the assertion for $B$.

### A common linear truncation

Ordinary truncation of a series can spoil real-rootedness. For $N\ge1$ instead use

$$
W_N(g)=\sum_{k=-N}^N
\frac{\binom{2N}{N+k}}{\binom{2N}{N}}[z^k]g(z)\,z^k .
\tag{11}
$$

For every such numerator $g$, the polynomial $z^N W_N(g)$ is real-rooted or zero. We give the details to ensure the same **linear** operation works on every pencil.

First, coefficient multiplication by $1/j!$ on ordinary polynomials preserves nonpositive real roots. Indeed, with $\theta=z\,d/dz$, use the approximants

$$
\frac1{L!}\prod_{h=1}^L(\theta+h)\,p(z/L).
$$

Each factor preserves the property by $(\theta+h)p=z^{1-h}(z^h p)'$ and Rolle's theorem. The coefficient multiplier $(L+j)!/(L!\,L^j j!)$ tends to $1/j!$.

For a Laurent polynomial $p=\sum p_k z^k$ as above choose $M\ge N$ so $z^M p$ is a polynomial. Apply the factorial multiplier to $z^M p$, differentiate $M-N$ times, then multiply by $z^{-N}$. The resulting Laurent polynomial is

$$
\sum_{k\ge -N}\frac{p_k}{(N+k)!}z^k,
$$

because differentiation cancels the factor $(M+k)!$ in the denominator and replaces it by $(N+k)!$. Terms with $k<-N$ disappear. Apply this construction a second time after $z\mapsto1/z$, then invert again. This gives $1/((N+k)!(N-k)!)$ on $[-N,N]$ and zero outside. Multiplication by $(N!)^2$ gives (11). Multiplication by $z^N$ clears negative exponents and can only add zeros at zero. This proves the claim for Laurent polynomials. For general $g$, use the locally uniform approximation above, convergence of Laurent coefficients on the unit circle, and closure in degree at most $2N$.

By linearity the polynomials $z^N W_N(g_j)$ are pairwise compatible. Apply Theorem 3. A common monomial shift simply reindexes columns on $\mathbb Z$. For each fixed $k$ the multiplier in (11) tends to one, so every fixed minor converges coefficient by coefficient in the $x_j$. This proves 3 for the $g_j$.

### Restoring the denominator

The Laurent coefficients of $1/\Delta$ are PF by the converse in Edrei's theorem, and the product

$$
T\left(\sum_j x_j F_j\right)
=T(1/\Delta)\,T\left(\sum_j x_j g_j\right)
$$

uses absolutely convergent convolutions on the unit circle. Here $T$ of a Laurent series denotes $T$ of its coefficients. Restrict the intermediate indices to $[-L,L]$. Every fixed minor is then coefficientwise nonnegative by finite Cauchy–Binet. Let $L\to\infty$. The entries converge coefficient by coefficient, hence so does every finite determinant. This proves Theorem 5. $\square$
