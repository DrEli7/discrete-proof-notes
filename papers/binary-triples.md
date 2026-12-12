# XXXV. Binary subsequence triples, exact filling and a sharp counting error

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. Results

The **3-deck** of a binary word gives a count for each of the eight length-three binary strings. It counts triples of positions that spell the string in increasing order, allowing gaps. How many different decks occur among words of length $n$? [Nilforoushan and Parvaresh, Theorem 7.12](https://arxiv.org/pdf/2609.23106#page=19) prove the order $\Theta(n^9)$. We evaluate the leading coefficient and determine the sign and order of the error. Our proof counts possible decks locally, at each prescribed 2-deck.

Write $b$ for the number of ones, $c=n-b$ for the number of zeros and $r$ for the number of scattered copies of $01$. Let $N(b,c,r)$ count distinct 3-decks with these parameters. For $n\ge3$ the 3-deck determines the shorter decks by counting extensions of each occurrence. The 2-deck is equivalent to $(b,c,r)$.

Write $D(n)$ for the total number of 3-decks, $B_1(n)$ for the largest number sharing the same letter counts, and $B_2(n)$ for the largest number sharing one 2-deck. For $0<a\le1/2$ define

$$
J(a)=-\frac{(1-a)^3}{2}\log(1-a)
-\frac a2+\frac32a^2-\frac{71}{54}a^3+\frac49a^3\log(2a).
\tag{1}
$$

Set $J(0)=0$ and extend by $J(a)=J(1-a)$ to $[0,1]$. All logarithms are natural.

**Theorem 1.** There is exactly one zero $a_*$ of $J'$ in $(0,1/2)$. It is transcendental and is approximately $0.3624$. As $n\to\infty$,

$$
\begin{aligned}
D(n)&=\frac{97-108\log 2}{8709120}\,n^9-\Theta(n^8),\\
B_1(n)&=\frac{97-108\log 2}{3538944}\,n^8-\Theta(n^7),\\
B_2(n)&=\frac{J(a_*)}{128}\,n^6-\Theta(n^5).
\end{aligned}
\tag{2}
$$

Every choice attaining $B_2(n)$ satisfies

$$
\left|\frac bn-\frac12\right|
+\operatorname{dist}\!\left(\frac r{bc},\{a_*,1-a_*\}\right)
=O(n^{-1/2}).
\tag{3}
$$

Both limiting ratios occur by word reversal. Thus the largest number of possible 3-decks occurs over asymptotically balanced letter counts and an asymmetric 2-deck. The ordinary generating functions of $D$ and $B_1$ have the unit circle as a natural boundary.

**Theorem 2.** Uniformly in $b,c\ge0$ and integers $0\le r\le bc$, with $\mu=r/(bc)$ when defined,

$$
N(b,c,r)=\frac{b^3c^3}{2}J(\mu)+O(n^5).
\tag{4}
$$

The main term is taken as zero for $bc=0$. The excess over the main term is always at most $O(n^3)$. For any fixed $\gamma>0$ and compact $I\subset(0,1)$, if $b,c\ge\gamma n$ and $\mu\in I$, the error in (4) is $-\Theta_{\gamma,I}(n^5)$.

### Outline and prior work

The two coordinates left after fixing the 2-deck can be read as moments of a lattice path. This observation is closely related to [Nilforoushan and Parvaresh, Lemma 7.1](https://arxiv.org/pdf/2609.23106#page=14). Sections 2–3 compute their continuous region. Sections 4–7 use short word replacements and loops in a graph of equal-area diagrams to realize lattice points in the interior. Section 8 finds a strip of missing points by measuring how closely a finite law can approach a two-point extremizer. Section 9 sums the estimates.

The continuous region also arises in the Cartan group, and one of the moment optimizations is an instance of a known distortion problem. We give the connections below. These results refine the binary case of [Note XXX, Section 9](directed-growth.md). The present proof is independent of its group counting theorem. We do not claim the exponent nine or the underlying continuous control problem as new.

## 2. Paths and moments

Let $\#w$ denote the scattered count of $w$. At fixed $(b,c,r)$ use coordinates

$$
A=\#001+r/2,\qquad B=\#011+r/2 .
$$

They determine the deck. Extending a copy of $01$ by one further letter gives $\#010=(c-1)r-2\#001$ and $\#101=(b-1)r-2\#011$. Totals for each choice of multiplicities give the other entries. Thus we count a subset of the translated lattice $(r/2,r/2)+\mathbb Z^2$.

A zero gives a horizontal unit step and a one a vertical unit step. Parametrize by $s=x+y$, so $x(0)=0$, $x(n)=c$ and $y=s-x$. We also allow all absolutely continuous $x$ with the same endpoints and $0\le x'\le1$ almost everywhere. Define

$$
\begin{aligned}
R&=\int x\,dy=\int x\,ds-c^2/2,\\
A&=\tfrac12\int x^2\,dy=\tfrac12\int x^2\,ds-c^3/6,\\
B&=\int (b-y)x\,dy=\int (b-s)x\,ds+\tfrac12\int x^2\,ds+c^3/6.
\end{aligned}
\tag{5}
$$

The right sides follow by integration by parts. For words $R=r$. If $u_i$ is the number of zeros before the $i$th one, its vertical step contributes $u_i^2/2$ and $(b-i+1/2)u_i$ to the two moments, as required. At fixed endpoints either moment changes by at most $O(n)\int|x-\widetilde x|\,ds$ under a path change.

For the continuous precedent, use $X=x-y,\ Y=x+y$ in the [Cartan model of Ardentov, Le Donne and Sachkov, Section 2](https://arxiv.org/pdf/1810.03869#page=2). The controls have $|\dot X|\le1,\dot Y=1$, the face considered in [Section 6.2, equations (6.5)–(6.10)](https://arxiv.org/pdf/1810.03869#page=9). Integrating their vector fields gives the other three endpoint coordinates

$$
\begin{aligned}
Z&=2R-bc,\\
V&=(b^3+c^3)/3+b^2c-2bR+2(A+B),\\
W&=(b^3-c^3)/3-b^2c+2bR+2(A-B).
\end{aligned}
$$

We keep the word coordinates to retain the unit lattice for the two counts.

For $bc>0$ sample uniformly in the vertical coordinate and let $X$ now denote the horizontal fraction $x/c$ at that height. Horizontal segments cause no ambiguity almost surely. The fraction is nondecreasing in the height, so it is a quantile function for $X$. Conversely any law on $[0,1]$ gives a path this way by completing the monotone graph. With an independent copy $X'$ and survival function $Q(t)=\Pr(X>t)$, write

$$
\mu=\mathbb E X,\qquad m=\mathbb E X^2,\qquad
H=\frac12\mathbb E\min(X,X')=\frac12\int_0^1 Q(t)^2\,dt.
$$

If $f$ is the quantile function, then $H=\int_0^1(1-u)f(u)\,du$, by taking the lesser of two independent uniform arguments. Consequently

$$
(R,A,B)=(bc\mu,\ bc^2m/2,\ b^2cH).
\tag{6}
$$

Let $\mathcal D$ be the compact region of continuous moment pairs $(A,B)$ at $R=r$. For every $\mu^2\le m\le\mu$ the family of laws with these moments is nonempty, compact in the weak topology and convex. Nonemptiness follows by mixing the point mass at $\mu$ and the Bernoulli law of mean $\mu$. The functional $H$ is continuous, so at each $m$ its values fill an interval $[H_-,H_+]$.

## 3. The continuous section and its area

Reflection $X\mapsto1-X$ sends $(\mu,m,H)$ to $(1-\mu,1-2\mu+m,H+1/2-\mu)$. Thus it suffices to work with $\mu\ge1/2$. Write $a=1-\mu$ and $v=m-\mu^2$.

### 3.1. The upper envelope

For $0\le v\le\mu a$,

$$
H_+=\frac{\mu^3}{2m}.
\tag{7}
$$

The functional $\int Q^2$ is strictly convex in the law since distinct laws have distinct survival functions on a set of positive measure. Any maximizing law is supported on at most three points. Otherwise take four disjoint sets of positive mass. The four vectors of zeroth, first and second moments of the restricted measures have a nontrivial linear dependence. Adding and subtracting a sufficiently small multiple of the resulting signed measure gives two distinct feasible laws with the original as midpoint, a contradiction.

If there are three atoms, fix the endpoints of their range and rescale it to $[0,1]$. This changes $H$ affinely with positive slope. Let $u,w$ be the rescaled mean and second moment and let $x$ be the middle atom. Solving the moment equations gives the successive survival heights $u+(u-w)/x$ and $u-(u-w)/(1-x)$. Twice the rescaled $H$ is

$$
u^2+\frac{(u-w)^2}{x(1-x)},\qquad
\frac{u-w}{1-u}\le x\le 1-\frac{u-w}{u}.
$$

This is strictly convex in $x$ for a genuine three-atom law, so it cannot be maximized inside the interval. At an endpoint an extreme atom disappears.

With two atoms at $\mu-s,\mu+t$, we have $st=v$ and $H=\mu/2-v/(2(s+t))$. For $0<v<\mu a$ maximize $s+v/s$ on $[v/a,\mu]$. The right endpoint value minus the left is $(\mu-a)(1-v/(\mu a))$. Thus for $\mu>1/2$ the only maximizing law is on $\{0,m/\mu\}$, with probability $\mu^2/m$ at the upper point. At $\mu=1/2$ its reflection is also a maximizer, and there are no others. This proves (7), with the degenerate cases by continuity.

### 3.2. The lower envelope

With $0<a\le1/2$ we have

$$
H_-=
\begin{cases}
\mu/2-\sqrt{3v}/6,&0\le v\le a^2/3,\\
\mu-1/2+4a^3/(9(a^2+v)),&a^2/3\le v\le 2a/3-a^2,\\
\mu^2/2+3(\mu-m)^2/2,&2a/3-a^2\le v\le\mu a .
\end{cases}
\tag{8}
$$

This optimization is equivalent to maximizing $\int_0^1(2Q-Q^2)$ at fixed first two moments. See [Cornilly, Rüschendorf and Vanduffel](https://doi.org/10.1016/j.insmatheco.2018.07.002) and [equation (14) of the preprint](https://www.stochastik.uni-freiburg.de/de/emeriti/rueschendorf/contents/2017-artikel-upper-bounds-for-concave-distortion-risk-measures-on-moment-space#page=9). Here is a direct verification.

The constraints are $\int Q=\mu$ and $2\int tQ(t)\,dt=m$. A decreasing affine function $L$ clipped to $[0,1]$ minimizes the square integral whenever the clipped function $Q_0$ meets the constraints. Indeed $(Q-Q_0)(Q_0-L)\ge0$ pointwise and $\int(Q-Q_0)L=0$. Expand the square to conclude. Survival formulas are understood almost everywhere.

* In the first range use the uniform law on $[\mu-\sqrt{3v},\mu+\sqrt{3v}]$, using a point mass at $v=0$.
* In the second range the reflected variable has survival $U(1-t/T)_+$ with $T=3(a^2+v)/(2a)$ and $U=4a^2/(3(a^2+v))$. Both are at most one. The first two moments are $UT/2=a$ and $UT^2/3=a^2+v$. Reflecting back gives the middle expression.
* In the third range $Q_0(t)=\mu+6(\mu-m)(1/2-t)$ already lies in $[0,1]$.

Integrating the squares gives (8). At $\mu=1$ the law is the unit point mass at one.

### 3.3. Volume and a continuous choice of paths

Use continuous endpoint values for products such as $a^3\log(1/(2a))$ at $a=0$. At fixed $\mu\ge1/2$ the integral of (7) over $\mu^2\le m\le\mu$ is $-\mu^3\log\mu/2$. Integrating (8) in $v$ gives

$$
\begin{aligned}
&\frac{\mu a^2}{6}-\frac{a^3}{27}
+(\tfrac12-a)(2a/3-4a^2/3)+\frac{4a^3}9\log\frac1{2a}
+\frac{\mu^2a}{6}+\frac{a^3}{54}\\
&\qquad=\frac a2-\frac32a^2+\frac{71}{54}a^3+\frac49a^3\log\frac1{2a}.
\end{aligned}
$$

Thus the integral of $H_+-H_-$ is $J(\mu)$. By (6),

$$
|\mathcal D|=\tfrac12 b^3c^3 J(\mu),\qquad
\int_0^1 J(\mu)\,d\mu=\frac{97-108\log2}{6912}.
\tag{9}
$$

For the last calculation the integrals of the upper and lower functions over the half-domain $\mu\ge1/2$ are $15/512-(\log 2)/128$ and $77/3456$ respectively. Subtract and double. The function $J$ is Lipschitz, including at the endpoints and across the reflection at $1/2$.

Write $\beta=\min(b,c)/n$. Both envelopes are nonincreasing in $m$ by (7)–(8) and reflection. The boundary of $\mathcal D$ therefore has length $O(bc^2+b^2c)=O(n^3\beta)$. Its distance-$h$ neighborhood has area $O(n^3\beta h+h^2)$, by covering each curve with $O(1+n^3\beta/h)$ disks of radius $2h$, with an absolute adjustment for the maximum norm. Unit squares centered on the translated lattice now give

$$
\#\big(\mathcal D\cap((r/2,r/2)+\mathbb Z^2)\big)=|\mathcal D|+O(n^3).
\tag{10}
$$

This proves the one-sided upper bound in Theorem 2.

For each fixed $0<\mu<1$ we need a continuous choice of representative path as $(A,B)$ varies in $\mathcal D$. Use the minimizing survival $Q_-$ above and a maximizing survival $Q_+$, choosing the same branch for all $m$ if $\mu=1/2$. Both vary continuously in $L^1$ at fixed $\mu$, including the degenerate endpoints, by their formulas. Along the segment $(1-t)Q_-+tQ_+$, $0\le t\le1$, the square integral increases strictly when the endpoints differ. This follows from strict convexity and minimality at $t=0$. Each intermediate $H$ has a unique representative on this segment. The choice is continuous even when the endpoints coincide, as seen by taking subsequences of $t$.

Complete the graph $y=b(1-Q(x/c))$ by vertical jumps and by the terminal pieces to the two corners. The resulting paths are polygonal with an absolute bound on the number of corners. For two survivals the area between their paths is $bc$ times their $L^1$ distance. It is also the integral of the absolute difference of the horizontal positions in parameter $s$, by the unit Jacobian of $(x,y)\mapsto(x+y,x)$. This gives uniform-norm continuity of the chosen paths, since they are all 1-Lipschitz in $s$.

## 4. Correcting a pair of integer moments inside a word

We will approximate a target by integral paths and then need to change the two moments by at most $2n$ each, without changing the area. This section builds a short piece permitting those corrections. It tolerates bounded path errors in its own placement.

Consider the palindromes

$$
P=0110,\quad Q=1001,\qquad U=01010,\quad V=10001 .
$$

The switches $Q\to P$ and $V\to U$ preserve the contents and $\#01$. Their changes in $(\#001,\#011)$ are $(-1,1)$ and $(-2,1)$ respectively. Replacing each letter by $d$ copies multiplies both changes by $d^3$, by (5) under dilation and equality of the lower counts. In a surrounding word the same changes hold since crossed triples use at most two positions inside the switched interval. Disjoint switches therefore add their changes.

Choose an integer $j_0\ge0$. For each $0\le j\le j_0$ take $d=2^j$, concatenate seven copies of each of the four dilated words and append $14d$ ones. Concatenate these lists of words over all scales to obtain $D_0$. Each scale contributes $70d$ of each symbol. Put

$$
h=70(2^{j_0+1}-1),\qquad M=4h,\qquad
C=D_0(01)^h(10)^h\operatorname{rev}(D_0).
\tag{11}
$$

The palindrome $C$ has $M$ of each symbol and area $M^2/2$. Just the first $D_0$ permits integer multiples of either switch vector up to $8^{j_0+1}-1$ in either sign, independently, by using base eight. The switch vectors form a unimodular basis with inverse row sums in absolute value at most three. Hence all integer shifts of maximum norm at most $\eta M^3$ are possible, for example with $\eta=1/(3\cdot280^3)$.

**Lemma 3 (stability).** Fix a constant $C_0$. If a word of length $2M$ has horizontal-coordinate path at uniform distance at most $C_0$ from that of $C$, all integer shifts of its two moments of maximum norm at most $\eta M^3/2$ are possible for sufficiently large $M$, keeping its contents and area unchanged.

**Proof.** The contents differ from those of $C$ by $O(1)$ and the area by $O(M)$ by (5), including the endpoint term. Starting with $C$, change $O(1)$ letters in the middle reserve $(01)^h(10)^h$ to obtain the prescribed contents. Its total area still differs by $O(M)$ from the target. At fixed reserve contents and fixed exterior, all further changes of the reserve area transfer unchanged to the whole word.

The reserve now has $2h+O(1)$ of each letter and area $2h^2+O(M)$. The minimum and maximum reserve areas are zero and the product of its multiplicities. Both are at distance of order $M^2$ from its present area. Successive adjacent interchanges in the appropriate direction can make the required $O(M)$ unit changes. The resulting word has the target contents and area.

Each changed letter affects at most $O(M^2)$ triples and each adjacent interchange affects at most $O(M)$, since the contributions from triples using exactly one of the two positions cancel in pairs, leaving only those using both positions. The original target word and $C$ also differ by $O(M^2)$ in both triple counts by (5), using their bounded content differences. The word just constructed is therefore within $O(M^2)$ of the target moments. Its first $D_0$ remains intact and can absorb this error as well as the stated shifts. $\square$

## 5. A continuous deformation preserving the pair count

Fix a large absolute $K$ with $\eta K^3/2>2$, and take $j_0$ least so that $M\ge K n^{1/3}$ in (11). Thus $M=O_K(n^{1/3})$. We prove the uniform estimate for sufficiently large $n$, as bounded $n$ can be absorbed into its constant. Recall $\beta=\min(b,c)/n$.

If $\beta\le n^{-1/3}$, both the lattice count and the area of $\mathcal D$ are $O((bc)^3+1)=O(n^5)$ by the individual coordinate ranges, with the single-letter case immediate. Otherwise partition $[0,n]$ into $k=\lfloor n\beta/(8M)\rfloor$ equal intervals of length $W=n/k$. Then

$$
8M/\beta\le W\le16M/\beta .
$$

**Smoothing.** Interpolate a chosen path linearly at the partition nodes. If the successive slopes are $t_j$, replace them by

$$
v_j=(t_{j-1}+2t_j+t_{j+1})/4,\qquad
t_0=t_1,\quad t_{k+1}=t_k.
$$

This linear operation preserves both endpoints and the slope bounds. Adjacent new slopes differ by at most $1/2$. Its $L^1$ error is $O(W^2)$ for a path with a bounded number of corners. Interpolation changes only intervals containing a corner. The subsequent displacement at the $j$th interior node is $W(t_{j+1}-t_j)/4$, nonzero at only a bounded number of nodes. This estimate also holds for any pointwise convex combination of a chosen representative with either extreme path

$$
x_{\min}(s)=\max(0,s-b),\qquad x_{\max}(s)=\min(s,c).
$$

If $r$ or $bc-r$ is at most $C_1W^2$ for a sufficiently large absolute $C_1$, each path of area $r$ differs in $L^1$ by at most $C_1W^2$ from the corresponding extreme, by pointwise ordering and (5). All moment pairs lie in a square of side $O(nW^2)$. Both area and lattice count are $O(1+n^2W^4)=O_K(n^{14/3})$ since $\beta>n^{-1/3}$. This settles the second exceptional case.

In the remaining case the smoothed extremes strictly bracket area $r$. Before smoothing, mix each representative from Section 3 with the extreme that corrects its smoothed area. The unique required mixing weight is obtained by linear interpolation of the two smoothed areas, taking zero when already correct. It varies continuously with the representative, including when the correcting direction changes. Before smoothing the mixed path has area within $O(W^2)$ of $r$, so by pointwise ordering the mixing alone changed the path by $O(W^2)$ in $L^1$. The smoothed path now has area exactly $r$, with moment changes $O(nW^2)$.

**Placing a copy of (11).** For each interval of new slope $v$ put $a=\min(M,vW,(1-v)W)$. Replace the middle length $2a$ by the path of $C$ scaled by $a/M$. On the two sides of that middle part use the common slope $(vW-a)/(W-2a)$. All slopes are in $[0,1]$ and the endpoints of the interval are unchanged. This depends continuously on $v$ in uniform norm, including at $a=0$ when the central part disappears.

The new slope profile is symmetric about the midpoint by the palindrome property. Thus the integral of the horizontal coordinate over this interval agrees with that of its linear interpolation, preserving area exactly. In the moment differences in (5), the constant parts of the weights against the change in $x$ cancel separately in each interval. The weights $b-s$ and $(x_{\rm old}+x_{\rm new})/2$ each vary by at most $W$ there. The moment errors are therefore $O(W^3)$ per interval and $O(nW^2)$ overall.

Some interval has $v\in[\beta/2,1-\beta/2]$. Otherwise a jump from one complementary range to the other would exceed $1/2$, and remaining entirely in one range contradicts the mean slope $c/n\in[\beta,1-\beta]$. On this interval $a=M$. Consequently a full copy of $C$ occurs, though its start need not be integral and its location need not vary continuously.

We have assigned to each $z\in\mathcal D$ a path $p_z$ of area $r$, continuously in uniform norm, with moment pair within $O(nW^2)$ of $z$. Any word path uniformly within four of $p_z$ has a subword of length $2M$ within a fixed absolute distance of $C$ in local coordinates. Round the start of the full copy to a nearest integer and subtract the horizontal positions at the respective starts. The two Lipschitz bounds give local error at most ten. The interval fits since $n$ and $2M$ are integers. Thus Lemma 3 applies to that subword.

## 6. Exchanges at fixed area

We need to round paths in a way that controls loops as well as individual errors. Identify a word with the order ideal of a $c$ by $b$ grid whose row lengths are $u_b,u_{b-1},\ldots,u_1$. The order is coordinatewise, and an ideal contains all predecessors of every cell it contains. Its size is $r$. Inclusion of ideals is equivalent to pointwise order of the horizontal-coordinate paths. Indeed $u_i+i$ is the position of the $i$th one. Larger $u_i$ for every $i$ means at least as many zeros at every time.

The moment pair is the sum of the weights $(j-1/2,k-1/2)$ of the cells in column $j$, row $k$, indexing from one. Exchanging a single cell for another changes each coordinate by at most $n$.

**Rounding one path.** For a real path $p$ of integer area $r$ join the floors of its horizontal coordinates at integer times by linear segments, and likewise for the ceilings. Both results are word paths since the increments are zero or one. They bracket $p$ even between integers. For example on a rising lower segment use the right endpoint and the speed bound, and on a flat lower segment use the left endpoint and monotonicity. The two paths differ by at most one. Their ideals bracket the desired size and we may add one cell at a time from the smaller ideal to the larger. This gives a word of exact area $r$ within one of $p$.

**Lemma 4 (loops in a band).** Fix a band of paths at uniform distance at most $d$ from a given path, with the same contents. Form the graph of its word paths of area $r$, joining two vertices for a one-cell exchange. Whenever nonempty it is connected. Every closed walk can be reduced to a constant walk using backtracks, triangles and four-cycles in this graph.

**Proof.** Before imposing the area, the word paths in the band are closed under pointwise minimum and maximum. These are still word paths, since integer starting heights and slopes zero or one preclude a strict crossing inside a unit interval. Thus the allowed ideals form an interval $I_-\subseteq I\subseteq I_+$ between their least and greatest elements. Every intermediate ideal also lies in the band.

Fix a root $Z$ of size $r$ in this interval. The level of $I$ is $|I\setminus Z|$. For a downward step delete any maximal element of $I\setminus Z$ and add any minimal element of $Z\setminus I$. These elements are respectively maximal in $I$ and minimal among the missing cells, by the ideal property. Every element of one difference is incomparable to every element of the other. The interval restrictions are respected and the level falls by one. This proves connectivity.

Consider an edge at equal level, $J=I-\{u\}+\{v\}$. If $u,v$ are both outside $Z$, choose a minimal member $w$ of $Z\setminus I=Z\setminus J$. Then $I-\{u\}+\{w\}$ is a common neighbor one level below. If $u,v$ are both in $Z$, choose a maximal member $w$ of $I\setminus Z=J\setminus Z$. The common lower neighbor is $I-\{w\}+\{v\}=J-\{w\}+\{u\}$. The required differences are nonempty since the only vertex at level zero is $Z$. Hence equal-level edges at the top level of a loop can be replaced using triangles by two edges through a lower vertex.

Two distinct downward steps from the same vertex sharing their deletion or insertion have adjacent endpoints. Otherwise the two deletions and two insertions are independent, by maximality, minimality and the incomparability just noted. Applying both gives a common neighbor two levels down. We can therefore remove every remaining peak by a triangle, a four-cycle or a backtrack. Descending through the levels proves the lemma. $\square$

## 7. Filling the integer points away from the boundary

We work in the construction case of Section 5, after its two exceptional cases. Use the maximum norm and set

$$
E=C_2(n^2+nW^2)
$$

for a sufficiently large absolute $C_2$. Take $z_0\in\mathcal D\cap((r/2,r/2)+\mathbb Z^2)$ at distance greater than $2E$ from the boundary. The closed square $z_0+[-2E,2E]^2$ lies in $\mathcal D$.

Triangulate this square so finely that on each triangle all the paths $p_z$ chosen in Section 5 are within one of each other, by uniform continuity. Round the path at every vertex to a word of area $r$ within one, as in Section 6. For each edge choose a reference endpoint. Its radius-two band contains both rounded words, so by Lemma 4 we can connect them by an exchange chain in this band. Use the same chain in reverse for the opposite orientation. Map each chain to the plane by taking the words' moment pairs and joining successive pairs by straight segments.

The three chains around any triangle lie in the radius-three band of the assigned path at any one of its vertices. Reduce the loop by Lemma 4 in that band. Every triangle or four-cycle used has moment-image diameter at most $2n$, since adjacent moments differ by at most $n$. All words used for this triangle are within four of $p_z$ for every $z$ in it. Formula (5) bounds their moment errors relative to that path by $O(n^2)$. With Section 5 this makes every such moment pair lie within $E$ of $z$ on taking $C_2$ sufficiently large.

Suppose every word used in these chains and reductions has moment distance greater than $2n$ from $z_0$. The convex hull of each elementary triangle or four-cycle then misses $z_0$, by the diameter bound. Its winding number about $z_0$ is zero, so the same holds for the boundary chain of each triangle of the triangulation. Adding the winding numbers cancels the internal chains in opposite orientations. Yet on the outer boundary the polygonal chain is within $E$ of the original square boundary, using a linear parametrization on each edge of the domain and traversing its assigned chain during that edge. This follows from the bound above and convexity of norm balls. Straight interpolation avoids $z_0$, so the outer chain has winding number one with positive orientation. The contradiction gives a word within $2n$ of the target moments.

This word is within four of a path containing the full copy of $C$. On the subword selected in Section 5, Lemma 3 allows all integer shifts up to $\eta M^3/2>2n$. Both required shifts are integers since the global moments and $z_0$ lie in the same translated lattice. Correcting this subword does not change any crossed triple contributions. The new word realizes $z_0$ exactly.

We have proved exact filling off the stated strip in this case. By the boundary estimate in Section 3 and unit squares about the lattice points, the number missed is at most

$$
\begin{aligned}
O\big(n^3\beta(E+1)+(E+1)^2\big)
&=O_K\big(n^3\beta(n^2+n^{5/3}\beta^{-2})
+n^4+n^{10/3}\beta^{-4}\big)\\
&=O_K(n^5)
\end{aligned}
$$

since $\beta>n^{-1/3}$. Together with the two direct estimates of Section 5 and (10), this proves (4). The choice of $K$ depends only on the digit bound and the $2n$ local exchange bound, so all implied constants here are absolute.

## 8. A strip that integral words miss

We now prove sharpness. Near the upper envelope a distribution with prescribed moments has to be close, in an appropriate mass parameter, to a two-point law. For words that mass is on a much coarser grid than the grid for the second moment.

Fix a compact $I\subset(0,1)$ and consider a narrow closed band

$$
\mu\in I,\qquad
\left|m-\frac{\mu^2+\mu}{2}\right|\le \xi
\tag{12}
$$

for sufficiently small fixed $\xi>0$. It lies strictly between $\mu^2$ and $\mu$. Within the band $H_+-H_-$ is bounded below by a positive constant. Indeed in the two-point calculation of Section 3 any interior choice of the lower displacement has strictly smaller gap between the atoms than the maximum, and the envelopes are continuous.

**Lemma 5.** Let $X$ be an empirical law with $b$ equally weighted entries in $[0,1]$, allowing repetitions, with moments in (12). Put

$$
p_1=\mu^2/m,\qquad p_2=(1-\mu)^2/(1-2\mu+m).
$$

There is $c_I>0$ such that

$$
H_+-H\ \ge\ c_I\min_{i=1,2}\operatorname{dist}(p_i,b^{-1}\mathbb Z).
\tag{13}
$$

**Proof.** Work with either $U=X$ or $U=1-X$. Let $\nu=\mathbb E U$, $y=\mathbb E U^2/\nu$ and $p=\nu/y$, so $p$ is one of $p_1,p_2$. The two-point law on $\{0,y\}$ with upper mass $p$ has the same moments as $U$. Its value of $2H$ is $\nu p$. By reflection invariance of the deficit $\Delta=H_+-H$ we always have $2\Delta\ge \nu p-\mathbb E\min(U,U')$ for an independent copy $U'$.

Split at $T=1/3$. Write $\alpha,\sigma$ for the masses of $U\le T$ and $U>T$, and $a,h$ for their conditional means. In the lower group put $D=\mathbb E_{\rm low}[U(y-U)]$. In the upper group let $V$ be the variance and $L=\mathbb E_{\rm high}|U-U'|$ for two independent conditional draws. We will use these quantities near a two-point law with $0<T<y$, where both group masses are positive. The moment identities give

$$
\sigma h(h-y)=\alpha D-\sigma V,\qquad
y(p-\sigma)=\alpha a+\sigma(h-y).
$$

The upper-upper contribution to the mean minimum is $\sigma^2(h-L/2)$. The other contributions are at most $(2\alpha\sigma+\alpha^2)a$. Thus $\mathbb E\min(U,U')\le\sigma\nu+\alpha a-\sigma^2 L/2$. Substituting the identities gives

$$
2\Delta\ge -(1-p)\alpha a+\frac{p\alpha D}{h}
+\frac{\sigma^2 L}{2}-\frac{p\sigma V}{h}.
\tag{14}
$$

For $y>T$ we have $D\ge(y-T)a$ and $2V\le(1-T)L$ by the range in the upper group. At a two-point law on $\{0,y\}$ we have $h=y$ and $\sigma=p$. The coefficients of $\alpha a$ and $L$ in the resulting lower bound are strictly positive there if

$$
1-y<T<2y-y^2/\nu.
\tag{15}
$$

At $y=(1+\nu)/2$ and $\nu\ge1/2$ the left endpoint is at most $1/4$ and the right endpoint is at least $3/8$, by substitution. The center of the band in (12) transforms into the corresponding center under reflection, with the same width. Therefore (15) holds for either orientation with $\nu\ge1/2$ throughout a sufficiently narrow band.

If (13) failed uniformly, take a sequence with positive right-side distance and ratio of $\Delta$ to that distance tending to zero. Pass to a weakly convergent subsequence. Its limit has zero deficit by continuity, so by Section 3, in one fixed orientation $U$ the limiting law is supported on $\{0,y\}$ and the limiting $\nu$ is at least $1/2$. This includes the two possible branches at equality. The threshold $T$ is not an atom of this limit, so the group masses and conditional means converge. The coefficients in (14) after applying the range bounds stay positive and bounded away from zero along the subsequence. Thus $\Delta\gg\alpha a+L$. The moment identities and $D\le ya$ also give

$$
y|p-\sigma|\le\alpha a+(\alpha D+\sigma V)/h\ll\alpha a+L .
$$

But $\sigma$ is a multiple of $1/b$, so this contradicts the assumed ratio. The proof does not require the same orientation to be optimal before passage to the limit. $\square$

**Counting the missing columns.** For a word the law of $X$ has the $b$ entries $u_i/c$. At fixed $\mu$ the functions $p_1,p_2$ in (13) are strictly decreasing in $m$ with absolute derivatives bounded above and below by positive constants on (12). The step in $m$ for the translated $A$ lattice is $2/(bc^2)$ by (6).

For either $p_i$ remove the columns in which it is within $\delta/b$ of $b^{-1}\mathbb Z$, for a small fixed $\delta>0$. The corresponding $m$ values lie in $O(b)$ intervals of total length $O_I(\delta)$. Thus at most $O_I(\delta bc^2+b)$ columns are removed per function. When $b,c\ge\gamma n$, small enough $\delta$ leaves $\Omega_{I,\gamma}(n^3)$ columns in the band after both removals.

In each remaining column the upper strip of $H$-width $c_I\delta/(2b)$ lies in the continuous region for large $n$ but is excluded by (13). Its height in $B$ is $c_I\delta bc/2$, so it contains $\Omega_{I,\gamma}(n^2)$ missing lattice points. Subtracting the resulting $\Omega_{I,\gamma}(n^5)$ points from (10), and using (4), proves the negative error in Theorem 2. $\square$

## 9. Sums, largest sections and natural boundaries

**Maximizing the continuous section.** On $0<a<1/2$ differentiation of (1) gives

$$
\begin{aligned}
J'(a)&=2a-3a^2+\tfrac32(1-a)^2\log(1-a)+\tfrac43a^2\log(2a),\\
J''(a)&=\tfrac12-\tfrac{19}6 a-3(1-a)\log(1-a)+\tfrac83a\log(2a),\\
J'''(a)&=\tfrac52+3\log(1-a)+\tfrac83\log(2a),\\
J^{(4)}(a)&=\frac{8-17a}{3a(1-a)} .
\end{aligned}
$$

Here $J'''$ increases from $-\infty$ until $a=8/17$ and then decreases to $5/2-3\log2>0$. Thus $J''$ first decreases, then increases. Its limiting values are $1/2$ at zero and $-13/12+3\log2/2<0$ at the other end. It has precisely one zero. Now $J'$ starts at zero, increases and then decreases to $1/4-3\log2/8<0$. This proves the uniqueness of its interior zero $a_*$ on this half and gives $J''(a_*)<0$. The elementary bounds $2/3<\log2<13/18$ suffice for the signs. Bisection gives the approximation in Theorem 1.

If $a_*$ were algebraic, the logarithmic terms of $J'(a_*)$ would be a linear form with algebraic coefficients in logarithms of algebraic numbers, equal to the nonzero algebraic number $-a_*(2-3a_*)$. This contradicts [Baker, *Linear forms in the logarithms of algebraic numbers (III)*](https://doi.org/10.1112/S0025579300003843). This argument does not establish transcendence of the maximum value $J(a_*)$.

**Fixing the 2-deck.** Divide (4) by $n^6$. Its main term is the product of $J(\mu)/2$ and $(p(1-p))^3$ with $p=b/n$. Choose $b$ nearest $n/2$ and $r$ nearest $a_*bc$ to attain the continuous maximum up to $O(1/n)$ on this scale. By compactness every exact maximizer approaches the two continuous maximizers. Both are nondegenerate, so the loss from the maximum bounds a positive constant times the squared distance to the nearer one in a neighborhood. This proves (3). The negative error of Section 8 therefore applies at every maximizing pair for large $n$, giving the last line of (2). Reversal sends $r$ to $bc-r$ and permutes deck entries, so both limits occur.

**Fixing just the contents.** Let $D_b(n)=\sum_{r=0}^{bc}N(b,c,r)$ and $I_0=(97-108\log2)/6912$. By (9) and Lipschitz continuity the sum of $J(r/(bc))$ over $r$ is $bc I_0+O(1)$ for $bc>0$. Hence

$$
D_b(n)=\tfrac12 I_0 b^4c^4+O(n^7).
\tag{16}
$$

The one-sided upper error here is $O(n^6)$, since the Riemann sum costs $O(n^6)$ and (10) costs only $O(n^5)$ after summing. When $b,c\ge\gamma n$, a fixed closed subinterval inside $(0,1)$ of positive length supplies $\Omega_\gamma(n^2)$ choices of $r$ with the negative loss of Section 8. The remaining slices can have only the smaller total excess just bounded. Thus the error in (16) is $-\Theta_\gamma(n^7)$ for these contents. Maximizing first forces $b/n\to1/2$ by the uniform estimate, and then gives the middle line of (2).

**Total count.** Summing the powers gives

$$
\sum_{b=0}^n b^4(n-b)^4=n^9/630+O(n^7).
$$

Indeed apply the composite trapezoid rule to $x^4(1-x)^4$, whose endpoint values vanish, with integral $1/630$ and error $O(n^{-2})$. A positive fraction of the $b$ values give the negative loss of order $n^7$ in (16), while the total possible excess from all others is $O(n^7)$. The first line of (2) follows.

**Natural boundaries.** Both explicit coefficients involving $\log2$ in (2) are transcendental. For a nonnegative integer sequence $u_n=v n^d+O(n^{d-1})$ with $v>0$ and $d$ a positive integer, the ordinary series has radius one and

$$
\lim_{z\uparrow1}(1-z)^{d+1}\sum_{n\ge0}u_n z^n=d!\,v .
$$

If $v$ is irrational, this rules out a quotient of integer polynomials. By [Pólya–Carlson, stated in Yu, Theorem 1](https://arxiv.org/pdf/2312.00428#page=1), the unit circle is then a natural boundary. See also [Stoll](https://doi.org/10.1007/s002220050090) for the use of transcendental growth constants in nilpotent groups. This completes Theorem 1. $\square$

The same conclusion applies to many individual sequences of 2-decks. Choose real algebraic $0<p<1$ and $0<h<p(1-p)$, put $b=\lfloor np\rfloor$, $c=n-b$ and $r=\lfloor n^2 h\rfloor$, and disregard any infeasible initial terms. Then (4) gives leading coefficient

$$
\frac{(p(1-p))^3}{2}J\!\left(\frac{h}{p(1-p)}\right)
$$

at degree six, with error $O(n^5)$ by Lipschitz continuity. This coefficient is transcendental. Indeed for algebraic $0<a\le1/2$ the logarithmic part of (1) is nonzero, since

$$
-\tfrac12(1-a)^3\log(1-a)\ge a/16,\qquad
\tfrac49 a^3\log(1/(2a))\le a/(18e),
$$

using $\max_{0<x\le1} x^2\log(1/x)=1/(2e)$. Baker's theorem and reflection give the claim. No sign is needed for the error after rounding the parameters in this last example.
