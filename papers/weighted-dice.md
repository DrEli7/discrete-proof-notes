# XXXIII. Fair dice with prescribed rankings of winning probabilities

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. The number of faces and the separation of levels

[Schaefer, Questions 4.4 and 4.5](https://arxiv.org/pdf/1706.08986#page=8) asks about the number of sides needed for tournament realizations and about realizing weighted directed graphs with winning probabilities depending on the weights. Here we impose a specific quantitative requirement. Equal weights must have equal winning probabilities, and larger weights must have strictly larger ones. We also allow a prescribed minimum separation between successive probabilities.

Let $n\ge2$, $m=\binom n2$, and $1\le k\le m$. Label the vertices of a tournament, and give its edges ranks $1,\ldots,k$, using each rank at least once. A realization consists of independent random variables without ties and real numbers

$$
1/2=p_0<p_1<\cdots<p_k,\qquad p_\ell-p_{\ell-1}\ge\epsilon\quad(1\le\ell\le k),
$$

such that on each edge $i\to j$ of rank $\ell$ we have $\Pr(X_i<X_j)=p_\ell$. Negate the variables if larger values are to win. We can choose the probabilities. The case $\epsilon=0$ still requires strict increase.

For a ranked tournament $T$, let $F(T,\epsilon)$ be the least common number of faces for fair dice, with all face labels distinct. Let $S(T,\epsilon)$ be the least **total** number of support points for finite laws of arbitrary weights. Put

$$
0\le\epsilon\le\frac1{32nk},\qquad
L=\min\left\{\log n,\ \log\frac1{n\epsilon}\right\},
\qquad L=\log n\ \text{at }\epsilon=0 .
\tag{1}
$$

We use natural logarithms.

**Theorem 1.** The worst case over all ranked tournaments satisfies

$$
\begin{aligned}
\max_T F(T,\epsilon)&=\Theta\!\left(\frac{n\log(2k)}{L}+\sqrt{nk}\right),\\
\max_T S(T,\epsilon)&=\Theta\!\left(\frac{n^2\log(2k)}{L}\right).
\end{aligned}
\tag{2}
$$

The constants are absolute. For a random $T$ with independent fair orientations and an independent uniform surjection from the pairs to the $k$ ranks, the same orders hold for $F(T,\epsilon)$ and $S(T,\epsilon)$ with probability $1-\exp(-\Omega(n^2))$, simultaneously for all $\epsilon$ in (1).

For example, even when all winning probabilities must be identical, the worst number of fair faces is of order $n/\log n$ if any positive advantage suffices and of order $n$ for advantage $1/(32n)$. At the other extreme, if all $m$ winning probabilities must be distinct and follow a specified order, the worst common number of fair faces is of order $n^{3/2}$ even without a prescribed gap.

The upper constructions also apply to simple oriented graphs with omitted pairs required to be fair. The lower bounds use tournaments. The range in (1) is a sufficient range for the constructions. We do not assert a sharp feasibility threshold in the constant multiplying $1/(nk)$.

### Previous results

[Alon, Section 4](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=7) gives the worst-case order $n/\log n$ for strict wins via a conversion from linear orders. His formula also gives a qualitative way to encode weights. For a single desired edge, reverse an order in which the two vertices are consecutive and restore their internal order. Using the original and modified reverse order gives a surplus on just that edge. Repeating such pairs according to the ranks and applying the conversion gives strictly increasing winning probabilities. [Akin, Theorem 4.14 and Corollary 4.15](https://arxiv.org/pdf/1901.09477#page=28) treats small skew-symmetric deviations with continuous variables. [Angel and Davis](https://arxiv.org/pdf/1610.08595#page=7) give equal winning probabilities with linearly many faces.

Our concern is the joint dependence on $n,k,\epsilon$. For the lower bounds we use the quantile cover and the random orientation estimate in [Note XXXII, Sections 4–5](pairwise-probabilities.md). We recall the estimates where they are used.

## 2. Building fair dice by changing ordered blocks

We prescribe a positive list of labeled faces, with a negative list formed by reflecting it exactly across zero. This makes every die symmetric, so every pair is fair. We then change the order within individual positive blocks, keeping the number of faces of each label in each block fixed. Only within-block win counts change. A gain of $u$ winning pairs for one comparison means a gain of $u/F^2$ in its probability when all dice have $F$ faces. We will also use blocks involving only one label, with their reflections, to bring all dice up to a common even size. These make no change to the win surpluses. Distinguish all positions and finally rank them to get distinct integer labels.

### 2.1. A uniform grid of attainable probabilities

Set

$$
D=\lfloor n/2\rfloor,\quad N=2D+1,\quad
t=\left\lceil\sqrt{k/(2D)}\right\rceil,\quad A=2t,\quad B=2Dt .
$$

Give the $N$ vertices a regular auxiliary tournament of outdegree $D$ by using differences $1,\ldots,D$ modulo $N$. Its arrows merely assign blocks. A possible dummy vertex will be removed at the end.

In positive block $j$, put $B/2$ faces of $j$ at either end. For each arrow $i\to j$ put $A$ faces of $i$ in the interior. We call $j$ the host of this block and the other labels its guests. Each die has $B+DA$ positive faces, hence $F=8Dt$ faces including reflections.

We can change the win count for each guest against the host from $AB/2$ to any integer in $[0,AB]$ independently. Indeed, line up the $B$ host faces and insert the $A$ faces of each guest into the gaps, including the exterior gaps. A single face can win against any number from zero to $B$ of the host faces. For a prescribed total, use the quotient on division by $B$ for the number of full wins, one partial face if necessary and the remaining faces for zero wins. The same gap can accommodate many guest faces. Choose the new order first, then use precisely its relative guest order in the original block before reflection. Thus no guest-guest comparison changes.

Each unordered pair occurs as host and guest in just one block. For rank $\ell$ choose the signed change

$$
\pm\ell\left\lfloor 2Dt^2/k\right\rfloor ,
$$

according to the desired winner, possible because $AB/2=2Dt^2\ge k$. Use zero for omitted pairs. Delete the dummy die if present, leaving all faces of the other dice intact. The resulting gap, including the first one, is

$$
\frac{\lfloor 2Dt^2/k\rfloor}{(8Dt)^2}\ge\frac1{64Dk}\ge\frac1{32nk}.
\tag{3}
$$

We have $F=O(n+\sqrt{nk})$. This suffices in (2) whenever $L\le8\log(2k+1)$. In that case we may also use the finite reduction in [Note XXXII, Section 2](pairwise-probabilities.md) to preserve all comparisons with at most $n$ atoms per variable. This gives the required upper bound on $S$.

### 2.2. Encoding a whole group by one position

Assume now $L>8\log(2k+1)$. Put

$$
g=\left\lfloor\frac{L}{4\log(2k+1)}\right\rfloor,\qquad
H=(2k+1)^g,\qquad Q=\left\lfloor\frac{n}{gkH}\right\rfloor .
$$

Here $g\ge2$, $H\le e^{L/4}$, $k<e^{L/8}/2$ and $n\ge e^L$. Thus $n/(gkH)>2e^{5L/8}/g>2$, giving $Q\ge n/(2gkH)$.

Partition the vertices into $\lceil n/g\rceil$ groups of size at most $g$. Give the groups a total order. A comparison between different groups will be handled at the earlier group. We describe the blocks for one group of $r$ hosts.

**First block.** Enumerate the $(2k+1)^r$ integer vectors in $[-k,k]^r$ in any order, one vector per slot. Attach a zero vector at both ends of the list as auxiliary endpoints. Each guest outside the group contributes one face to a slot. If the guest belongs to a later group, the coordinates of the chosen vector give the desired signed ranks for the hosts against this guest, positive when the host is to win. Use a zero for an omitted edge. If the guest belongs to an earlier group, use the zero slot. All guests in a slot keep the same relative order before and after the change.

For two consecutive vectors $u,v$ including the auxiliary endpoints, put faces of host $i$ between their slots as follows. With $d=v_i-u_i$, put $Q(-d)_+$ faces in the original order and $Qd_+$ in the new order, where $x_+=\max(x,0)$. The total number of faces of each host is the same in both orders since the path returns to zero. The change in its number of faces preceding slot $v$ is exactly $Qv_i$, by telescoping. Thus every comparison of a host to a guest gets precisely the required change, and comparisons among guests remain unchanged.

**Second block.** Delete the guests from the two orders of the first block and interchange the resulting orders, using the new one as the original and vice versa in a separate block of hosts only. All changes to comparisons among hosts now cancel. Both blocks have their own original negative reflections.

**Within a group.** For each internal pair use a separate block with $kQ$ faces of one vertex and a single face of the other. The single face can move from one end past exactly $\ell Q$ faces, with direction chosen according to the required winner. This changes only that edge. Reflect its original order as before. Omit this block for an absent pair.

The net surplus at rank $\ell$ is $\ell Q$. To bound the size, each host in the first block needs at most $2kQ(H+1)$ positive faces, by summing positive increments. Counting both host blocks, their reflections, guest appearances and internal pairs, the largest face count is at most

$$
8kQ(H+1)+2n/g+2kQ(g-1)\le12n/g.
$$

Indeed $H\ge3^g$, so $1/H\le1/9$ and $(g-1)/H\le1/9$. All counts are even. Pad to the largest with single-label reflected blocks. The common gap satisfies

$$
\frac Q{F^2}\ge\frac{g}{288nkH}>
\frac{g e^{5L/8}}{144}\frac{e^{-L}}{n}\ge\epsilon ,
$$

since $e^{5L/8}>3^5$ and $e^{-L}/n\ge\epsilon$. Finally $g$ is comparable to $L/\log(2k)$, so $F=O(n\log(2k)/L)$ and $S\le nF$. This proves all upper bounds.

## 3. An obstruction from the fair probability grid

Let $H_*$ be the set of pairs of rank greater than $\lfloor k/2\rfloor$. Except with probability $\exp(-\Omega(m))$ we have $|H_*|\ge m/100$. Indeed, if $k\ge m/2$, this follows from surjectivity. Otherwise first sample ranks independently and uniformly. Each is in the higher half with probability at least $1/2$. The chance of fewer than $m/100$ successes is at most

$$
2^{-(1-H_2(1/100))m}
$$

by the binary Hamming ball estimate, where $H_2$ is binary entropy in bits. Conditioning on surjectivity costs at most $e^k$, since the first $k$ assignments alone are distinct with probability $k!/k^k\ge e^{-k}$. The exponent remains negative because $(1-H_2(1/100))\log 2>1/2$.

Conditional on the ranks, the orientations on $H_*$ are independent fair choices. By the restriction at the end of [Note XXXII, Section 5](pairwise-probabilities.md), except with probability $\exp(-\Omega(m))$, no realization has advantage at least $C/n$ on every one of these pairs, for an absolute $C$. Here the order of sampling matters. The set is fixed before orienting its edges.

For $F$ fair faces the probabilities are on the grid with step $1/F^2$. The first winning level exceeds $1/2$ by at least $1/(2F^2)$ even when $F$ is odd. Every subsequent step is at least $1/F^2$. Consequently all edges of $H_*$ have advantage at least $k/(2F^2)$. This proves the lower bound $F\gg\sqrt{nk}$ simultaneously for every gap requirement.

## 4. How many ranked tournaments can small supports realize?

Put $d=2k$. A ranked tournament is a word of length $m$ on $d$ symbols, recording an orientation and a rank at every pair. The random model is uniform on the words using every rank. Their number is at least

$$
2^m k!\,k^{m-k}\ge d^m e^{-k}
=\exp((1-o(1))m\log d).
\tag{4}
$$

Indeed we can put a permutation of the ranks on the first $k$ pairs. Uniformity of the error follows by splitting at $k=\sqrt m$. We will show that, except for an exponentially small fraction of these words, any finite realization must have at least

$$
\alpha n^2\log d/L
\tag{5}
$$

atoms in total, for a sufficiently small absolute constant $\alpha>0$. This also gives the other term of the fair lower bound, since $n$ dice with $F$ faces have at most $nF$ atoms.

### 4.1. Gaps of at least $n^{-3/2}$

Here $\log32\le L=\log(1/(n\epsilon))\le(\log n)/2$ for large $n$. Work simultaneously over one integer band $j\le L<j+1$. Set

$$
h=\lceil128ne^{j+1}\rceil,\qquad A=\alpha n^2\log d/j .
$$

A realization violating (5) has at most $A$ atoms. By [Note XXXII, Lemma 4](pairwise-probabilities.md), its comparison vector is within total absolute error $3m/(2h)$ of a center indexed by a nonnegative integer $n\times h$ matrix with sum $nh$ and at most $A+h$ nonzero entries. In brief, take $h$ mid-quantiles of each law, sort the $nh$ positions and count labels in consecutive blocks of length $n$. Each atom gives at most one run before cutting.

We have $h=O(n^{3/2})=o(A)$ uniformly for fixed $\alpha$. Choosing the occupied cells and then their positive counts, we obtain at most

$$
\sum_{1\le u\le 2A}\binom{nh}{u}\binom{nh-1}{u-1}
$$

centers. The logarithm is at most

$$
4A\log\frac{e nh}{2A}+O(\log n)
=O\!\left(\alpha(1+\log(1/\alpha))n^2\log d\right).
\tag{6}
$$

Indeed $h\le129ne^{j+1}$, $\log d\ge\log2$ and $j\ge3$. Also $\log d\le L$ by (1), so $2A<nh$ for small $\alpha$.

Given the actual winning levels, classify each coordinate of a center by its nearest member of the ordered list

$$
1-p_k,\ldots,1-p_1,p_1,\ldots,p_k.
$$

Resolve ties toward the smaller member. Even without knowing the levels, sorting the center coordinates shows that the possible classifications form at most $\binom{m+d-1}{d-1}$ strings, by specifying consecutive segment lengths including empty segments. The logarithm of this number is $o(m\log d)$ uniformly. Use $d\log(m+1)$ for $d\le\sqrt m$ and $(m+d)\log2$ otherwise.

Every wrong classification costs at least $\epsilon/2$, so there are at most $3m/(h\epsilon)\le3m/128<m/16$ errors. A Hamming ball of radius $m/16$ on this alphabet has size at most

$$
2^{H_2(1/16)m}d^{m/16}\le d^{0.41m}.
$$

Combining this bound with (6) and choosing $\alpha$ sufficiently small, the total number of possible words in this entire band is at most $d^{0.7m}$ for large $n$. By (4) the exceptional probability is $\exp(-\Omega(m\log d))$.

### 4.2. Arbitrarily small gaps and strict rankings

For $\epsilon<n^{-3/2}$, including zero, $L\ge(\log n)/2$. We will count all strict ranked data realizable with total support at most $2\alpha n^2\log d/\log n$, without any lower bound on positive gaps.

We use a crude polynomial sign estimate and give the details to handle exact equalities. For $M$ polynomials $f_i$ of degree at most two in $s$ real variables, at most $(4M+3)^s$ different **strict** sign patterns occur in $[0,1]^s$. Choose one witness for each such pattern and take $\delta>0$ small enough that

$$
\Phi(x)=(s+1-\|x\|_2^2)\prod_{i=1}^M f_i(x)^2
-\delta\sum_{j=1}^s x_j^{4M+4}
$$

is positive at all these witnesses. If there are no patterns the bound is immediate. For each pattern maximize $\Phi$ on the closed ball $\|x\|_2^2\le s+1$ subject to the corresponding weak sign inequalities. At a zero of any $f_i$ or on the sphere the value is nonpositive. Thus each maximum gives an unconstrained critical point, and different patterns give distinct points.

At a critical point each equation $\partial_j\Phi=0$ expresses $x_j^{4M+3}$ as a polynomial of total degree at most $4M+1$. Repeated substitution, decreasing total degree, shows that polynomial functions restricted to the critical points are spanned by the $(4M+3)^s$ monomials with all exponents below $4M+3$. On any finite set of distinct points polynomials interpolate arbitrary values, for instance by taking products of affine functions separating individual pairs. This proves the claimed bound on points and patterns.

Now fix the order of $s$ atoms, specified by a word of length $s$ on the $n$ variable labels. The $s$ atom masses are the unknowns. Since comparisons depend only on their order, each raw comparison $q_e$ for the smaller-indexed vertex against the larger is a sum of products of two masses. Take all pairwise differences among these $2m+1$ polynomials.

$$
\{q_e,\ 1-q_e:e\text{ an unordered pair}\}\ \cup\ \{1/2\}.
$$

Their weak order records orientations and the order with ties of the **winning** probabilities, which uniquely gives all ranks by surjectivity. Including the complements is essential when the winners occur at opposite ends of the index order.

For this fixed atom order choose one mass vector for each feasible word of ranked outcomes. These witnesses form a finite set. Choose a single $\lambda>0$ smaller than every nonzero absolute difference occurring on the witnesses, or any positive value if all differences vanish. Replace every difference $f$ by the two polynomials $f+\lambda,f-\lambda$. Their strict signs distinguish negative, zero and positive values at every witness. We now have $M=O(m^2)$ polynomials of degree at most two, so the sign estimate bounds the count for this atom order by $(4M+3)^s$.

There are at most $n^s$ atom orders. Summing over $s\le2\alpha n^2\log d/\log n$ gives at most $\exp(O(\alpha n^2\log d))$ words. Reducing $\alpha$ if needed, (4) again makes the exceptional probability exponentially small in $m\log d$. This argument covers the entire small-gap range at once.

Finally there are only $O(\log n)$ bands in Section 4.1. Taking the union of their exceptions with those of Sections 3 and 4.2 proves both simultaneous typical lower bounds. In particular these bounds hold for some ranked tournament, proving the worst-case claims in (2). $\square$
