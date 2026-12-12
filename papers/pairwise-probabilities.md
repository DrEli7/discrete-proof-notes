# XXXII. How large is the set of independent pairwise comparisons?

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

## 1. Results

Sample a target probability independently and uniformly for each of the $m=\binom n2$ pairs of $n\ge2$ objects. What is the chance of matching the entire list by comparing independent real random variables? [Vuksanovic and Hildebrand, Section 6, equation (6.1)](https://arxiv.org/pdf/2012.05198#page=20) ask this question after studying comparisons around a single cycle. In the [cycle problem](cyclic-probabilities.md) the chance tends to one. With all pairs present it goes to zero very rapidly.

Write $Q_n\subset[0,1]^m$ for the arrays

$$
p_{ij}=\Pr(X_i<X_j)\qquad(i<j)
$$

obtained by independent real variables with no pairwise ties. Use $p_{ji}=1-p_{ij}$. Allowing arbitrary dependence gives the linear ordering polytope $L_n$. Indeed every sample produces a permutation, and every random permutation can be realized by assigning its ranks to the variables. Write $|A|$ for $m$-dimensional volume.

**Theorem 1 (volume).** As $n\to\infty$,

$$
\begin{aligned}
\frac{e^{-1/2}+o(1)}{n}\ \le\ |Q_n|^{1/m}
&\ \le\ \frac{6e\log 4+o(1)}{n},\\
|L_n|^{1/m}&=\Theta(n^{-1/2}).
\end{aligned}
\tag{1}
$$

Consequently, among the targets attainable with dependence, the fraction attainable independently is $\exp(-\tfrac12 m\log n+O(m))$. The largest coordinate cubes about the all-halves point have side lengths of the same respective orders as the two volume roots.

To quantify a tournament realization, orient $i\to j$ if the demand is for $X_i<X_j$ to be more likely. One can negate all variables to use a larger-value-wins convention. For a tournament $T$ let

$$
\eta(T)=\sup_{p\in Q_n}\min_{i\to j\text{ in }T}(p_{ij}-1/2).
$$

**Theorem 2 (minimum advantage).** Every tournament admits a realization with a common winning probability at least $1/2+1/(16n)$ on all edges, using independent fair dice with at most $4n$ faces each and distinct labels. In fact

$$
[1/2-1/(16n),\,1/2+1/(16n)]^m\subset Q_n .
\tag{2}
$$

For a uniform random tournament,

$$
\Pr\{\eta(T)\ge 1000/n\}\le 2^{-\Omega(n^2)} .
\tag{3}
$$

Thus both the worst and the typical optimal advantage have order $1/n$, even if the upper bound allows arbitrary independent distributions. For each fixed $c>0$, with the same form of exceptional probability, every finite realization of advantage at least $c/n$ requires $\Omega_c(n^2)$ support points in total, even with arbitrary weights.

For a third measure of size, let $N_n(\epsilon)$ be the minimum number of closed balls of radius $\epsilon$ in average absolute error

$$
d(p,q)=\frac1m\sum_{i<j}|p_{ij}-q_{ij}|
$$

covering $Q_n$, with centers allowed anywhere in the ambient space.

**Theorem 3 (covering numbers).** Uniformly for $0<\epsilon\le 1/1024$,

$$
\log N_n(\epsilon)=\Theta\!\left(n^2\log\!\left(1+\frac{1}{n\epsilon}\right)\right).
\tag{4}
$$

In particular the logarithm has order $n/\epsilon$ at resolutions coarser than $1/n$. All logarithms are natural unless marked otherwise.

### Context

[Suck](https://doi.org/10.1016/S0165-4896(02)00020-3) studies independent random utility representations. [Akin, Theorem 4.14 and Corollary 4.15](https://arxiv.org/pdf/1901.09477#page=28) gives qualitative realizations of small multiples of arbitrary skew-symmetric deviations by continuous independent variables. We give uniform quantitative bounds, including the explicit finite construction in Section 3. We do not compute a limiting constant for either volume root or a simple general membership test for $Q_n$.

[Alon, Section 4](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=7) gives a universal dice advantage of order at least $1/(n^{3/2}\log n)$ and an upper bound of order $1/\sqrt n$ for most tournaments. See also [Alon et al., concluding remarks, item 3](https://web.math.princeton.edu/~nalon/PDFS/abkkw2.pdf#page=13) for the additive quality parameter and an earlier counting argument. [Angel and Davis](https://arxiv.org/pdf/1610.08595#page=7) already construct equal winning probabilities, with advantage $1/(2s^2)$ using $s$ faces of order $n$. The comparison here concerns achievable advantage. The worst number of faces for mere strict wins has long been known to have order $n/\log n$ by the ordering construction in Alon's Section 4.

## 2. A family of full dimension

**Finite reduction.** With finite disjoint supports, hold all but one variable fixed. Its $n-1$ incident probabilities form a convex combination of vectors corresponding to its possible values. By Carathéodory's theorem we can retain at most $n$ values. Repeat at each vertex. With at most $n$ atoms each, finitely many total orders of the positions suffice, and each gives a continuous image of a product of closed probability simplices, allowing zero masses. Their union is compact. For general laws, truncate and round on refining grids with distinct tiny offsets per variable. Independence is preserved and the comparison probabilities converge by the absence of ties. Thus this finite union is precisely $Q_n$, which also makes the supremum defining $\eta$ a maximum.

**A triangular family.** Use disjoint ordered blocks $1,\ldots,n$ on the line. Put $a=1/(n-1)$ and $b_j=(j-1)a$. In block $j$ give variable $j$ a central atom of mass $b_j$. Give each $i<j$ an atom on either side of that center, of masses $t_{ij}$ on the left and $a-t_{ij}$ on the right, for $0\le t_{ij}\le a$. Use increasing order of $i$ on the left and decreasing order on the right. All positions are distinct. Zero masses can be omitted. Each variable has mass $b_i+(n-i)a=1$.

Only within-block comparisons can depend on the parameters. For $i<j$ the contribution in block $j$ is $b_jt_{ij}$. In each later block $k$, the positions of $i$ surround those of $j$, so the contribution is $at_{ik}$. Hence

$$
p_{ij}=\mathrm{constant}_{ij}+b_jt_{ij}+a\sum_{k>j}t_{ik}.
$$

With second indices in descending order this is a triangular affine map with positive diagonal. The parameter box therefore gives

$$
|Q_n|\ge a^m\prod_{j=2}^n b_j^{j-1}
=(n-1)^{-2m}\prod_{j=1}^{n-1}j^j .
\tag{5}
$$

Taking logarithms, the weighted sum $m^{-1}\sum_{j=1}^{n-1}j\log(j/(n-1))$ tends to $2\int_0^1 x\log x\,dx=-1/2$. This proves the first lower bound in (1).

## 3. A cube centered at fair comparisons

Take a simple graph on the variables and give it any auxiliary orientation of maximum outdegree $D\ge1$. These arrows assign positions. They impose no restriction on the desired comparison signs.

Put $a=1/(2D)$ and $b_j=1-ad_j^+\ge1/2$, where $d_j^+$ is the outdegree. On the positive half-line give each vertex $j$ a separate block with a vacant midpoint.

* Put two atoms of $j$ at the extremes of its block, with masses $b_j/4$ each.
* For every arrow $i\to j$, put two atoms of $i$ inside that block, one on either side of its midpoint, with masses $t_{ij}$ and $a/2-t_{ij}$ respectively. Take $0\le t_{ij}\le a/2$.

Use distinct positions. Add an exact reflection of all these atoms on the negative half-line. The total mass of $i$ is $b_i+d_i^+a=1$. All laws are symmetric, so all comparison probabilities are $1/2$.

Now in every **positive** block move the two extreme atoms to the midpoint as one. The negative half remains unchanged. Only comparisons on the arrows into this block change. For $i\to j$, the previous contribution to $p_{ij}$ inside block $j$ was $ab_j/8$ and the new contribution is $b_jt_{ij}/2$. The order of all the interior atoms is preserved. There is no arrow in the opposite direction, so no further correction arises. We obtain

$$
p_{ij}=\frac12+\frac{b_j}{2}(t_{ij}-a/4)
\quad(i\to j).
\tag{6}
$$

Every edge varies independently over the closed interval about $1/2$ of radius $ab_j/8\ge1/(32D)$, with all nonedges fixed at $1/2$.

For the complete graph let $N$ be the smallest odd integer at least $n$, and use the regular auxiliary tournament on the residues modulo $N$ with positive differences $1,\ldots,D$, where $D=(N-1)/2$. Here $b_j=1/2$ throughout. Delete the extra variable if present, retaining the other laws. Since $D\le n/2$, this proves (2).

Taking $t_{ij}=0$ or $1/(4D)$ realizes any tournament with equal winning probabilities $1/2+1/(32D)$. All masses are multiples of $1/(8D)$. Split them into units of that size in tiny disjoint neighborhoods, preserving all comparisons between different variables. Ranking the positions gives distinct integer labels for $8D\le4n$ fair faces per die. This proves the construction part of Theorem 2.

## 4. A finite cover by boxes

**Lemma 4.** For each positive integer $h$, at most $4^{nh}$ coordinate boxes cover $Q_n$, each with sum of side lengths at most $3m/h$. The boxes can be indexed by nonnegative integer $n\times h$ matrices with row sums $h$ and column sums $n$. If the original variables have $s$ support points in total, a covering box can be chosen whose matrix has at most $s+h-1$ nonzero entries.

**Proof.** First take finite disjoint supports as in Section 2. For a support bound already given we use the original finite laws. Replace each law by equal mass on its $h$ quantiles at $(r-1/2)/h$ for $1\le r\le h$, counting repetitions and taking the leftmost support point where the distribution function attains or exceeds the threshold. The old and new distribution functions differ by at most $1/(2h)$, including left limits. Conditioning on the other variable, replacing one law changes a comparison by at most this much. Thus each coordinate changes by at most $1/h$ after both replacements.

Sort the $nh$ resulting positions, breaking repetitions consecutively. Split this list into $h$ consecutive blocks of size $n$. Let $c_{il}$ count the occurrences of $i$ in block $l$. Each of the $n$ rows is a weak composition of $h$ into $h$ parts, giving at most $\binom{2h-1}{h-1}^n\le4^{nh}$ matrices. Each original atom contributes a single run if it appears at all. A block boundary splits at most one run, giving the asserted sparsity bound.

For $i<j$, the contribution from different blocks is known exactly from the matrix. The uncertain same-block contribution lies between zero and $\sum_l c_{il}c_{jl}/h^2$. Allowing for the two quantile errors, the width needed for the original probability is

$$
w_{ij}=\frac2h+\frac1{h^2}\sum_{l=1}^h c_{il}c_{jl}.
$$

Since $\sum_i c_{il}=n$ and $\sum_i c_{il}^2\ge n$,

$$
\sum_{i<j} w_{ij}
=\frac{2m}h+\frac{1}{2h^2}\sum_{l=1}^h\left(n^2-\sum_i c_{il}^2\right)
\le\frac{3m}h .
$$

This proves the lemma. $\square$

Each box has volume at most $(3/h)^m$ by the arithmetic-geometric mean inequality. Consequently

$$
|Q_n|^{1/m}\le \frac3h\,4^{nh/m}.
\tag{7}
$$

Taking $h$ nearest to $m/(n\log4)$ for large $n$ gives the upper bound in (1) for $Q_n$. This estimate also bounds the side length of any coordinate cube contained in $Q_n$.

## 5. Almost all tournaments

Orient each box center according to the side of $1/2$ of each coordinate, resolving ties in a fixed way. If a tournament is realized with minimum advantage $\epsilon$ in that box, each disagreement costs at least $\epsilon$ in absolute error. By Lemma 4 the number of disagreements is at most $3m/(2h\epsilon)$.

For $0<t\le1/2$, the number of binary strings in a Hamming ball of radius $tm$ is at most $2^{H_2(t)m}$, where $H_2(t)=-t\log_2t-(1-t)\log_2(1-t)$. This follows by summing binomial probabilities at parameter $t$ and bounding each individual string probability below inside the ball.

Take $h=\lceil n/32\rceil$ and $\epsilon=1000/n$. The number of disagreements is at most $0.048m<m/16$. The number of centers is at most $2^{m/8+O(n)}$, and $H_2(1/16)+1/8<1$. Out of $2^m$ tournaments the fraction covered is therefore at most $2^{-\Omega(n^2)}$, proving (3).

For the support bound, fix $c>0$ and take $\epsilon=c/n$ and $h=\lceil48n/c\rceil$. This restricts disagreements to at most $m/32$. Suppose the total support size is at most $\alpha n^2$ for a fixed small $\alpha>0$. By the last assertion of Lemma 4, only matrices with at most $2\alpha n^2$ nonzero entries are needed for large $n$. Those with $u$ nonzero entries number at most

$$
\binom{nh}{u}\binom{nh-1}{u-1},
\tag{8}
$$

by choosing the positions and composing $nh$ into positive parts. Summing to $2\alpha n^2$ gives logarithm at most $O_c(\alpha\log(1/\alpha)n^2)$ for sufficiently small fixed $\alpha$, by $\binom{M}{u}\le(eM/u)^u$. Choose $\alpha$ so small that even after multiplying by the Hamming ball size the fraction of all tournaments remains exponentially small in $n^2$. This completes Theorem 2. $\square$

**A useful restriction of (3).** Fix $\delta>0$ and any set of at least $\delta m$ unordered pairs. Independently orient just these pairs by fair coin flips. Except with probability $2^{-\Omega_\delta(n^2)}$, the selected comparisons cannot all have advantage at least $C_\delta/n$ for a sufficiently large constant $C_\delta$. Indeed take $h=\lceil\delta n/64\rceil$ and $C_\delta=2048/\delta^2$. The error bound gives at most $3\delta m/64$ disagreements, under a sixteenth of the selected pairs. The logarithm to base two of the number of centers is at most $\delta m/16+O(n)$, so the same Hamming argument applies. The set of pairs must be chosen independently of these orientations.

## 6. The two scales of approximation

We prove (4). For $\epsilon\ge1/n$, taking $h=\lceil3/(2\epsilon)\rceil$ in Lemma 4 gives the upper bound $O(n/\epsilon)$ on the logarithm. For $\epsilon<1/n$ first cover at radius $1/n$. A ball of radius $R$ in this norm is covered by at most $(1+2R/\epsilon)^m$ balls of radius $\epsilon$. Indeed take a maximal subset with distances greater than $\epsilon$ and compare volumes of the disjoint balls of radius $\epsilon/2$ with the enlarged ball. This proves the required upper bound.

For a lower bound at the coarser scales, split the variables into parts of sizes $a=\lfloor n/2\rfloor$ and $b=n-a$, and put

$$
k=\min\{b,\lfloor 1/(512\epsilon)\rfloor\}.
$$

First use just $a+k$ variables. In Section 3 orient all edges of a complete bipartite graph from the $a$ variables to the $k$ variables. Then $D=k$ and every receiving variable has $b_j=1$. By (6) we can choose the $ak$ cross probabilities independently to be $1/2\pm1/(16k)$.

Expand the $k$ variables to $b$ by replacing each with at least $\lfloor b/k\rfloor\ge b/(2k)$ independent copies, making the group sizes as equal as possible. Perturb the finite supports into distinct nearby positions so that every comparison with the first part is unchanged. This makes the expanded lists admissible.

A greedy packing of binary strings of length $ak$ with Hamming distances at least $ak/4$ has size at least $2^{(1-H_2(1/4))ak}$ by the ball estimate in Section 5. For any two of its arrays the distance is at least

$$
\frac1m\frac{ak}{4}\frac{b}{2k}\frac1{8k}
=\frac{ab}{64km}\ge\frac1{128k}>2\epsilon .
$$

Thus $\log N_n(\epsilon)\gg n\min(n,1/\epsilon)$. This suffices down to scale $1/n$ and gives a bound of order at least $n^2$ below it.

Finally (2) gives a cube of side $1/(8n)$. Each ball for $d$ has volume $(2m\epsilon)^m/m!\le(2e\epsilon)^m$ by splitting it into orthant simplices. Hence $\log N_n(\epsilon)\ge m\log(1/(16en\epsilon))$. Combining these bounds proves Theorem 3. $\square$

## 7. Dependent comparisons

Put $K=2L_n-\mathbf 1$. Its vertices record signs for permutations, positive for $i$ preceding $j$ in coordinate $i<j$. Reversing permutations makes $K$ centrally symmetric.

### 7.1. A cube from a weighted ordering inequality

For coefficients $a_{ij}$ with $i<j$, extend by skew symmetry and zero diagonal. The support function $h_K(a)$ is the maximum over orderings of the sum of $a_{ij}$ for $i$ preceding $j$. The estimate $h_K(a)\gg n^{-1/2}\sum_{i<j}|a_{ij}|$ follows from [Alon, Theorem 2.1](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=3), orienting by the coefficient signs. We include a short argument.

Exchanging two disjoint adjacent blocks $S,T$ changes the score by $2|\sum_{i\in S,j\in T}a_{ij}|$ in absolute value. Both scores are in $[-h_K(a),h_K(a)]$. Hence

$$
h_K(a)\ge\max_{S\cap T=\varnothing}\left|\sum_{i\in S,j\in T}a_{ij}\right|.
$$

Choose $T$ by independent fair selections. Conditional on $i\notin T$, the sum of row $i$ into $T$ is distributed as $(\sum_j a_{ij}+\sum_j\varepsilon_j a_{ij})/2$ for independent fair signs. Its expected absolute value is at least $\|a_i\|_2/(2\sqrt3)$, where $a_i$ denotes the row. Indeed, adding a constant to a symmetric variable cannot decrease the expected absolute value. For a sum $X$ of independent fair signs with coefficients, $\mathbb E X^4\le3(\mathbb E X^2)^2$ by expansion and $\mathbb E X^2\le(\mathbb E|X|)^{2/3}(\mathbb E X^4)^{1/3}$ by Hölder.

For a fixed $T$ take $S$ to consist of the positive or the negative rows outside $T$, according to which gives larger absolute sum. This captures at least half the sum of absolute values. Since $\Pr(i\notin T)=1/2$,

$$
h_K(a)\ge\frac1{8\sqrt3}\sum_i\|a_i\|_2
\ge\frac1{4\sqrt{3(n-1)}}\sum_{i<j}|a_{ij}|.
$$

The right side is the support function of a centered cube. By separation the cube lies in $K$. Scaling back proves the dependent lower bound in (1).

### 7.2. Volume from random tournament scores

For each coordinate reflection $\sigma$ successively replace the current body $C$ by the Minkowski average $(C+\sigma C)/2$, starting with $K$. Volume cannot decrease. In a fiber with all other coordinates fixed, averaging its interval with its own reflection gives a centered interval of the same length inside the new fiber. Integrate the lengths. These operations commute. The final body $C_*$ is the average of all coordinate-sign images of $K$ and is invariant under independent sign changes. Thus

$$
\|x\|_1\le h_{C_*}(\mathbf 1)=\mathbb E_\varepsilon h_K(\varepsilon)
\quad(x\in C_*),
$$

where $\varepsilon$ has independent fair signs on the $m$ unordered pairs.

The upper bound $O(n^{3/2})$ for this expectation is a random tournament ordering estimate. See [Alon, Section 3](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=6) for the earlier discrepancy results. Here is a direct proof for the expectation. For each permutation repeatedly split each consecutive block into halves differing in size by at most one. Assign each unordered pair to the first split separating it. At level $\ell$, starting with zero, the number of assigned pairs is at most $n\lceil n/2^\ell\rceil/4=O(n^2 2^{-\ell})$ for $\ell<\lceil\log_2 n\rceil$, since a block of size $u$ contributes at most $u^2/4$.

At this level the child-block index of each vertex determines all assigned pairs and their relative order. Singletons can be carried along with an empty sibling. There are at most $(2^{\ell+1})^n$ possible signed sums. Each uses distinct independent signs. If $M$ sums each have at most $v$ terms, the exponential-moment bound $\mathbb E e^{tX}\le e^{t^2v/2}$ for each sum bounds the expected maximum by $\inf_{t>0}(\log M/t+tv/2)=\sqrt{2v\log M}$. No independence between the sums is needed. The expected maximum for this level is therefore

$$
O\!\left(n^{3/2}\sqrt{\ell+1}\,2^{-\ell/2}\right).
$$

The maximum of the sum over levels is bounded by the sum of their maxima. Summing the convergent series places $C_*$ in an $\ell^1$ ball of radius $O(n^{3/2})$. As in Section 6, its volume to the power $1/m$ is $O(n^{3/2}/m)=O(n^{-1/2})$. The same bound holds for $K$ and hence for $L_n$. This finishes Theorem 1. $\square$
