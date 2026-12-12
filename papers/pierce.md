# XL. Pierce's conjecture on permanents of singular correlation matrices

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md) · AI-assisted research draft

A correlation matrix is a complex Hermitian positive semidefinite matrix with all diagonal entries one. Write $J$ for the all-ones matrix and put

$$
Y_n=\frac{nI-J}{n-1},\qquad C_n=\operatorname{per}Y_n.
$$

**Theorem.** For every $n\ge2$ and every singular correlation matrix $A$ of order $n$,

$$
\boxed{\displaystyle \operatorname{per}A\ge C_n=\frac1{(n-1)^n}\sum_{j=0}^n(-1)^j\binom nj j!\,n^{n-j}.}
$$

Equality holds if and only if $A=D^*Y_nD$ for a diagonal unitary $D$.

This is [Pierce's conjecture as stated by Frenzen and Fischer](https://doi.org/10.1137/0614006). They proved that $C_n$ is strictly decreasing. We give a quantitative version in the appendix. The proof here treats all orders together. It is independent of the order-five spectral argument in [Note XXXVIII](pierce-five.md) and the large-order stability argument in [Note XXXIX](pierce-large.md).

**Plan.** In the first order of failure, a minimizing Gram family would have a single dependence with all coefficients positive after rephasing. Remove two vectors. Replacing them in different ways gives a gap in a quadratic form on the remaining span. The main step takes a linear combination of the stationarity equations and tests it against a vector perpendicular to the weighted sum of the removed vectors. The gap then forces a separation between the smallest squared kernel entry and every larger entry. The equation for the largest entry contradicts this separation.

## 1. A least counterexample and two replacements

Use the Fischer inner product on holomorphic polynomials, conjugate linear in the first argument, with monomials $z^\nu$ orthogonal of squared norms $\nu!$. Multiplication by $L_v(z)=v^*z$ has adjoint $D_v=\sum_i v_i\partial_{z_i}$. Thus

$$
\|L_v G\|^2=\|v\|^2\|G\|^2+\|D_vG\|^2.
$$

Commuting the derivatives through a product shows that the squared norm of a product of linear forms is the permanent of the Gram matrix of their vectors. In particular adjoining a unit vector cannot decrease a Gram permanent.

The case $n=2$ follows from the determinant. Suppose $n\ge3$ is the least order in which the minimum or equality assertion fails. By compactness take a minimizer $A=(v_i^*v_j)$ outside the prescribed orbit, with unit vectors in $\mathbb C^{n-1}$, and let $m=\operatorname{per} A\le C_n$. Each proper subfamily is independent. Otherwise the corresponding permanent is at least $C_j>C_n$ for some $2\le j<n$, by minimality of $n$ and strict decrease. Thus $X=[v_1,\ldots,v_n]$ has rank $n-1$. Adjusting phases, we may assume a unit vector $u$ spanning its kernel has $u_i>0$ for every $i$. Both singularity and the permanent are invariant under these phase changes.

Let $B_{ij}=\operatorname{per} A[\widehat j,\widehat i]/m$, with row $j$ and column $i$ deleted. Stationarity on the product of unit spheres gives $XB=X$. Indeed the derivative of $\operatorname{per}(X^*X)/m$ in the conjugate of $v_i$ is column $i$ of $XB$ at the minimizer, and its inner product with $v_i$ is one by expansion in row $i$. Since $B$ is Hermitian,

$$
B=I-\rho uu^*,\qquad \rho>0 .
$$

For strict positivity delete any one vector. Its direction has nonzero inner product with some remaining vector because the others span the ambient space. The derivative of their product in that direction cannot vanish, as products omitting one of a family of independent linear forms are linearly independent. Thus $B_{ii}<1$.

Fix distinct indices $i,j$ and use

$$
x=u_i,\quad y=u_j,\quad P=x^2,\quad Q=y^2,\quad U=P+Q,\quad
a=v_i,\quad b=v_j,\quad c=a^*b.
$$

Write $R$ for the span of the other $n-2$ vectors, and $p,q$ for the orthogonal projections of $a,b$ onto $R$. In particular $W=xa+yb=xp+yq$ lies in $R$. Use the fixed normalizing factor $m^{-1/2}$ throughout the pair calculation. Define

$$
F=m^{-1/2}\prod_{h\ne i,j}L_{v_h},\quad
N=\|F\|^2,\quad \delta=1-N,\quad
H=D_aD_bF,\quad h=\|H\|^2 .
$$

Here $N\ge1/m\ge2/3$ since $C_3=3/2$, and $\delta>0$ by strict deletion. Define $T$ and $J_v$ by

$$
v^*Tw=\langle D_vF,D_wF\rangle,\qquad
J_v(w)=D_vD_wF,\qquad T_v=v^*Tv.
$$

For any $0<\beta\le C_{n-1}/m-1$ put $b_0=\delta+\beta$. Then

$$
T|_R\succeq b_0 I_R.
$$

Indeed, replace $a,b$ by any unit vector $v\in R$ and a unit vector orthogonal to $R$. The new permanent divided by $m$ is $N+T_v$. The $n-1$ vectors in $R$ are dependent, giving $N+T_v\ge C_{n-1}/m$. Also $T$ and $v\mapsto J_v$ vanish on $R^\perp$.

### Pair identities

The two-by-two block of $B$ and stationarity in $a,b$ give

$$
\begin{aligned}
a^*Ta&=\delta-\rho Q,\qquad b^*Tb=\delta-\rho P,\qquad a^*Tb=-\rho xy-Nc,\\
T(a+\bar c b)+J_b^*H&=\rho x W,\\
T(b+c a)+J_a^*H&=\rho y W .
\end{aligned}
\tag{1}
$$

For the first line use $B_{ij}=\langle L_b F,L_a F\rangle=Nc+a^*Tb$ and the one-factor norm identity. For the other lines apply that identity twice, first allowing $a,b$ to vary freely. The normalized permanent is

$$
\begin{aligned}
\|L_aL_bF\|^2={}&N(\|a\|^2\|b\|^2+|c|^2)
+\|b\|^2a^*Ta+\|a\|^2b^*Tb\\
&+2\operatorname{Re}(\bar c\,a^*Tb)+h .
\end{aligned}
$$

At the minimizing unit pair the derivative in $\bar a$ equals $a$. The cross term contributes $\bar c\,Tb+b(b^*Ta)$. Thus the terms along $a,b$ after moving $a$ to the left are $-\rho x^2a$ and $-\rho xy b$ by the first line of (1). Differentiating in $\bar b$ gives the other equation.

Put $A_0=\rho U$. We will need

$$
0<\delta\le A_0,\qquad
4\rho(1-P)\le 2-\beta(1/P+n-4).
\tag{2}
$$

Indeed, substitution in the norm formula gives $h=A_0+2\rho xy\operatorname{Re}c+N|c|^2-\delta$. Put $e=\delta-A_0$. Cauchy applied to $D_aF,D_bF$ gives

$$
\rho^2PQ+N(e+h)=|\rho xy+Nc|^2
\le(\delta-\rho P)(\delta-\rho Q)=\rho^2PQ+\delta e .
$$

As $N>\delta$, this yields $e\le0$. Next $T_W\ge b_0\|W\|^2$ gives

$$
-2(1+\beta)xy\operatorname{Re}c\ge4\rho PQ+\beta U .
$$

In particular $\operatorname{Re}c<0$. Sum over $j\ne i$ using $Au=0$ to get the second part of (2).

Define

$$
R_0=\frac{2xy}{U},\quad L=\frac{P-Q}{U},\quad
\eta=\operatorname{Im}c,\quad t=-R_0\operatorname{Re}c,\quad w=1-t,\quad
k=t-A_0R_0^2,\quad \theta=L+iR_0\eta .
$$

Here $R_0^2+L^2=1$, $0<t<1$ by the strict negative real part and independence of the two vectors, and $k\le t$. Put $s=xp-yq$ and $W=xp+yq=xa+yb\in R$. The last equality uses the kernel relation. In computing $s^*W$ one can replace $s$ by $xa-yb$, since $W\in R$. Direct expansion of (1) gives

$$
\begin{aligned}
\|W\|^2/U &= w,& s^*W/U &=\theta,\\
T_W/U &=\delta w+k,& s^*TW/U &=\delta L-i N R_0\eta,\\
T_s/U &=\delta-Nt=:V,&
h&=A_0 w+N|c|^2-\delta .
\end{aligned}
\tag{3}
$$

If $V=0$, positivity on $R$ gives $s=0$ and hence $\theta=0$. Thus $x=y$ and $p=q$. We first bound $h$ for all pairs and then derive a necessary inequality under $V>0$.

## 2. A bound on $h$ with the loss retained

Put

$$
z=\frac{|\theta|^2}{w},\qquad Y=\frac{R_0^2\eta^2}{w},
\qquad g=k-\beta w\ge0.
$$

The sign of $g$ follows from $T_W\ge b_0\|W\|^2$. Ordinary Cauchy gives $\|s\|^2/U\ge z$. Cauchy for $T-b_0 I$ on $R$ gives

$$
(V-b_0 z)g\ge
\beta^2 L^2+(1+\beta)^2 R_0^2\eta^2
=w\bigl(\beta^2 z+(1+2\beta)Y\bigr).
\tag{4}
$$

If $g=0$, (4) forces $z=Y=0$. If $g>0$ put $\mu=\beta k/g$. Then

$$
V\ge(\delta+\mu)z+\frac{(1+2\beta)w}{g}Y.
\tag{5}
$$

Substitution of $A_0R_0^2=t-k$ into (3) shows

$$
R_0^2 h=(\delta t-k)w+\delta w z+(N-\delta)wY-V .
$$

Since $g<1$ and $N-\delta\le1$, it follows for $g>0$ that

$$
0\le R_0^2h\le(\delta t-k)w-(\delta t+\mu)z.
\tag{6}
$$

For $g=0$ we still have the weaker upper bound $(\delta t-k)w$. In both cases

$$
\beta w\le k\le\delta t,\qquad
t\le\frac{\delta}{1-\delta},\qquad
A_0 R_0^2\le t\le \frac{A_0 R_0^2}{1-\delta}.
\tag{7}
$$

These estimates hold also if $V=0$. The bound on $t$ by $\delta/(1-\delta)$ is strict if $V>0$.

## 3. Projecting away the common direction

Assume $V>0$ for the rest of this section. The map $\mathcal C(v)=R_0 J_v^*H$ is conjugate linear in $v$. Multiply the two stationarity equations in (1) by $y$ and $x$, respectively. Their difference and sum give

$$
\begin{aligned}
\mathcal C(s)&=(1+t)Ts-\theta TW,\\
\mathcal C(W)&=(t-k)W-wTW+\bar\theta Ts .
\end{aligned}
\tag{8}
$$

For the sum, $R_0(yp+xq)=W-Ls$ and $y\bar c q+x c p=\operatorname{Re}c\,W+i\eta s$. For the difference, $R_0(yp-xq)=s-LW$ and $y\bar c q-x c p=-\operatorname{Re}c\,s-i\eta W$. The components outside $R$ are killed by $T$ and by the derivatives on $F$.

Now use

$$
v=s-\frac{\bar\theta}{w}W,\qquad v^*W=0.
$$

Conjugate linearity gives the cancellation

$$
\mathcal C(v)=(1+t-z)Ts-\frac{\theta(t-k)}{w}W.
\tag{9}
$$

The conjugations matter here. Write $a_*=V-\delta z+Y$. From (3),

$$
\frac{\operatorname{Re}(v^*Ts)}{U}=a_*,
\qquad \frac{T_v}{U}=a_*+Y+\frac{kz}{w},
\qquad \frac{\|v\|^2}{U}\le\frac{a_*-Y-\beta z}{b_0}.
\tag{10}
$$

Indeed $\operatorname{Re}(\theta W^*Ts)/(wU)=\delta z-Y$ and $\|v\|^2/U=\|s\|^2/U-z$. In particular $a_*>0$ since $V>0$ and $z\le V/b_0$. Also

$$
1+t-z\ge1+t-\frac V{b_0}
=\frac{\beta+(1+\beta)t}{b_0}>\frac{t}{b_0}.
\tag{11}
$$

Taking the inner product of (9) with $v$, applying Cauchy to $J_vv$ and $H$, and using $\|D_vD_vF\|^2\le(n-3)\|v\|^2 T_v$, we get

$$
\begin{aligned}
(1+t-z)^2a_*^2
&\le\frac{R_0^2(n-3)h}{b_0}
(a_*-Y-\beta z)(a_*+Y+kz/w)\\
&\le\frac{R_0^2(n-3)h}{b_0}
(a_*-\beta z)(a_*+kz/w).
\end{aligned}
\tag{12}
$$

The change in the product in the last step is $Y^2+Y(\beta z+kz/w)\ge0$. For the derivative bound, rotate the first coordinate to $v/\|v\|$ when $v\ne0$. Differentiation multiplies the squared norm of each monomial in $D_vF$ by its first exponent times $\|v\|^2$. That exponent is at most $n-3$.

For a positive scalar $a$, $z\ge0$, $k\ge\beta w$, completing the square in $z/a$ gives

$$
\frac{(a-\beta z)(a+kz/w)}{a^2}
\le\frac{(k+\beta w)^2}{4\beta kw}.
$$

Consequently a necessary condition for $V>0$ is

$$
\boxed{\quad
\frac{4\beta kw}{(k+\beta w)^2}(1+t-z)^2
\le\frac{(n-3)R_0^2h}{b_0}
\le\frac{(n-3)w(\delta t-k)}{b_0}.\quad}
\tag{13}
$$

For $g>0$ replace the final numerator $w(\delta t-k)$ by the sharper expression in (6).

## 4. A coincidence criterion and the first orders

Combine (11) and (13). Since $(\delta t-k)/t^2\le\delta^2/(4k)$, the strict inequality in (11) gives

$$
\boxed{\quad
\frac{(n-3)\delta^2(\delta+\beta)}{\beta}
>\frac{16k^2}{(k+\beta w)^2}\ge4.\quad}
\tag{14}
$$

Thus every pair with $(n-3)\delta^2(\delta+\beta)\le4\beta$ has $x=y$ and $p=q$.

The numbers in §4 and all terminating decimals below are exact. In order three (13) already excludes $V>0$. For order four take $\beta=C_3/C_4-1=1/80$ since $C_4=40/27$. With $\delta\le1/3$ the left side of (14) is at most $83/27<4$. Thus in either order every pair has $x=y$ and $p=q$.

Whenever this holds for every pair, each pair of vectors has the same inner products against every third vector. Each column of $A$ therefore has a constant off-diagonal entry. Since $n\ge3$, Hermitian symmetry makes all these entries equal and real. The kernel equation gives their value $-1/(n-1)$. This contradicts our choice of minimizer. Henceforth $n\ge5$.

## 5. The largest row and a scalar constraint

Write $P_i=u_i^2$, $\lambda=2\rho$, $d=\lambda/n$. From now on $p,q$ denote scaled squared kernel coordinates, and $a,b,v$ in the scalar inequalities below are real numbers. Put $p=n\min_i P_i\le1$, $q_{\max}=n\max_i P_i$. For every pair write $\xi_{ij}=k/t$ using its own values in (3)–(7). By (2) and (7),

$$
0<\xi_{ij}\le\delta\le\rho(P_i+P_j),\qquad
-\operatorname{Re}a_{ij}=\frac{\lambda\sqrt{P_iP_j}}{1-\xi_{ij}},
$$

where $a_{ij}=v_i^*v_j$. The second equation follows from $t-k=A_0R_0^2$.

Take $j$ attaining $q_{\max}$, and write $l_i=\xi_{ij}/d$ for $i\ne j$. The real part of the kernel equation in row $j$ gives $1=\lambda\sum_{i\ne j}P_i/(1-\xi_{ij})$. Multiply by $1-dq_{\max}$ and subtract from $\lambda(1-P_j)$. Dividing by $\lambda d$ gives

$$
\sigma:=\frac{\lambda-1}{\lambda d}
=\sum_{i\ne j}P_i\frac{q_{\max}-l_i}{1-\xi_{ij}} .
\tag{15}
$$

Every term is nonnegative since $l_i\le(nP_i+q_{\max})/2$. Thus $\lambda\ge1$. Moreover,

$$
\sigma\ge \frac{p}{2n}\sum_{i\ne j}(q_{\max}-nP_i)
=\frac p2(q_{\max}-1).
$$

At a minimum coordinate, (2) yields $\lambda(1-p/n)\le1$, so $\lambda\le n/(n-1)$ and $\sigma\le p/\lambda\le p$. In particular $q_{\max}\le3$.

We now use the following estimate, proved in the appendix for every $n\ge5$.

$$
\frac{C_{n-1}}{C_n}-1>\frac1{4(n-1)^2}.
\tag{16}
$$

Choose $\beta=d^2/4$, which is permissible since $1/n\le d\le1/(n-1)$ and $m\le C_n$. We have $p^2\ge1/8$, because (2) and $\lambda\ge1$ give $2P\ge\beta/P$ for $P=p/n$.

Pair a minimum index with any other index of scaled coordinate $q$, so $p\le q\le3$. For this pair use

$$
a=\frac{p+q}2,\qquad v=R_0^2=\frac{4pq}{(p+q)^2},\qquad b=av=\frac{2pq}{p+q},
\qquad \xi=\frac{k}{t},\qquad l=\frac{\xi}{d}.
$$

The relations in (2), (3) and (7) give

$$
t-k=db,\qquad A_0=da,\qquad
0<\xi\le\delta\le da,\qquad
W_0=(1-\xi)w>0,\qquad k=\frac{d^2 b l}{1-\xi}.
\tag{17}
$$

Suppose now $V>0$. For $g>0$ use (6) and $z\ge(1-v)/w\ge(1-v)w$ to infer $v h\le\delta t w v-kw$. If $g=0$ then $z=0$ by (4), hence $v=1$ and the same estimate holds. From (11) and (13) we conclude

$$
k+\frac{4\beta kw}{(k+\beta w)^2}\frac{t^2}{(n-3)b_0w}
<\delta t v.
$$

Divide by $dt$. Since $a\ge p\ge1/\sqrt8$, we have

$$
(n-3)b_0\le (n-3)d(a+d/4)\le (1-2d)(a+d/4)\le a.
$$

Indeed $(n-1)d\le1$ and $a\ge1/8$ suffice here. Hence

$$
\frac{t}{d(n-3)b_0 w}=\frac{b}{(n-3)b_0 W_0}\ge\frac v{W_0}.
$$

Also $k/(\beta w)=4bl/W_0\ge1$, so $W_0\le\min(1,4bl)$. Thus

$$
\frac{4\beta kw}{(k+\beta w)^2W_0}
=\frac{bl}{(bl+W_0/4)^2}
\ge \psi(bl),\qquad
\psi(X)=
\begin{cases}
1/(4X)&0<X\le1/4,\\
X/(X+1/4)^2&X\ge1/4.
\end{cases}
$$

Together these imply the following necessary condition whenever $V>0$.

$$
\boxed{\quad l+v\psi(bl)<b.\quad}
\tag{18}
$$

Indeed, after division by $dt$ the right side is $\delta v/d\le av=b$. Retaining the term $-\delta t z$ in (6) is what supplies the factor $v$.

## 6. Contradiction from the smallest and largest coordinates

### 6a. A gap between unequal kernel entries

For $X\ge1/4$, $\psi'(X)=(1/4-X)/(X+1/4)^3\ge-16/27$, with the minimum at $1/2$. Also

$$
bv=\frac{8p^2q^2}{(p+q)^3}\le\frac{32p}{27}\le\frac{32}{27},
$$

as a function of $q$ maximized at $2p$. Thus $l+v\psi(bl)$ is strictly increasing for $l\ge1/(4b)$. At smaller positive $l$ it equals $l+v/(4bl)$. If $bv<1/4$ the global minimum is $\sqrt{v/b}=1/\sqrt a$, while $b^2=a bv<a/4\le1/a$ because $a\le2$. This contradicts (18). If $bv\ge1/4$, the minimum occurs at $l=1/(4b)$ and equals $v+1/(4b)$. We obtain

$$
b^2(1-1/a)>1/4.
\tag{19}
$$

In particular $b>1/\sqrt2$ since $a\le2$, and $a(a-1)>1/4$ since $b\le a$. Therefore $p+q>1+\sqrt2>2.4$.

If all coordinates agree, (18) is impossible for any pair because $a=1$, so every pair has $s=0$ in the notation of §1. This gives $Y_n$ as in §4. Otherwise let $q_0$ be the smallest scaled coordinate strictly greater than $p$. A pair joining $p$ to $q_0$ necessarily has $V>0$. Consequently $q_0>2.4-p$. If $f$ is the total squared kernel mass on the minimal indices, the average of the scaled coordinates is one, so

$$
f\ge\frac{p(q_0-1)}{q_0-p}\ge F(p):=\frac{p(1.4-p)}{2.4-2p}.
\tag{20}
$$

The latter expression uses monotonicity in $q_0$ for $p\le1$.

### 6b. The largest row

Set $\sigma=(\lambda-1)/(\lambda d)$. Using $\beta=d^2/4$ at the minimum coordinate in (2) gives

$$
\sigma\le\frac p\lambda-\frac{1/p+1-4/n}{8},\qquad
(1+p/n)\sigma\le p-\frac{1/p+1-4/n}{8}.
$$

The second estimate uses $1/\lambda=1-d\sigma$ and $d\ge1/n$. We claim $\sigma\le F(p)$. In fact

$$
p-F(p)=\frac{p(1-p)}{2.4-2p}<\frac29
$$

by $9p^2-13p+4.8>0$. On the other hand $F(p)\ge p/2$, so for $n\ge5$,

$$
\frac{1/p+1}{8}+\frac{pF(p)-1/2}{n}
\ \ge\ \frac1{8p}+\frac{p^2}{8}
\ \ge\ \frac3{8\cdot 2^{2/3}}>\frac29 .
$$

The first inequality uses $(p^2-1)/(2n)\ge(p^2-1)/8$. The second is AM–GM. This proves $\sigma\le F(p)\le f$.

Now take $q=q_{\max}$. Among the minimum indices choose one maximizing $l_i$ in (15) and denote this value by $l$. Keeping only minimum indices in (15) gives

$$
f(q-l)\le\sigma\le f,\qquad l\ge q-1.
\tag{21}
$$

### 6c. The final scalar inequality

Apply (18) to this pair. We have $q\ge q_0>1.4$ and $b>1/\sqrt2$ by (19), so $b(q-1)>1/4$. The increasing branch implies

$$
q-1+v\psi(b(q-1))<b.
$$

Put $B=2q/(1+q)$. Then $b\le B$, $a\le(1+q)/2$ and $\psi$ is decreasing. The last strict inequality implies

$$
q-1< b\left(1-\frac{\psi(b(q-1))}{a}\right)
\le B\left(1-\frac{2\psi(B(q-1))}{1+q}\right).
$$

The bracket on the left is positive. Clearing the positive denominator $(1+q)(8q^2-7q+1)^2$ would give

$$
(q^2-2q-1)(8q^2-7q+1)^2+128q^2(q-1)<0.
$$

This is impossible. For $u=q-1\ge.4$ the polynomial is

$$
64u^6+144u^5-15u^4-124u^3+34u^2+56u-8.
$$

For $.4\le u\le.5$ the last three terms are at least $34(.4)^2+56(.4)-8=19.84$, whereas $15u^4+124u^3\le16.4375$. For $u\ge.5$ set $r=u-.5$. The polynomial becomes

$$
64r^6+336r^5+585r^4+366r^3+65.5r^2+46.5r+17.5625.
$$

All coefficients are positive. This contradiction proves the theorem in every order. $\square$

## Appendix. A gap between consecutive simplex permanents

For $n\ge2$ let $Y_n=(nI-J)/(n-1)$, $C_n=\operatorname{per}Y_n$. For every $n\ge5$,

$$
\boxed{\displaystyle \frac{C_{n-1}}{C_n}-1>\frac1{4(n-1)^2}.}
$$

The inequality fails at $n=4$, where the left side is $1/80$. The known qualitative strict decrease is due to [Frenzen and Fischer](https://doi.org/10.1137/0614006). The proof below does not use their monotonicity theorem.

### A.1. The main integral

Expanding in the rank-one term and using the exponential moments $j!$ yields

$$
C_n=(1-1/n)^{-n}\int_0^\infty e^{-s}(1-s/n)^n\,ds.
$$

For $0<x<1$ define

$$
C^+(x)=(1-x)^{-1/x}\int_0^{1/x} e^{-s}(1-xs)^{1/x}\,ds.
$$

The substitution $s=(1-e^{-xt})/x$ gives

$$
C^+(x)=\exp\!\left(-\frac{\log(1-x)}x\right)
\int_0^\infty \exp\!\left(-(1+x)t-\int_0^t e^{-xy}\,dy\right)\,dt.
$$

Write $T$ for a random variable whose density is proportional to the last integrand. Logarithmic differentiation gives

$$
(\log C^+)'(x)=\left(-\frac{\log(1-x)}x\right)'
+\mathbb E\left[-T+\int_0^T ye^{-xy}\,dy\right].
$$

Differentiation under the integral is justified by the integrable bound $e^{-t}(t+t^2/2)$ for the differentiated integrand. The density of $T$ is a mixture of exponential densities with rates $\lambda_j=1+(j+1)x$, $j\ge0$. Indeed, before normalization the integrand equals

$$
e^{-1/x}\sum_{j=0}^\infty \frac{x^{-j}}{j!}e^{-\lambda_j t}.
$$

The mixing probabilities are proportional to $x^{-j}/(j!\lambda_j)$. For a single rate $\lambda$, the expectation in the derivative equals

$$
-\frac1\lambda+\int_0^\infty y e^{-(x+\lambda)y}\,dy
=-a+\frac{a^2}{(1+ax)^2},\qquad a=1/\lambda\in[0,1].
$$

For $0<x\le1/12$, write $z=a-1/2$. The tangent inequality $(1+ax)^{-2}\ge1-2ax$ and

$$
2a^3=\tfrac14+\tfrac32 z+3z^2+2z^3\le\tfrac14+\tfrac32 z+4z^2
$$

give

$$
\begin{aligned}
-a+\frac{a^2}{(1+ax)^2}
&\ge-\tfrac14-\tfrac x4+(1-4x)z^2-\tfrac32xz\\
&\ge-\tfrac14-\tfrac x4-\frac{9x^2}{16(1-4x)}
\ge-\tfrac14-\tfrac x3 .
\end{aligned}
$$

This bound holds for every exponential component. The power series of $-\log(1-x)/x$ gives derivative at least $1/2+2x/3$. We conclude

$$
(\log C^+)'(x)\ge \tfrac14+\tfrac x3\qquad (0<x\le1/12).
$$

For $n\ge13$, integrate between $1/n$ and $1/(n-1)$, bounding the derivative below by its displayed lower bound at $1/n$. This gives

$$
\log\frac{C^+(1/(n-1))}{C^+(1/n)}
\ge\frac1{4(n-1)^2}+\frac{n-4}{12n^2(n-1)^2}
>\frac1{4(n-1)^2}+\frac1{24n^3}.
$$

### A.2. The tail

For integer $j\ge2$, the relative error in replacing $C_j$ by $C^+(1/j)$ satisfies

$$
\left|\frac{C_j}{C^+(1/j)}-1\right|
=\frac{e^{-j}j!/j^j}{\int_0^j e^{-s}(1-s/j)^j\,ds}
\le \frac{e^{1-j}}j .
$$

The numerator follows by shifting $s=j+y$, and the denominator is at least $\int_0^1 e^{-s}(1-s)\,ds=e^{-1}$ by Bernoulli's inequality. Also $j!/j^j\le1/j$. The relative error is below $1/2$, so its logarithmic cost is at most twice this bound.

Hence the total absolute logarithmic cost for $j=n-1,n$ is at most

$$
\frac{4e^{2-n}}{n-1}<\frac{4(2/5)^{n-2}}{n-1}<\frac1{24n^3}
\qquad(n\ge13).
$$

The last comparison holds at $n=13$ by integer arithmetic. The ratio of its left side to its right side decreases afterwards, since its successive multiplier is $(2/5)(1+1/n)^3(n-1)/n<1$. This proves $\log(C_{n-1}/C_n)>1/[4(n-1)^2]$, which implies the stated bound.

### A.3. Small orders

For $5\le n\le12$ one can check the sharper inequality $4(n-1)^2(C_{n-1}/C_n-1)>109/100$ by direct integer comparison. Put $A_j=(j-1)^j C_j$. The table follows from $a_0=1,\ a_k=j^k-k a_{k-1}$ for $1\le k\le j$, then $A_j=a_j$. This is integration by parts for the moments of $(j-s)^k$ against $e^{-s}ds$.

| $j$ | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|
| $A_j$ | 120 | 1480 | 22320 | 396564 | 8118656 |

| $j$ | 9 | 10 | 11 | 12 |
|---|---:|---:|---:|---:|
| $A_j$ | 188185680 | 4871980800 | 139342178140 | 4363291266048 |

Specifically the comparison is

$$
400(n-1)^2 A_{n-1}(n-1)^n>
\big(400(n-1)^2+109\big) A_n(n-2)^{n-1}.
$$

Finally $C_2=2$, $C_3=3/2$ and $C_4=40/27$, so strict decrease holds over the entire range used in §1.
