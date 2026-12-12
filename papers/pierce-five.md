# XXXVIII. Pierce's conjecture for singular correlation matrices of order five

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. The minimum and a stability estimate

A correlation matrix here is complex Hermitian positive semidefinite with diagonal entries one. Let $J$ be the all-ones matrix of the appropriate order. The regular simplex has Gram matrix

$$
Y_n=\frac{nI-J}{n-1}.
$$

[Pierce's conjecture, as stated by Frenzen and Fischer](https://doi.org/10.1137/0614006) asks whether among **singular** correlation matrices of order $n\ge2$, the permanent is minimized exactly at the diagonal unitary conjugates of $Y_n$. Frenzen and Fischer proved that $\operatorname{per}Y_n$ decreases strictly with $n$.

**Theorem.** Every singular correlation matrix $A$ of order five satisfies

$$
\boxed{\displaystyle
\operatorname{per} A\ \ge\ \frac{185}{128}
+\frac1{50}\left(\operatorname{tr} A^2-\frac{25}{4}\right).}
$$

The inequality is strict unless $A$ is a diagonal unitary conjugate of $Y_5$, in which case $\operatorname{per} A=185/128$. This proves the conjecture in order five. We make no optimality assertion about the coefficient $1/50$. Section 7 converts the estimate into a bound on distance from the minimizing orbit. Section 8 determines the minimum even with a prescribed positive least eigenvalue in order five. The general problem for orders six and higher remains unresolved here.

For context, [Grone and Pierce](https://doi.org/10.1137/0609016) proved

$$
\operatorname{per} A\ge\operatorname{tr}(A^2)/n
$$

for all correlation matrices. Singularity gives $\operatorname{tr}(A^2)\ge n^2/(n-1)$ by Cauchy–Schwarz on the nonzero eigenvalues. Equality in this trace bound forces $A=\tfrac n{n-1}(I-uu^*)$ for a unit vector with $|u_i|=1/\sqrt n$ by the diagonal condition. Thus the two bounds already settle orders two and three. In order five this argument gives only $5/4$.

Order four follows from [Barrett, Hall and Loewy, Theorem 2(a)](https://doi.org/10.1112/S0024611599011909), using the cycle-sum vertices tabulated in [Sra, Lemma C.5](https://hexagonmath.org/pdf/2610.00729v1#page=24). The determinant and permanent are affine on this convex hull. The determinant-zero face excludes the identity vertex. The other six vertices have permanent $24,6,4,3/2,40/27,8/3$ in the order of the table. At the sole minimizing vertex the trace bound is sharp. This gives the required orbit. The order-five proof below uses no classification of this convex hull.

**Idea of the proof.** The odd permutations on five letters have a particularly useful term, a triangle times its complementary edge. We separate the ten edge weights into a constant, a contribution from their endpoints and a residual array with zero row sums. The residual contribution to the permanent can be controlled by complementary minors of the eigenvector matrix. The gain from keeping this part of the calculation is most important close to the flat nonzero spectrum. All terminating decimals in the proof are exact rational numbers.

## 2. Spectral and cycle identities

Write $m=\operatorname{per} A$, $C=A-I$. Single out one zero eigenvalue of $A$, and write the remaining four as $\lambda_j=b+d_j$, $b=5/4$, allowing further zeros. Put

$$
\sum d_j=0,\qquad x=\sum d_j^2=\operatorname{tr}(A^2)-25/4,\quad y=\sum d_j^3,\quad z=\sum d_j^4.
$$

We use

$$
|d_j|\le\sqrt{3x/4},\quad |d_j+d_l|\le\sqrt x\quad(j\ne l),\quad
|y|\le x^{3/2}/\sqrt3,\qquad x^2/4\le z\le7x^2/12. \tag{1}
$$

For the first two bounds use Cauchy on the remaining entries or on the two complementary pairs. For $x>0$, at an extremum of $y$ or $z$ on the sphere in the zero-sum hyperplane all entries solve one quadratic or depressed cubic, respectively, by Lagrange multipliers. With two distinct entries the multiplicities are $1+3$ or $2+2$, giving (1). With three distinct entries in the cubic case one repeats. The three roots have sum zero, so the repeated one is zero and $z=x^2/2$. The lower bound on $z$ is Cauchy.

For unordered edges and triangles put

$$
w_{ij}=|a_{ij}|^2,\quad S=\sum_{i<j}w_{ij}=\frac58+\frac{x}{2},\quad
s_i=\sum_{j\ne i}w_{ij},\quad q_{ijk}=2\operatorname{Re}(a_{ij}a_{jk}a_{ki}).
$$

Let $Q$ sum $w_e w_f$ over unordered disjoint edge pairs. Let $e_r(C)$ denote the elementary symmetric function of the eigenvalues of $C$, and write $\widehat{ij}=[5]\setminus\{i,j\}$. Expansion by cycle types gives

$$
\frac m2=S+Q-e_4(C)+\sum_{i<j}w_{ij} q_{\widehat{ij}} . \tag{2}
$$

Indeed $(\operatorname{per} A-\det A)/2$ sums the odd permutations. The three types are a transposition, a 4-cycle, and a disjoint transposition and 3-cycle. In $e_4(C)$ the unsigned 4-cycle sum is subtracted from $Q$, since $C$ has zero diagonal. The spectra give

$$
e_3(C)=\sum_T q_T=-\frac5{16}+\frac x4+\frac y3,\qquad
e_4(C)=-\frac{15}{256}+\frac{7x}{32}-\frac y4+\frac{x^2}{8}-\frac z4. \tag{3}
$$

Here $C$ has eigenvalues $-1,1/4+d_j$. At $A=Y_5$ all ten $w_{ij}$ are $1/16$, the ten $q_T$ are $-1/32$, and $Q=15/256$, which gives $m/2=185/256$ in (2)–(3).

## 3. The case $x\ge 0.16$

For $x\ge1.1$, Grone–Pierce gives $m\ge5/4+x/5>185/128+x/50$. Suppose now $x<1.1$ and $m\le185/128+x/50<1.47$. For every triangle $T$, put $S_T=\sum_{e\subset T}w_e$. The same inequality in order three gives

$$
1+\frac23 S_T\le \operatorname{per} A[T]\le m,\qquad S_T<.705.
$$

The second inequality follows by adjoining the two remaining unit vectors one by one, using $\|LF\|^2=\|F\|^2+\|L^*(\partial) F\|^2$ for a unit linear form and the [Fischer norm](rank-immanants.md). Here $L^*(\partial)$ has conjugated coefficients. The identity follows by applying the adjoint of multiplication by $L$ and the product rule. The permanent of a Gram matrix is the squared Fischer norm of the product of its linear forms by expansion of the monomial inner product. By AM–GM,

$$
q_T\ge -2(S_T/3)^{3/2}\ge-\frac13 S_T.
$$

As $\sum_{i<j}w_{ij} S_{\widehat{ij}}=2Q$, the last term of (2) is at least $-2Q/3$. From the general edge decomposition and Jensen bound in Section 4, valid even for extra zeros in the spectrum,

$$
Q\ge\frac{3S^2}{20}-\frac13\left(\frac54x+y-\frac{x^2}5\right).
$$

Therefore, using $z\ge x^2/4$,

$$
\frac m2\ge S-e_4(C)+\frac Q3\ge
\frac{45}{64}+\frac{25}{144}x-\frac{x^2}{36}+\frac{5y}{36}
\ge \frac{45}{64}+\frac{25}{144}x-\frac{x^2}{36}-\frac{5x^{3/2}}{36\sqrt3}. \tag{4}
$$

The last expression is concave on $[.16,1.1]$. Both endpoint values exceed $185/256+x/100$. Indeed they exceed $.725$ and $.765$ respectively using $1/\sqrt3<.58$ and $\sqrt{1.1}<1.05$. This rules out $m\le185/128+x/50$ for $x\ge .16$.

## 4. Splitting the edge space

Define

$$
t_i=s_i-2S/5,\quad V=\sum_i t_i^2,\qquad
w_{ij}=S/10+(t_i+t_j)/3+E_{ij}\quad(i\ne j),
$$

and $E_{ii}=0$. The real symmetric matrix $E$ has zero row sums, and $\sum_i t_i=0$. The three parts of the edge weights are orthogonal for the inner product on unordered pairs. Put $\mathcal E=\sum_{i<j}E_{ij}^2$. From $2Q=S^2-\sum s_i^2+\sum_{i<j}w_{ij}^2$ obtain

$$
Q=\frac{3S^2}{20}-\frac V3+\frac{\mathcal E}2.
$$

Let $D_{ij}=\det A[\widehat{ij}]=1-S+s_i+s_j-w_{ij}+q_{\widehat{ij}}$. Since $\sum_{T\ni i}q_T=(C^3)_{ii}$,

$$
\sum_{i<j}w_{ij}q_{\widehat{ij}}
=\frac S{10}e_3(C)-\frac13\sum_i t_i(C^3)_{ii}
+\mathcal E+\sum_{i<j}E_{ij}D_{ij}. \tag{5}
$$

Write $R_i=[A(A-bI)^2]_{ii}$ and $h_i=s_i-1/4=t_i+x/5$. Then

$$
(C^3)_{ii}=-3/16-h_i/2+R_i.
$$

For (5), the endpoint contribution uses $\sum_i t_i=0$ to replace triangles avoiding $i$ by minus the sum on triangles through $i$. The residual array is orthogonal to all constant and endpoint terms in $D_{ij}$, and its inner product with $w$ is $\mathcal E$. Substitution into (2) using (3) and (5) gives

$$
\begin{aligned}
\frac m2-\frac{185}{256}
&=\frac38x-\frac3{40}x^2+\left(\frac{13}{48}+\frac x{60}\right)y+\frac z4\\
&\quad-\frac{V+2\sum_i t_i R_i}{6}+\frac32\mathcal E+\sum_{i<j}E_{ij}D_{ij}.
\end{aligned} \tag{6}
$$

Let $v_l$ be orthonormal eigenvectors of $A$ for its four listed eigenvalues, with any extra zero eigenvalues retained. For each index $i$, $\lambda_l |v_{il}|^2$ are probabilities, by $a_{ii}=1$. The first two moments of the random value $d_l$ under these probabilities are $h_i,R_i$. In particular $V+x^2/5=\sum h_i^2\le\sum R_i=bx+y$, as used above.

From here on assume $0<x<.16$, so all four eigenvalues are positive. If $X$ has the stated law, then

$$
\operatorname{Var}(X)+2\operatorname{Cov}(X,X^2)
=\tfrac12\mathbb E[(X-X')^2(1+2X+2X')]\ge0
$$

by (1) and $\sqrt x<1/2$, taking an independent copy $X'$. For coincident support values the square vanishes. Summing gives

$$
V+2\sum_i t_iR_i
\le b x+(1+2b)y+2z-\frac{x^2}5-\frac{2x}{5}(b x+y).
$$

In (6) this yields

$$
6\left(\frac m2-\frac{185}{256}\right)
\ge x+\frac{x^2}4-\left(\frac{15}{8}-\frac x2\right)y-\frac z2
+9\mathcal E+6\sum_{i<j}E_{ij}D_{ij}. \tag{7}
$$

## 5. Estimating the remaining edge term

Choose a unit kernel vector $u$ and apply a diagonal unitary conjugation to $A$ so that $u$ has real nonnegative entries. Set $p_i=u_i^2$, $P_l=\prod_{h\ne l}\lambda_h$ over $h=1,\ldots,4$, and $\bar P=\frac14\sum P_l$. Cauchy–Binet on a triple of rows and the complementary-minor formula for the unitary matrix $[v_1,\ldots,v_4,u]$ give

$$
D_{ij}=\sum_l P_l|u_i v_{jl}-u_j v_{il}|^2.
$$

Define $B=\operatorname{diag}(Ep)-\operatorname{diag}(u)E\operatorname{diag}(u)$. Then $Bu=0$ and $\operatorname{tr}B=0$. Hence

$$
\left|\sum_{i<j} E_{ij}D_{ij}\right|^2
=\left|\sum_l(P_l-\bar P)v_l^*Bv_l\right|^2
\le \sum_l(P_l-\bar P)^2\|B\|_F^2.
$$

We claim

$$
\|B\|_F^2\le \left(\frac2{15}+\frac{13}6\|p-\tfrac15\mathbf1\|^2\right)\mathcal E. \tag{8}
$$

The restriction of $E$ to the orthogonal complement of the constants has four eigenvalues with zero sum and squared sum $2\mathcal E$. Thus $\|Ep\|^2\le(3/2)\mathcal E\|p-\tfrac15\mathbf1\|^2$. Each row of $E$ satisfies $n_i=\sum_j E_{ij}^2\le2\mathcal E/3$. Indeed if that row on the other four vertices is $a=(a_j)$, the remaining six edge entries have row sums $-a_j$. Their least squared norm is achieved at $-(a_j+a_l)/2$, whose squared norm over unordered pairs is $n_i/2$. The difference from any other choice has zero row sums and is orthogonal to this minimizer. Consequently $\mathcal E\ge3n_i/2$. With $2p_ip_j\le p_i^2+p_j^2$, the off-diagonal part of the squared Frobenius norm is at most $\sum n_i p_i^2\le\frac23\mathcal E\|p\|^2$, proving (8).

The other two quantities can be bounded using only the spectrum. The diagonal entries of $A$ and $\sum_l |v_{il}|^2=1-p_i$ give the first identity below. For the inequality use Jensen with the probabilities from §4 on the values $d_l/\lambda_l$, then expand $1/(b+d_l)=1/b-d_l/b^2+d_l^2/(b^2\lambda_l)$.

$$
p_i-\frac15=\frac1b\sum_l d_l |v_{il}|^2,\qquad
\|p-\tfrac15\mathbf1\|^2\le b^{-2}\sum_l\frac{d_l^2}{\lambda_l}
\le\frac x{b^3}-\frac y{b^4}+\frac z{b^4\min_l\lambda_l}.
$$

Also

$$
\begin{aligned}
\sum_l(P_l-\bar P)^2
&=\tfrac34e_3(\lambda)^2-2e_2(\lambda)e_4(\lambda)\\
&= b^4x-2b^3y-\tfrac54b^2x^2+3b^2z-bxy/6+y^2/12+x^3/8-xz/4.
\end{aligned} \tag{9}
$$

Here $e_3(\lambda)=4b^3-bx+y/3$ and $e_4(\lambda)=b^4-b^2x/2+by/3+x^2/8-z/4$.

## 6. Closing the estimate for $0<x<0.16$

Put $\xi=y/x$, so $|\xi|\le \sqrt{x/3}<.24$. By (1), $\min_l\lambda_l>.9$. Consequently

$$
\|p-\tfrac15\mathbf1\|^2\le x(.555-.4096\xi),
\qquad \|B\|_F^2\le(.327-.142\xi)\mathcal E.
$$

For the first bound use $.512+.4096(7/12)(.16)/.9<.555$, and for the second insert $x\le .16$ into (8) and compare affine functions at $\xi=\pm .24$. In (9), use $3z-5x^2/4\le x^2/2$, $y^2\le x^3/3$, and discard $-xz/4$. This gives

$$
\frac1x\sum_l(P_l-\bar P)^2
\le b^4+\frac{b^2}2x+(1/36+1/8)x^2-(2b^3+bx/6)\xi
\le 2.58-3.92\xi.
$$

Indeed the $\xi$-independent part is at most $2.571$, and the coefficient differs from $-3.92$ by at most $.02$.

By completing the square, $9\mathcal E+6\sum E_{ij}D_{ij}$ (unordered pairs) is bounded below by $-x(.327-.142\xi)(2.58-3.92\xi)$. Hence (7) yields

$$
\frac6x\left(\frac m2-\frac{185}{256}\right)
\ge 1-\frac{x}{24}-(1.875-x/2)\xi-(.327-.142\xi)(2.58-3.92\xi)
>.06.
$$

Indeed the quadratic in $\xi$ on the right has coefficients $.15634-x/24$, $-.2268+x/2$, $-.55664$ in increasing degree. It is greater than $.149-.227(.24)-.557(.24)^2>.06$. Thus $m-185/128>x/50$ in the small range. Together with Section 3 and the equality observation in Section 1, this proves the claim.

## 7. Distance from the minimizing orbit

Let $\mathcal O_5$ be the diagonal unitary orbit of $Y_5$. The trace excess has a useful geometric meaning. Choose any unit null vector $u$ of $A$. With $b=5/4$ put $R=A-b(I-uu^*)$. Then $\|R\|_F^2=x$ and $R_{ii}=b(|u_i|^2-1/5)$. Choose a vector $v$ with $|v_i|=1/\sqrt5$ matching the phases of $u$ wherever $u_i\ne0$. Factoring the difference of squares gives

$$
\|u-v\|^2\le 5\sum_i (|u_i|^2-1/5)^2\le 5x/b^2 .
$$

Since $\|uu^*-vv^*\|_F^2=2(1-|u^*v|^2)\le2\|u-v\|^2$ and $b(I-vv^*)\in\mathcal O_5$, the triangle inequality proves

$$
\operatorname{per} A-\frac{185}{128}\ge
\frac{\operatorname{dist}_F(A,\mathcal O_5)^2}{50(1+\sqrt{10})^2}.
$$

In particular the same estimate applies to matrices with a kernel of dimension larger than one. All the arguments concern the complex Hermitian cone.

## 8. A minimum at every prescribed least eigenvalue

Let $A$ now be **any** correlation matrix of order five. Put $t=1-\lambda_{\min}(A)\in[0,1]$ and $Y(t)=I+t(Y_5-I)$. Then

$$
\operatorname{per}A-\operatorname{per}Y(t)
\ \ge\
\left(\frac{1-t}{2}+\frac{t^3}{50}\right)
\left(\|A-I\|_F^2-\frac54 t^2\right).
\tag{10}
$$

The last parenthesis is nonnegative. Equality holds precisely at the diagonal unitary conjugates of $Y(t)$. Since $Y(t)$ has least eigenvalue $1-t$, this gives the minimum at each possible value of that eigenvalue. Its off-diagonal entries are all $-t/4$.

For $t=0$ the trace forces $A=I$. Otherwise write $A=I+t(B-I)$ with $B$ a singular correlation matrix. Use the data $C,x,y,z,Q$ of §§2–4 for $B$. For $2\le j\le5$ let $\Delta_j$ be the sum of the coefficients through degree $j$ of the polynomial

$$
\operatorname{per}(I+uC)-\operatorname{per}Y(u).
$$

Its constant and linear terms vanish. The terms moving two, three and four indices have respective sums $S$, $e_3(C)$ and $2Q-e_4(C)$ before subtracting the reference values. Thus

$$
\begin{aligned}
\Delta_2&=x/2,\qquad \Delta_3=3x/4+y/3,\\
\Delta_4&\ge-11x/96-y/12+x^2/12+z/4,\qquad
\Delta_5\ge x/50 .
\end{aligned}
$$

For the fourth term use (3) and $Q\ge3S^2/20-(5x/4+y-x^2/5)/3$ with equality at $Y_5$. The bound on $\Delta_5$ is the theorem. Since $d_j\ge-5/4$, we have $y\ge-5x/4$, and hence

$$
\begin{aligned}
\Delta_2+t\Delta_3+t^2\Delta_4
&\ge x(1/2+3t/4-11t^2/96)+(t/3-t^2/12)y\\
&\ge x(1/2+t/3-t^2/96)\ge x/2.
\end{aligned}
$$

Summation by parts gives the difference of permanents in (10) as

$$
t^2\big[(1-t)(\Delta_2+t\Delta_3+t^2\Delta_4)+t^3\Delta_5\big].
$$

Now $t^2x=\|A-I\|_F^2-5t^2/4$, proving (10). For $t>0$ strictness when $x>0$ follows from the strict bound on $\Delta_5$. At $x=0$ the characterization in §1 applies to $B$.
