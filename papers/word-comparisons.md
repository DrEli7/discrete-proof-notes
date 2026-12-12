# XXXIV. Counting scattered pairs by comparison probabilities

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. A growth series with a natural boundary

The comments on [OEIS A140348](https://oeis.org/A140348) suggest growth of degree eight and raise the possibility of a rational generating function. The sequence counts distinct products of length $n$ in the positive generators of the free nilpotent group of class two on three generators. Equivalently, count ternary words up to equality of the counts of all scattered subwords of lengths one and two. This equivalence is due to [Lejeune, Rigo and Rosenfeld, p. 4 and Theorem 11](https://arxiv.org/pdf/2001.11732#page=4).

**Theorem 1.** For this sequence,

$$
a(n)=\frac{p_3}{5040}\,n^8+O(n^7),\qquad
p_3=\frac{11\sqrt5-17}{4}-6\log(\sqrt5-1).
\tag{1}
$$

Its ordinary generating function has the unit circle as a natural boundary.

The number $p_3$ is the volume of the triples of cyclic comparison probabilities for independent random variables, evaluated by [Vuksanovic and Hildebrand, Theorem 1(i)](https://arxiv.org/pdf/2012.05198#page=3). We will see why that exact volume occurs in the word count. The same argument applies to a graph of observed pairs and to the largest number of completions when some pair counts are given. It gives an error one full degree below the leading term. The proof below is independent of the general positive-product estimates in [Note XXX, Section 9](directed-growth.md).

### The graph problem

Fix a simple graph $G$ on an alphabet of $q$ letters with $e$ edges and degrees $d_i$. Choose one direction for recording each edge. For a word of length $n$ let $b_i$ be the number of occurrences of $i$ and let $c_{ij}$ count pairs of positions with $i$ strictly before $j$. Changing the direction replaces $c_{ij}$ by $b_ib_j-c_{ij}$. Let $D_G(n)$ count distinct lists of the contents $b$ and the recorded $c$.

Let $Q_G\subseteq[0,1]^e$ consist of the lists

$$
x_{ij}=\Pr(X_i<X_j)
$$

on the chosen edges, for independent real random variables with no ties. For any set $S$ of fixed edges write $T=E(G)\setminus S$, $t=|T|$ and $r_i=\deg_T(i)$. Write $M_S$ for the largest $t$-dimensional volume of a section of $Q_G$ obtained by holding all $S$ coordinates fixed. In particular $M_\varnothing=|Q_G|$.

For given contents $b$, let $U_S(b)$ be the maximum, over attainable choices of $c_S$, of the number of distinct remaining lists $c_T$. Put $B_S(n)=\max_{\sum b_i=n}U_S(b)$.

**Theorem 2.** Put $E=q-1+2e$. Then

$$
D_G(n)=|Q_G|\frac{\prod_i d_i!}{E!}\,n^E+O_G(n^{E-1}).
\tag{2}
$$

For $t>0$, uniformly in all nonnegative integer contents,

$$
U_S(b)=M_S\prod_i b_i^{r_i}
+O_G\left(\prod_i(b_i+1)^{r_i}
\sum_{i:r_i>0}\frac1{b_i+1}\right),
\tag{3}
$$

and

$$
B_S(n)=M_S\prod_{i:r_i>0}\left(\frac{r_i}{2t}\right)^{r_i}n^{2t}
+O_G(n^{2t-1}).
\tag{4}
$$

The unique limiting proportions at the maximum are $b_i/n\to r_i/(2t)$. Empty exponents give factors one, including at zero. If $t=0$ each nonempty fiber has size one.

The heart of the proof is an exact rounding construction in Section 3. For large positive contents it realizes every integer grid point in the comparison body a controlled distance from the boundary, including simultaneous prescriptions at all edges. A common contraction works even for a section attained at the boundary.

## 2. From words to real comparisons

A word with positive contents gives a point of $Q_G$ by taking $X_i$ uniform on the positions of letter $i$. Then $c_{ij}=b_i b_j x_{ij}$. Absent letters may be placed at distinct unused positions. It is convenient also to allow **real masses** in an ordered list. Give each occurrence of a label a nonnegative mass, use total $b_i$ for label $i$, and sum products of masses for the ordered pairs. The same identity holds, by sampling proportionally to mass for each present label.

Every point of $Q_G$ has such a representation with at most $d_i+1$ positions per letter and total mass one per letter. For finite disjoint supports, fix all other variables and apply Carathéodory's theorem to the vector of $d_i$ incident probabilities. This retains at most $d_i+1$ positions with new weights. Repeat for each variable. The resulting set is compact, since finitely many orders of these positions suffice and each gives a continuous image of a product of closed simplices. General laws follow by truncation and rounding on refining grids with distinct tiny offsets per variable. The comparison probabilities converge by absence of ties. In particular $Q_G$ is compact. Section volume is upper semicontinuous, since sections above nearby points eventually lie in any prescribed neighborhood of the limiting compact section. Thus $M_S$ is attained. Positivity follows, for example, from the small cube in [Note XXXII, Section 3](pairwise-probabilities.md).

We may discard all vertices with $r_i=0$ when computing $M_S$. Projection to the induced graph can only increase the maximum. Conversely, put the omitted variables at distinct constants to the left of all retained supports, which we can place in $(0,1)$. This fixes every additional edge consistently for all points of a section. For the discrete maximum $U_S(b)$ the same reduction is exact. Delete the omitted letters for the upper bound, or restore their occurrences in a fixed prefix for the lower bound. All edges involving them are fixed edges.

**An upper bound by disjoint cubes.** Work on this induced graph, fixing $b$ and one attainable $c_S$. Before each realizing word prepend a block for each edge of $T$, in a common block order. For $i\to j$ give the block unit mass of $j$ between two masses of $i$ summing to one. The internal count for $ij$ can be anything in $[0,1]$. All contributions from different blocks and between the blocks and the original word are determined by contents alone. The enlarged fixed counts have one common value and the new contents are $b_i+r_i$.

Consequently each original $c_T$ contributes a translate of $[0,1]^t$ inside the enlarged real section. These cubes have disjoint interiors since the old lists are integral and all receive the same translation. Dividing the enlarged counts by the corresponding products of contents gives a section of $Q_G$. We conclude that

$$
U_S(b)\le M_S\prod_i(b_i+r_i)^{r_i}.
\tag{5}
$$

## 3. Realizing a common contraction exactly

**Lemma 3.** There are constants $C,B_0$ depending only on $q$ with the following property. Suppose $B=\min_i b_i\ge B_0$, put $\theta=C/B$ and $\lambda=1-2q\theta$. For every $x\in Q_G$ a word of contents $b$ realizes all the counts

$$
c_{ij}=\left\lfloor b_i b_j
\left(\tfrac12+\lambda^2(x_{ij}-\tfrac12)\right)\right\rfloor .
\tag{6}
$$

**Proof.** Start from the finite realization of $x$ in Section 2. In the ordered list, view each atom as a segment of its label, of length equal to its mass. There are at most $q$ segments per letter. Mark a segment of mass at least $1/q$ for each letter $j$. Write $t_j$ for its midpoint. Define $A_{ji}$ as the fraction of the mass of letter $i$ lying after $t_j$, splitting the marked segment in half in this calculation. Put $a_i=\sum_j A_{ji}$.

**Adding adjustable positions.** Scale the old masses of each label $i$ by $\lambda b_i$. In every marked segment $j$ insert mass $\theta b_i$ of every label $i$, including $i=j$, in the following way. Subdivide its old mass into $2q$ equal consecutive pieces indexed

$$
1,\ldots,q,q,\ldots,1.
$$

At the center of each piece indexed $i$, insert a group of label $i$ of mass $\theta b_i/2$, leaving half of the old piece on each side. With respect to the old masses these two symmetric insertions of label $i$ have just the effect of a single insertion at $t_j$. Finally insert $\theta b_i a_i$ of label $i$ at the very front and $\theta b_i(q-a_i)$ at the very back, using fixed orders among labels there. The resulting total is $b_i$.

For the comparison $i\to j$, the old-old contribution divided by $b_i b_j$ is $\lambda^2 x_{ij}$. The contribution with one old and one inserted position, in the same units, is

$$
\lambda\theta\big[a_j+(q-a_i)+a_i+(q-a_j)\big]
=2q\lambda\theta .
$$

Here the first two terms in brackets count interior insertions of $i$ before old $j$ and of $j$ after old $i$. The front and back supply the last two. This cancellation removes every first-order dependence on the marked positions. The contribution with two inserted positions lies between zero and $(2q\theta)^2$. As

$$
(1-\lambda^2)/2=2q\lambda\theta+2q^2\theta^2,
$$

the normalized error relative to the unrounded target in (6) is at most $2q^2\theta^2$.

**Rounding and correcting.** Keep all groups distinguished, even consecutive groups of the same label. For each label round its group sizes to integers with error at most one per group and with the total unchanged. This can be done by rounding down and distributing the leftover units to groups with fractional parts. There are at most $7q+1$ groups per label. Indeed there are at most $q-1$ unmarked old groups, $4q$ old half-pieces, $2q$ interior insertions and two outside insertions. Rounding one letter at a time, the absolute error on $ij$ relative to (6) is at most

$$
(7q+1)(b_i+b_j)+2q^2\theta^2 b_i b_j+1.
\tag{7}
$$

Use only the first piece indexed $i$ in the marked $j$ segment to correct $i\to j$. It has a middle group of at least $\theta b_i/4$ copies of $i$ between two old groups of at least $b_j/(16q^2)$ copies of $j$ each, once $C$ and $B_0$ are sufficiently large and $\lambda\ge1/2$. Rearrangements inside this piece change just $c_{ij}$. All integer counts from zero to the product of its two multiplicities are possible internally, by adjacent exchanges. Thus we can change the current count in either direction by any integer up to $\theta b_i b_j/(64q^2)$. Different edges use disjoint pieces.

Divide (7) by $\theta b_i b_j$. It suffices to have

$$
(14q+3)/C+2q^2\theta<1/(64q^2).
$$

Choose $C$ large first, then $B_0$ large compared with $C$. All corrections can be made independently, proving the lemma. $\square$

In particular, any point $x$ with integral $b_i b_jx_{ij}$ whose distance inside $Q_G$ from the boundary in the maximum norm is greater than $C'_q/B$ is realized exactly at those contents. Indeed the inverse of the affine contraction in (6) moves points of the cube by at most $C'_q/B$ for a suitable constant.

## 4. Counting and maximizing

Discard vertices of $T$-degree zero as in Section 2. Apply Lemma 3 to a maximizing section at a single fixed value $x_S$. All the rounded points agree on $S$. On the free coordinates, the set before taking floors has volume

$$
\lambda^{2t} M_S\prod_i b_i^{r_i}.
$$

It is covered by the unit cubes based at the resulting integer lists. This proves the matching lower bound with factor $\lambda^{2t}=1-O_G(1/B)$ for $B=\min_{i:r_i>0}b_i$ large. For bounded $B$ the error in (3) absorbs the whole leading term. Together with (5), expanding its fixed shifts, this proves (3).

For (4), the error is uniformly $O_G(n^{2t-1})$. The product $\prod p_i^{r_i}$ over proportions of total one has its unique maximum at $p_i=r_i/(2t)$ by weighted arithmetic-geometric mean. Rounding these proportions to contents of sum $n$ costs $O_G(n^{2t-1})$ in the product of powers. Compactness and uniqueness imply convergence of every maximizing sequence of proportions.

For (2), take $S=\varnothing$ and sum (3) over all contents. Each error has degree at most $2e-1$, so the sum is $O_G(n^{E-1})$. The leading sum follows by replacing $b_i^{d_i}$ by $d_i!\binom{b_i}{d_i}$ up to lower powers and using

$$
\sum_{b_1+\cdots+b_q=n}\prod_i\binom{b_i}{d_i}
=\binom{n+q-1}{2e+q-1}.
$$

This identity follows by multiplying the ordinary generating functions. When $e=0$ the exact count is $\binom{n+q-1}{q-1}$, including $q=1$. This finishes Theorem 2. $\square$

### Blocks and forests

For a union of disjoint graphs, or two graphs meeting at just one vertex, the comparison set is the Cartesian product of the two sets on their respective edges. In the second case, add arbitrarily small independent Gaussian noise to all variables in each realization. Each copy of the shared variable now has a continuous strictly increasing distribution function. Transform the variables of each graph by that graph's shared distribution function. This leaves its comparisons unchanged and makes the shared variable uniform. Use a single uniform variable there and draw all other variables independently. There are no ties. Pass to the limit using compactness. Projection proves the reverse inclusion.

Thus volumes and section maxima factor over blocks. In a cactus graph, in which each edge belongs to at most one simple cycle, a bridge gives the factor one and a cycle of length $j$ gives the cyclic volume $p_j$ for the total count. [Note XXXI, Sections 4–5](cyclic-probabilities.md) gives $p_4=1/6+10\pi/(27\sqrt3)$ and a finite integral for every $p_j$.

For a forest there is an exact polynomial formula

$$
D_G(n)=\sum_{\sum b_i=n}\prod_{ij\in E(G)}(1+b_i b_j).
\tag{8}
$$

Indeed all binary pair counts between zero and $b_i b_j$ are attainable. A leaf's occurrences can be inserted around the existing occurrences of its neighbor according to any such binary word, preserving all earlier counts. This also works for absent neighbors. Expanding in the binomial basis as above shows polynomiality.

## 5. A sharp loss for graphs with cycles

**Theorem 4.** If $G$ contains a cycle and has no isolated vertices, the error in (2) is negative of order exactly $n^{E-1}$. In particular

$$
a(n)=\frac{p_3}{5040}n^8-\Theta(n^7).
\tag{9}
$$

For every graph containing a cycle, even with isolated vertices, the error in (4) for $S=\varnothing$ is $-\Theta_G(n^{2e-1})$.

The issue is the difference between real feasibility and feasibility with prescribed integer multiplicities. Near one boundary of a cycle body, discrete probabilities must pay for the distance to a much coarser grid.

### 5.1. A boundary inequality for every cycle

Consider independent variables in cyclic order $Y,X_1,\ldots,X_l$ with $l\ge2$. Use coordinates

$$
s=\Pr(Y<X_1),\qquad q_i=\Pr(X_i>X_{i+1})\quad(1\le i<l),
\qquad z=\Pr(X_l<Y).
$$

The internal coordinates have been complemented, which preserves the grids and volumes. In this section $\mathbf q=(q_1,\ldots,q_{l-1})$ denotes the internal coordinates. For a threshold $y$ put $F_i(y)=\Pr(X_i>y)$, $F=F_1$ and $G_0=1-F_l$. At a random threshold $Y$ we have $\mathbb E F=s$ and $\mathbb E G_0=z$. Independence gives $q_i\ge F_i(1-F_{i+1})$ at every threshold. No ties with $Y$ occur almost surely.

Define the functions

$$
R_1(u)=u,\qquad R_{i+1}(u)=1-\frac{q_i}{R_i(u)}\quad(i<l-1),
\qquad g(u)=\frac{q_{l-1}}{R_{l-1}(u)} .
$$

We suppress the dependence on $\mathbf q$. We will exhibit a closed box of positive volume in the interior of the $(s,\mathbf q)$ cube and constants $c,w>0$ with both properties below.

* Throughout the box the entire interval $g(s)-w\le z\le g(s)$ is feasible for real variables.
* For any realization using a word of positive multiplicities, throughout the same box,

$$
g(s)-z\ge c\,\mathbb E|F-s|\ge c\,\operatorname{dist}(s,b_{X_1}^{-1}\mathbb Z).
\tag{10}
$$

**Choice of neighborhood.** Start at the limiting parameters given by $r_1=1$, $r_2=\cdots=r_{l-1}=1/2$ for the intermediate indices, $r_l=0$ and $q_i^*=r_i(1-r_{i+1})$. At $(u,\mathbf q)=(1,\mathbf q^*)$ all $R_i$ are positive, $g(1)=1$ and $-g'(1)>0$. Fix a small compact neighborhood within $u\le1$, $\mathbf q\in[0,1]^{l-1}$ on which the $R_i$ and $q_i$ are bounded away from zero, $-g'\ge a>0$ and $|g''|\le K$. All constants in the next paragraph are uniform there. We use the formula for $g$ even when it exceeds one.

**Two nearby thresholds.** Whenever $(F,\mathbf q)$ belongs to this neighborhood, the inequalities at the threshold give $F_i\ge R_i(F)$ for $i<l$. Moreover

$$
D=g(F)-G_0\ \ge\ \kappa \big(q_1-F(1-F_2)\big)\ge0
\tag{11}
$$

for some $\kappa>0$. For $l=2$ this follows by division by $F$. Otherwise $F_2-R_2(F)$ is the expression in parentheses divided by $F$. The maps $v\mapsto1-q_i/v$ thereafter have derivative at least $q_i$ between the positive values used in the comparison. This propagates the lower bound through the last step to $F_l-(1-g(F))$.

For a second threshold use primes. If both are in this neighborhood and $F>F'$, the first threshold is smaller. Taking the union of the two rectangles witnessing $X_1>X_2$ gives

$$
q_1\ge F'(1-F'_2)+(F-F')(1-F_2).
$$

Indeed, in addition to the rectangle at the higher threshold, take $X_1$ between the two thresholds and $X_2$ at or below the lower one. If $1-F_2\ge q_1/2$, apply (11) to $D'$ using this bound. Otherwise $D\ge\kappa q_1/2$. Interchanging thresholds as needed, we obtain $D+D'\ge c_1|F-F'|$ with a uniform $c_1>0$.

**Averaging.** Take $\eta>0$ small enough that $K\eta<\min(c_1/4,a/2)$. Shrink it further as needed to keep $[1-2\eta,1]$ inside the chosen range for $u$. Now take $(s,\mathbf q)$ sufficiently near the limiting point so that $s>1-\eta/4$ and $1-a\eta/2<g(s)<1$. These strict conditions admit a positive-volume closed box inside the cube. Indeed we can perturb $r_1$ slightly below one and $r_l$ slightly above zero, then set $s=r_1$, $q_i=r_i(1-r_{i+1})$ and take a small box about this interior point.

Let $N=\{|F-s|\le\eta\}$, $P=\Pr(N)$ and $L(u)=g(s)+g'(s)(u-s)$. We have $P\ge1/2$ by Markov's inequality on $1-F$. Off $N$ we necessarily have $F<s-\eta$, so $L(F)-G_0\ge(a/2)|F-s|$. On $N$, Taylor's formula gives $L(F)-G_0\ge D-(K\eta/2)|F-s|$.

Set $D=0$ off $N$ for the following expectations. For independent copies write $W=\mathbb E[\mathbf 1_N\mathbf 1_{N'}|F-F'|]$ and $V=\mathbb E[\mathbf 1_{N^c}|F-s|]$. The two-threshold estimate gives $\mathbb E[\mathbf 1_N D]\ge c_1W/(2P)$. Also

$$
\mathbb E[\mathbf 1_N |F-s|]\le W/P+V.
$$

Indeed replace $s$ by the mean of $F'$ and apply Jensen. On $N\cap (N')^c$ use the triangle inequality through $s$ and move the resulting term with coefficient $1-P$ to the left. Since $\mathbb E L(F)=g(s)$, these inequalities give

$$
g(s)-z\ge\frac{c_1-K\eta}{2P}W+\frac{a-K\eta}{2}V
\ \gg\ \mathbb E|F-s|.
$$

For a word $F$ takes values in the indicated grid, proving (10).

**Feasibility up to the boundary.** Set $Y=0$. For $i<l$ give $X_i$ one positive position of mass $R_i(s)$ and one negative position with the rest. These masses are strictly between zero and one on a sufficiently small box. Order the positions increasingly on each side, realizing the first $l-2$ internal failure probabilities. For $0\le v\le g(s)$ give $X_l$ mass $g(s)-v$ at the highest negative position, mass $v$ at the lowest positive one and mass $1-g(s)$ at the highest positive one, using fresh slots. The last internal failure probability is exactly $R_{l-1}(s)g(s)=q_{l-1}$, and $z=g(s)-v$. This proves the first property with any positive $w$ below the minimum of $g(s)$ in the box.

### 5.2. Counting missing grid points

Choose a shortest cycle, so there are no edges among its vertices other than its own. Write $h=l+1$ for its length. Call contents balanced here if $b_i\ge\gamma n$ for all nonisolated vertices, where $\gamma>0$ is fixed and small. In the box of Section 5.1 take $s=k/(b_Y b_{X_1})$ with the residue of $k$ modulo $b_Y$ between $b_Y/4$ and $3b_Y/4$. There are $\Omega_{G,\gamma}(n^2)$ choices, by counting whole periods. Each of the $l-1$ internal probabilities also has $\Omega_{G,\gamma}(n^2)$ grid choices. For each list so obtained take $z$ on the grid of denominator $b_{X_l}b_Y$ in

$$
[g(s)-c/(8b_{X_1}),\,g(s)].
$$

For large $n$ the interval lies in the real-feasible region, but all its $\Omega_{G,\gamma}(n)$ grid values violate (10). This gives $\Omega_{G,\gamma}(n^{2h-1})$ missing grid points on the cycle.

Each such point extends to $\Omega_{G,\gamma}(n^{2e-2h})$ grid points of $Q_G$. Add vertices one at a time. In a finite realization of the old coordinates choose for each previous neighbor a distinct atom of mass at least $1/q$, using Section 2. At each such atom insert mass $1/(2q)$ of the new variable, putting the remainder to the far left. Split the old atom around its insertion in an arbitrary proportion. This keeps all old comparisons fixed, and each new comparison varies independently in an interval of length at least $1/(2q^2)$. Thus each new edge has $\Omega_{G,\gamma}(n^2)$ grid choices. Reapply the finite reduction before the next step. Isolated vertices need no coordinates. We have found $\Omega_{G,\gamma}(n^{2e-1})$ real-feasible grid points missing at each balanced content vector.

### 5.3. The full grid count and the sign of the error

For any contents with positive multiplicities on nonisolated vertices, the total number of points of $Q_G$ on the product grid of denominators $b_i b_j$ is

$$
|Q_G|\prod_i b_i^{d_i}+O_G(n^{2e-2}).
\tag{12}
$$

Indeed $Q_G$ is semialgebraic by Section 2 and [real quantifier elimination, Theorem 7.14](https://homepages.math.uic.edu/~marker/Banff/orsay.pdf). Each order of the supports uses polynomial probability expressions and simplex constraints. In a fixed quantifier-free description each coordinate line cuts the set into a bounded number of intervals and points, by counting roots after ignoring identically zero polynomials. Replace one coordinate grid sum at a time by the integral times the denominator. The one-dimensional discrepancy is $O_G(1)$ uniformly in the other coordinates. Each of the other $e-1$ sums or scaled integrals costs at most $n^2+1$. This proves (12). If a nonisolated vertex has zero count, the leading product is zero and at least one pair coordinate is forced to zero, so the same upper bound holds for the word count.

At the maximum with just contents fixed, (4) and its uniqueness assertion imply balanced contents for all sufficiently large $n$ and small fixed $\gamma$. Subtract the missing points from (12) and use the maximum of the leading product. The matching lower estimate follows from (4).

For the total count suppose all $d_i>0$. The sum $\sum_{\sum b_i=n}\prod b_i^{d_i}$ has zero coefficient at degree $E-1$. Indeed write

$$
\sum_{b\ge0} b^d z^b=\frac{P_d(z)}{(1-z)^{d+1}}\qquad(d\ge1).
$$

Then $P_d(1)=d!$ and $P'_d(1)/P_d(1)=(d+1)/2$, by starting with $P_1=z$ and applying $z\,d/dz$. The numerator $P=\prod_i P_{d_i}$ therefore satisfies $P'(1)/P(1)=(E+1)/2$. In the coefficient of $P(z)/(1-z)^{E+1}$, the degree $E-1$ contributions of $P(1)\binom{n+E}{E}$ and $-P'(1)\binom{n+E-1}{E-1}$ cancel. Summing the grid upper estimates over all contents therefore gives the leading term in (2) with error $O_G(n^{E-2})$. There are $\Omega_G(n^{q-1})$ balanced content vectors for small enough $\gamma$. Their missing points subtract at least a constant times $n^{E-1}$. The lower estimate in (2) completes Theorem 4. $\square$

If $h$ vertices are isolated, take $P_0=1$ for their numerator factors. Then $P'(1)/P(1)=(E+1-h)/2$, so the full grid benchmark acquires the additional term $hEv_G n^{E-1}/2$, where $v_G=|Q_G|\prod_i d_i!/E!$. For a graph with a cycle, the same argument gives

$$
D_G(n)=v_G(n+h/2)^E-\Theta_G(n^{E-1}).
$$

The sign here refers to the shifted benchmark.

## 6. Ternary words and individual sections

For the triangle, contents and one count per pair determine all scattered counts through length two. Repeated-letter counts are $\binom{b_i}{2}$ and the reverse counts are given by complementation. Conversely for $n\ge2$ the two-letter counts determine the contents since each occurrence participates in $n-1$ position pairs, counting both of its possible roles. The identification with A140348 uses the counts through length two also at $n=0,1$.

In (2) we have $E=8$ and $\prod_i d_i!=8$. The published value of $p_3$ gives (1), and Theorem 4 gives (9). With only contents fixed the maximum is

$$
B_\varnothing(n)=\frac{p_3}{729}n^6-\Theta(n^5).
$$

We next compute the largest section obtained by fixing one edge.

**Proposition 5.** With contents and just one of the three comparisons fixed, the maximum number of possible remaining lists is

$$
\frac{\log 2}{64}\,n^4+O(n^3).
\tag{13}
$$

With contents and two comparisons fixed the exact maximum is $\lfloor n^2/4\rfloor+1$.

**Proof.** In cyclic coordinates $x,y,z$ use the [Trybuła–Suck criterion as recorded by Vuksanovic and Hildebrand, Lemma 2.3](https://arxiv.org/pdf/2012.05198#page=7). It requires

$$
\min(x+yz,y+zx,z+xy)\le1
$$

and the same inequality on complementing all three entries. For fixed $x$ let $g(x)$ be the area excluded by the first inequality in the $y,z$ square. This requires $x+y>1$. The complementary exclusion requires $x+y<1$, so the section area equals $1-g(x)-g(1-x)$. For $x+y>1$ the upper endpoint allowed by the first inequality is

$$
U(x,y)=\max\{(1-x)/y,(1-y)/x,1-xy\}.
$$

Integrate $1-U$ from $y=1-x$ to $1$. Put $\alpha=(\sqrt5-1)/2$. For $x\le1/2$ the first candidate dominates. For $1/2\le x\le\alpha$ use the second, first and third successively, splitting at $y=x$ and $y=(1-x)/x$. For $x\ge\alpha$ use the second then third, splitting at $y=1/(1+x)$. This gives

$$
g(x)=
\begin{cases}
x+(1-x)\log(1-x), & 0\le x\le 1/2,\\
(1-x)^2/x-(1-x)\log((1-x)/x^2), & 1/2\le x\le\alpha,\\
x^2/(1+x), & \alpha\le x\le 1 .
\end{cases}
$$

Write $h(x)=g(x)+g(1-x)$. For $1/2\le x\le\alpha$ we have

$$
h'(x)=(2x-1)/x^2+\log((1-x)/x).
$$

This derivative is concave, since $h''(x)=2(1-x)/x^3-1/(x(1-x))$ decreases there. It vanishes at $1/2$ and equals $\alpha+\log\alpha>0$ at $\alpha$, using $\log u>1-1/u$ for $0<u<1$. For $x\ge\alpha$ we have $h'(x)=1-(1+x)^{-2}+\log x$, increasing from the same positive value. By symmetry the largest area is attained uniquely at $x=1/2$ and equals $\log 2$. This calculation is also related to the coordinate densities obtainable from the order statistics in [Vuksanovic and Hildebrand, Theorem 3](https://arxiv.org/pdf/2012.05198#page=4).

The proportions in (4) are $1/4,1/4$ at the endpoints of the fixed edge and $1/2$ at the third letter. The product factor is $1/64$, proving (13). With only one pair count left there are at most the product of its two multiplicities plus one possibilities. Omit the third letter and balance the other two to attain the bound by adjacent exchanges. $\square$

## 7. Natural boundaries

For a nonnegative integer sequence $u(n)=v n^D+O(n^{D-1})$ with $v>0$ and integer $D\ge1$, the ordinary series $U(z)$ has radius one. The elementary sums of powers give

$$
\lim_{z\uparrow1}(1-z)^{D+1}U(z)=D!\,v .
$$

If $v$ is irrational this finite limit rules out a rational function with rational coefficients. By [Pólya–Carlson, as stated in Yu, Theorem 1](https://arxiv.org/pdf/2312.00428#page=1), continuation through any arc of the unit circle would give a quotient of integer polynomials. Thus the circle is a natural boundary. Using an explicit leading volume to exclude rationality has a precedent in [Stoll's work on higher Heisenberg groups](https://doi.org/10.1007/s002220050090).

By the Hermite–Lindemann theorem, $\log(\sqrt5-1)$ and $\log 2$ are transcendental, since each is a nonzero real logarithm of an algebraic number. Hence $p_3$ is transcendental. This completes Theorem 1 and gives natural boundaries also for the two maximum sequences with leading constants $p_3/729$ and $(\log 2)/64$.

More generally, (2) and the block product prove the same natural-boundary statement for the total count on any cactus with at least one cycle and all cycles triangles, or with at least one cycle and all cycles of length four. Indeed $p_4$ is transcendental by the formula in Section 4, and a positive integer power of a transcendental number is transcendental. The same argument applies to the maximum with only contents fixed. This reasoning gives no conclusion about irrationality of products involving both $p_3$ and $p_4$.
