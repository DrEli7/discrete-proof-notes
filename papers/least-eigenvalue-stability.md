# XLII. Uniform stability of the permanent at a prescribed least eigenvalue

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md) · AI-assisted research draft

For complex correlations, the singular minimum in [Pierce's question](https://doi.org/10.1137/0614006) corresponds to least eigenvalue zero. Here we quantify two comparisons over the full interval of least eigenvalues.

* **Changing order.** The optimal order-independent lower envelope is stable. We characterize all sequences approaching it and find the sharp first-order range of the normalized deficit.
* **Fixed order.** Write $Y_n=(nI-J)/(n-1)$ with $J$ the all-ones matrix. In all sufficiently large orders, simultaneously at every prescribed least eigenvalue $1-t$, the only minimizers are diagonal unitary conjugates of $I+t(Y_n-I)$. We also obtain this conclusion for every order when $t$ is sufficiently small. Neither threshold is made explicit.
* **Singular case.** In every order the deficit above $\operatorname{per}Y_n$ controls the full excess of $\operatorname{tr}(A^2)$ over $n^2/(n-1)$ with one absolute positive coefficient.

We use [Note XXXIX, Theorem B and the two-index identities](pierce-large.md). Theorem B states that the envelope $L(t)$ below is a lower bound, strict for $t>0$ in every finite order. The growth estimate in [Note XLI, §6](lieb-marcus.md) handles unbounded squared norm. Only the final singular comparison invokes the all-order [Note XL](pierce.md) and the fixed-order local result in [Note XXXIX, §§6–7](pierce-large.md).

## 1. Statements

For a complex Hermitian correlation matrix $A$ of order $n\ge2$ put

$$
t=1-\lambda_{\min}(A),\qquad
L(t)=\frac{e^t}{1+t},\qquad
S=\|A-I\|_F^2,\qquad \Delta=S-t^2.
$$

Then $0\le t\le1$ and $\Delta\ge0$. For every sequence of such matrices, of arbitrary orders and with $t$ allowed to vary,

$$
\operatorname{per}A-L(t)\longrightarrow0
\quad\Longleftrightarrow\quad \Delta\longrightarrow0 .
\tag{1}
$$

More precisely, let $u$ be any unit eigenvector for $1-t$. Uniformly as $\Delta\to0$,

$$
\boxed{\quad
\frac{\operatorname{per}A}{L(t)}-1
=\frac{\Delta}{2}-\frac{t^4}{(1+t)^2}\sum_i |u_i|^4
+O(\Delta^{3/2}).\quad}
\tag{2}
$$

There is an absolute $c>0$ such that

$$
\operatorname{per}A\ge L(t)(1+c\Delta)
\tag{3}
$$

for every correlation matrix. We do not obtain an explicit value of $c$. In the singular case $t=1$ we have $\Delta=\operatorname{tr}(A^2)-n^2/(n-1)+1/(n-1)$. Thus for singular correlations with $n\to\infty$, permanent tending to $e/2$ is equivalent to trace excess over $n^2/(n-1)$ tending to zero.

## 2. A consequence of the two-index inequality

Let $p=\operatorname{per}A$ and let $Q_{ij}=\operatorname{per}A[\widehat j,\widehat i]/p$. Put $d_i=1-Q_{ii}\ge0$ and $D=\sum_i d_i$. For $i\ne j$ let $m_{ij}=\operatorname{per}A[\widehat{ij},\widehat{ij}]/p$ and $e_{ij}=1-d_i-d_j-m_{ij}$. By the one-factor product bound and the two-index identities in Note XXXIX,

$$
\begin{gathered}
m_{ij}\ge 1/p,\qquad 0\le d_i\le1,\qquad
D=\operatorname{tr}((A-I)Q)=\sum_{i\ne j}\operatorname{Re}(\bar a_{ij}Q_{ij}),\\
|Q_{ij}-m_{ij}a_{ij}|^2
\le(d_i+e_{ij})(d_j+e_{ij}),\qquad
d_i+e_{ij},d_j+e_{ij}\ge0,\\
(2m_{ij}-1)e_{ij}\le d_i d_j-|Q_{ij}|^2 .
\end{gathered}
\tag{4}
$$

Suppose $p\le 3/2$. Then $(e_{ij})_+\le3d_i d_j$, where $r_+=\max(0,r)$. It follows that

$$
|Q_{ij}-m_{ij}a_{ij}|\le4\sqrt{d_i d_j},
\qquad D\ge\tfrac23 S-4D\sqrt S.
\tag{5}
$$

The last step uses Cauchy on ordered off-diagonal pairs. In particular bounded $D$ forces bounded $S$. Moreover, on any sequence with $D=O(1)$ and $\max_i d_i\to0$, we have $m_{ij}\ge1-o(1)$ uniformly and $|Q_{ij}-m_{ij}a_{ij}|\le(1+o(1))\sqrt{d_i d_j}$. Thus

$$
\frac{S}{1+\sqrt S}\le D+o(1).
\tag{6}
$$

## 3. Perturbing a near-minimizing sequence

We prove the forward implication of (1). Pass to subsequences with $t\to t_*\in[0,1]$. Suppose first $t_*=0$. Then $p\to1$. Write $p(s)=\operatorname{per}(I+s(A-I))$. By expansion in identity slots $1\le p(s)\le p(1)$ for $0\le s\le1$. The mean value theorem on $[1/2,1]$ gives some $s$ there with $s(\log p(s))'=o(1)$, which is $D$ at this new correlation by (4). Equation (5) gives $s^2S=o(1)$, proving the assertion in this case.

For $t_*>0$ let the original matrices be $A^{(0)}=I+t_0(B^{(0)}-I)$ with $t_0\to t_*$ and $B^{(0)}=(V^{(0)})^* V^{(0)}$ singular, where $V^{(0)}$ is an $(n-1)$ by $n$ matrix of unit columns. For any such $V$ and $0\le t\le1$ consider

$$
\mathcal G(t,V)=\log\operatorname{per}\bigl(I+t(V^*V-I)\bigr)-\log L(t)\ge0.
$$

The inequality is Theorem B, since $V^*V$ is always singular. Let $\gamma=\mathcal G(t_0,V^{(0)})\to0$. It is strictly positive for all sufficiently late terms by strictness in Theorem B. Minimize on this compact product of an interval and unit spheres the function

$$
\mathcal G(t,V)+\sqrt\gamma\,\bigl(|t-t_0|+\|V-V^{(0)}\|_F\bigr).
$$

At a minimizer the distance in parentheses is at most $\sqrt\gamma$ and $\mathcal G(t,V)\le\gamma$. Write $B=V^*V$ and $A=I+t(B-I)$ for the perturbed matrices henceforth. In particular $t\to t_*>0$ and $p\le3/2$ eventually. We will transfer the result to the original matrices at the end.

Varying $t$ to the left gives $\partial_t\mathcal G\le\sqrt\gamma$, also at $t=1$. In directions tangent to the unit spheres the absolute directional derivative of $\mathcal G$ is at most $\sqrt\gamma$ times the Frobenius norm of the tangent vector. Both follow by using minimality and the Lipschitz bound for the penalty, even at its nondifferentiable points. Since $\partial_t\log p=D/t$,

$$
D\le\frac{t^2}{1+t}+o(1).
\tag{7}
$$

Thus $S=O(1)$ by (5) and $\|A\|_{\rm op}=O(1)$. For the Gram variation the real Frobenius gradient of $\log p$ in $V$ is $2tVQ$. To project the $i$th column onto its tangent space, the real multiple of $v_i$ to subtract from $(VQ)_i$ is

$$
\operatorname{Re}(BQ)_{ii}
=1+\frac{1-t}{t}d_i
$$

because $(AQ)_{ii}=1$. Consequently

$$
\left\|V\left(Q-I-\frac{1-t}{t}\operatorname{diag}(d_i)\right)\right\|_F=o(1).
\tag{8}
$$

If $\max d_i\to0$, equations (6) and (7), together with $S\ge t^2$ and strict increase of $s/(1+\sqrt s)$ on $s\ge0$, give $\Delta\to0$. It remains to rule out a subsequence with $\max d_i$ bounded away from zero.

## 4. Ruling out a large deletion loss

Suppose $\max d_i$ is bounded away from zero. Orders bounded along a subsequence are excluded by compactness and strictness in Theorem B. The second eigenvalue of $B$ in increasing order must stay bounded away from zero. Otherwise pass to a subsequence where it tends to zero. By eigenvalue interlacing the least eigenvalue of every codimension-one principal submatrix of $A$ then lies in $[1-t,1-t+o(1)]$. Theorem B bounds each of their permanents below by $L(t)-o(1)$ uniformly. Since $p=L(t)+o(1)$, this contradicts $\max d_i$ bounded away from zero.

Let $u$ be the unit kernel vector of $B$, $x_i=|u_i|^2$. For the Hermitian matrix

$$
K=Q-I-\frac{1-t}{t}\operatorname{diag}(d_i)
$$

the spectral gap and (8) give $\|(I-uu^*)K\|_F=o(1)$. By taking adjoints and compressing into the kernel we obtain

$$
K=-\rho uu^*+E,\qquad \rho\in\mathbb R,\qquad\|E\|_F=o(1).
$$

In particular $Q_{ij}=-\rho u_i\bar u_j+E_{ij}$ off the diagonal. Equation (4) gives directly

$$
D=\rho t+O(\sqrt S\,\|E\|_F)=\rho t+o(1).
$$

Hence $\rho$ is bounded, and along a further subsequence $\rho\to\rho_*\in[0,t_* /(1+t_*)]$ by (7). Even the diagonal errors are summable. The diagonal of $(A-I)Q$ is $d_i$, so

$$
\sum_i|d_i-\rho t x_i|
\le\sum_i|((A-I)E)_{ii}|\le\sqrt S\,\|E\|_F=o(1).
\tag{9}
$$

Thus $\rho_*>0$ and, relabeling to put a maximal $x_i$ first, $x_1\to M>0$ along a subsequence. We have $M<1$ since the first row of $(A-I)u=-tu$ gives $t\sqrt{x_1}\le\sqrt S\sqrt{1-x_1}$.

To use (4) without a dimension-dependent error, note that $(d_i d_j)_{i\ne j}$ differs from $(\rho^2t^2 x_i x_j)_{i\ne j}$ by $o(1)$ in the sum of absolute entries by (9). Likewise $(|Q_{ij}|^2)_{i\ne j}$ differs from $(\rho^2 x_i x_j)_{i\ne j}$ by $o(1)$ in that same norm by Cauchy and the Frobenius error bound on $E$. Since $t\le1$, this proves

$$
\sum_{i\ne j}(e_{ij})_+=o(1).
\tag{10}
$$

Set $b_{ij}=(e_{ij})_+$ and $U_{ij}=\sqrt{(d_i+b_{ij})(d_j+b_{ij})}$. Its square differs from $d_i d_j$ by $b_{ij}(d_i+d_j)+b_{ij}^2$, whose sum is $o(1)$. Thus by $|\sqrt a-\sqrt b|^2\le|a-b|$ for nonnegative $a,b$,

$$
\left\|(U_{ij}-\rho t\sqrt{x_i x_j})_{i\ne j}\right\|_F=o(1).
$$

Here $\rho>0$ eventually. Since $m_{ij}\ge1-\rho t(x_i+x_j)-o(1)$ uniformly and $m_{ij}\ge2/3$, (4) implies

$$
|a_{ij}|\le
\frac{\rho(1+t)\sqrt{x_i x_j}}{1-\rho t(x_i+x_j)}+R_{ij},
\qquad R_{ij}\ge0,\quad\sum_{i\ne j}R_{ij}^2=o(1).
\tag{11}
$$

Indeed $\rho t\le1/2+o(1)$, so these denominators are uniformly bounded below. The $o(1)$ denominator correction is multiplied by a matrix of bounded Frobenius norm.

Apply (11) to the first row of the eigenvector equation and use Cauchy on its error. Since $x_1\to M>0$,

$$
t\le\rho(1+t)\sum_{j\ne1}\frac{x_j}{1-\rho t(x_1+x_j)}+o(1)
\le\rho(1+t)\frac{1-x_1}{1-2\rho t x_1}+o(1).
\tag{12}
$$

The last denominator stays positive because $M<1$. The limiting right side is at most $t_*$ by $\rho_*\le t_* /(1+t_*)$ and $2\rho_*t_*\le1$. Equality with $M>0$ forces $t_*=1$ and $\rho_*=1/2$. Moreover the loss between the sums in (12) tends to zero, forcing

$$
\sum_j x_j(x_1-x_j)\longrightarrow0.
$$

To see this subtract the two reciprocals term by term. Their difference is $\rho t(x_1-x_j)$ divided by the product of the two denominators, both at most one.

The set $F=\{j:x_j\ge x_1/2\}$ has bounded cardinality and its complement has total $x$-mass $o(1)$. Thus $\|u_{F^c}\|=o(1)$. By the bounded norm of $A$, the least eigenvalue of $A[F]$ differs from $1-t$ by $o(1)$, by evaluating the Rayleigh quotient on the restricted vector. Pass to a subsequence with fixed cardinality, permute labels and take a matrix limit. This is a finite singular correlation matrix whose permanent is at most $e/2$ by the principal product bound. It contradicts strictness in Theorem B. This rules out large deletion losses.

For the transfer back to the original matrices, $S=O(1)$ and $t\to t_*>0$ give $\|V\|_{\rm op}=O(1)$ and $\|V^*V-I\|_F=O(1)$. Since $\|V-V^{(0)}\|_F=o(1)$, also $\|V^{(0)}\|_{\rm op}=O(1)$ and $\|V^*V-(V^{(0)})^*V^{(0)}\|_F=o(1)$. It follows that $\|A-A^{(0)}\|_F=o(1)$. This proves the forward direction of (1).

## 5. Uniform expansion at small excess

After diagonal phases we may assume $u_i\ge0$. Set

$$
w=\sqrt t\,u,\quad y_i=w_i^2,\quad D_y=\operatorname{diag}(y_i),
\quad b=\sum_i y_i^2,\quad m=\max_i y_i,\qquad
A=I+D_y-ww^*+R.
$$

The eigenvector equation gives $Rw=-D_yw$. We have $R=R^*$ with zero diagonal and

$$
\Delta=\|A-I+ww^*\|_F^2=b+r^2,\qquad r=\|R\|_F,\quad
m\le\sqrt\Delta,\quad \sum_i y_i^3\le mb.
\tag{13}
$$

For $\Delta=0$ we have $A=I$. Assume $\Delta$ is sufficiently small, and for $s\ge0$ let $h=1-s$ and

$$
P_T(s)=\prod_{i\notin T}(1+hy_i),\qquad P=P_\varnothing .
$$

In the permanent expansion the chosen $R$-edges form a vertex-disjoint collection of directed simple paths of positive length and directed cycles of length at least two. If $T$ is their combined vertex set, take the product of their edge weights, a factor $-s w_i w_j$ for each path with endpoints $i,j$, and $P_T(s)$. Integrate against $e^{-s}\,ds$ on $[0,\infty)$ and sum over collections. Indeed the slots outside the collection can choose diagonal terms $1+y_i$ or take part in the rank-one matching, giving $1+y_i-sy_i$. Each path leaves a row and a column for that matching. The number of bijections among the remaining rows and columns is the factorial furnished by the exponential moment.

Write $M_0(s)=e^{1+s/2}$. The absolute product over any subset is at most $M_0(s)$ by $\sum_i y_i=t\le1$ and $|1-z|\le e^{z/2}$ for $z\ge0$. The same bound holds for products mixing disjoint factors $1+hy_i$ and $e^{hy_i}$. For $|T|\le4$ the following estimates have absolute implicit constants.

$$
\begin{aligned}
P_T(s)&=e^{th}+O\bigl((1+s)^2\sqrt\Delta\,M_0(s)\bigr),\\
P(s)&=e^{th}(1-h^2 b/2)+O\bigl((1+s)^4\Delta^{3/2}M_0(s)\bigr),\\
P_{\{i,j\}}(s)&=e^{th}(1-h(y_i+y_j))+O\bigl((1+s)^4\Delta M_0(s)\bigr).
\end{aligned}
\tag{14}
$$

For the first estimate replace the factors by exponentials one by one, at cost $O(h^2 b M_0)$ in total, and restore the omitted exponents at cost $O(|h|m M_0)$. For the second, in each single replacement use $1+hy_i-e^{hy_i}=-h^2 y_i^2/2+O(|h|^3y_i^3e^{\max(0,hy_i)})$. In the quadratic term replace the other factors by exponentials and restore the missing exponent at a cost bounded overall by $O((|h|^4 b^2+|h|^3mb)M_0)$. For the third, replace the factors outside the pair at cost $O(h^2bM_0)$ and Taylor expand $e^{h(t-y_i-y_j)}$ about the total exponent $ht$, with remainder $O(h^2m^2M_0)$.

The sum of terms with at least three $R$-edges is $O(r^3)$. For $r>0$ use the symmetric nonnegative matrix $M=(|R_{ij}|/r)$ with Frobenius norm one and attach a weight $\lambda$ to each edge. Dropping disjointness, the path sums of degree $k$ are bounded by $s\lambda^k w^\top M^k w\le s\lambda^k$. The cycle sums of degree $k\ge2$ are bounded by $\lambda^k\operatorname{tr}(M^k)/k\le\lambda^k/k$. The absolute sum over collections is majorized by

$$
M_0(s)\exp\left(\frac{s\lambda}{1-\lambda}+\sum_{k\ge2}\frac{\lambda^k}{k}\right).
$$

The exponential counts collections in all orders with the factorial denominator. At $\lambda=1/8$ this is integrable against $e^{-s}\,ds$. Returning to $r\le1/8$ multiplies the part of degree at least three by at most $(8r)^3$. For $r=0$ the estimate is immediate.

For the terms of degrees zero through two put $L=L(t)$. All errors below are $O(\Delta^{3/2})$ in the integrated sums, since every fixed power of $1+s$ is integrable against $e^{-s}M_0(s)\,ds$.

* **No edges.** From (14), the integral of $P$ is

$$
L\left(1-\frac{b(1+t^2)}{2(1+t)^2}\right)+O(\Delta^{3/2}).
$$

Indeed under the tilted probability law with density $(1+t)e^{-(1+t)s}$, the second moment of $1-s$ equals $(1+t^2)/(1+t)^2$.

* **One edge.** Insert the last line of (14) into $-s\sum_{i\ne j}R_{ij}w_iw_j P_{\{i,j\}}$. The constant sum is $w^*Rw=-b$ and the sum weighted by $y_i+y_j$ is $-2\sum_i y_i^3$ by $Rw=-D_y w$. The absolute weight sum without $P_{\{i,j\}}$ or $s$ is bounded by $rt$ by Cauchy. The result is $Lb/(1+t)+O(\Delta^{3/2})$.
* **Two edges.** Replace $P_T$ by $e^{th}$ by the first line of (14), with integrated cost $O(r^2\sqrt\Delta)$ using the absolute degree-two bounds above. The two-cycles contribute $Lr^2/2$. In the two-step path sum the unrestricted endpoint expression is $w^*R^2w=\sum_i y_i^3$. The forbidden returns contribute at most $mr^2$. The sum for two disjoint individual edges starts with $(w^*Rw)^2=b^2$ before disjointness and division by two. Each type of shared endpoint has absolute contribution bounded by $\sum_i y_i(\sum_j |R_{ij}|w_j)^2\le mtr^2$. Thus only the two-cycle term contributes at the displayed order.

Adding yields

$$
\frac{\operatorname{per}A}{L(t)}-1
=\frac{r^2}2+b\left(\frac1{1+t}-\frac{1+t^2}{2(1+t)^2}\right)
+O(\Delta^{3/2})
=\frac\Delta2-\frac{t^2 b}{(1+t)^2}+O(\Delta^{3/2}).
$$

This proves (2) and the reverse implication of (1).

## 6. Consequences

The coefficient multiplying $b$ in the last line before substitution of $\Delta$ lies between $1/4$ and $1/2$. Thus the normalized deficit divided by $\Delta$ is at least $1/4-o(1)$ and at most $1/2+o(1)$ for small positive $\Delta$. At any fixed $0<t\le1$ both refined slopes $1/2-t^2/(1+t)^2$ and $1/2$ are attained in the limit. For the smaller take $I+t(Y_n-I)$, with $\Delta=t^2/(n-1)$ and $b=t^2/n$. For the larger perturb that matrix by $n^{-1/4}$ times an alternating-sign four-cycle padded by zeros. This real symmetric perturbation has zero diagonal and annihilates the uniform vector. The gap above the prescribed eigenvalue is at least $t$, so it remains a correlation with the same least eigenvalue for all large $n$. Its added squared norm is of order $n^{-1/2}$, with zero cross term against $Y_n-I$. Hence $b=o(\Delta)$.

For (3), suppose the normalized deficit divided by $\Delta>0$ could tend to zero. On a bounded sequence of $\Delta$ this would force the deficit to vanish, then $\Delta\to0$ by (1), contradicting (2). Along any subsequence with $\Delta\to\infty$, Note XLI, §6 gives $\log\operatorname{per} A\ge(\sqrt{1+S}-1)/4$. Since $L(t)\le e/2$, the ratio then tends to infinity. This proves the absolute linear lower bound.

## 7. Stronger finite-order comparison, uniform even as the prescribed gap tends to zero

We now use the exact comparison in the given order. Write

$$
d=\frac{t}{n-1},\qquad
C_n(t)=\operatorname{per}(I+t(Y_n-I)),\qquad
\epsilon=S-\frac{nt^2}{n-1}.
$$

For every order $n\ge3$, uniformly as $d+\sqrt\epsilon\to0$, we have

$$
\boxed{\quad
\frac{\operatorname{per}A-C_n(t)}{L(t)}
=\frac{\epsilon}{2}
-\frac{t^2}{(1+t)^2}\sum_i \big(nd|u_i|^2-d\big)^2
+O\big((d+\sqrt\epsilon)\epsilon\big).\quad}
\tag{15}
$$

The order restriction is harmless. In order two there is only a single unitary diagonal orbit for each $t$. Formula (15) yields absolute constants $c_0>0$ and $d_0>0$ with

$$
\operatorname{per}A\ge C_n(t)+c_0 L(t)\epsilon
\qquad\text{whenever }\frac{t}{n-1}\le d_0 .
\tag{16}
$$

In particular there is one threshold order above which every prescribed least eigenvalue has the simplex as the unique minimizing orbit. Also there is one interval $0\le t\le t_0$ on which the result holds in every order.

Take phases so that $u_i\ge0$ and set

$$
A_*=(1+d)I-nd\,uu^*,\quad H=A-A_*,\quad z_i=H_{ii}=nd|u_i|^2-d,\quad
Z=\operatorname{diag}(z_i),\quad w=\sqrt{nd}\,u,\quad R=H-Z .
$$

Here $Hu=0$, $\operatorname{tr}H=0$, and $A_*-I$ is orthogonal to $H$ in the Frobenius inner product. Consequently

$$
\epsilon=\|H\|_F^2=\sum_i z_i^2+\|R\|_F^2,\qquad
Rw=-Zw,\qquad y_i=w_i^2=d+z_i\ge0,\quad
\max_i y_i\le d+\sqrt\epsilon .
\tag{17}
$$

If $\epsilon=0$ and $t>0$ then $|u_i|^2=1/n$ for every $i$, giving exactly a simplex after the phase choice. For $t=0$ the only correlation is the identity.

Use the path and cycle expansion of §5 for $A=I+\operatorname{diag}(y_i)-ww^*+R$. Put $r=\|R\|_F$, $b=\sum_i z_i^2$, $v=1+hd$, $h=1-s$. We can assume $d\le1/5$ and $r\le1/8$, so $\sum_i y_i=nd=t+d\le6/5$. All product estimates below use $M_1(s)=\exp(6/5+3s/5)$ in place of $M_0(s)$. The path bound now has the factor $6/5$ in front of $s\lambda/(1-\lambda)$, still integrable against $e^{-s}M_1(s)\,ds$ at $\lambda=1/8$. Hence the terms with three or more edges still give $O(r^3)$.

For the product estimates define, for $0\le a\le1$,

$$
P_T(a)=\prod_{i\notin T}(v+a h z_i).
$$

Each $d+a z_i$ is nonnegative and their sum is $nd$. Thus $|P_T(a)|\le M_1(s)$. To avoid ever estimating $\sum|z_i|$ by a dimension-dependent bound, symmetrize the derivative. With $N=n-|T|>0$,

$$
\begin{aligned}
\frac{d}{da}P_T(a)
={}&-\frac{h}{N}\left(\sum_{i\in T} z_i\right)
\sum_{j\notin T}P_{T\cup\{j\}}(a)\\
&-\frac{a h^2}{N}\sum_{\substack{i<j\\i,j\notin T}}
(z_i-z_j)^2P_{T\cup\{i,j\}}(a).
\end{aligned}
\tag{18}
$$

Indeed in $h\sum_{i\notin T}z_iP_{T\cup\{i\}}(a)$ subtract and add the mean product with one additional omitted index. Pairing the residual terms uses $P_{T\cup\{i\}}-P_{T\cup\{j\}}=ah(z_j-z_i)P_{T\cup\{i,j\}}$. The sum of squared differences divided by $N$ is at most $b$, and equals $b$ for $T=\varnothing$.

For $|T|\le4$ the derivative is bounded in absolute value by $(2|h|\sqrt b+h^2 b)M_1(s)$, also trivially for $N=0$. Replace products on the right in (18) by their values at $a=0$ using this bound. Writing $P_T=P_T(1)$ gives

$$
\begin{aligned}
P_T&=v^{n-|T|}+O((1+s)^2\sqrt b\,M_1(s)),\\
P_\varnothing&=v^n-\tfrac12h^2 b\,v^{n-2}
+O((1+s)^4 b^{3/2}M_1(s)),\\
P_{\{i,j\}}&=v^{n-2}-h(z_i+z_j)v^{n-3}
+O((1+s)^3 b M_1(s)).
\end{aligned}
\tag{19}
$$

For the last estimate the second sum in (18) is put entirely into the error. For the middle one its coefficient is exactly $-ah^2 b$ before integration. The first estimate is used only for $|T|\le4$ and $|T|\le n$.

The integral of $v^n$ against $e^{-s}$ is $C_n(t)$ by rank-one expansion. The leading correction from the one-edge term is $s b\,v^{n-2}$ since $w^*Rw=-\sum_i z_i(d+z_i)=-b$. The sum weighted by $z_i+z_j$ equals $-2\sum_i z_i^2 y_i$, of magnitude at most $2(d+\sqrt\epsilon)b$. Thus the error here after integration is $O((d+\sqrt\epsilon)\epsilon)$ by (19) and $\sum_{ij}|R_{ij}|w_iw_j\le (6/5)r$.

The two-cycles contribute $r^2v^{n-2}/2$ up to an integrated error $O(r^2\sqrt b)$. For two-step paths and two disjoint edges, the leading factors after using the first line of (19) are respectively $v^{n-3}$ and $v^{n-4}$, the latter only if $n\ge4$. Their integrated contributions are $O((d+\sqrt\epsilon)\epsilon)$ by the calculation of §5, using

$$
w^*R^2w=\sum_i z_i^2 y_i\le(d+\sqrt\epsilon)b,\qquad
\max_i y_i\le d+\sqrt\epsilon,\qquad w^*Rw=-b .
$$

We conclude that

$$
\operatorname{per}A-C_n(t)
=\int_0^\infty e^{-s}v^{n-2}
\left(\frac{r^2}{2}+b\left(s-\frac{(1-s)^2}{2}\right)\right)\,ds
+O((d+\sqrt\epsilon)\epsilon).
\tag{20}
$$

Replacing $v^{n-2}$ by $e^{th}$ costs $O(d\epsilon)$ after integration. Indeed replacing each factor by $e^{hd}$ costs $O(h^2nd^2 M_1(s))$ in total, and $(n-2)d=t-d$. The same exponential moments as in §5 prove (15).

The estimates are sharp for fixed $t>0$ as $n\to\infty$ and $\epsilon\downarrow0$. The smaller limiting ratio in (15), $1/2-t^2/(1+t)^2$, is realized by $[I+t(Y_{n-1}-I)]\oplus[1]$, where $\epsilon=t^2/((n-1)(n-2))$ and $b/\epsilon=n(n-2)/(n-1)^2$. The upper ratio $1/2$ is attained in the limit by the four-cycle perturbation in §6.

In fact the full interval of slopes is realized. Fix $0<a<1$ and start with the smaller-slope example above. Add an alternating-sign four-cycle on the first four vertices, of edge magnitude $\sqrt{\epsilon_0(1-a)/(8a)}$, where $\epsilon_0=t^2/((n-1)(n-2))$ is the original excess. The cycle annihilates the chosen eigenvector, which is uniform on the first $n-1$ coordinates and zero at the last. Its Frobenius inner product with the original off-diagonal matrix is zero. The other eigenvalues are separated from the prescribed one by at least $t$ before this vanishing perturbation. Thus the excess becomes $\epsilon_0/a$, and $b/\epsilon\to a$. For (2) the same construction starts with the full simplex interpolation and uses $\Delta_0=t^2/(n-1)$ in place of $\epsilon_0$.

Finally $C_n(t)-L(t)=O(d)$ uniformly as $d\to0$ by the same telescoping estimate now applied to $v^n$. If (16) failed for every pair of positive constants, take a sequence with $d\to0$, $\epsilon>0$ and the quotient $(\operatorname{per}A-C_n(t))/(L(t)\epsilon)$ bounded above by numbers tending to zero. By (3) and $\Delta=\epsilon+td$ this forces $\epsilon\to0$. But (15) bounds the same quotient below by $1/4-o(1)$, a contradiction.

## 8. Global stability in the singular problem

There is an absolute constant $c_1>0$ such that, for every singular correlation of order $n\ge2$,

$$
\boxed{\quad
\operatorname{per}A-\operatorname{per}Y_n
\ \ge\ c_1\left(\operatorname{tr} A^2-\frac{n^2}{n-1}\right).\quad}
$$

For $t=1$ the right side is $c_1\epsilon$. Formula (16) proves the assertion in all sufficiently large orders. In each remaining order, [Note XL](pierce.md) gives the inequality without the remainder and characterizes its equality orbit. The trace excess vanishes on precisely this orbit by (17), or directly by Cauchy on the nonzero eigenvalues and the diagonal constraint. The local lower bound in [Note XXXIX, (7.2)](pierce-large.md) applies for all sufficiently small $\epsilon$. Outside this neighborhood, compactness and strictness give a positive minimum of the ratio. Taking the smallest of finitely many positive constants completes the argument. In order two the excess vanishes identically.

Combining (15) with $L(1)=e/2$ also recovers the sharp asymptotic slopes $e/8$ and $e/4$ for the singular deficit divided by $\epsilon$. For a positive prescribed least eigenvalue the comparison in (16) still leaves open here those intermediate parameter values and small orders outside its range.
