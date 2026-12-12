# XLI. Real quartic stability for Lieb's inequality and a uniform bound for Marcus's inequality

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md) · AI-assisted research draft

We consider the four questions in [§7 of the AIRR preprint on quantitative permanent stability, v1, 8 December 2026](https://airr.science/papers/ARR-2026-2QFNHA1BMR8MTBCX/versions/v1/ARR-2026-2QFNHA1BMR8MTBCX-v1.pdf#page=13). We use the numbering in the PDF. The source is a [working paper](https://airr.science/papers/ARR-2026-2QFNHA1BMR8MTBCX/versions/v1/) and has not been peer reviewed.

A correlation matrix is Hermitian positive semidefinite with diagonal entries one. For a correlation matrix with principal blocks of orders $p,q$ put

$$
H=\begin{pmatrix} A&B\\ B^*&C\end{pmatrix},\qquad
\Delta_{p,q}(H)=\operatorname{per}H-\operatorname{per}A\,\operatorname{per}C.
$$

We prove the following assertions.

* **Conjecture 7.2.** For real $(1,3)$ blocks, $\Delta_{1,3}\ge\|B\|_F^4$ with best constant one. We characterize equality.
* **Conjecture 7.3.** For complex $(2,2)$ blocks, $\Delta_{2,2}\ge\|B\|_F^4/2$. The global constant is sharp even over the reals. Restricted to the reals the lower limit of $\Delta_{2,2}/\|B\|_F^4$ as $0<\|B\|_F\to0$ is $3/4$. The same sharp lower bound holds for every $0<\|B\|_F^2\le1/10$.
* **Conjecture 7.4.** For every real block size there is a positive explicit constant $c_{p,q}$ such that $\Delta_{p,q}\ge c_{p,q}\|B\|_F^4$. The exponent is optimal when $\max(p,q)\ge2$.
* **Complex exponent.** For every pair of block sizes we prove a relative bound of order $\|B\|_*^{2\max(p,q)}$, with $\|\cdot\|_*$ the sum of singular values. It settles the corresponding exponent also in Frobenius norm.
* **Partial result on Conjecture 7.1.** For every complex correlation matrix $H$ of order $n$, put $S=\|H-I\|_F^2$. We prove

$$
\boxed{\displaystyle
\operatorname{per}H\ge
\max\left\{1+\frac S8,\ \exp\left(\frac{\sqrt{1+S}-1}{4}\right)\right\}.}
\tag{1}
$$

The constants are independent of $n$. The conjectured linear coefficient $1/3$ remains open here. Section 6 proves the exponential estimate. Section 7 gives a short route to $1/9$, and the appendix improves it to $1/8$.

## 1. Separating the permutations

Take unit Gram vectors $x_1,\ldots,x_p,y_1,\ldots,y_q$ in dimension $d\le p+q$ over the chosen field, so $B_{ij}=x_i^*y_j$. In two independent variable lists put

$$
L_i(z)=x_i^*z,\qquad M_j(w)=y_j^\top w,\qquad
F(z)=\prod_i L_i(z),\quad G(w)=\prod_j M_j(w).
$$

In the complex case the two different conjugation conventions are deliberate. Let $F_I$ and $G_J$ denote the products with the factors in $I,J$ omitted, and abbreviate $F_{\{i\}}=F_i,\ G_{\{j\}}=G_j$. Use the Fischer norm, with distinct monomials orthogonal and the squared norm of $z^\alpha w^\gamma$ equal to $\alpha!\gamma!$. Its inner product is conjugate linear in the first slot.

For $0\le k\le\min(p,q)$, define

$$
K_k=\sum_{|I|=|J|=k}\operatorname{per}(B[I,J]) F_I(z)G_J(w).
$$

Then

$$
\operatorname{per}H=\sum_{k=0}^{\min(p,q)}\|K_k\|^2,\qquad
\Delta_{p,q}(H)=\sum_{k=1}^{\min(p,q)}\|K_k\|^2.
\tag{2}
$$

Indeed, take the term in the second inner-product slot indexed by $I,J$, and the first indexed by $I',J'$. The contraction equals

$$
\operatorname{per}(B[I,J])\,\overline{\operatorname{per}(B[I',J'])}
\,\operatorname{per}(A[I^c,(I')^c])\,
\operatorname{per}(C[(J')^c,J^c]).
$$

This follows by pairing the linear factors in the Fischer product, or by the monomial norm rule. It counts precisely the permutations whose upper-right entries run from rows $I$ to columns $J$ and whose lower-left entries run from rows $J'$ to columns $I'$. No extra factorial is needed since the two bijections are already summed by their permanents. At $k=0$ we obtain the diagonal-block product. In particular

$$
K=K_1=\sum_{i,j} B_{ij} F_i(z)G_j(w)
=\nabla F(z)^\top\nabla G(w),\qquad \Delta_{p,q}\ge\|K\|^2.
\tag{3}
$$

## 2. The exact real constant for $(1,3)$

Write $B=b^\top$. Let $M$ be the Gram matrix of the three products $G_{\{j\}}$. Direct evaluation of two-by-two permanents gives

$$
M=C+vv^\top,\qquad v=(c_{23},c_{13},c_{12})^\top.
$$

For instance $M_{11}=1+c_{23}^2$ and $M_{12}=c_{12}+c_{13}c_{23}$. Only one crossing is possible each way. Therefore

$$
\Delta_{1,3}-\|b\|^4
=b^\top(C-bb^\top)b+(v^\top b)^2\ge0,
$$

since $C-bb^\top\succeq0$ by the Schur complement. Equality is equivalent to $(C-bb^\top)b=0$ and $v^\top b=0$. Take $C=I$ and $b=(1,0,0)^\top$ for nonzero equality.

## 3. The real quartic bound for general blocks

Put $S=\|B\|_F^2$ in §§3–4, and define $D_m=\prod_{j=0}^{m-1}(m+2j)$. For every $p,q\ge2$ the following coefficient works in the quartic inequality.

$$
c_{p,q}=\frac{(p-2)!(q-2)!}{\min(p,q)D_pD_q}.
$$

### 3a. Recovering a sum of real squares

Suppose now that the vectors are real. Let $\mathcal L=\sum_{a=1}^d\partial_{z_a}\partial_{w_a}$. At any real $z,w$ for which $F(z)G(w)\ne0$, differentiate the quotient in (3).

$$
\mathcal L\!\left(\frac{K}{FG}\right)
=\operatorname{tr}\!\left[\nabla^2\log|F(z)|\ \nabla^2\log|G(w)|\right]
=\sum_{i,j}\frac{B_{ij}^2}{L_i(z)^2M_j(w)^2}.
\tag{4}
$$

In fact $K/(FG)$ is the scalar product of the two logarithmic gradients and $-\nabla^2\log|F|=\sum_i x_i x_i^\top/L_i^2$, with the analogous formula for $G$. For unit $z,w$ this is at least $S$, as every denominator is at most one. Over the complex field the bilinear squares in (4) need not be nonnegative.

Choose $z,w$ independently maximizing $|F|,|G|$ on their real unit spheres. The maxima are positive, and by stationarity and homogeneity

$$
\frac{\nabla F(z)}{F(z)}=p z,\qquad \frac{\nabla G(w)}{G(w)}=q w.
\tag{5}
$$

We record the explicit product estimates

$$
|F(z)|^2\ge\frac{\operatorname{per}A}{D_p},\qquad |G(w)|^2\ge\frac{\operatorname{per}C}{D_q}.
\tag{6}
$$

To check the first, restrict to the span of the $x_i$, of dimension $a\le p$, and let $Z$ be a standard real Gaussian there. The maximum of $|F|$ on that unit sphere is also the ambient maximum by orthogonal projection and homogeneity. The top Gaussian chaos of $F$ has squared norm exactly its Fischer squared norm $\operatorname{per}A$. Explicitly, replace each monomial $z^\alpha$, $|\alpha|=p$, by the product of monic probabilists' Hermite polynomials of the indicated degrees. Those products are orthogonal with squared norms $\alpha!$, and only lower-degree terms have been changed. The univariate rule follows by integrating the product of two generating functions $\exp(tZ-t^2/2)$ and $\exp(sZ-s^2/2)$, which gives $\exp(ts)$. Thus

$$
1\le\operatorname{per}A=\|F\|^2\le\mathbb E F(Z)^2
\le |F(z)|^2\,\mathbb E\|Z\|^{2p}
=|F(z)|^2\prod_{j=0}^{p-1}(a+2j)\le |F(z)|^2D_p.
$$

The first inequality follows also by adjoining the unit linear forms successively in the Fischer identity $\|L_x P\|^2=\|P\|^2+\|D_xP\|^2$. The radial moment follows by differentiating $(1-2t)^{-a/2}$. This proves (6).

### 3b. A Fischer evaluation bound

Write $r=p-1,\ s=q-1$. For a real form of degree $r$ define the vector-valued evaluation map

$$
E_z P=\nabla P(z)-(r+1)z P(z).
$$

On the Fischer space of degree $r$ forms in the span of the $x_i$,

$$
\|E_z\|_{\rm op}^2=\frac{\max(1,r)}{r!}
$$

if the span has dimension at least two or $r\le1$, and the right side is always an upper bound. To see this rotate $z$ to the first coordinate. The radial component is minus the coefficient of $z_1^r$ by Euler's formula. For $r\ge1$ each tangential component is the coefficient of the distinct monomial $z_1^{r-1}z_j$. Their squared monomial norms are respectively $r!$ and $(r-1)!$. For $r=0$ only the radial component occurs. Fischer orthogonal invariance follows, for instance, by the inner-product identity for products of linear forms and linear extension. Define $E_w$ for degree $s$ on the other span in the same way.

At the chosen points,

$$
F(z)G(w)\,\mathcal L\left(\frac K{FG}\right)
=\sum_{a=1}^d(E_z\otimes E_w K)_{aa}.
\tag{7}
$$

Indeed the identity for a pure tensor follows by differentiating separately and using (5), and the result is linear in $K$. The tensor on the right is a matrix with rank at most $\min(p,q)$ since its two ranges lie in the two Gram spans. Its trace in modulus is at most the square root of its rank times its Frobenius norm, by singular value decomposition and Cauchy. The independent Fischer variables give the Hilbert tensor product norm, so its Frobenius norm is at most $\|E_z\|_{\rm op}\|E_w\|_{\rm op}\|K\|$. Combining (3), (4), (6), (7) gives

$$
\frac{\Delta_{p,q}(H)}{\operatorname{per}A\,\operatorname{per}C}\ge
\frac{r!s!}{\min(p,q)D_pD_q\max(1,r)\max(1,s)}\,S^2,
$$

with the claimed coefficient for $p,q\ge2$.

For a weaker absolute bound one may avoid Hermite polynomials. For real unit vectors $x_i$, choose signs maximizing $\|\sum_i \varepsilon_i x_i\|$. Flipping a single sign shows that the normalized sum has all factor moduli at least $1/p$, so the maximizing $z$ has $|F(z)|\ge p^{-p}$. Likewise $|G(w)|\ge q^{-q}$. In the last display replace the left side by $\Delta_{p,q}(H)$ and $D_p,D_q$ by $p^{2p},q^{2q}$ for this entirely elementary weaker coefficient.

## 4. The two-by-two block constants

For complex two-by-two blocks conjugate by a diagonal unitary so the only two within-block upper off-diagonal entries are real $a,c\in[0,1]$. Set

$$
R=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
(\lambda_1,\lambda_2)=(1+a,1-a),\qquad
(\mu_1,\mu_2)=(1+c,1-c),\qquad D=RBR .
$$

These transformations are just a way to evaluate a quadratic form and the permanent of $B$. We do not assume general unitary invariance of the permanent. Since in order two the first permanental cofactor matrices of $A,C$ are $A,C$ themselves, (2) gives exactly

$$
\Delta_{2,2}(H)
=\operatorname{tr}(A B C B^*)+|\operatorname{per} B|^2
=\sum_{i,j}\lambda_i\mu_j |D_{ij}|^2
+\frac14|D_{11}^2-D_{12}^2-D_{21}^2+D_{22}^2|^2 .
\tag{8}
$$

The last identity follows by expanding $B=RDR$. Positive semidefiniteness gives $D_{ij}=\sqrt{\lambda_i\mu_j}\,U_{ij}$ for a contraction $U$. If one eigenvalue vanishes the corresponding row or column vanishes by two-by-two principal minors. Restrict to the positive supports, divide by the diagonal square roots and use positivity of the block matrix with identity diagonal blocks, then extend by zeros.

Write $S=\sum|D_{ij}|^2$. Cauchy gives

$$
S^2=\left(\sum_{i,j} \sqrt{\lambda_i\mu_j}|D_{ij}|\,|U_{ij}|\right)^2
\le \left(\sum_{i,j}\lambda_i\mu_j|D_{ij}|^2\right)\|U\|_F^2
\le 2\sum_{i,j}\lambda_i\mu_j|D_{ij}|^2.
\tag{9}
$$

This proves the global constant $1/2$. It is attained with $A=C=I,\ B=R$ since $\operatorname{per} R=0$ and $R$ is orthogonal.

In fact over the reals the local bound holds throughout $0<S\le1/10$. Write $T=\sum\lambda_i\mu_j|D_{ij}|^2$. We need only consider $T<3S^2/4$. Then $\|U\|_F^2>4/3$ by (9), while $U_{11}^2\le D_{11}^2\le T<1/12$. Since each row and column of $U$ has squared norm at most one, $U_{12}^2,U_{21}^2>1/4$. Therefore, setting $k=\lambda_2\mu_2$,

$$
k\le(\lambda_1\mu_2)(\lambda_2\mu_1)
\le\frac{(\lambda_1\mu_2)^2+(\lambda_2\mu_1)^2}{2}\le2T.
$$

Put $x=D_{11}^2$, $z=D_{22}^2=kU_{22}^2$, $X=x+z$ and $Y=S-X$. We have $X\le3T<9S^2/4$, so $Y\ge31S/40$ and $k\le Y/5$. Each off-diagonal entry of $U$ has square at most $1-U_{22}^2$. Applying Cauchy as in (9) to those two entries gives

$$
T\ge x+\frac{Y^2}{2(1-U_{22}^2)}
\ge x+\frac{Y^2}{2}+\frac52Yz
\ge\frac{Y^2}{2}+\frac{X^2}{2}+2XY .
$$

Indeed $2Y+X/2\le\min(1,5Y/2)$. For real entries the last term in (8) is $(X-Y)^2/4$. Addition proves the claimed $3S^2/4$.

To attain the real local constant, take $a=c=1-t$, $0<t\le1$, and let $U_{11}=U_{22}=0,\ U_{12}=U_{21}=1$. Then $D_{12}=D_{21}=\sqrt{t(2-t)}$, and the other entries vanish. Formula (8) gives $\Delta_{2,2}=3S^2/4$ and $S\to0$ as $t\downarrow0$. Over the complex field choose $U_{21}=i$ instead. This leaves $S$ unchanged and cancels the permanent term identically, so $\Delta_{2,2}=S^2/2$ for arbitrarily small $S>0$.

The sharpness of the exponent for all real block sizes also follows from the examples in §4a.

### 4a. The exact complex exponent for all block sizes

We prove the upper bound on the vanishing exponent matching the lower bound from Theorem 1.4(a) of the [source preprint](https://airr.science/papers/ARR-2026-2QFNHA1BMR8MTBCX/versions/v1/ARR-2026-2QFNHA1BMR8MTBCX-v1.pdf). More precisely, put $m=\max(p,q)$, $r_0=\min(p,q)$, and denote the sum of singular values by $\|B\|_*$. Then

$$
\boxed{\displaystyle
\Delta_{p,q}\ge
\operatorname{per}A\,\operatorname{per}C\ r_0^{1-2m}(pq)^{-m}\|B\|_*^{2m}.}
\tag{10}
$$

Since $\|B\|_*\ge\|B\|_F$, this gives the same power of the Frobenius norm.

We start with a one-direction estimate related to Theorem 1.1 of that preprint. For a product $P$ of $j$ linear forms from unit vectors and any unit direction $v$, put $D_vP=\sum v_a\partial_a P$. If one of the factors takes a value of modulus $c$ on $v$, then

$$
\|D_vP\|^2\ge c^{2j}\|P\|^2\ge c^{2j}.
$$

The second inequality follows by adjoining unit factors using the Fischer identity in §3a. The identities hold over the complex field too, with multiplication by $x^*z$ adjoint to $D_x$. For the first, assume $c>0$. In unitary coordinates with $v$ first, write $P=\sum_{k=0}^j Z^kP_k$ and the chosen factor as $aZ+L$, where $|a|=c$ and $\|L\|^2=1-c^2$. Substituting its root and applying Cauchy gives

$$
\begin{aligned}
\|P_0\|
&\le\sum_{k=1}^j \sqrt{\frac{j!}{(j-k)!}}
\left(\frac{\sqrt{1-c^2}}c\right)^k\|P_k\|\\
&\le\sqrt{c^{-2j}-1}\left(\sum_{k=1}^j k!\|P_k\|^2\right)^{1/2}.
\end{aligned}
$$

The multiplication bound in the first line follows by rotating $L$ to a coordinate and comparing monomial factorials. The second uses the binomial theorem. Adding the positive-degree part to the squared estimate gives $\|P\|^2\le c^{-2j}\|D_v P\|^2$.

Suppose $p\le q$ by interchanging the blocks if needed. Let $X,Y$ have columns $x_i,y_j$. Take an orthonormal basis $u_a$ of the span of the $x_i$ diagonalizing the form $v\mapsto\|D_v F\|^2$, with $r\le p$ basis elements. Derivatives of $F$ in complementary directions vanish. In the convention of §1 we have

$$
K=\sum_{a=1}^r D_{u_a}F(z)\,D_{\bar u_a}G(w).
$$

The $F$ derivatives are mutually orthogonal. Consequently, applying the one-direction bound to a largest component in each block,

$$
\begin{aligned}
\Delta_{p,q}&\ge \sum_a \|D_{u_a}F\|^2\|D_{\bar u_a}G\|^2\\
&\ge\operatorname{per}A\,\operatorname{per}C\sum_a\left(\frac{\|X^*u_a\|}{\sqrt p}\right)^{2p}
\left(\frac{\|Y^*u_a\|}{\sqrt q}\right)^{2q}\\
&\ge\operatorname{per}A\,\operatorname{per}C\,(pq)^{-m}\sum_a(\|X^*u_a\|\|Y^*u_a\|)^{2m}.
\end{aligned}
$$

Both bases of the powers in the second line are at most one. Now $B=\sum_a(X^*u_a)(Y^*u_a)^*$, so the triangle inequality for the sum of singular values and the power mean inequality give (10).

For sharpness, the roots-of-unity construction in the source can be seen directly. Take $q=m$ and start with one vector $e_1$ against $q$ vectors $\sqrt{1-t^2}\,e_2+t\omega^j e_1$, $1\le j\le q$, for a primitive $q$th root of unity $\omega$. The product $G$ has only the two pure powers, so $\Delta_{1,q}=\|\partial_1G\|^2=q\,q!\,t^{2q}$ while $\|B\|_F=\sqrt q\,t$. Pad either block by mutually orthogonal unit vectors orthogonal to everything already present. This preserves the deficit and cross norm, proving optimality of $2m$ as $t\downarrow0$. Using just the case $q=2$ before padding proves optimality of four for all real sizes with $\max(p,q)\ge2$.

## 5. A two-index estimate for the Marcus deficit

For the remainder of the paper $H=(a_{ij})$ is any complex correlation matrix, $P=\operatorname{per}H$, $W=H-I$ and $S=\|W\|_F^2$. Put $r_i=\sum_{j\ne i}|a_{ij}|^2$, so $\sum_i r_i=S$. We minimize a function of the form

$$
\log P-f(S)
$$

over correlations of fixed order. A minimizer exists by compactness and $P\ge1$. Write $h=2f'(S)$, positive in both applications. Use normalized cofactors and deletion losses

$$
Q_{ij}=\frac{\operatorname{per}H[\widehat j,\widehat i]}P,\qquad
d_i=1-Q_{ii}\ge0,\qquad
m=m_{ij}=\frac{\operatorname{per}H[\widehat{ij},\widehat{ij}]}P
\quad(i\ne j).
$$

A hat means deletion, and an empty permanent is one. Principal permanents are at most $P$ by adjoining unit factors. At the minimizer

$$
Q-hW-\operatorname{diag}(1-h r_i)\succeq0 .
\tag{11}
$$

In fact add $\tau uu^*$ for any vector $u$ and $\tau\ge0$ and renormalize the diagonal to one. The velocity at zero is $uu^*-(DH+HD)/2$ with $D=\operatorname{diag}(|u_i|^2)$. The derivative of the objective pairs this velocity with $Q-hW$ by the trace product. Because $(HQ)_{ii}=1$ and $(HW)_{ii}=r_i$, nonnegativity of that derivative gives (11). This works at any rank.

Fix $i\ne j$, write $a=a_{ij}$ and $e=1-d_i-d_j-m$. We need two relations valid on all correlations,

$$
|Q_{ij}-ma|^2\le (d_i+e)(d_j+e),\qquad
e\le m|a|^2-2\operatorname{Re}(\bar a Q_{ij}).
$$

For completeness let $x,y$ be the two Gram vectors, $F$ the product of the remaining linear forms divided by $\sqrt P$, so $\|F\|^2=m$. Use $L_x=x^*z$, $D_x=\sum x_b\partial_b$. Commuting multiplication and differentiation as in [Note XXXIX, §1](pierce-large.md) gives

$$
\begin{aligned}
\|D_xF\|^2&=1-d_j-m=d_i+e,\\
\|D_yF\|^2&=d_j+e,\qquad
\langle D_xF,D_yF\rangle=Q_{ij}-ma,\\
1=\|L_xL_yF\|^2&=m(1+|a|^2)+\|D_xF\|^2+\|D_yF\|^2\\
&\quad+2\operatorname{Re}(\bar a(Q_{ij}-ma))+\|D_xD_yF\|^2 .
\end{aligned}
$$

Use Cauchy and discard the final squared norm. Now $(d_i+e)(d_j+e)=d_i d_j+(1-m)e$. Completing the square gives

$$
|Q_{ij}-(2m-1)a|^2+(1-m)(2m-1)|a|^2\le d_i d_j.
$$

When $m\ge1/2$ the two terms are squared moduli. By (11),

$$
|Q_{ij}-h a|\le\sqrt{(h r_i-d_i)(h r_j-d_j)} .
$$

The triangle inequality on two components, followed by Cauchy on the two square-root products, therefore gives

$$
\boxed{\quad A(m,h)|a_{ij}|^2\le h^2 r_i r_j,\qquad
A(m,h)=(2m-1-h)^2+(1-m)(2m-1).\quad}
\tag{12}
$$

Here $A(m,h)=(2m-1)(m-2h)+h^2$ is a scalar. To bound $m$ from below, isolate the two indices, setting all off-diagonal entries incident with either of them to zero. The new matrix is a correlation with permanent $mP$ and squared off-diagonal norm

$$
S'=S-2(r_i+r_j-|a_{ij}|^2).
$$

Minimality gives $\log m\ge f(S')-f(S)$.

## 6. An exponential bound

Take $f(S)=(\sqrt{1+S}-1)/4$, so $h=1/(4\sqrt{1+S})$. Put $y=\sqrt{S'}$. Each deleted unit vector has sum of squared inner products with the remaining vectors at most $1+y$, because the remaining Gram matrix has operator norm at most $1+y$. Hence $S\le y^2+4y+6$. The reverse triangle inequality on $(y+2,\sqrt3)$ and $(y,1)$ gives

$$
\sqrt{1+S}-\sqrt{1+S'}
\le \sqrt{8-2\sqrt3}<\frac{15}{7}.
$$

Consequently $m\ge e^{-15/28}>7/12$, using $\log(12/7)>2(5/19+(5/19)^3/3)>15/28$ by the logarithm series. For $7/12\le m\le3/4$ the concave quadratic $(1-m)(2m-1)$ is at least $5/72>1/16$. For $m\ge3/4$ we have $(2m-1-h)^2\ge1/16$. By (12), summation over ordered distinct pairs gives

$$
S/16\le h^2 S^2=\frac{S^2}{16(1+S)} .
$$

This forces $S=0$. The identity is therefore the unique minimizer, proving the exponential assertion with equality only there.

## 7. A dimension-independent linear coefficient

Take $f(S)=\log(1+S/9)$, so $h=2/(9+S)$. The [Grone–Pierce inequality](https://doi.org/10.1137/0609016) gives $P\ge1+S/n$, enough for $n\le9$. If a counterexample exists, choose the least order of failure and minimize as in §5. The minimum is negative. No row can be isolated, since deleting such a row and its column would preserve both $P$ and $S$. Thus $n\ge10$ and we can take $i$ with

$$
r=r_i=\min_j r_j>0.
$$

Fix any $j\ne i$ and put $z=r_j-|a_{ij}|^2$, $s=r+z$. We have

$$
S\ge9r+z,\qquad
S\ge2r+z^2+1\quad\text{if }z\ge1.
\tag{13}
$$

The first follows by reserving row $j$ and using minimality of $r$. For the second, after deleting $i$ the squared off-diagonal norm is $2z+S'$. The sum $z$ of squared correlations with the remaining vectors is at most $1+\sqrt{S'}$ by their Gram operator norm. Thus for $z\ge1$, $S'\ge(z-1)^2$.

Set $T=9+S$. We prove

$$
T-4s>0,\qquad
\Phi=(T-4s)(T-4-2s)+4-4(S-r)>0.
\tag{14}
$$

When $z\le1$, (13) gives $s\le(S+8)/9$. The two factors are at least $(49+5S)/9$ and $(29+7S)/9$. Their product exceeds $4S$, proving both claims.

When $z\ge1$, the derivative of $\Phi$ in $S$ at fixed $r,z$ is $10+2S-6(r+z)\ge11+5r+z^2-5z>0$ by adding the two bounds in (13). We may therefore substitute $S=\max(9r+z,2r+z^2+1)$ for a lower bound. In the range where the second expression is the maximum, the result is

$$
(10+z^2-4z-2r)(6+z^2-2z)-4(z^2+r),
$$

decreasing in $r$. In the other range the derivative after substitution is $56+70r-26z\ge66+10z^2-36z>0$. It suffices to evaluate at $r=(z^2-z+1)/7$, where the two bounds coincide. There, with $w=z-3$,

$$
\begin{aligned}
7\Phi&=5z^4-36z^3+118z^2-288z+404\\
&=w^2(5w^2+24w+30)+34w^2-12w+35>0 .
\end{aligned}
$$

Both quadratics are strictly positive. Since $T-4-2s\ge6+z^2-2z>0$ and $S-r>1$, this also gives the first assertion in (14).

Now $m\ge1-2s/T>1/2$ by the isolation comparison. The function $A(m,h)$ in (12) is increasing in $m\ge1/2$ since $4m-1-4h>0$. Hence

$$
T^2\big(A(m,h)-h^2(S-r)\big)
\ge(T-4s)(T-4-2s)+4-4(S-r)>0 .
$$

Inequality (12) gives $|a_{ij}|^2<r r_j/(S-r)$ for every $j\ne i$. Summing along row $i$ gives $r<r$, a contradiction.

This proves the preliminary coefficient $1/9$. The order-three simplex $Y_3$ has $S=3/2$ and permanent $3/2$, so a common linear coefficient cannot exceed $1/3$. The exponential estimate also gives $P\ge1+S/3$ for all sufficiently large $S$.

## Appendix. Improving the linear coefficient to one eighth

The preceding proof of $1/9$ used a common upper bound on the entries along a row. We now keep the different two-index coefficients for that row and prove

$$
\boxed{\displaystyle \operatorname{per}H\ge1+\frac S8.}
$$

Use the notation of §5 and take $f(S)=\log(1+S/8)$, so $h=2/(8+S)$. If the inequality fails, take the least order of failure and minimize as in §7. The Grone–Pierce bound gives $n\ge9$. The minimum is negative, and all rows have $r_i>0$. For $m\ge1/2$ the coefficient $A(m,h)$ in (12) is nondecreasing in $m$ because $4m-1-4h\ge0$.

### A.1. A row of minimum squared norm

Fix $i$ attaining $r=\min_i r_i>0$ and put

$$
x=S-2r,\qquad z_j=r_j-|a_{ij}|^2\quad(j\ne i).
$$

Here $x$ is the squared off-diagonal norm after deleting $i$. We have $x\ge7r$, $\sum_{j\ne i}r_j=x+r$ and $z_j\le r_j\le S-8r=x-6r$ because the other $n-1$ rows each have squared off-diagonal norm at least $r$. For every $j$ with $z_j\ge1$,

$$
x\ge 2z_j+(z_j-1)^2=z_j^2+1 .
\tag{A.1}
$$

Indeed after deleting $i$ put $j$ first and write the remaining correlation as $\left(\begin{smallmatrix}1&b^*\\ b&C\end{smallmatrix}\right)$, with $\|b\|^2=z_j$. Since $C\succeq bb^*$, the form of $C-I$ at $b/\|b\|$ is at least $z_j-1\ge0$. Thus $\|C-I\|_F^2\ge(z_j-1)^2$.

Isolating $i$ and $j$ keeps the other entries unchanged and produces permanent $mP$ and squared off-diagonal norm $x-2z_j$. Minimality of the objective gives $m\ge(8+x-2z_j)/(8+S)$. Define

$$
B(t)=(8+x-2r-4t)(4+x-2t)+4.
$$

Whenever the first factor $8+x-2r-4z_j$ is positive, the bound on $m$ exceeds $1/2$. By monotonicity of the coefficient in (12), direct substitution gives

$$
(8+S)^2A(m,h)\ge B(z_j).
$$

In all cases below the two factors in $B(z_j)-4$ are positive. Therefore summing (12) over the fixed row and dividing by $r$ gives

$$
1\le4\sum_{j\ne i}\frac{r_j}{B(z_j)}.
\tag{A.2}
$$

If every $z_j\le1$, then $r\le(S-z_j)/8$, so $r+z_j\le(S+7)/8$. The first and second factors in $B(z_j)-4$ are at least $4.5+S/2$ and $2.25+3S/4$, respectively. Their product exceeds $4S$, contradicting (A.2).

### A.2. Interpolation along the row

We may now assume $x\ge2$ by (A.1). Write

$$
y=\sqrt{x-1}\ge1,\qquad R=\frac{x-y}6,\qquad z=\min(y,x-6r).
$$

Thus $z_j\le z$ for every $j$ and $z>0$. For all $r\le x/7$ we have

$$
B(r)=(8+x-6r)(4+x-2r)+4\ge(8+x/7)(4+5x/7)+4>10x,
$$

the last difference being $36-26x/7+5x^2/49>0$. For fixed $x$, both factors of $B(z)-4$ are bounded below by their values at $r=R$. On the side $r\le R$ we have $z=y$, and the first factor decreases while the second is fixed. On the side $r\ge R$ we have $z=x-6r$, and the factors $8-3x+22r$ and $4-x+12r$ increase. Hence

$$
B(z)\ge \frac{2y^2-11y+26}{3}(y^2-2y+5)+4>\frac{20y}3.
\tag{A.3}
$$

Indeed $2y^2-11y+26>10$ and $y^2-2y+5\ge2y+1$. In particular both factors are positive throughout $[0,z]$, justifying (A.2).

If $z\le r$, both factors of $B$ remain positive through $r$ by $r\le x/7$, and $\sum r_j/B(z_j)\le(x+r)/B(r)<1/4$. Assume $z>r$ from now on. On $[0,z]$, the function $1/B$ is increasing and convex. In fact $B''=16$ and $(B')^2\ge32(B-4)$ by AM–GM on the two terms in $-B'$. Thus $2(B')^2-BB''\ge48 B-256>0$ by (A.3).

Write $r_j=r+(r_j-r)$. In the part weighted by $r$, interpolate $1/B$ by its chord on $[r,z]$ when $z_j>r$, and use $1/B(r)$ otherwise. In the second part use $1/B(z)$. Since $(z_j-r)_+\le r_j-r$ and $\sum_{j\ne i}(r_j-r)=S-nr\le x-7r$, this gives

$$
\begin{aligned}
\sum_{j\ne i}\frac{r_j}{B(z_j)}
&\le \frac{x+r}{B(r)}+
(x-7r)\frac{z}{z-r}\left(\frac1{B(z)}-\frac1{B(r)}\right).
\end{aligned}
\tag{A.4}
$$

If $r\ge R$, then $z=x-6r$ so $x-7r=z-r$. The right side of (A.4) becomes $7r/B(r)+z/B(z)<1/10+3/20=1/4$ by $7r\le x$ and $z\le y$. This contradicts (A.2).

### A.3. The remaining scalar estimate

Assume $0<r<R$ and $z=y>r$. For fixed $y$ put

$$
N=2y^4-15y^3+44y^2-105y+128 .
$$

Then $B(y)-4(x+r)$ decreases with $r$ and takes the value $N/3$ at $r=R$. If $y\ge6$, then $N=y^2(2y^2-15y+25)+19y^2-105y+128>0$, which contradicts (A.2) directly since $B(z_j)\ge B(y)$.

It remains to treat $1\le y\le6$, so $7y-x>0$. Using $B(r)-B(y)=(y-r)(32+6x-12r-8y)$, rewrite the right side of (A.4) as

$$
\frac{x+r}{B(y)}
-\frac{r(8y-x-r)(32+6x-12r-8y)}{B(y)B(r)}.
$$

Here $8y-x-r\ge7(7y-x)/6$. We also have

$$
\begin{aligned}
B(r)&=(x+6)^2-(40+8x-12r)r\le(x+6)^2-4(x+6)r,\\
32+6x-8y&\ge4(x+6),\\
\frac{32+6x-12r-8y}{B(r)}&\ge\frac4{x+6}.
\end{aligned}
$$

The first two bounds use $r\le x/7$ and $x=y^2+1$ respectively. Together they give the third after multiplication by $B(r)>0$. To make (A.4) strictly smaller than $1/4$, it now suffices that

$$
B(y)-4(x+r)+\frac{56}3\,r\frac{7y-x}{x+6}>0.
\tag{A.5}
$$

This is affine in $r$ with $y$ fixed. At $r=0$ the expression is $v^4+2v^3+6v^2-6v+9$ for $v=y-2$, positive since it equals $v^2(v+1)^2+5v^2-6v+9$. At $r=R$, multiplying by $9(x+6)$ and putting $w=y-3$ gives

$$
\begin{aligned}
&3(y^2+7)N+28(y^2-y+1)(7y-y^2-1)\\
&=6w^6+63w^5+281w^4+536w^3+426w^2-316w+524 .
\end{aligned}
$$

For $w\ge0$ this is positive by $426w^2-316w+524>0$. For $-2\le w\le0$, use $6w^2+63w+281\ge179$ and $179w^2+536w+426>0$. This proves (A.5), the last contradiction to (A.2), and the claim.
