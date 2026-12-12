# XXXI. Which cyclic comparison probabilities are possible?

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. The problem and results

Take $n\ge3$ independent real random variables $X_1,\ldots,X_n$ without pairwise ties, with $X_{n+1}=X_1$. Call $x\in[0,1]^n$ **cyclic** if the variables can be chosen so that

$$
\Pr(X_i<X_{i+1})=x_i\qquad(1\le i\le n).
$$

Write $p_n$ for the volume of the cyclic region, and $p_n^*$ for the volume of its part with every coordinate greater than $1/2$. These are the probabilities for a uniformly sampled list of targets, with no distribution on the possible dice or random variables themselves.

[Vuksanovic and Hildebrand, Theorem 2](https://arxiv.org/pdf/2012.05198#page=4) show that $2\cdot 4^{-n}\le 1-p_n\le 3(2/\pi)^n$ for $n\ge4$. In [Section 6](https://arxiv.org/pdf/2012.05198#page=20) they ask whether $-n^{-1}\log(1-p_n)$ has a limit.

**Theorem 1.** The limit is $\log 2$. More precisely,

$$
1-p_n=2^{1-n}\left(1+\Theta\!\left(\frac{(\pi/4)^n}{\sqrt n}\right)\right).
\tag{1}
$$

The correction is positive. For the nontransitive region,

$$
p_n^*=2^{-n}\left(1-\lambda^n+O((\pi/4)^n)\right),
\qquad \lambda=\frac{1+\sqrt{2-2\log 2}}2 .
\tag{2}
$$

The proof gives a finite integral for every $n$. Sections 2–3 give a linear-time test in the real arithmetic model, including the boundary of the cube. For example the four-dimensional volume is

$$
p_4=\frac16+\frac{10\pi}{27\sqrt3}.
\tag{3}
$$

### The test

Put $q_i=1-x_i$ and use cyclic subscripts. For a cut at vertex $j$, start at $r_j=1$ and take exactly $n$ steps

$$
r_{i+1}=f_i(r_i),\qquad
f_i(r)=
\begin{cases}
0,& r=0,\\
\max(0,1-q_i/r),& r>0.
\end{cases}
\tag{4}
$$

The forward test passes if the final value is zero. The complementary test uses $1-x$ as the target list.

**Theorem 2.** The following are equivalent on the entire closed cube.

1. The list $x$ is cyclic.
2. Some forward test passes and some complementary test passes.
3. Both tests pass at a common cut.

A common passing cut $j$ allows $X_j$ to be constant. One can realize the other variables by finite laws, using at most three atoms each. Both the decision and a construction take $O(n)$ arithmetic operations and comparisons.

**Related work.** The three-variable criterion goes back to Trybuła and Suck, as recorded in [Vuksanovic and Hildebrand, Lemma 2.3](https://arxiv.org/pdf/2012.05198#page=7). See also [Trybuła's paper on $n$ random variables](https://doi.org/10.4064/am-8-2-143-156) and [Suck on independent random utility representations](https://doi.org/10.1016/S0165-4896(02)00020-3).

For a common threshold, [Bogdanov, Lemmas 4–8 and Corollary 9](https://www.mathnet.ru/eng/mp346) uses the interlacing reduction, a fractional recursion and optimization at an endpoint. His Remark 4 refers to more general work of Trybuła. We have not checked that original paper in full.

The **one-sided** cut reduction has important precedents. A lower bound on each comparison is an edge-density constraint in a weighted blow-up of a cycle, with no transversal cycle since strict inequalities cannot run all the way around. [Csikvári and Nagy, Theorem 5.10 and its proof sketch](https://arxiv.org/pdf/1407.7873#page=16) describe cutting at a singleton cluster. Equivalently, the failure events of the comparisons cover the sample space and use consecutive pairs of independent variables. The cyclic boundary recursion in [He, Li, Liu, Wang and Xia, Theorems 4 and 18 of the preprint](https://arxiv.org/pdf/1709.05143#page=20) is the same one-sided recursion after complementing the running value. See also the [journal version](https://doi.org/10.1016/j.ic.2025.105386). We include a direct proof for comparisons. The steps that follow it address simultaneous equalities at a common cut and use all rotations to compute volumes. These are working notes, with no claim of priority.

## 2. From lower bounds to a constant vertex

**Lemma 3.** If independent variables without ties attain comparison probabilities at least $x_i$ on all edges, then some such realization has a constant variable.

**Finite reduction.** We can first preserve the actual probabilities with finite disjoint supports. For finite laws, fixing all but one variable makes the two incident probabilities affine in its mass vector. By the planar convex hull theorem, three of its existing values suffice. Apply this at each vertex. The resulting lists form a compact set, since there are finitely many possible orders of the at most $3n$ labeled positions and the mass simplices are compact, allowing zero masses. For general laws, truncate and round on finer grids with distinct tiny offsets for the variables. The resulting variables stay independent and have disjoint finite supports. They converge almost surely to the originals, so all comparisons converge by absence of ties. Compactness gives the assertion.

**Two atoms.** Working once through the vertices, maximize the outgoing probability on the current support subject to meeting the incoming lower bound. This linear program preserves all lower bounds. An extreme maximizer has at most two positive masses since there is the mass equation and at most one active comparison constraint besides nonnegativity. If any variable is constant we have finished.

Write the two values at vertex $i$ as $l_i<h_i$, with probability $z_i\in(0,1)$ at the lower one. If the successor has no atom in $(l_i,h_i)$, replacing $X_i$ by $h_i$ preserves its outgoing probability and can only help the incoming one. If the predecessor has no atom in the interval, use $l_i$. Thus we may suppose that consecutive support intervals interlace strictly. Each must contain an endpoint of the other.

When $l_i<l_{i+1}$ the probability on edge $i$ is $1-(1-z_i)z_{i+1}$. When $l_i>l_{i+1}$ it is $z_i(1-z_{i+1})$. Rotate so that the last edge is of the latter kind, which must occur somewhere. Place the values in the new order

$$
l_1<\cdots<l_n<h_1<\cdots<h_n.
$$

The first formula exceeds the second by $(1-z_i)(1-z_{i+1})+z_i z_{i+1}$, so this weakly improves all comparisons. We have reduced the requirements to

$$
(1-z_i)z_{i+1}\le q_i\quad(i<n),\qquad z_n(1-z_1)\ge x_n .
\tag{5}
$$

In particular $q_i>0$ for $i<n$.

**An endpoint is enough.** Fix $u=1-z_1$ and put $Z_1=1-u$. Increase the later low-atom probabilities successively to

$$
Z_{i+1}=\min(1,q_i/(1-Z_i)),\qquad i<n,
$$

with value one at $Z_i=1$. These choices dominate the old ones by monotonicity and preserve (5). A value one finishes the proof. Otherwise vary $u$ in $(0,1]$. The $Z_i$ are continuous and nonincreasing, and the interval on which all are strictly below one is $(u_0,1]$ with $u_0>0$, since $u\le q_1$ forces $Z_2=1$.

On this interval, for $i\ge2$,

$$
Z_i=A_i+\frac{B_i}{u-C_i},\qquad
0\le A_i<1,\quad B_i>0,\quad 0\le C_i<u.
$$

Start with $Z_2=q_1/u$. Substitution gives $A_{i+1}=q_i/(1-A_i)$, $B_{i+1}=q_iB_i/(1-A_i)^2$ and $C_{i+1}=C_i+B_i/(1-A_i)$. The restrictions follow from $Z_i,Z_{i+1}<1$. Thus $uZ_n$ is convex, being an affine function plus $B_n C_n/(u-C_n)$. By continuity on the closed interval, one endpoint does at least as well as the initial choice. At $u_0$ some $Z_i$ is one, and at $u=1$ the first is zero. Either endpoint gives a constant variable. $\square$

## 3. Exact comparisons and a linear-time construction

Cut at vertex 1 and set $X_1=0$. Write $r_i=\Pr(X_i>0)$ for $2\le i\le n$. The end comparisons are $r_2$ and $1-r_n$. On interior edges independence gives

$$
(1-r_i)r_{i+1}\ \le\ \Pr(X_i<X_{i+1})\ \le\ 1-r_i(1-r_{i+1}).
\tag{6}
$$

The upper endpoints can be attained simultaneously by using one negative and one positive position per variable, ordered increasingly along the path on each side of zero. Thus the comparison lower bounds $x$ can be attained with $X_1=0$ exactly when the forward test passes there. Indeed we need $r_2\ge x_1$, $r_{i+1}\ge f_i(r_i)$ on interior edges, and $r_n\le q_n$. The maps are nondecreasing, so choosing the smallest possible values succeeds whenever any choice does. The last inequality makes the final step in (4) zero. Negation deals with the complementary bounds.

For exact targets, every choice inside (6) can be realized simultaneously. Given the already constructed variables through $i$, the forced contribution on edge $i$ is $(1-r_i)r_{i+1}$. The extra contribution ranges from zero to the sum of the two same-sign probabilities. On each side of zero, put the next mass below all earlier positions of that sign for zero extra contribution, or above all of them for the full contribution from that sign. To obtain an intermediate amount, use first the negative side up to its capacity, then the positive side. Skip any side of zero capacity, placing any mass there at a fresh position of its sign. At most one side needs to split its mass between the two positions. This takes at most three atoms per new variable. Start $X_2$ with at most two, use fresh positions throughout and take independent draws.

It remains to choose the $r_i$. Start at $r_2=x_1$. For $r_i=r$, the allowed interval for $r_{i+1}$ from (6) is

$$
[f_i(r),\,1-\bar f_i(1-r)],
$$

where $\bar f_i$ uses the complementary targets. Both endpoints are nondecreasing in $r$ and the interval always contains $x_i$. For $r$ ranging over any closed interval $[L,U]$, the intervals at $L$ and $U$ alone therefore cover the whole union. Iterating gives a closed interval of possible $r_n$, whose lower endpoint is computed by forward iteration and whose upper endpoint is one minus the corresponding complementary iterate. It contains $q_n$ exactly when both tests pass at vertex 1. Backtracking through the saved endpoint choices realizes the prescribed values, even when some targets are zero or one.

By Lemma 3 applied first to the variables and then to their negatives, realizability requires a passing cut of each kind. To see that there is a common one, suppose a forward test fails. Every iterate after an edge is then positive and at most the target on that edge. For the next iterate to be positive, the two consecutive targets must sum to more than one. This holds for all consecutive pairs except possibly the pair across the cut. A failed complementary test similarly requires a sum strictly less than one for all but one pair. With $n\ge3$ the two failures cannot coexist, even at different cuts. This proves the equivalence in Theorem 2.

### Computing every relevant cut in one pass

Test both directions at 1. If either fails, all tests of the other kind pass. By complementation suppose the failed test is forward. Denote its positive values by $r_1=1,r_2,\ldots,r_n,s=r_{n+1}$. Define

$$
\rho_i=\frac{1-r_i}{r_i}\quad (2\le i\le n),\qquad
P_1=1,\quad P_k=\prod_{i=2}^k\rho_i,\qquad
B_0=0,\quad B_j=\sum_{k=1}^j P_k,\quad h_j=1-1/B_j\quad(1\le j\le n).
\tag{7}
$$

Starting at $u$ instead of one, the orbit is positive through vertex $j$ exactly when $u>h_j$. On this interval its value at $j\ge2$ is

$$
r_j(u)=r_j\frac{1-B_j(1-u)}{1-B_{j-1}(1-u)}.
\tag{8}
$$

For $j=2$ use $B_2=1/r_2$. Induct using $q_i=r_i(1-r_{i+1})$ and $B_{i+1}-B_i=\rho_{i+1}(B_i-B_{i-1})$. If the numerator reaches zero or becomes negative while the denominator is positive the iteration is absorbed at zero. If $u\le h_{j-1}$ it has already been absorbed. This also covers $\rho_i=0$.

For the test starting at $j\ge2$, the suffix from edge $j$ to edge $n$ stays positive since it starts at $1\ge r_j$. Its end value $s'_j$ is the fractional linear action at one of the matrix

$$
\begin{pmatrix}1&-q_n\\1&0\end{pmatrix}
\cdots
\begin{pmatrix}1&-q_j\\1&0\end{pmatrix}.
$$

Build these suffix products backwards. The test at $j$ fails precisely when $s'_j>h_j$ by (8). This costs linear time even when a matrix is singular, since all denominators used on the suffix are positive. The path construction after finding a common cut also takes linear time, keeping only the current extrema of the two sets of positions and using fresh slots, for example from a preallocated list on each side. For rational input one may use rational masses and integer positions. This completes Theorem 2. $\square$

## 4. Four variables

Write the targets as $(x,y,z,w)$. The first forward test fails exactly when

$$
w(x+y-1)>x(1-z).
$$

Indeed a failure requires $x+y>1$, giving $r_3=(x+y-1)/x$, and the remaining steps fail precisely when $w r_3>1-z$. The displayed strict inequality itself forces $x>0$ and $x+y>1$. Equivalently $xz+yw>x+w-xw$. Taking all rotations, a forward pass exists exactly when

$$
xz+yw\le 1-(1-\max(x,z))(1-\max(y,w)).
\tag{9}
$$

Thus (9) and its complement characterize the full region. For three variables the analogous condition is $\min(x+yz,y+zx,z+xy)\le1$ together with its complement, recovering the known formula.

To integrate, sort the opposite pairs and put $X=\max(x,z)$, $Y=\max(y,w)$ and $a=|x-z|$, $b=|y-w|$. Failure of (9) becomes

$$
Xa+Yb<D,\qquad D=X^2+XY+Y^2-X-Y.
$$

Since $D-X^2=(Y-1)(X+Y)$ and $D-Y^2=(X-1)(X+Y)$, the triangular region lies in $[0,X]\times[0,Y]$ and has area $D_+^2/(2XY)$ for $XY>0$, where $D_+=\max(D,0)$. The four possible orders and the two disjoint kinds of failure give

$$
p_4=1-4\int_{[0,1]^2}\frac{D_+^2}{XY}\,dX\,dY .
$$

On $X\ge Y$ put $u=Y/X$. The nonzero inner range is $(1+u)/(1+u+u^2)<X\le1$. By symmetry and integration in $X$,

$$
p_4=1-\frac23\int_0^1
\frac{u^5(4+4u+3u^2)}{(1+u+u^2)^2}\,du
=\frac16+\frac{10\pi}{27\sqrt3}.
$$

For the last evaluation put $R=1+u+u^2$. The integrand is $3u^3-2u^2-u+2-2/R-u/R^2$. The integral of $1/R$ is $\pi/(3\sqrt3)$ and that of $1/R^2$ is two thirds as large, by differentiating $(2u+1)/(3R)$, whose endpoint values agree. This proves (3).

## 5. An exact volume formula and the leading term

Now let the targets be independent uniform random numbers. We can ignore the null faces of the cube. Write $\mathcal F_j$ for failure of the forward test at $j$ and $\mathcal E=\bigcap_j \mathcal F_j$. The symmetry and disjointness in Section 3 give $1-p_n=2\Pr(\mathcal E)$.

**One failed cut.** The event $\mathcal F_1$ is parametrized bijectively by

$$
q_i=r_i(1-r_{i+1}),\qquad r_1=1,\quad 0<r_2,\ldots,r_n,s=r_{n+1}<1.
$$

The absolute Jacobian is $\prod_{i=2}^n r_i$ by triangularity. Hence $\Pr(\mathcal F_1)=2^{1-n}$. Conditional on this event the $r_2,\ldots,r_n$ are independent with density $2r$ on the unit interval and $s$ is independent uniform.

**All cuts.** Use (7), writing $P=P_n$ and $B=B_n$. For $j\ge2$ put $C_j=B-B_{j-2}$. The value $s'_j$ from Section 3 satisfies

$$
s'_j=s+(1-s)\frac{P}{C_j}.
$$

To check this, denote the suffix values starting at one at $j$ by $r'_i$. Then $\delta_i=(r'_i-r_i)/(1-r_i)$ satisfies $\delta_j=1$ and

$$
\delta_{i+1}=\frac{\rho_i\delta_i}{1+\rho_i\delta_i}.
$$

Taking reciprocals and multiplying by $P_i$ telescopes to $P/\delta_{n+1}=P_{j-1}+\cdots+P_n=C_j$. Thus $s'_j>h_j$ is equivalent to $(1-s)B_j(1-P/C_j)<1$. Define

$$
M=\max\left(1,\ \max_{2\le j\le n}B_j\left(1-\frac P{C_j}\right)\right).
$$

All cuts fail exactly when $1-s<1/M$ on the conditioning event. Integrating out $s$ gives

$$
\boxed{\displaystyle 1-p_n=2^{2-n}\mathbb E\left[\frac1M\right]} .
\tag{10}
$$

Here and in the rest of the proof the unmarked expectation involving the $r_i$ uses the independent densities $2r$ just obtained.

**Controlling the maximum.** We have

$$
1\le M<B,\qquad M\ge(\sqrt B-\sqrt P)^2 .
\tag{11}
$$

For the latter choose the largest $j$ with $C_j\ge\sqrt{PB}$, possible since $C_2=B$. Then $B-B_j\le\sqrt{PB}$, immediately for $j=n$ and otherwise by $C_{j+1}<\sqrt{PB}$. Multiplying the two lower bounds for $B_j$ and $1-P/C_j$ proves (11).

**A uniform distribution identity.** For $r$ of density $2r$ and an independent uniform $U$, the variable

$$
T_r(U)=\frac{rU}{1-r+rU}
$$

is uniform. Indeed its distribution function at $0<y<1$ is $\int_0^1[y/(y+(1-y)x)]^2\,dx=y$. Taking reciprocals in the composition $T_{r_2}\circ\cdots\circ T_{r_n}(U)$ shows that

$$
\frac1{B+PZ}\quad\text{is uniform},\qquad Z=U^{-1}-1 .
\tag{12}
$$

In particular $\mathbb E(1/M)>1/2$. Equations (11)–(12) give

$$
0\le \frac1M-\frac1B\le \frac{2\sqrt P}{\sqrt B},\qquad
0\le \frac1B-\frac1{B+PZ}\le\frac{\sqrt{PZ}}{B^{3/2}}.
\tag{13}
$$

For the first bound use $B-M\le2\sqrt{BP}$ and $M\ge1$. For the second use $t/(1+t)\le\sqrt t$. Since $\mathbb E\sqrt Z=\pi/2$ and $\mathbb E\sqrt{\rho_i}=2\int_0^1\sqrt{r(1-r)}\,dr=\pi/4$, we already obtain

$$
1-p_n=2^{1-n}(1+O((\pi/4)^n)).
$$

This gives the requested rate and the leading constant without any random walk estimates.

## 6. The order of the positive correction

Write $N=n-1$, $\kappa=\pi/4$. Tilt the product law of the $r_i$ by $\sqrt P/\kappa^N$ and denote this probability and expectation by $\mathbb P_0,\mathbb E_0$. Now the $r_i$ are independent with density $8\sqrt{r(1-r)}/\pi$. Put

$$
S_k=\log P_{k+1}\quad (0\le k\le N),\qquad
U_k=\max_{0\le i\le k}S_i.
$$

Here $S_k$ is a walk starting at zero with running maximum $U_k$. Its increments are independent, symmetric and have density $1/(\pi\cosh^3(y/2))$. We have $B=\sum_{k=0}^N e^{S_k}$ and $P=e^{S_N}$. By (12)–(13),

$$
\kappa^N\mathbb E_0\left[\frac{B-M}{MB\sqrt P}\right]
\le\mathbb E(1/M)-\frac12
\le (2+\pi/2)\kappa^N\mathbb E_0 e^{-U_N/2}.
\tag{14}
$$

### 6.1. An upper bound from records

Let $u_k=\mathbb P_0(U_k=0)$. Splitting at the almost surely unique maximum and reversing the increments on its left gives $\sum_{i=0}^k u_i u_{k-i}=1$ by symmetry and independence. Thus the generating function of the $u_k$ is $(1-z)^{-1/2}$ and $u_k=4^{-k}\binom{2k}{k}\asymp (k+1)^{-1/2}$.

For every fixed $a>0$,

$$
\mathbb E_0 e^{-a U_k}=O_a((k+1)^{-1/2}).
\tag{15}
$$

Indeed extend the walk indefinitely and let $(\tau,H)$ be the time and height of its first strict positive record. Since $\mathbb P_0(\tau>k)=u_k$, this time is finite almost surely. Successive waiting times and height gains are independent copies of this pair. Write $b=\mathbb E_0 e^{-aH}<1$. If there have been exactly $r\ge1$ records by time $k$, at least one of the first $r+1$ waiting times is greater than $k/(r+1)$. For each choice of this long wait, discard the weight of its own height if present. The other $r-1$ or more record weights are independent of that wait. The expectation in (15) is therefore at most

$$
u_k+\sum_{r\ge1}(r+1)b^{r-1}u_{\lfloor k/(r+1)\rfloor},
$$

which proves (15) and the upper bound in (1). In particular

$$
\mathbb P_0(U_k\le t)\le C e^{t/4}(k+1)^{-1/2}\qquad(t\ge0).
\tag{16}
$$

### 6.2. Walks staying below zero

We need enough walks on which $B$ stays bounded. The density of a sum of $m\ge1$ increments is bounded by $C/\sqrt m$. For completeness, the characteristic function $\varphi$ of one increment is bounded in modulus by $e^{-c t^2}$ near zero by positive finite variance, is strictly below one in modulus away from zero, and tends to zero at infinity. It is square integrable since the density is. Thus $\int|\varphi|^m=O(m^{-1/2})$ for $m\ge2$ by splitting at a small neighborhood of zero. Fourier inversion gives the claim, and the original density is bounded.

For integers $j,k\ge0$,

$$
\mathbb P_0(U_k=0,\ -j-1\le S_k\le-j)
\le C e^{j/4}(k+1)^{-3/2}.
\tag{17}
$$

For $k\ge3$ split into three consecutive pieces of comparable size. The first must stay nonpositive. On reversing and negating the increments of the last piece, its running maximum is at most $j+1$, since all original positions are at most zero and $S_k\ge-j-1$. Conditional on these two pieces, the middle sum must lie in an interval of length one. Multiply the two survival bounds and the density bound. Small $k$ are absorbed by a constant.

Given $S_k$ in this interval the remaining walk stays below zero with probability at most $C e^{j/4}/\sqrt{N-k+1}$ by (16). Weighting by $e^{S_k}\le e^{-j}$ and summing (17) over $j,k$ gives

$$
\mathbb E_0[B\,\mathbf1_{\{U_N=0\}}]
\le C\sum_{k=0}^N (k+1)^{-3/2}(N-k+1)^{-1/2}
=O(N^{-1/2}).
\tag{18}
$$

For fixed $D>0$, (17) also implies
$\mathbb P_0(U_N=0,\ S_N>-2D)=O_D(N^{-3/2})$.

### 6.3. Avoiding a large jump across the middle level

Call a crossing bad if for some $h\in\{1,2\}$ and $0\le i\le N-h$,

$$
S_i\ge S_N/2+D,\qquad
S_k\le S_N/2-D\quad(i+h\le k\le N).
$$

We claim

$$
\mathbb P_0(U_N=0,\ \text{some bad crossing})=O(e^{-D}/\sqrt N)
\qquad(D\ge1).
\tag{19}
$$

Fix $i,h$ and condition on $x=S_{i+h}-S_i\le-2D$. Let $z=S_i$, $\ell=N-i-h$ and $T=S_N-S_{i+h}$. The prefix and suffix walks are independent. The prefix stays nonpositive. Substituting $S_N=z+x+T$ in the crossing inequalities gives $|T-z|\le |x|$ and the suffix, measured from its own start, has maximum at most $|x|$. For the shorter of the two walks use the survival bound alone. Given that walk, the longer one must both survive and end in an interval of length $2|x|$. For that purpose impose survival only on its first half and use the density bound on the remaining independent sum. Since the longer length is at least $(N-h)/2$, the conditional probability is at most

$$
\frac{C e^{|x|/4}(1+|x|)}
{\sqrt{(i+1)(\ell+1)N}}.
$$

When both pieces are empty, the bound follows directly from probability at most one. Only the suffix requires an exponential factor in (16). The density of one increment gives $\mathbb E_0[(1+|x|)e^{3|x|/4}]<\infty$ for either allowed $h$ before restricting $x$. Integration over $x\le-2D$ saves $e^{-D}$. Summing in $i$ uses $\sum_{i=0}^{N-h}((i+1)(N-h-i+1))^{-1/2}=O(1)$ and proves (19).

### 6.4. Matching lower bound

Choose $D$ large, then $C_0$ large, both fixed. By $u_N\asymp N^{-1/2}$, (17)–(19) and Markov's inequality, with probability at least $c/\sqrt N$ for large $N$ we have

$$
U_N=0,\quad S_N\le-2D,\quad B\le C_0,\quad\text{no bad crossing}.
$$

On this event $B-M\ge c_D\sqrt P$. To see this, put $a=e^{-D}\sqrt P$. First $B-1\ge a$, since otherwise the step from zero would give a bad crossing. For $2\le j\le n$ the deficit of the $j$th candidate for $M$ is

$$
B-B_j+B_j P/C_j .
$$

If $B-B_j\ge a$ we are done. Otherwise all $S_k$ for $j\le k\le N$ lie below $S_N/2-D$. For $j\le N$, neither $S_{j-2}$ nor $S_{j-1}$ can reach $S_N/2+D$, by the exclusion of bad crossings of lengths two and one. For $j=n=N+1$ the same conclusion for $S_{N-1},S_N$ follows from $S_N\le-2D$ and the last one-step crossing test. Hence

$$
C_j=P_{j-1}+P_j+(B-B_j)\le3e^D\sqrt P .
$$

Since $B_j\ge1$, the deficit is at least $e^{-D}\sqrt P/3$ in all cases. Now $MB\le C_0^2$ on the event, so (14) proves the lower bound and completes (1). $\square$

## 7. The part above one half

Take $C=(0,1/2)^n$ in the $q$ coordinates. A complementary failure is impossible here by the consecutive-pair test in Section 3. Thus $p_n^*=2^{-n}-|\mathcal E\cap C|$, viewing $\mathcal E$ as a set of vectors of $q$ coordinates and using vertical bars for volume.

To estimate this intersection, replace the cut trajectory with a periodic one. Put

$$
\Psi(r)_i=r_i(1-r_{i+1}),\qquad 0<r_1,\ldots,r_n<1,\quad r_{n+1}=r_1,
\qquad \Pi=\Psi((0,1)^n).
$$

Every cut started at one dominates the positive periodic orbit, so $\Pi\subseteq\mathcal E$. Write $R=\prod_i r_i$, $S=\prod_i(1-r_i)$. There are just two terms in the determinant of the cyclic derivative matrix, giving $\det D\Psi=S-R$.

For fixed $q\in(0,1)^n$, a preimage is determined by its first value $u$, a fixed point of the return map $T=f_n\circ\cdots\circ f_1$. When a preimage exists, the set of initial values giving a positive return is an interval $(b,1]$, with $b\ge q_1>0$ and $T(b+)=0$ by continuity. On this interval $T$ is increasing and strictly concave, by composition of the increasing strictly concave maps $1-q_i/r$. At a fixed point its derivative is $S/R$. Since $T(u)-u$ is negative at both ends, a noncritical preimage implies exactly two preimages, one with $R>S$ and one with $R<S$. The critical set $R=S$ is a polynomial zero set of measure zero, and its image has measure zero by Lipschitz continuity.

Consequently the region $R>S$ covers $\Pi$ once up to null sets. For any Borel set $A$,

$$
\begin{aligned}
2^n|\Pi\cap A|
&=2^n\int_{\Psi^{-1}(A)}(R-S)_+\,dr\\
&=\mu\{\Psi(r)\in A\}-2^n\int_{\Psi^{-1}(A)}\min(R,S)\,dr ,
\end{aligned}
$$

where under $\mu$ all $n$ variables $r_i$ are independent with density $2r$. The subtracted term is at most $2^n\int\sqrt{RS}\,dr=(\pi/4)^n$. Taking $A$ to be the whole cube gives $2^n|\Pi|=1+O((\pi/4)^n)$. By Section 5 the same estimate holds for $2^n|\mathcal E|$, so replacing $\Pi$ by $\mathcal E$ costs at most $O((\pi/4)^n)$ on this scale, uniformly in $A$.

In particular $2^n|\mathcal E\cap C|$ equals the probability under $\mu$ of avoiding all events $A_i=\{r_i(1-r_{i+1})\ge1/2\}$ up to this error. Adjacent events are incompatible since $A_i$ forces $r_i>1/2$ and $r_{i+1}<1/2$. Any collection of pairwise nonadjacent events is independent, with single-event probability

$$
a=\int_{1/2}^1 2r\left(1-\frac1{2r}\right)^2\,dr
=\frac{\log 2}{2}-\frac14 .
$$

By inclusion-exclusion, the avoidance probability is

$$
\sum_{J\ \mathrm{cyclically\ nonadjacent}}(-a)^{|J|}
=\operatorname{tr}\left(\begin{pmatrix}1&-a\\1&0\end{pmatrix}^{n}\right)
=\lambda_+^n+\lambda_-^n,\qquad
\lambda_\pm=\frac{1\pm\sqrt{2-2\log 2}}2.
$$

Indeed, label the indices in $J$ by ones and the rest by zeros. Each transition to a one from a zero contributes $-a$, and consecutive ones give zero weight. The trace closes the cycle. Since $\lambda_-<\pi/4$ and $\lambda_+=\lambda$, this proves (2). $\square$

## 8. If the variables may be dependent

For comparison, [Section 6 of the same paper](https://arxiv.org/pdf/2012.05198#page=20) also suggests dropping independence. The cyclic version has an elementary answer. With arbitrary dependence and still no ties the region is

$$
\left\{x\in[0,1]^n:1\le\sum_i x_i\le n-1\right\}.
$$

Indeed, every strict total order gives a binary vector other than the two constant ones, and each such vector occurs. Its prescribed comparisons orient the cycle acyclically, so a topological ordering suffices. Mixing orders takes the convex hull. The displayed polytope has only binary vertices, since two fractional entries can be perturbed in opposite directions and a single fractional entry cannot make either sum bound tight.

The whole volume and the part with every $x_i>1/2$ are respectively

$$
1-\frac{2}{n!},\qquad
2^{-n}-\frac{1-n\,2^{-n}}{n!}.
$$

The first calculation removes two corner simplices. For the second, only the simplex $\sum_i(1-x_i)<1$ matters. Inside it, at most one coordinate $1-x_i$ can reach $1/2$, and each such cap has volume $2^{-n}/n!$. This comparison concerns just the edges of the cycle.
