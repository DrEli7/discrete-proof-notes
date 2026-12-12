# XXIII. Odd convolution powers of the type B Narayana polynomials

**13 December 2026** · [Problem in §4.1 of Zeng](https://arxiv.org/pdf/2610.19548v3#page=11) · [Scope and review](../REVIEW-III.md) · [中文导读](../README.md)

Let $m=2r+1$ with $r\ge1$ an integer, and let $\ell\ge0$ be an integer. Define

$$
\begin{aligned}
u_j(t)&=[x^j]\big(1-2(1+t)x+(1-t)^2 x^2\big)^{-m/2},\\
H_N^{(\ell)}(t)&=\det\big(u_{i+j+\ell}(t)\big)_{0\le i,j<N},\qquad N\ge1.
\end{aligned}
$$

The series being raised to the $m$th power is the generating function of the row polynomials $\sum_k\binom nk^2t^k$. In [Proposition 4.3 and the paragraph following it](https://arxiv.org/pdf/2610.19548v3#page=10), Jiang Zeng gives finite rank for even powers and asks for explicit evaluations for odd powers $m\ge3$. His $H_N^{(0,m)}$ is our $H_N^{(0)}$. The continuous interpolation away from the type B endpoint is a separate question.

We give an evaluation of bounded size for every $N$, including all nonnegative shifts. We then determine the **minimal** recurrence of an elementary normalization, both over $\mathbb Q(t)$ and at every complex value of $t$. An important point is that the first $2r$ moment blocks in an auxiliary problem are singular. They also cause apparent poles in the recurrence calculation. We handle the singular blocks explicitly.

## 1. Evaluation

Write $H_N=H_N^{(\ell)}(t)$, and put

$$
d=2r+\ell,\quad T_N=\frac{N(N-m)}2,\quad
U(x)=x^{\underline r},\quad D(x)=U(x-r-1),\quad Q(z)=(z-1-t)^2-4t.
$$

Here $x^{\underline j}$ denotes a falling factorial. For $n\ge m$ define

$$
P_n(z)=\frac{(n-m)!}{(2n-m)!}
Q(z)^{m/2}\frac{d^n}{dz^n}Q(z)^{n-m/2},
\qquad h_n=2(-1)^r t^{n-r}\frac{U(n)}{D(n)}.
$$

The $P_n$ are polynomials. Section 3 gives a sum of just $r+1$ symmetric pairs of powers for computing each of them.

**Theorem 1.** If $N\ge m$, then

$$
H_N=(-1)^{Nd+r}\Big(\prod_{n=m}^{N-1}h_n\Big)
\det\big([z^j]P_{N+i}(z)\big)_{0\le i,j<d}. \tag{1}
$$

If $1\le N\le m$, set $c=m-N$. Then

$$
H_N=(-1)^{Nd+r+\binom c2}
\det\big([z^{c+j}]P_{m+i}(z)\big)_{0\le i,j<d-c}. \tag{2}
$$

An empty determinant or product equals one. The two formulas agree at $N=m$. Their determinants have order at most $m-1+\ell$ independently of $N$. Neither formula requires a limiting prescription at any $t$.

**Proof.** Use a linear functional defined by Laurent expansion at infinity with $Q^{1/2}=z-(1+t)+O(z^{-1})$,

$$
L(p)=[z^{-1}]p(z)Q(z)^{-m/2}.
$$

Then $L(z^{k+2r})=u_k$ for $k\ge0$, and $L(z^i)=0$ for $0\le i<2r$. In particular the first nonzero moment is $L(z^{2r})=1$.

Each differentiation in the formula for $P_n$ lowers the power of $Q$ by one and increases the degree bound of its polynomial multiplier by one. The term $z^{2n-m}$ at infinity shows that $P_n$ is monic of degree $n$. A derivative has zero coefficient at $z^{-1}$, so $n$ integrations by parts give $L(z^jP_n)=0$ for $0\le j<n$. For $j=n$ they give

$$
L(z^nP_n)=(-1)^n n!\frac{(n-m)!}{(2n-m)!}
(-4t)^{n-r}\binom{n-r-1/2}{n-r}=h_n.
$$

Indeed a constant translation preserves the coefficient at $z^{-1}$, so one can expand $Q^{n-m/2}$ in powers of $z-1-t$.

Use a square array of order $N+d$, with rows indexed by $p=1,z,\ldots,z^{N+d-1}$ and columns

$$
\big(L(pz^j)\big)_{0\le j<N},\qquad
\big([z^j]p\big)_{0\le j<d}.
$$

Moving the coefficient columns to the left shows that the determinant is $(-1)^{Nd}H_N$. Replace each $z^n$ with $n\ge m$ by $P_n$ via a unit triangular change, then reverse the first $m$ rows, a sign of $(-1)^r$. There are at least $m$ rows since $N\ge1$.

The first $N$ columns now vanish below the diagonal, with diagonal entries $1$ in the reversed block and $h_n$ thereafter. This proves (1). In (2) the remaining coefficient block starts with the rows of $z^{c-1},\ldots,1$, which contribute a further sign $(-1)^{\binom c2}$. This proves the theorem. $\square$

The array argument is a form of the Christoffel determinant reduction. Compare [Krattenthaler, *Hankel determinants of linear combinations of moments of orthogonal polynomials, II*](https://arxiv.org/abs/2101.04225). Only an orthogonal tail is needed here.

## 2. The two ends of the polynomial

Let $(a)_j$ denote a rising factorial. We use the identity

$$
\det\left(\frac{(a)_{\ell+i+j}}{(\ell+i+j)!}\right)_{0\le i,j<N}
=\prod_{j=0}^{N-1}\frac{j!\,(a)_{\ell+j}(1-a)_j}{(N+\ell+j-1)!}. \tag{3}
$$

To see it, extract $(a)_{\ell+i}/(N+\ell+i-1)!$ in row $i$. The remaining columns evaluate $(X+a)_j(X+j+1)_{N-1-j}$ at $X=\ell+i$. Each has degree at most $N-1$, so the determinant is a constant times a Vandermonde. Evaluating instead at $X=-a-i$ gives a lower triangular matrix with diagonal $(-1)^i i!(1-a)_{N-1-i}$. The Vandermonde changes by $(-1)^{\binom N2}$, giving (3).

**Corollary 2.** The exact order of $H_N$ at $t=0$ is $\max(0,T_N)$. Its highest exponent is $N(N-1+\ell)-\max(0,T_N)$, with the same coefficient as at its lowest exponent.

For $N\le m$, the constant coefficient is (3) at $a=m$ since the generating function becomes $(1-x)^{-m}$. No factor vanishes. For $N\ge m$, the lowest coefficient is

$$
(-1)^{rN}2^{N-m}\prod_{n=m}^{N-1}\frac{U(n)}{D(n)}.
$$

Indeed $\sum_{n=m}^{N-1}(n-r)=T_N$ and $P_n(z)|_{t=0}=(z-1)^n$. In (1) the last determinant at zero is $(-1)^{Nd}$ by extracting $(z-1)^N$ from the truncated coefficient rows by triangular multiplication. Finally $u_j(t)=t^ju_j(1/t)$ gives reciprocity of the claimed weight by factoring from rows and columns. $\square$

At $t=1$, the generating function is $(1-4x)^{-m/2}$. Thus $H_N(1)$ equals $4^{N(N-1+\ell)}$ times (3) with $a=m/2$. This is nonzero for all sizes.

## 3. A finite power sum

Work first over $\mathbb Q(t)$. Let $a+b=1+t-z=y$ and $ab=t$, with $a(0)=1$, $b(0)=t$. The use of $a$ here is independent of (3). Put

$$
\begin{aligned}
c_j(x)&=(-1)^j\binom rj x^{\underline j}(x-r-1-j)^{\underline{r-j}},\\
R_n(z)&=\sum_{j=0}^r c_j(n)\big(a^{n-j}b^j+b^{n-j}a^j\big).
\end{aligned}
$$

**Lemma 3.** For $n\ge m$ one has $R_n=(-1)^nD(n)P_n$. In particular one can specialize at $t=1$ after expressing the symmetric pairs as polynomials in $y,t$, without expanding the separate roots at a double root.

**Proof.** Write $G_n(\alpha)=[v^n](1-yv+tv^2)^{-\alpha}$. Differentiation gives

$$
(y^2-4t)\partial_y^2G_n+(2\alpha+1)y\partial_yG_n=n(n+2\alpha)G_n.
$$

The leading coefficient in $y$ is $(\alpha)_n/n!$. Take the limit of $n!G_n/(\alpha)_n$ as $\alpha\to-r$. In the expansion from $(1-av)^{-\alpha}(1-bv)^{-\alpha}$ the terms where both exponents exceed $r$ have a double zero before division and disappear. When one exponent is $j\le r$, the other exceeds $r$, and the limiting coefficient is

$$
(-1)^j\binom rj\frac{n^{\underline j}}{(n-r-1)^{\underline j}}=\frac{c_j(n)}{D(n)}.
$$

Thus the monic limit in $y$ is $g_n=R_n/D(n)$. The operator on the left at $\alpha=-r$ is $Q^{r+1/2}\partial_z(Q^{1/2-r}\partial_z)$, self-adjoint for $L(pq)$ by formal integration by parts. It sends $z^j$ to $j(j-2r)z^j$ plus terms of smaller degree. Since $n(n-2r)>j(j-2r)$ for $0\le j<n$, induction gives $L(z^jg_n)=0$ for all such $j$. The moment block of size $n$ of $L$ is invertible over $\mathbb Q(t)$ by the triangularization in Section 1. Hence its monic orthogonal polynomial of degree $n$ is unique, giving $P_n=(-1)^n g_n$. $\square$

## 4. Exact recurrence

Define the normalization

$$
M_N=(-1)^{rN}2^{-N}t^{-T_N}H_N,\qquad
e_q=r(r+1)+q(d-q)+1\quad(0\le q\le d).
$$

By Corollary 2, $M_N$ is a polynomial in $t$. At $t=0$ we always evaluate after cancellation. By a minimal recurrence polynomial we mean the monic polynomial of least degree in the forward shift $X$ annihilating the sequence starting at $N=1$.

**Theorem 4.** Over $\mathbb Q(t)$ the minimal recurrence polynomial is

$$
\prod_{q=0}^d (X-t^q)^{e_q}. \tag{4}
$$

For any fixed complex $t$ it is given by the following rules.

* If $t\ne0$ and the powers $1,t,\ldots,t^d$ are distinct, use (4).
* For $t$ of order $k$ with $2\le k\le d$, group the indices $0,\ldots,d$ by residue modulo $k$. In each class take a representative $q$ closest to $d/2$ and use **one** factor $(X-t^q)^{e_q}$. If two representatives tie, decrease the exponent by one precisely when $4\mid k$, or when $k$ is odd and $\ell\equiv3\pmod4$.
* For $t=0$ the answer is $(X-1)^{r(r+1)+1}$.
* For $t=1$ the answer is $(X-1)^{r^2+r\ell+\binom\ell2+1}$.

The same minimal polynomials hold on every tail. Sections 5–7 prove the theorem.

**Example.** For cubes without a shift, put

$$
f_n=(n-2)(1+t^n)-n(t+t^{n-1}),\qquad
g_n=-n(n-2)(1+t^{n-1}).
$$

Then for every $N\ge1$ and $t\ne0$,

$$
H_N=(-1)^{N+1}2^{N-4}t^{N(N-3)/2}(f_Ng_{N+1}-f_{N+1}g_N).
$$

Here $f_n$ and $g_n$ are the constant and linear coefficients of $R_n$ in Section 3, used in (5) below. This gives $H_1=1$ and $H_2=-3(1+t^2)$ as in Zeng. The normalized sequence has generic recurrence polynomial $(X-1)^3(X-t)^4(X-t^2)^3$. At $t=-1$ it becomes $(X-1)^3(X+1)^4$, and at $t=1$ it becomes $(X-1)^2$.

A genuine cancellation occurs for fifth powers with $\ell=0$ at a primitive fourth root $t$. The two terms at indices $0,4$ share the base $1$ and lose one degree on addition. The minimal polynomial is $(X-1)^6(X-t)^{10}(X+1)^{11}(X+t)^{10}$.

## 5. Removing the apparent poles

Put $w=\log a$. Then $z=1+t-e^w-te^{-w}$, with derivative $t-1$ at zero. Work formally over $\mathbb Q(t)$ and use two independent variables $x,Y$. Let $F(x,Y)$ be the determinant of the first $d$ coefficients in $z$ of the functions $\Phi_i$ below. The row and column indices run from zero to $d-1$.

$$
\Phi_i(x,Y)=\sum_{j=0}^r c_j(x+i)
\left(t^j e^{(x+i-2j)w}+Yt^{i-j}e^{-(x+i-2j)w}\right).
$$

Thus $F$ is a polynomial in $x,Y$. Its specialization at $(N,t^N)$ uses exactly $R_{N+i}$. Define

$$
C=\prod_{n=r}^{2r}U(n),\qquad
E(x)=\prod_{j=0}^{r+\ell-2}U(x+j).
$$

**Lemma 5.** The polynomial $E(x)$ divides $F(x,Y)$, and the polynomial quotient satisfies

$$
M_N=\frac{(-1)^{\binom d2}}{2^m C}\,(F/E)(N,t^N)\qquad(N\ge1). \tag{5}
$$

**Proof for large sizes.** For $N\ge m$ substitute Lemma 3 into (1), using

$$
\frac{\prod_{n=m}^{N+d-1}D(n)}{\prod_{n=m}^{N-1}U(n)}
=C E(N).
$$

This follows by shifting indices by $r+1$. The signs use $\sum_{i=0}^{d-1}(N+i)=Nd+\binom d2$ and $m=2r+1$. This gives (5) whenever $N\ge m$.

**Divisibility before specialization.** For integers $0\le n\le 2r$ one has

$$
c_j(n)=(-1)^r\frac{n!(2r-n)!}{r!}\binom rj\binom r{n-j}.
$$

Indeed the falling factorials force $\max(0,n-r)\le j\le\min(n,r)$, and cancellation gives the stated expression there. Thus the two sums forming $R_n$ agree, each equal to

$$
A_n=(-1)^r\frac{n!(2r-n)!}{r!}
[v^n](1+av)^r(1+bv)^r.
$$

In particular $A_n=t^{n-r}A_{2r-n}$. At any integer $x=s$ the row with $n=s+i$ in this range is $(1+Yt^{-s})A_n$. Each pair $n,2r-n$ in $[s,s+d-1]$ with $0\le n<r$ therefore gives a factor $x-s$ by subtracting proportional rows at $s$. The pairs are disjoint. Their number is

$$
\max(0,r-\max(0,s,1-\ell-s))
=\#\{j:0\le j\le r+\ell-2,\ 0\le s+j\le r-1\}.
$$

This counts precisely the multiplicity of $s$ in $E$, including at negative integers. Since $E$ splits into linear factors, the divisibility follows.

**The small sizes.** Fix $1\le s<m$, set $x=s+h$ and hold $Y=t^s$ fixed. Index rows by $n=s+i$ and put $c=m-s$. The first $c$ rows have $s\le n\le2r$. For $r\le n\le2r$, at $h=0$ the row $2A_n$ has degree $2r-n$ in $z$ and leading coefficient

$$
2(-1)^{n+r}t^{n-r}U(n).
$$

This follows by expanding $(1+yv+tv^2)^r$ in the formula for $A_n$.

For $s\le n<r$, subtract $t^{n-r}$ times row $2r-n$ from row $n$ and divide by $h$. We claim that at zero this new row has degree $2r-n$ and leading coefficient

$$
2(-1)^{n+r}t^{n-r}U'(n).
$$

To see this, in any of the first $c$ rows the derivative from the two exponentials cancels as $w(A_n-A_n)=0$. The remaining derivative is

$$
\sum_{j=0}^r c'_j(n)\,t^{\min(j,n-j)}
\big(a^{|n-2j|}+b^{|n-2j|}\big).
$$

Each bracket of positive exponent is monic in $y$ of that degree. For the pair in question only $j=r$ in row $n$ and $j=0$ in row $2r-n$ reach degree $2r-n$. Now

$$
c_r(n+h)=(-1)^r U(n+h),\qquad
c_0(2r-n+h)=(-1)^r U(n-h).
$$

Taking the difference and changing from $y$ to $z$ proves the claim.

The first $c$ degrees now descend from $c-1$ to zero. They contribute the sign $(-1)^{\binom c2}$ and their leading coefficients. The remaining rows contribute $(-1)^nD(n)$ times the rows of the minor in (2) after the first $c$ columns are removed. In the scalar factors we have

$$
\left(\prod_{n=s}^{2r}U(n+h)\right)
\left(\prod_{n=m}^{s+d-1}D(n+h)\right)
=\left(\prod_{n=r}^{2r}U(n+h)\right)E(s+h).
$$

The vanishing factors on the left are exactly the $U(n+h)$ for $s\le n<r$. Extracting their factors $h$ replaces them by $U'(n)$ at zero, just as in the divided rows. Also $\sum_{n=s}^{2r}(n-r)=-T_s$. Hence

$$
(F/E)(s,t^s)=
(-1)^{\binom c2+rc+sd+\binom d2} 2^c t^{-T_s} C
\det\big([z^{c+j}]P_{m+i}\big)_{0\le i,j<d-c}.
$$

Since $rc\equiv rs+r\pmod2$, comparison with (2) proves (5). $\square$

## 6. Leading terms of the exponential components

Suppose $t\ne0,1$. Write $F_q(x)=[Y^q]F(x,Y)$ and set $p=d-q$. We prove that $F_q$ has exact degree $rd+pq$. We will need both its leading coefficient $L_q$ and the ratio $B_q$ of its next coefficient to $L_q$.

Use $V(I)=\prod_{i<j,\ i,j\in I}(j-i)$ for a subset $I$ of $\{0,\ldots,d-1\}$ and $V_j=\prod_{i=0}^{j-1} i!$. The identity

$$
\sum_{|I|=q} u^{\sum_{i\in I}i}V(I)V(I^c)
=V_p V_q u^{\binom q2}(1+u)^{pq} \tag{6}
$$

follows from a confluent Vandermonde. For detail, use rows $i=0,\ldots,d-1$ and columns $i^{\underline j}v^i$ for $0\le j<q$, followed by $i^{\underline j}$ for $0\le j<p$. The determinant is $V_q V_p v^{\binom q2}(1-v)^{pq}$. Indeed the columns are derivatives of the monomial column at $v$ and at $1$, with each derivative at $v$ additionally scaled by $v^j$. This derivative determinant follows by coalescing the first $q$ and last $p$ arguments in the ordinary Vandermonde after dividing out the two internal Vandermondes, using Taylor expansion. Expanding by the first $q$ columns gives signs $(-1)^{\sum_{i\in I}i-\binom q2}$. Setting $v=-u$ proves (6).

In the determinant for $F_q$, choose the second exponential on the rows of $I$ with $|I|=q$, and the first on its complement. Let $\epsilon_i=-1$ on $I$ and $+1$ elsewhere. For a particular choice of indices $j_i$ in the sums, the determinant of the exponential parts in $w$ is the Vandermonde on

$$
\epsilon_i(x+i-2j_i),\qquad 0\le i<d,
$$

divided by $V_d$. Converting the coefficients in $w$ back to coefficients in $z$ gives an additional divisor $(t-1)^{\binom d2}$. Only the $pq$ differences across groups depend on $x$. Each polynomial $c_{j_i}(x+i)$ has degree $r$, giving the upper bound $rd+pq$.

The leading coefficients of those polynomials are $(-1)^{j_i}\binom r{j_i}$. To sum their contributions within the two groups, take the derivative determinants at $w=0$ of the functions

$$
e^{iw}(1-te^{-2w})^r\quad(i\notin I),\qquad
t^i e^{-iw}(1-t^{-1}e^{2w})^r\quad(i\in I).
$$

Here $i$ always denotes the integer row index. In each group use derivative orders from zero through the group size minus one. This gives the weighted sum of the internal Vandermondes by multilinearity. A common function multiplying every row pulls out at zero to the power of the group size by the triangular product rule. Thus the two groups give respectively

$$
(1-t)^{rp}V(I^c),\qquad
t^{\sum_{i\in I}i}(1-t^{-1})^{rq}(-1)^{\binom q2}V(I).
$$

The cross differences contribute $2^{pq}$ times a sign. Its exponent counts positive rows preceding negative rows, namely $\sum_{i\in I}i-\binom q2$. With (6) at $u=-t$ this proves

$$
L_q=
\frac{2^{pq} V_pV_q}{V_d (t-1)^{\binom d2}}
(1-t)^{rp+pq}(1-t^{-1})^{rq}(-t)^{\binom q2}. \tag{7}
$$

In particular $L_q\ne0$ throughout the stated range. As $E$ is monic of degree $r(r+\ell-1)$, the quotient $F_q/E$ has degree exactly $e_q-1$ and the same leading coefficient.

**Next coefficient.** We need only the difference

$$
B_q-B_p=(q-p)\left(r(r+1)+\frac{pq}{2}\right)\frac{1+t}{1-t}. \tag{8}
$$

For clarity, for each row the ratio of the next coefficient to the leading one in $c_j(x+i)$ is
$ri-\gamma+(r+1)j$ with $\gamma=r(3r+1)/2$, by summing the offsets in the falling factorials. Put $S_-=\sum_{i\in I} i$ and $J_-=\sum_{i\in I}j_i$, and use plus subscripts for the complementary group. The cross differences contribute the relative next coefficient

$$
\frac{qS_++pS_-}{2}-qJ_+-pJ_-.
$$

This follows by summing $(i-2j_i+i'-2j_{i'})/2$ over pairs in opposite groups. Terms with zero internal Vandermonde vanish identically.

Take weighted means with the leading terms as weights, meaning algebraic sums divided by the sum of weights. For fixed $I$, multiplying each term by $v^{J_\pm}$ replaces $t$ or $t^{-1}$ in the corresponding common function by $vt$ or $vt^{-1}$. Its logarithmic derivative at $v=1$ gives

$$
\langle J_+\rangle=-\frac{rpt}{1-t},\qquad
\langle J_-\rangle=\frac{rq}{1-t}.
$$

Equation (6) likewise gives $\langle S_-\rangle=\binom q2-pqt/(1-t)$ and $\langle S_+\rangle=\binom d2-\langle S_-\rangle$. Thus

$$
B_q=r\binom d2-\gamma d+
r(r+1)\frac{q-pt}{1-t}
+\frac{q\langle S_+\rangle+p\langle S_-\rangle}{2}-rpq.
$$

Subtracting the expression with $p,q$ interchanged proves (8). Passing to $F_q/E$ subtracts the same constant from every $B_q$, hence preserves the difference.

## 7. Minimality and specialization

Equation (5) now writes $M_N$ as a nonzero constant times

$$
\sum_{q=0}^d (t^q)^N (F_q/E)(N).
$$

For a nonzero base $\lambda$, $X-\lambda$ lowers the polynomial degree of $\lambda^N P(N)$ by exactly one until the sequence vanishes. Every $X-\mu$ with $\mu\ne\lambda$ preserves that degree. This proves independence of the distinct bases by killing all but one component and also proves minimality on any tail. Thus (4) holds whenever the bases are distinct.

Suppose $t$ has order $k$ with $2\le k\le d$. In each residue class the maximum polynomial degree is attained closest to $d/2$. A unique maximum survives. In a tie let the two indices be $q<p$, so $q+p=d$ and $p-q=k$. By (7),

$$
\frac{L_p}{L_q}=(-t)^{k(\ell-1)/2}.
$$

The exponent is an integer since $k$ and $\ell$ have the same parity. For even $k$ this ratio is $(-1)^{k/2+1}$ because $t^{k/2}=-1$. For odd $k$ it is $(-1)^{(\ell-1)/2}$. If the ratio is $-1$, then $k\ge3$ and (8) is nonzero. Exactly one degree is lost, since every other member of the class is at least $3k/2$ from $d/2$ and has degree at least $2k^2$ lower. This gives the tie rule.

At $t=0$ let

$$
W(x)=\prod_{j=0}^{r-1}(x-1-j)^{\underline{r+1}}.
$$

This polynomial vanishes for $x=1,\ldots,2r$, and $W(N+1)/W(N)=U(N)/D(N)$ for $N\ge m$ by cancellation. Thus $M_N(0)=2^{-m}W(N)/W(m)$ by Corollary 2. Indeed for $N<m$ the normalization includes a strictly positive power of $t$, and for $N\ge m$ it extracts the lowest coefficient up to the signed power of two. The degree of $W$ is $r(r+1)$.

Finally take $t=1$ and put $\ell=2s+\delta$ with $\delta=0$ or $1$. Section 2 and cancellation of successive products give, with $a=m/2$,

$$
\frac{M_{N+1}}{M_N}
=\frac{(-1)^r 4^{2N+\ell}}{2}
\frac{N!\,(a)_{\ell+N}(1-a)_N(N+\ell-1)!}
{(2N+\ell)!(2N+\ell-1)!}.
$$

Separating even and odd factors in the factorials yields

$$
\frac{M_{N+1}}{M_N}=
\prod_{j=1}^{s+\delta-1}\frac{N+s+j}{N+j}
\prod_{j=0}^{r+s-1}\frac{N+s+\delta+1/2+j}{N-r+1/2+j}.
$$

Each ratio $(N+x+b)/(N+x)$ here has nonnegative integral $b$ and equals $(N+1+x)_b/(N+x)_b$. Hence $M_N$ is a nonzero constant times a polynomial of degree

$$
s(s+\delta-1)+(r+s)(r+s+\delta)
=r^2+r\ell+\binom\ell2.
$$

All denominators in the ratios are nonzero for positive integral $N$. This proves the last case of Theorem 4. $\square$

All recurrence statements start at $N=1$. Appending the empty determinant can change a minimal recurrence. For instance, at $r=1,\ell=0,t=1$ the linear polynomial $M_N=1/2-N$ extrapolates to $1/2$ at zero, whereas the empty determinant is one.
