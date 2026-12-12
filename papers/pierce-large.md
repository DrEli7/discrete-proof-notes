# XXXIX. Pierce's conjecture in all sufficiently large orders

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md) · [Order five](pierce-five.md)

Let $A$ be a complex Hermitian positive semidefinite matrix of order $n\ge2$ with diagonal entries one. Write

$$
Y_n=\frac{nI-\mathbf1\mathbf1^*}{n-1},\qquad C_n=\operatorname{per}Y_n.
$$

[Pierce's conjecture](https://doi.org/10.1137/0614006) asserts that among singular such matrices the minimum permanent is $C_n$, attained precisely on the diagonal unitary orbit of $Y_n$. Frenzen and Fischer proved strict decrease of $C_n$. The limit $e/2$ is also discussed by [Tabata](https://www.sciencedirect.com/science/article/pii/S0024379516303640). We prove the following results.

**Theorem A.** There exists $n_0$ such that the conjecture, including the full equality statement, holds for every $n\ge n_0$.

**Theorem B.** In every order, with $t=1-\lambda_{\min}(A)$,

$$
\operatorname{per} A\ge\frac{e^t}{1+t}.
$$

This is strict for $t>0$ and optimal as an infimum over orders at each fixed $t$. In particular, every finite singular correlation matrix has permanent **strictly greater than $e/2$**.

**Theorem C.** For singular $A$ let $\epsilon=\operatorname{tr}(A^2)-n^2/(n-1)$. There are absolute constants $c,C,\delta>0$ such that
$c\epsilon\le\operatorname{per} A-C_n\le C\epsilon$ for $\epsilon\le\delta$. In the joint limit $n\to\infty$, $\epsilon\downarrow0$ the sharp limiting lower and upper ratios to $\epsilon$ are $e/8$ and $e/4$.

The proof starts with a two-index inequality for the permanent and its permanental minors. Applied along a minimizing curve with prescribed least eigenvalue, it proves Theorem B. At a singular minimizer a replacement of two Gram vectors also gives the opposite entry bound. Together they imply $\epsilon=O(1/n)$ if every proper principal submatrix is nonsingular. Theorem B allows the order in this reduction to tend to infinity. Finally a uniform expansion about projections of corank one gives Theorem C and finishes Theorem A.

Sections 1–4 prove Theorems B and A, using Theorem C as a lemma in §4. Sections 5–7 prove Theorem C independently, including a global result on diagonally normalized projections. The argument gives no explicit $n_0$. Together with [Note XXXVIII](pierce-five.md) it leaves at most finitely many orders unresolved, without verifying the entire intervening range.

## 1. Identities valid for every correlation matrix

Let $A=(a_{ij})=(v_i^*v_j)$ be an $n$-by-$n$ complex correlation matrix, $n\ge2$. Put

$$
p=\operatorname{per}A,\qquad Q_{ij}=\frac{\operatorname{per}A[\widehat j,\widehat i]}p,
\quad d_i=1-Q_{ii}.
$$

The row deleted in $Q_{ij}$ is $j$. In particular $d(\log\operatorname{per}A)[X]=\operatorname{tr}(QX)$, and $(AQ)_{ii}=1$ by permanent expansion. Use the Fischer inner product conjugate linear in the first argument, with monomials $z^a$ orthogonal of squared norms $a!$. The maps $L_v(z)=v^*z$ and $D_v=\sum v_i\partial_{z_i}$ are adjoint in the sense that multiplication by $L_v$ has adjoint $D_v$. Thus

$$
\|L_v H\|^2=\|v\|^2\|H\|^2+\|D_vH\|^2.
$$

The squared norm of a product of linear forms is its Gram permanent, by commuting the derivatives through the product. Therefore principal permanents lie between $1$ and $p$, and $Q$ is positive semidefinite as a normalized Gram matrix of products with one factor omitted.

Fix $i\ne j$. Write $a=v_i,\ b=v_j,\ c=a^*b,\ F=\prod_{k\ne i,j}L_{v_k}$, and

$$
m=\|F\|^2/p,\qquad e=1-d_i-d_j-m,\qquad q=Q_{ij},
\qquad h=\|D_aD_bF\|^2/p.
$$

Let $w^*Tz=\langle D_w F,D_z F\rangle/p$, so $T\succeq0$. The one-factor identities give

$$
a^*Ta=1-d_j-m=d_i+e,\quad b^*Tb=d_j+e,\quad
a^*Tb=q-mc.
\tag{1}
$$

Indeed $p q=\langle L_b F,L_a F\rangle$ for these conventions, and $D_b(L_a F)=c F+L_aD_bF$. Next

$$
1=m(1+|c|^2)+a^*Ta+b^*Tb+2\operatorname{Re}(\bar c\,a^*Tb)+h,
$$

by adjoining $L_a$ to $L_bF$ and using $D_a(L_b F)=\bar c F+L_b D_aF$. Substituting (1) yields

$$
e=m|c|^2-2\operatorname{Re}(\bar c q)-h.
\tag{2}
$$

Cauchy on (1) now gives the central estimate

$$
|q|^2+m(e+h)=|q-mc|^2
\le(d_i+e)(d_j+e)
\quad\Longrightarrow\quad
(2m-1)e+mh\le d_i d_j-|q|^2.
\tag{3}
$$

For the last implication expand the product and use $d_i+d_j+e=1-m$. The factor $2m-1$ comes from $m-d_i-d_j-e=2m-1$. Whenever $p<2$ and $|q|^2\ge d_i d_j$, we have $m\ge1/p>1/2$, whence

$$
e\le0,\qquad m\ge1-d_i-d_j,\qquad
m|c|\le |q|+\sqrt{d_i d_j}.
\tag{4}
$$

We also have $m|c|^2\le2\operatorname{Re}(\bar c q)$, directly from $|q-mc|^2\le |q|^2$. For $q\ne0$ this forces a nonnegative component of $c$ along $q$.

## 2. A strict lower bound for every prescribed least eigenvalue

For every correlation $A$ put $t=1-\lambda_{\min}(A)\in[0,1]$. Then

$$
\operatorname{per} A\ge\frac{e^t}{1+t},
$$

strictly for $t>0$. For each fixed $t$ this is sharp as an infimum over all orders. In particular every finite singular correlation has permanent strictly larger than $e/2$.

To prove the lower bound let $P_n(t)$ be the minimum over correlations with least eigenvalue $1-t$. Equivalently

$$
P_n(t)=\min_{B\text{ singular correlation}}\operatorname{per}(I+t(B-I)).
$$

The equality follows by solving for $B$ when $t>0$, with $t=0$ clear. This is a Lipschitz function of $t$ by compactness and polynomial dependence, for each fixed $n$. A two-by-two block with correlation $t$ and an identity complement proves $P_n(t)\le1+t^2<2$ for $0<t<1$.

For fixed $0<t<1$ choose a minimizer $A$. It minimizes also under the constraint $\lambda_{\min}\le1-t$, since multiplying all off-diagonal entries by $s\in[0,1]$ cannot increase a correlation permanent. Indeed, expanding in identity positions gives a convex combination of principal permanents. Let $u$ be any unit eigenvector for $1-t$, $x_i=|u_i|^2$. The vector is supported on at least two indices because $A_{ii}=1$. The minimizer is positive definite, and every sufficiently small zero-diagonal Hermitian perturbation $X$ with $u^*Xu=0$ stays in the enlarged constraint by the Rayleigh principle. Consequently

$$
Q=\operatorname{diag}(w_i)-\rho uu^*
$$

for real multipliers. This argument does not require simplicity of the eigenvalue. Taking diagonals in $AQ$ gives $w_i=1+\rho(1-t)x_i$. Thus $d_i=\rho t x_i\ge0$ and $|Q_{ij}|^2=\rho^2 x_i x_j\ge d_i d_j$. In particular $\rho\ge0$. It cannot vanish by (4) since then $A=I$.

If $\rho t\ge1/2$, then $\rho>t/(1+t)$ since $t<1$. If $\rho t<1/2$, (4) gives

$$
|a_{ij}|\le
\frac{\rho(1+t)\sqrt{x_i x_j}}{1-\rho t(x_i+x_j)}.
$$

Consequently

$$
t=-u^*(A-I)u\le
\rho(1+t)\sum_{i\ne j}\frac{x_i x_j}{1-\rho t(x_i+x_j)}
<\rho(1+t).
$$

For the strict inequality, replace $\rho t$ by $1/2$, which strictly increases every nonzero term. Then use convexity of $1/(1-x)$ to bound the sum by

$$
\sum_{i\ne j}\frac{x_i x_j}2\left(\frac1{1-x_i}+\frac1{1-x_j}\right)=1.
$$

At each differentiability point of $P_n$, its derivative equals that of any minimizing ray $I+s(B-I)$ at $s=t$, as the ray is a differentiable upper support touching the minimum. Thus

$$
(\log P_n)'(t)=\operatorname{tr}(Q(A-I))/t
=\sum_i d_i/t=\rho>\frac{t}{1+t}.
$$

Integrate using absolute continuity, including the endpoint $t=1$, to prove the strict bound. For sharpness let $B=Y_n$, the simplex correlation. Then $I+t(Y_n-I)=(1+t/(n-1))I-t\mathbf1\mathbf1^*/(n-1)$, of permanent

$$
\left(1+\frac{t}{n-1}\right)^n
\int_0^\infty e^{-s}\left(1-\frac{ts}{n-1+t}\right)^n\,ds
\longrightarrow\frac{e^t}{1+t}.
$$

Dominated convergence holds since $|1-y|\le e^{y/2}$ for $y\ge0$, $nt/(n-1+t)\le1$.

## 3. Full-support singular minimizers

Take a global minimizer among singular correlations, with every proper principal submatrix positive definite, $n\ge3$. Then the rank is $n-1$ and its kernel is spanned by a unit vector $u$ with no zero entries. Rephase so that $u_i>0$, and write $x_i=u_i^2$. Let $C_n=\operatorname{per}Y_n$. We have $p\le C_n<2$ by [Frenzen and Fischer](https://doi.org/10.1137/0614006). Stationarity gives

$$
Q=I-\rho uu^*,\qquad d_i=\rho x_i,\qquad 0<\rho\le1.
\tag{5}
$$

One direct justification is to vary the zero-diagonal Hermitian coordinates subject to $\lambda_{\min}=0$. The least eigenvalue is simple and its derivative is $X\mapsto u^*Xu$, nonzero on the zero-diagonal directions. The other eigenvalues stay positive locally, so ordinary Lagrange multipliers and $(AQ)_{ii}=1$ give (5). Positivity of $Q$ gives $\rho\le1$. As before $\rho=0$ contradicts (4).

Now $|q|^2=d_i d_j$, so (4) applies to every pair. A complementary lower bound follows by replacing two vectors. Realize the $v_i$ in $\mathbb C^{n-1}$. The span $R$ of the $n-2$ other vectors has codimension one. For any unit $w\in R$, replace $a,b$ by $w$ and a unit vector in $R^\perp$. The resulting correlation is singular, with permanent $p(m+w^*Tw)$. By minimality $T|_R\succeq(1-m)I_R$. Inserting $u_i a+u_j b\in R$, using (1) and (5), gives

$$
0\le -4\rho x_i x_j-2u_i u_j\operatorname{Re}c.
$$

Therefore

$$
2\rho\sqrt{x_i x_j}\le-\operatorname{Re}a_{ij}\le |a_{ij}|
\le\frac{2\rho\sqrt{x_i x_j}}{m_{ij}},\qquad
m_{ij}\ge1-\rho(x_i+x_j).
\tag{6}
$$

Here $m_{ij}$ denotes $m$ for the corresponding pair. At $Au=0$, the lower estimate gives $1\ge2\rho(1-x_i)$ for all $i$. Conversely $\rho\ge1/2$, since otherwise the strict convexity bound from Section 2 at $t=1$ gives $1<2\rho$. Write $b=\min x_i$, $M=\max x_i=x_i$ for a chosen maximizing index $i$. Then

$$
\frac12\le\rho\le\frac1{2(1-b)},\qquad
M\le1-(n-1)b<1-b\le\frac1{2\rho}.
$$

All denominators below are positive. Using the upper estimate in (6) at this row,

$$
1\le 2\rho\sum_{j\ne i}\frac{x_j}{1-\rho(M+x_j)}.
$$

Multiply by $1-2\rho M>0$, and write $1-2\rho M=1-\rho(M+x_j)-\rho(M-x_j)$ in each summand. After cancellation

$$
2\rho b\ \ge\ 2\rho-1
\ge 2\rho^2\sum_{j\ne i}\frac{x_j(M-x_j)}{1-\rho(M+x_j)}
\ge 2\rho^2 b(nM-1).
$$

Thus

$$
M\le\frac{1+1/\rho}{n}\le\frac3n.
\tag{7}
$$

There is even a short spectral estimate. The strengthened conclusion after (4) gives

$$
(1-2\rho M)\sum_{i\ne j}|a_{ij}|^2
\le -2\rho\sum_{i\ne j}u_i u_j\operatorname{Re}a_{ij}=2\rho.
$$

As $b\le1/n,\ 2\rho\le1/(1-b)$, we obtain for $n>4$

$$
\epsilon=\operatorname{tr}(A^2)-\frac{n^2}{n-1}
\le \frac1{1-b-M}-\frac n{n-1}
\le\frac{3n}{(n-4)(n-1)}.
\tag{8}
$$

Hence Theorem C proves the full Pierce inequality with uniqueness for every such full-support minimizer of sufficiently large order.

## 4. Removing the full-support assumption

Suppose there were arbitrarily large counterexamples to the inequality or uniqueness. In each such dimension $n$ choose a nonsimplex minimizer. If it has a singular proper principal submatrix of order $k<n$, take a singular minimizer of order $k$, of permanent no larger than the original one by the one-factor norm identity. Repeat until there is no smaller singular principal submatrix. At each strict reduction the chosen permanent is at most $C_n<C_k$, so the reduced minimizer cannot be a simplex. The final orders must tend to infinity along any $n\to\infty$ sequence by Theorem B and compactness, since in any fixed finite range of orders the smallest singular permanent is strictly above $e/2$, whereas $C_n\to e/2$. But the reduced full-support minimizers obey (8), hence are simplex minimizers for all sufficiently large orders by Theorem C and the fact that $\epsilon=0$ forces the stated orbit. Indeed equality in the trace bound gives $A=\tfrac n{n-1}(I-uu^*)$ with $|u_i|=1/\sqrt n$. This contradiction proves the conjecture for all sufficiently large $n$, without an explicit threshold.

## 5. Normalized projections of corank one

We now turn to the stability assertion used in §4. The notation for subspaces and the local variables in §§5–7 is independent of §§1–4. Put $P=I-\mathbf1\mathbf1^*/n$ and $\alpha=(n-1)/n$, so $Y_n=P/\alpha$. For a positive semidefinite Hermitian matrix with positive diagonal write

$$
\Phi(A)=\frac{\operatorname{per}(A)}{\prod_i A_{ii}}.
$$

This is invariant under invertible diagonal congruence and equals the permanent after normalizing the diagonal.

Assume $A=I-uu^*$, $\|u\|_2=1$, $x_i=|u_i|^2<1$. This covers up to diagonal congruence every singular positive semidefinite $D-vv^*$ with $D>0$ diagonal and all $A_{ii}>0$. Put

$$
D(x)=\prod_i(1-x_i),\qquad
p(x)=\sum_{j=0}^n(-1)^j j!\,e_j(x)
=\int_0^\infty e^{-s}\prod_i(1-sx_i)\,ds.
$$

Expanding the permanent into principal subpermanents of $-uu^*$ gives $p(x)=\operatorname{per}(I-uu^*)$. Thus $\Phi(A)=F(x)=p(x)/D(x)$.

Any symmetric multiaffine polynomial on $\{x_i\ge0,\ \sum x_i=1\}$ attains its minimum at some point uniform on its support. Indeed, choose a minimizer of least support. For two unequal positive coordinates, fix their sum. The function is affine in their product, which is strictly between the two possible endpoints. It would have to be constant on that segment, contradicting minimality of the support. Negating gives the maximum version as well.

Suppose $n\ge3$. Define

$$
G=p-C_nD,\qquad T=e_2-\frac{3n}{n-2}e_3.
$$

At a point uniform on $k$ coordinates, $2\le k\le n$,

$$
G=(1-1/k)^k(C_k-C_n),\qquad T=\frac{(k-1)(n-k)}{k^2(n-2)}.
$$

Both vanish at $k=1$. Let $\ell_n,u_n$ be the minimum and maximum of the ratios of the two displayed expressions for $2\le k<n$. The preceding lemma applied to $G-\ell_nT$ and $u_nT-G$ proves

$$
0<\ell_n\le u_n,\qquad \ell_nT\le G\le u_nT.
$$

Both comparison constants are sharp, by evaluating at the corresponding uniform subset.

To compare with ordinary variance, put $z_i=x_i-1/n,\ V=\sum_i z_i^2,\ m=\max x_i,\ b=m-1/n$. Newton's identities give

$$
T=\frac{n(\sum x_i^2-\sum x_i^3)-(1-\sum x_i^2)}{n-2}
=V-\frac n{n-2}\sum_i z_i^3.
$$

For $V>0$, expand $\sum_i(b-z_i)(z_i+V/(nb))^2\ge0$. Since $V\ge nb^2/(n-1)$ by Cauchy, it gives

$$
\sum_i z_i^3\le bV-\frac{V^2}{nb}\le\frac{n-2}{n-1}bV,\qquad
T\ge\frac{n}{n-1}(1-m)V\ge D(x)V.
$$

If $m\le1/2$, then $D(x)\ge e^{-2}$ and $T\le (n-1)V/(n-2)$ by $z_i\ge-1/n$. If $m>1/2$, then $V\ge1/36$, $D(x)\ge m(1-m)$, and

$$
T\le\frac{n}{n-2}\sum x_i^2(1-x_i)\le 6(1-m),
$$

by separating a largest coordinate and bounding the remaining squared sum by $(1-m)^2$. Hence $D(x)V\le T\le 432D(x)V$. In particular Pierce's inequality follows in this family, and equality forces uniform $x$, hence the stated phase orbit. For $n=2$ every singular correlation is in that orbit.

In fact, with absolute constants for $n\ge3$,

$$
F(x)-C_n\asymp \sum_i(x_i-1/n)^2.
$$

To prove this, $C_k-C_n\asymp 1/k-1/n$ for all $2\le k<n$ suffices, since $(1-1/k)^k\asymp1$ and $T\asymp 1/k-1/n$ at the uniform subset. The integral above gives

$$
p(1/n,\ldots,1/n)=\frac12-\frac1{8n}-\frac1{32n^2}+O(n^{-3}),
\quad C_n=\frac e2+\frac e{8n}+\frac{13e}{96n^2}+O(n^{-3}).
$$

Indeed on $s\le n^{1/8}$ expand $(1-s/n)^n=e^{-s}(1-s^2/(2n)+(s^4/8-s^3/3)/n^2+O((s^4+s^5+s^6)/n^3))$. The integral from $n^{1/8}$ to $n$ is exponentially small in $n^{1/8}$, and the absolute integral from $n$ to infinity equals $e^{-n}n!/n^n$. Finally $(1-1/n)^{-n}=e(1+1/(2n)+11/(24n^2)+O(n^{-3}))$. Consecutive differences satisfy $C_j-C_{j+1}\sim e/(8j^2)$, and strict decrease handles the finitely many other differences. Telescope.

## 6. Local inequality in all Hermitian directions

Take $n\ge4$. Work first in the affine slice $B\mathbf1=0,\ \operatorname{tr}B=n-1$ near $P$. Write $B=P+tH$ with $H=R+iK$ Hermitian, $H\mathbf1=0$, $\operatorname{tr}H=0$, and $h_i=H_{ii}$, where $R,K$ are real symmetric and skew-symmetric, respectively. Study

$$
J(B)=\operatorname{per}(B)-C_n\prod_i B_{ii}.
$$

The constant and linear terms vanish at $P$, since the first permanent derivatives are constant separately on and off the diagonal, and the two corresponding entry sums of $H$ vanish.

Define

$$
g_j=\int_0^\infty e^{-s}(-s/n)^j(1-s/n)^{n-4}\,ds,\qquad j=0,1,2.
$$

The second coefficient of the permanent is the sum over all ordered pairs $(S,T)$ of two-element subsets of $\operatorname{per}(H[S,T])\operatorname{per}(P[S^c,T^c])$. If $a=|S\cap T|$, expansion in common diagonal positions gives

$$
\operatorname{per}(P[S^c,T^c])=
\int_0^\infty e^{-s}(-s/n)^{2-a}(1-s/n)^{n-4+a}\,ds
=g_0\mathbf1_{S=T}+g_1 a+g_2 .
$$

The respective weighted sums of the two-by-two permanents of $H$ are

$$
\frac12\|H\|_F^2-\|h\|_2^2,\qquad
2\|h\|_2^2,\qquad
\frac12\sum_{ij}H_{ij}^2.
$$

The first follows from the trace condition. The middle sum marks a common index $i$, giving $\sum_{j,k\ne i}(h_i H_{jk}+H_{ik}H_{ji})=2h_i^2$. For the last, summing first over column pairs for fixed rows $i<j$ gives $-\sum_k H_{ik}H_{jk}$, then use zero column sums. Since $\sum H_{ij}^2=\|R\|_F^2-\|K\|_F^2$, the result is

$$
[t^2]J(P+tH)=
\tfrac12(g_0+g_2)\|R\|_F^2+\tfrac12(g_0-g_2)\|K\|_F^2+
(\tfrac12 C_n\alpha^{n-2}-g_0+2g_1)\|h\|_2^2 .
$$

Both $g_0\pm g_2$ are bounded above and below by positive absolute constants. For a direct lower bound, split the integrals at $n$. The absolute tail of $g_0$ is at most $e^{-n}$, and that of $g_2$ is at most $4e^{-n}$, by shifting $s=n+y$ and integrating the powers of $y$. Thus $g_0\ge e^{-1}(1-e^{-1})-e^{-4}>0.21$ by restricting to $[0,1]$ and using $(1-1/n)^{n-4}\ge e^{-1}$. Also $|g_2|\le 2/n^2+4e^{-n}<0.20$.

Set $R_0(h)_{ii}=h_i$ and $R_0(h)_{ij}=-(h_i+h_j)/(n-2)$ for $i\ne j$. It has zero row sums, is Frobenius-orthogonal to $W=R-R_0(h)$ since $W$ has zero diagonal and row sums, and satisfies $\|R_0(h)\|_F^2=n\|h\|_2^2/(n-2)$. Hence

$$
[t^2]J(P+tH)=\tfrac12(g_0+g_2)\|W\|_F^2+
\tfrac12(g_0-g_2)\|K\|_F^2+B_n\|h\|_2^2.
$$

To determine the sign of $B_n$, take $x_i=1/n+t h_i/(n-2)$. The matrix $L=n(\operatorname{diag}(x)-xx^\top)$ has derivative $R_0(h)$ at zero, satisfies $L\mathbf1=0$, and $\Phi(L)=F(x)$ by diagonal congruence. Its trace has derivative zero, so replacing $L$ by $(n-1)L/\operatorname{tr}L$ gives a curve in the affine slice with unchanged tangent. The linear term of $J$ vanishes throughout the tangent space at $P$. Therefore its quadratic coefficient along this curve is $B_n\|h\|_2^2$. §5 gives $B_n\asymp \alpha^n/(n-2)^2\asymp n^{-2}>0$. This proves strict second-order positivity on the entire real affine space of Hermitian perturbations. In particular for each $n$ and all sufficiently small $H$,

$$
\Phi(P+H)-C_n\asymp
\|W\|_F^2+\|K\|_F^2+n^{-2}\|h\|_2^2.
$$

The constants may be chosen absolute by choosing a sufficiently small neighborhood separately in each dimension. There is no claim of a uniform radius.

To return to singular correlations near $Y_n$, the nonzero spectral gap ensures rank $n-1$ and a unit null vector $v$ near $\mathbf1/\sqrt n$, with no zero coordinates, after an overall phase choice. Then $B=(n-1)\operatorname{diag}(\bar v) A\operatorname{diag}(v)$ belongs to the affine slice, tends to $P$ as $A\to Y_n$, and satisfies $\Phi(B)=\operatorname{per}(A)$. Its correlation normalization is a diagonal-unitary conjugate of $A$. This proves a strict local minimum modulo phases. In particular the deficit is bounded below locally by a positive dimension-dependent multiple of squared Frobenius distance to that orbit, since correlation normalization is locally Lipschitz near $P$.

For $n=3$ and singular correlations, expanding the determinant gives $\operatorname{per}(A)=2\sum_{i<j}|A_{ij}|^2=\operatorname{tr}(A^2)-3\ge 3/2$. Equality requires two equal positive eigenvalues and the equal-modulus null vector, as asserted.

## 7. A uniform spectral neighborhood in all dimensions

This section gives a quantitative assertion with a dimension-independent neighborhood. Define, for a singular correlation $A$ of order $n$,

$$
\epsilon=\operatorname{tr}(A^2)-\frac{n^2}{n-1},\qquad
\beta=\frac n{n-1}.
$$

For any unit kernel vector $v$ we have exactly

$$
\epsilon=\|A-\beta(I-vv^*)\|_F^2.
\tag{7.1}
$$

There exist absolute constants $\delta,c,C>0$ such that, for all $n\ge 2$, if $\epsilon\le\delta$, then

$$
c\epsilon\le\operatorname{per}(A)-C_n\le C\epsilon.
\tag{7.2}
$$

More precisely, as $n\to\infty$ and $\epsilon\to0$, uniformly in $A$,

$$
\operatorname{per}(A)-C_n
=\frac e4\epsilon-\frac e8\sum_i(|v_i|^2-1/n)^2
+O\big((1/n+\sqrt\epsilon)\epsilon\big).
\tag{7.3}
$$

In particular the limiting lower and upper slopes are $e/8$ and $e/4$. They are both sharp. The hypothesis concerns the spectrum and does not require a prescribed lower bound on any coordinate of the null vector.

### 7a. A uniform expansion at a diffuse projection

Write $u_i=\sqrt{x_i}\ge0$, $P_x=I-uu^*$, where $x$ is a probability vector. Retain $m,V,z_i,D(x)$ from §5. Let $E=E^*$ have zero diagonal, $Eu=0$, and $r=\|E\|_F$. For $m,r$ sufficiently small we claim

$$
\Phi(P_x+E)-C_n=\frac e8 V+\frac e4 r^2+
O\big((m+r)(V+r^2)\big).
\tag{7.4}
$$

All implicit constants are absolute. For $t\ge0$ put $A_S(t)=\prod_{\ell\notin S}(1-tx_\ell)$, also written $A_{ij}$ for $S=\{i,j\}$, etc. The elementary inequality $|1-y|\le e^{y/2}$ for $y\ge0$ gives $|A_S|\le e^{t/2}$. For $|S|\le4$ we have

$$
|A_S(t)-e^{-t}|\le C m (t+t^2)e^{t/2}.
\tag{7.5}
$$

Indeed replace one factor at a time by $e^{-tx_\ell}$, at cost at most $(tx_\ell)^2/2$ times $e^{t/2}$, and restore the omitted exponentials at cost at most $4mt$. Thus $D(x)=e^{-1}+O(m)$. On varying two coordinates of $x$ while fixing their sum, the slope of $G=p-C_nD$ in their product is

$$
\int_0^\infty t^2 e^{-t} A_{ij}(t)\,dt-C_nA_{ij}(1)
=\frac14-\frac12+O(m).
$$

Here $C_n=e/2+O(1/n)$, and $1/n\le m$. Transfer mass from a coordinate above $1/n$ to one below it until one hits $1/n$. Each such step increases their product, decreases $V$ by twice that increase and never increases $m$. After finitely many steps the vector is uniform. Summing gives $F(x)-C_n=eV/8+O(mV)$.

For the transverse expansion select the places using $E$ in a permutation. These selected directed edges form a vertex-disjoint collection of directed cycles of length at least two and directed paths of length at least one. For a collection with vertex set $S$, multiply its edge weights $E_{ij}$, a factor $-t u_i u_j$ for each path with endpoints $i,j$, and the factor $A_S(t)$. Integrate against $e^{-t}dt$ and sum over collections. This equals $\operatorname{per}(P_x+E)$. In fact, the vertices untouched by selected edges are the available diagonal slots for $I$. Each path leaves one row and one column to fill by the rank-one term $-uu^*$, each unused available slot also leaves a row and column, and the factorial of the total number of remaining rows is the corresponding exponential moment. Cycles leave no rows or columns. This derivation is valid for complex $E$, since $u$ is real.

All terms of total selected degree at least three contribute $O(r^3)$. For a proof assume $r>0$, put $M_{ij}=|E_{ij}|/r$, and assign weight $s$ to every edge of $M$. The total absolute weight of paths of length $a$, without disjointness, is at most $t s^a u^\top M^a u\le t s^a$. That of cycles of length $a\ge2$ is at most $s^a\operatorname{tr}(M^a)/a\le s^a/a$, using $\|M\|_F=1$ and symmetry. The collection sum including $|A_S|$ is therefore bounded above by

$$
e^{t/2}\exp\left(t\frac{s}{1-s}+\sum_{a\ge2}\frac{s^a}{a}\right).
$$

This follows by expanding the exponential and dropping disjointness, with each actual collection counted in all orders before dividing by the factorial. At $s=1/8$ the bound is integrable against $e^{-t}$. For $r\le1/8$ each term of degree at least three acquires the additional factor at most $(8r)^3$ upon replacing $s$ by $r$. This proves the remainder estimate, including $r=0$ by inspection.

The linear term is the integral of $-t\sum_{i\ne j}E_{ij}u_i u_j A_{ij}$. Since $Eu=0=u^*E$, subtracting $a_i+a_j$ from $A_{ij}$ leaves the sum unchanged. Here is a useful choice avoiding all division by factors $1-tx_i$. Pick three distinct indices $b,c,d$ with $|z_i|\le\eta=2\sqrt{V/n}$ on them. They exist for $n\ge4$ by the squared-sum bound. Set $2a_b=A_{bc}+A_{bd}-A_{cd}$, $a_i=A_{ib}-a_b$ for $i\ne b$. Entries involving $b$ now have zero residual, and the other residuals equal

$$
L_{ij}-L_{cd},\qquad L_{ij}=A_{ij}-A_{ib}-A_{bj}.
$$

For distinct indices $i,j,k,b$,

$$
L_{ij}-L_{kj}=t^2(x_i-x_k)(x_j-x_b)A_{ijkb}.
$$

To compare $L_{ij}$ to $L_{cd}$, interchange $i,j$ if needed so that $j\ne c$, pass through $L_{cj}$, and omit steps with identical pairs. The two differences are bounded together by $3t^2e^{t/2}(|z_i|+\eta)(|z_j|+\eta)$. Cauchy and $\sum_i x_i(|z_i|+\eta)^2\le 2mV+2\eta^2$ bound the integrated linear term by $O(rmV)$.

For the quadratic term replace every $A_S$ by $e^{-t}$, with total integrated error $O(mr^2)$ by (7.5) and the degree-two path and cycle bounds above. The two-cycles yield exactly $r^2/4$ after that replacement. A path of length two gives a contribution $O(mr^2)$, since the sum of the unrestricted endpoint products is $u^*E^2u=0$ and the forbidden returns have weight $\sum_{ij}x_i|E_{ij}|^2\le mr^2$. For two disjoint single edges start with $(u^*Eu)^2=0$. The absolute sum of terms sharing any specified endpoint is bounded by

$$
\sum_i x_i\left(\sum_j |E_{ij}|u_j\right)^2\le mr^2,
$$

by symmetry of the absolute entries and Cauchy. Sum over the four ways of sharing an endpoint, then divide by two for unordered edges. All powers of $t$ integrate to absolute constants. Thus the quadratic contribution is $r^2/4+O(mr^2)$. Dividing by $D(x)$ and using the preceding estimates proves (7.4).

### 7b. Parameter recovery and the Frobenius excess

Conjugate by phases so that $v_i\ge0$. Write $y_i=v_i^2$, $a=1/n$. By (7.1),

$$
\beta^2\sum_i(y_i-a)^2\le\epsilon,\qquad \max y_i\le a+\sqrt\epsilon.
$$

For $a+\sqrt\epsilon$ sufficiently small, solve

$$
x_i(1-x_i)=s y_i,\qquad x_i\in[0,1/2),\qquad \sum_i x_i=1.
$$

Indeed the smaller roots $(1-\sqrt{1-4s y_i})/2$ sum to zero at $s=0$ and at least one at $s=1$, with a strictly increasing sum. They obey $x_i\le 2y_i$, $m\le2(a+\sqrt\epsilon)$ and $s=1-\sum x_i^2=\alpha-V$. With $\mathcal D=\operatorname{diag}(1-x_i)$ define

$$
E=\mathcal D^{1/2} A\mathcal D^{1/2}-P_x,\qquad
Y(x)=\mathcal D^{-1/2} P_x\mathcal D^{-1/2},\qquad
Z=Y(x)-\beta(I-vv^*).
$$

Then $E$ has zero diagonal and $Eu=0$ since $\mathcal D^{1/2}u=\sqrt s\,v$. The diagonal of $Z$ is $\beta(y_i-a)$, with

$$
y_i-a=\frac{(1-2a)z_i-z_i^2+V/n}{s}.
$$

Consequently $\|(y_i-a)_i-z\|_2=O(m\sqrt V)$ because $\max|z_i|\le m$ and $\sqrt{V/n}\le m$. Hence $\sum(y_i-a)^2=(1+O(m))V$ and $V=O(\epsilon)$.

For $i\ne j$ the entries of $Z$ are

$$
Z_{ij}=\frac{u_i u_j}{\sqrt{(1-x_i)(1-x_j)}}
\left(\frac{\beta(1-x_i)(1-x_j)}s-1\right).
$$

The parenthesis vanishes at $x_i=x_j=a,\ s=\alpha$ and is $O(|z_i|+|z_j|+V)$. Thus $\|Z_{\mathrm{off}}\|_F^2=O(mV)$ since $\sum x_i z_i^2\le mV,\ V\le m$. Now

$$
A-\beta(I-vv^*)=Z+\mathcal D^{-1/2}E\mathcal D^{-1/2}.
$$

This implies $r=O(\sqrt\epsilon)$. The second summand has zero diagonal and Frobenius norm $(1+O(m))r$. In fact the inner product of the two summands admits a stronger bound than direct Cauchy–Schwarz. Put $w_i=u_i/(1-x_i)$. Using the displayed entries of $Z$ and the zero diagonal of $E$ gives

$$
\langle Z,\mathcal D^{-1/2}E\mathcal D^{-1/2}\rangle_F
=\frac{\beta}{s}u^*Eu-w^*Ew
=-(w-u/\alpha)^*E(w-u/\alpha).
$$

Here $\|w-u/\alpha\|^2=O(\sum_i x_i z_i^2)=O(mV)$. The inner product is therefore $O(rmV)$. Taking squared norms gives

$$
\epsilon=V+r^2+O(m(V+r^2)).
$$

Inserting in (7.4) proves (7.3) and therefore (7.2) for all sufficiently large $n$ with sufficiently small $\epsilon$.

For the finitely many remaining $n\ge4$, (7.1) implies that after phases $A$ tends to $Y_n$ as $\epsilon\to0$. The coordinates in §6 satisfy $\|B-P\|_F=O_n(\sqrt\epsilon)$, by $\|v-\mathbf1/\sqrt n\|_2=O_n(\sqrt\epsilon)$ and (7.1). Conversely $v_i=\sqrt{B_{ii}/(n-1)}$ and $A$ is the correlation normalization of $B$, giving $\sqrt\epsilon=O_n(\|B-P\|_F)$. Hence §6 implies both sides of (7.2) for each such $n$, and finitely many constants suffice. At $n=3$ the deficit equals $\epsilon$, and at $n=2$ both vanish.

For sharpness of the lower slope take $A=Y_k\oplus I_{n-k}$, $k=\lfloor n/2\rfloor$. Then $\epsilon=1/(k-1)-1/(n-1)$ and the deficit is $C_k-C_n\sim e\epsilon/8$. For the upper slope perturb $Y_n$ by a sequence of nonzero real scalars tending to zero times a fixed nonzero real symmetric zero-diagonal zero-row-sum matrix on four indices, for example the adjacency of a four-cycle with alternating signs, padded by zeros. The kernel remains uniform and positivity on its orthogonal complement persists. Then (7.3) gives the slope $e/4$.
