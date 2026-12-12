# XXIV. Distinct powers in arbitrary groups

**13 December 2026** · [Kourovka Notebook 20.100](https://arxiv.org/pdf/1401.0300#page=173) · [Scope and review](../REVIEW-III.md) · [中文导读](../README.md)

## 1. Results and scope

[Zhi-Wei Sun, Conjecture 4.1](https://arxiv.org/pdf/1811.10503v6#page=14) asks whether an $n$-element subset of a group with no elements of orders $2,\ldots,n+1$ can be listed as $a_1,\ldots,a_n$ with

$$
a_1,\ a_2^2,\ \ldots,\ a_n^n
$$

pairwise distinct. We prove this for **all sufficiently large $n$**. We also prove it for every $n$ when at most nine of the chosen elements generate any one nontrivial finite cyclic subgroup. In particular all $n\le9$ are covered. The large-size threshold comes from a theorem on group tables. We do not settle every intermediate size.

For finite groups [Dingying Ma, Theorems 1.1–1.4](https://arxiv.org/pdf/2611.13582v1#page=1) treats $n\le6$ and arbitrary $n$ when no four elements generate the same cyclic subgroup. [Ma's §9](https://arxiv.org/pdf/2611.13582v1#page=16) singles out $n=7$ and the class bound four. The trureturing repository already reports Lean proofs for [seven elements](https://www.trureturing.org/research/ma-2026-distinct-powers-seven/) and [classes of size at most four](https://www.trureturing.org/research/ma-2026-distinct-powers-four/). Our arguments are independent of those proofs. We use a published computational classification of small Latin arrays.

Let $A$ have size $n\ge1$ in a group $G$, possibly infinite and nonabelian. For every nontrivial finite cyclic subgroup $C$ write

$$
A_C=\{a\in A:\langle a\rangle=C\},\qquad
k=\max\big(\{1\}\cup\{|A_C|:1<|C|<\infty,\ C\text{ cyclic}\}\big).
$$

Let $R\ge 10$ be an absolute integer threshold for [Müyesser and Pokrovskiy, Theorem 1.4](https://arxiv.org/pdf/2204.09666v3#page=4). Write $[n]=\{1,\ldots,n\}$. Consider the condition

$$
k\le7\qquad\text{or}\qquad k\ge R\qquad\text{or}\qquad n\ge4k-4. \tag{1}
$$

**Theorem 1.** Suppose every prime factor of every finite nontrivial order occurring in $A$ is greater than $n+1$. Sun's conclusion holds if (1) holds or $k\le9$. In particular it holds whenever $n\ge4R-8$.

If the prime factors need only exceed $n$, the sole exception in these ranges is that $n+1$ is an odd prime and $A$ consists of all nonidentity members of a cyclic subgroup of order $n+1$.

Indeed, if the order of some element is a multiple of a prime $p$, a power of that element has order $p$. Thus Sun's hypothesis implies our prime-factor hypothesis. No hypothesis on unrelated torsion is needed.

Here is the more general result behind (1). Let $E$ be any set of $n$ distinct positive integers. Assume that for each prime $p$ dividing the finite order of some member of $A$, the residues of $E$ modulo $p$ are **nonzero and pairwise distinct**. In particular $p>n$. Set $U_m=(\mathbb Z/m\mathbb Z)^\times$.

**Theorem 2.** Under the residue hypothesis, if (1) holds or if $k=8$ and $n\ge15$, there exists a bijection $\sigma:A\to E$ such that the powers $a^{\sigma(a)}$ are pairwise distinct, with exactly the following obstruction.

* The number $n$ is even, and all members of $A$ generate the same finite cyclic subgroup $C=\langle g\rangle$ of order $m>1$.
* Writing $A=\{g^b:b\in B\}$ with $B\subseteq U_m$, both $B$ and $E\bmod m$ are cosets of the same subgroup $H\le U_m$ of order $n$.

Here $H$ is necessarily cyclic. The condition is independent of the choice of generator because changing $g$ multiplies $B$ by a unit. The extra small cases in Theorem 1 will use the specific exponents $[n]$.

## 2. Separating the classes

Raising $a\in A_C$ to an exponent in $E$ preserves its generated subgroup, since each exponent is a unit modulo $|C|$. Hence powers from different classes cannot collide. The identity stays fixed and every positive power of an infinite-order element has infinite order.

The infinite-order elements can receive any prescribed subset of $E$ of the correct size. Draw an arrow $a\to b$ between distinct infinite-order elements if $a^j=b^i$ for some $j>i$ in $E$. Along a directed cycle we could raise successive equalities to powers to get $a^{\prod j}=a^{\prod i}$ with $\prod j>\prod i$, which is impossible. Assign the prescribed exponents in increasing order along a topological ordering. Any collision would give an arrow with the larger assigned exponent at its tail.

We can now work with an array $T$ having rows $a\in A$ and columns $j\in E$. Put $T(a,j)=a^j$ on the finite nonidentity rows. On all other rows use separate fresh symbols for every cell. A **Latin array** has distinct entries in each row and in each column. This array is Latin by the residue hypothesis and the fact that taking a unit power permutes the generators of a finite cyclic subgroup. Treat each fresh row as its own class. All occurrences of any symbol lie in one row class, each class having size at most $k$.

A **transversal** selects one cell per row and per column, with distinct symbols. A transversal gives the desired bijection after reordering the exponents on the infinite-order rows as above. Conversely a valid bijection gives a transversal.

## 3. An exchange bound for Latin arrays with row classes

**Lemma 3.** Suppose a Latin array of order $n$ has a partition of its rows into classes of size at most $k$, with each symbol confined to one class. If $k\ge3$ and $n\ge4k-3$, then it has a transversal.

**Proof.** Choose a permutation of columns $j_x$ indexed by the rows $x$ maximizing the number of distinct selected symbols $T(x,j_x)$. Assume some row $a$ has a repeated selected symbol. Let $C$ be its class, $h=|C|$ and $e=j_a$. Call a symbol new if it was not selected.

For at least $n-2h+2$ rows $d$ outside $C$, the symbol $T(a,j_d)$ is new. Indeed $C$ has at most $h-1$ selected symbols, one already occupying column $e$ in row $a$. For any such $d$, let $D$ be the class of $d$. Exchanging $j_a$ and $j_d$ would improve the permutation unless $T(d,e)$ is already selected in another row $v$ of $D$. Choose one such $v=v(d)$. The map $d\mapsto v(d)$ is injective by column distinctness in column $e$.

We seek a row $c\notin D$, $c\ne a$, for the following rearrangement.

| Row | New column |
| --- | --- |
| $a$ | $j_d$ |
| $d$ | $e$ |
| $v$ | $j_c$ |
| $c$ | $j_v$ |

For each $d$ first require that $T(v,j_c)$ avoid the old selected symbols of $D\setminus\{d\}$. Of the $n-|D|-1$ candidates this rules out at most $|D|-2$, since one forbidden symbol occurs at $j_v$, already excluded. If $c\in C$, also require $T(c,j_v)\ne T(a,j_d)$. This costs at most one more candidate by column distinctness. There remain at least $n-2k$ candidates per $d$.

Finally require $T(c,j_v)$ to avoid the old selected symbols of the class of $c$ with rows $a,c$ removed. For fixed $c\ne a$, this fails for at most $k-1$ choices of $d$, or $k-2$ if $c\in C$, because $d\mapsto j_v$ is injective. A suitable pair therefore exists if

$$
(n-2h+2)(n-2k)>(n-1)(k-1)-(h-1).
$$

The difference is smallest at $h=k$ and then increases with $n$ in the stated range. At $h=k,\ n=4k-3$ the difference is $k-2>0$.

The exchange preserves every old symbol of $D$ except possibly that of $d$, since $d$ takes the old symbol of $v$. Row $v$ adds a symbol distinct from all these retained ones. Class $C$ gains at least one distinct symbol. If $c\notin C$, removing $a$ costs nothing and the class of $c$ also does not lose ground. If $c\in C$, removing both $a,c$ loses at most one symbol since $a$ had a repeated one, and the two replacements are distinct from each other and from those retained. This contradicts maximality. $\square$

**Boundary extension.** For $k\ge8$ the conclusion holds also at $n=4k-4$. Indeed if the class sizes are $m_i$, the last bad-pair count improves to $\sum_i m_i(m_i-1)-2(h-1)$ by using the actual sizes, excluding row $a$ and allowing one fewer forbidden symbol for each remaining row of $C$. By convexity the sum is maximized at sizes $k,k,k,k-4$, so it is at most $n(k-1)-4(k-4)$. At the worst value $h=k$ the difference in the required strict inequality is now $2k-14>0$.

## 4. Subarrays of group tables

For subsets $B,X$ of equal size in a group use the array with entries $bx$ in row $b$ and column $x$. Translating the rows on the left and the columns on the right does not affect the existence of a transversal.

**Proposition 4.** Let $1\le |B|=|X|=k\le7$ in any group. The array has no transversal if and only if one of the following holds.

1. $B=bH$, $X=Hx$ for a subgroup $H$ which is cyclic of order $2,4,6$ or isomorphic to $S_3$.
2. For an elementary abelian group $H$ of order eight, $B=b(H\setminus P)$ and $X=(H\setminus Q)x$, where $P,Q$ are two-element subsets of $H$ with equal sums in additive notation.

This gives the small sizes of the group-table question in [Müyesser and Pokrovskiy, §7, Conjecture 7.1](https://arxiv.org/pdf/2204.09666v3#page=68), with explicit left and right translations. Our deleted-pair condition uses a right translate for the columns. The linked preprint prints a left translate there. These agree for abelian groups. To see the distinction more generally, let $H=\langle(12),(34),(56)\rangle$ in $S_6$, let $Y=H\setminus\{1,(12)\}$ and take $B=Y$, $X=Y(23)$. Case 2 prevents a transversal. Yet $B^{-1}B=H$ and $X^{-1}X=(23)H(23)\ne H$. Thus the two sets cannot both be left translates of six-element subsets of one group of order eight. Nor can they be cosets of a subgroup of order six.

**Proof.** A table of an even cyclic group cannot have a transversal. The product of all group elements is the unique involution, whereas multiplying all entries of a transversal in two ways would make that product equal its square. In $S_3$ applying the sign homomorphism gives the same contradiction, since three elements are odd. In case 2 the selected sums would have total zero, whereas six distinct elements of $H$ have nonzero sum, equal to the sum of the two omitted ones.

For the converse we use [Best, Hendrey, Wanless, Wilson and Wood, Table I and the discussion on p. 93](https://users.monash.edu.au/~davidwo/papers/LatinTransversals.pdf#page=10) and [their Theorem 5, p. 94](https://users.monash.edu.au/~davidwo/papers/LatinTransversals.pdf#page=11). Their computer-assisted classification gives transversals for orders three and seven. Order one is immediate. At order two, failure of both diagonals gives $b_2^{-1}b_1=x_2x_1^{-1}=x_1x_2^{-1}$, giving case 1.

At orders $k=4,5,6$, respectively, absence of a transversal implies that $d=|BX|$ is at most $5,6,8$, respectively. For $r\in B^{-1}B$, intersection of the corresponding two translates of $X$ gives

$$
|X\cap rX|\ge2k-d>k/2.
$$

Thus $B^{-1}B\subseteq XX^{-1}$. Intersecting the translates $Bx$ proves the reverse inclusion. The common set $H$ is a subgroup, since $rX$ and $sX$ for $r,s\in H$ meet inside $X$, giving $s^{-1}r\in XX^{-1}$. Moreover

$$
k^2=\sum_{r\in H}|X\cap rX|\ \ge\ k+(|H|-1)(2k-d).
$$

This bounds $|H|$ by $5,6,8$ in the three respective cases. We can translate $B,X$ into $H$, since they lie in $bH,Hx$ respectively.

If $|H|=k$, the only full tables left to consider beyond case 1 are the group of order five and the four-group. Pair equal elements in the former. In the latter fix zero and cycle the three nonzero elements.

If $|H|=k+1$, the array omits one row and one column. For a cyclic group of odd order move both omissions to zero and pair equal elements. For the cyclic group of order $2s$, use rows $0,\ldots,2s-2$ and pair $i$ with $i$ for $i<s$ and with $i+1$ otherwise. The sums are distinct even residues followed by distinct odd residues. Independent translations place the two omissions wherever required. For $S_3=\langle a,b:a^3=b^2=1,\ bab=a^{-1}\rangle$ use the following lists, then translate.

$$
\begin{array}{c|ccccc}
\text{row}&a&a^2&a^2b&b&ab\\
\text{column}&a&b&a^2&a^2b&ab\\
\text{product}&a^2&a^2b&b&a&1
\end{array}
$$

The only remaining possibility is $k=6,\ |H|=8$. Every symbol in $H$ occurs, since $k>|H|/2$. Table I gives a unique transversal-free type of order six with eight symbols up to relabeling rows, columns and symbols and transposing. It comes from the elementary abelian group of order eight with two rows and two columns deleted. Any two rows there share a symbol, and when two opposite corners of a rectangle agree, so do the other two. This property survives all the allowed operations.

In our table those two equalities imply $(b_2^{-1}b_1)^2=1$. Every element of $H=B^{-1}B$ therefore squares to the identity, so $H$ is elementary abelian. Let $P,Q$ denote the deleted pairs. The frequency of $s$ is $4+|P\cap(s-Q)|$. If the pairs have equal sums, two symbols occur six times and the others four times. If their sums differ, four symbols occur five times and the others four times. The first pattern already occurs in a transversal-free example by the obstruction proved above. Uniqueness therefore rules out the second pattern, proving Proposition 4. $\square$

**Corollary 5.** Suppose $B,X\subseteq U_m$ have size $k$, and reduction of $X$ modulo some prime $p\mid m$ is injective. If $k\le7$ or $k\ge R$, the product array has a transversal unless $B,X$ are cosets of the same cyclic subgroup of even order $k$.

For small $k$ this follows from Proposition 4. For $k\ge R$ use [Müyesser and Pokrovskiy, *A random Hall-Paige conjecture*, Theorem 1.4](https://doi.org/10.1007/s00222-025-01328-x), also [preprint pp. 4–5](https://arxiv.org/pdf/2204.09666v3#page=4). The threshold applies to the cardinality of the two prescribed subsets in an abelian group. The alternatives for failure are two cosets of a common subgroup with nontrivial cyclic Sylow two-subgroup, or translates of an elementary abelian two-group with two points omitted on each side and a relation between the omissions. In both size ranges the deleted-pair alternative is impossible, because the image of an elementary abelian two-group in $\mathbb F_p^\times$ has size at most two. In the full coset case injectivity on $X$ gives injectivity on the subgroup, which must therefore be cyclic. $\square$

## 5. Proof of Theorem 2 and the progression case

If $k=1$, Section 2 suffices. If $k\ge8$ and $n\ge4k-4$, Lemma 3 and its boundary extension apply.

For $k=8,\ n\ge15$, reserve a class of eight rows and fix a cell $(b,y)$ there. Its symbol occurs in at most seven other columns in these rows. Select seven outside rows and seven columns different from $y$, including all those other columns. The resulting Latin array has a transversal by Best et al. Assign the other outside rows greedily, avoiding $y$ and previously used columns. At every step at least eight columns are available and at most seven are forbidden by symbols. Among the eight remaining columns the fixed symbol occurs only once in the reserved class. Select $(b,y)$ and complete the other seven rows by the same order-seven theorem.

In the remaining ranges reserve a class $A_C$ of maximum size $k$, and write $A_C=\{g^b:b\in B\}$ for a generator $g$ of $C$ of order $m$. Greedily assign distinct exponents to all other rows, keeping the selected symbols distinct. At least $k+1$ choices remain at every step and at most $k-1$ are forbidden by previous rows of the same class.

The remaining exponents reduce to a $k$-set $X\subseteq U_m$. The task in the reserved class is exactly the product array of Corollary 5. Suppose it fails. Then $B,X$ are cosets of a common even cyclic subgroup $H$ of size $k$.

If $k<n$, exchange the exponent of a fixed outside row with a reserved exponent. Some exchange preserves distinctness outside the reserved class, since at most $k-1$ replacements are forbidden. The new reserved set $X'$ has exactly $k-1$ members in common with $X$, by injectivity on the entire set $E$ modulo $m$. But the subgroup $H=B^{-1}B$ is determined by $B$, and two cosets of $H$ cannot overlap in exactly $k-1$ elements when $k\ge2$. Corollary 5 now gives a transversal. If $k=n$, we have exactly the stated obstruction, and the product argument of Proposition 4 proves impossibility. This proves Theorem 2. $\square$

For $E=\{u,u+d,\ldots,u+(n-1)d\}$ with $u,d>0$ and the same residue hypothesis, suppose the obstruction occurs and $n\ge4$. A generator $h$ of $H$ has order $n$ modulo every prime $p\mid m$, since reduction is injective on the coset $E$. Thus $h-1$ and $h^2-1$ are units modulo $m$. Multiplication by $h$ permutes $E$ modulo $m$, so its first and second power sums both vanish modulo $m$. Now

$$
12\left(n\sum_{x\in E}x^2-\left(\sum_{x\in E}x\right)^2\right)
=n^2(n^2-1)d^2.
$$

As $n,d$ are units modulo $m$, we have $m\mid n^2-1$. Every prime factor of $m$ exceeds $n$, forcing $m=n+1$ prime. Conversely in this case the residues run over all units, and taking all nonidentity elements gives the obstruction.

For $E=[n]$ and $n=2$, a coset containing $1$ is a subgroup, so the obstruction forces $m\mid 2^2-1=3$. For other two-term progressions one should retain Theorem 2's general criterion. This proves Theorem 1 throughout (1) and when $k=8$, $n\ge15$.

## 6. The single classes of sizes eight and nine at small moduli

We now take $E=[n]$. First consider a single class, with $n=8$ or $9$. Each prime factor of its order $m$ is at least $11$, even under the weaker hypothesis in Theorem 1. We must find a transversal in $B\times[n]$ in $U_m$, where $|B|=n$. We handle prime $m=p\le 144$ here. Section 7 treats order eight for every $m\ge121$, and Section 8 treats order nine for $m=121,143$ and $m>144$. This covers all possible composite moduli as well.

### The permanent test

For a positive integer $u$ coprime to $p-1$, write $B=\{b_1,\ldots,b_n\}$ and put $P_u(n)=\operatorname{per}(i^{u(j-1)})_{1\le i,j\le n}$. If $P_u(n)\not\equiv0\pmod p$ we are done. In fact, summing

$$
\det\big((b_i\pi(i))^{u(j-1)}\big)_{1\le i,j\le n}
$$

over permutations $\pi$ of $[n]$ gives $P_u(n)\det(b_i^{u(j-1)})$ by the determinant expansion. The latter determinant is a nonzero Vandermonde modulo $p$. Thus some assignment has distinct products. This uses the alternating-polynomial idea in [Ma, §6](https://arxiv.org/pdf/2611.13582v1#page=10), allowing a power automorphism first.

Here are the exact arithmetic checks. For reproducibility take $P_u(\varnothing)=1$ and successively compute

$$
P_u(S)=\sum_{i\in S}i^{u(|S|-1)}P_u(S\setminus\{i\}),\qquad P_u(n)=P_u([n]).
$$

This expansion down the last column needs at most 512 subset values per run. The ordinary permanents are

$$
\begin{aligned}
P_1(8)&=280486193644638162542592,\\
P_1(9)&=35123514116515156931718809604096.
\end{aligned}
$$

| Size | Prime divisors of $P_1(n)$ between 11 and 144 | Other tests |
| --- | --- | --- |
| 8 | $11,17,61$ | $P_3(8)\equiv5\bmod 11$, $P_3(8)\equiv11\bmod 17$, $P_7(8)\equiv20\bmod 61$ |
| 9 | $13$ | Direct table below |

### Nine elements modulo thirteen

Take discrete logarithms to base $2$ in $\mathbb F_{13}^\times$. The column set omits $6,7,10$ in $\mathbb Z/12$. Translate by $-6$ to make the omissions $0,1,4$. Write $a=10$ and $b=11$ as single digits. Translate the row set so the increasing triple of its omissions is lexicographically least. The following table gives the column string to pair in order with the **nine remaining rows in increasing order**.

| Column string | Triples of omitted rows |
| --- | --- |
| 528973b6a | 013, 014, 015, 017, 018, 024, 025, 027, 028, 029 |
| 9a53b7268 | 012, 019, 01a, 026, 036, 037, 038 |
| 6b8a23975 | 016, 048 |

Each of the three strings uses exactly the prescribed columns, and adding to the rows modulo twelve gives nine distinct sums in every entry of the table. To check completeness, the triples in the table are distinct least translates, as one sees by trying translations taking one of their three digits to zero. Each has twelve translates except $048$, which has four. This gives $18\cdot12+4=\binom{12}3$ triples.

## 7. Eight elements at large moduli

For rows $b,b'\in B$ let their weight be the number of ordered pairs of columns $(i,j)$ with $bi=b'j\bmod m$. This is symmetric in the rows. Write $W$ for the sum of the weights over unordered pairs of distinct rows. For a uniformly random permutation of the columns, the expected number of colliding pairs is

$$
\frac{W}{n(n-1)}.
$$

If $m>n^2$, any ratio of numbers from $[n]$ determines its reduced positive fraction uniquely, since cross multiplication gives differences smaller than $m$. If the row ratio is represented by such a fraction with maximum numerator or denominator $h$, its weight is $\lfloor n/h\rfloor$. Other pairs have weight zero.

Take $n=8$ and $m\ge121$. Suppose there is no transversal. Then no symbol occurs only once, since we could select it and use a seven-row transversal in the remaining array. Join two rows by a red edge for ratio $2$ and by a blue edge for ratio $7/5$, allowing inverses throughout. Let $a,b$ count the respective edges, and let $z$ count zero-weight pairs. Each color has degree at most two. Moreover $a\le7$. Otherwise the eight rows are a union of full multiplication-by-two orbits. Their common orbit length divides eight, forcing $m\mid255=3\cdot5\cdot17$, impossible.

Every row must have a collision partner for each of columns $5,7$. Such a collision has weight one, as neither prime has a different multiple in $[8]$. The sixteen requirements account for at least $16-b$ distinct weight-one pairs, since only a blue pair can serve two of them. Red edges have weight four and every remaining weight is at most two. Thus

$$
W\le 2\binom82+2a-(16-b)-2z=40+2a+b-2z.
$$

At a vertex of red and blue degrees $d_1,d_2$, there are $d_1d_2\ge2d_1+2d_2-4$ paths with that center and one edge of each color. There are at least $4(a+b-8)$ such paths in total. Their endpoint ratios are $10/7,14/5$ or their inverses, all of weight zero. Indeed comparison to any ratio from $[8]$ has nonzero cross difference of magnitude less than $121$. Any endpoint pair has at most four possible centers by the degree bound. Hence $z\ge\max(0,a+b-8)$, giving

$$
W\le48+a\le55<56.
$$

The expectation is less than one, a contradiction. This finishes the single class of size eight.

### All cases with largest class eight

Only $8<n<15$ remains when $k=8$. Assign the class of eight the exponents $[8]$ as just proved. For the remaining $n-8$ rows apply Theorem 2 to the consecutive interval $9,\ldots,n$. By Section 5 the only possible obstruction is a remaining pair when $n=10$. The ratio of $9,10$ must have order two modulo the order of this pair's cyclic group. That order must divide $10^2-9^2=19$, hence equals $19$. The two elements are inverses.

In the class of eight write $P$ for the eight products already obtained in $U_m$. If any row can change its exponent to $9$ or $10$ without colliding, pass the vacated exponent to the inverse pair along with the remaining exponent. Their sum is at most $18$, so this works. If no change works, then $9B=10B=P$ because both translates have size eight. Multiplying the elements in each set and cancelling the product of $B$ gives

$$
m\mid\gcd(10^8-9^8,10^8-8!)=\gcd(56953279,99959680)=1,
$$

a contradiction. Thus all cases with $k=8$ in Theorem 1 hold.

## 8. Nine elements at large moduli

We now take $n=9$ and $m=121,143$ or $m>144$, with all prime factors at least $11$. Suppose the array has no transversal. We give two incompatible bounds for the same weight $W$ as in Section 7.

### 8.1. Repetitions force a lower bound

For a symbol occurring $s$ times in the array let $Y$ count its occurrences selected by a random permutation. Since these cells use distinct rows and columns,

$$
\mathbb E\binom Yj=\frac{\binom sj}{9\cdot8\cdots(10-j)}.
$$

For nonnegative integer $Y$ the indicator of $Y\ge2$ is at most $\binom Y2-2\binom Y3+3\binom Y4$. This is equality through four and the right side increases thereafter. Consequently

$$
72\Pr(Y\ge2)
\le \binom s2-\frac27\binom s3+\frac3{42}\binom s4
\le \frac{55}{84}\binom s2+\frac s4.
$$

The slack in the last inequality is $s(s-3)(s-4)(15-s)/336$, nonnegative for integers $1\le s\le9$. Every permutation repeats some symbol by assumption, and the sums of $s$ and $\binom s2$ over symbols are $81$ and $W$ respectively. A union bound gives

$$
72\le\frac{55}{84}W+\frac{81}{4},\qquad W\ge80. \tag{2}
$$

### 8.2. Two graphs on the rows

Join two rows in a graph $T$ if their ratio, in either orientation, belongs to $\{2,3,3/2\}$. In a graph $H$ use those ratios and also $4,4/3$. Write $a$ for the number of pairs of ratio $2$ up to inversion, and $e(J)$ for the edge count of a graph $J$. By the weight calculation of Section 7,

$$
W\le36+e(H)+e(T)+a. \tag{3}
$$

Here weight four is possible only for ratio $2$ up to inversion, weight at least three means an edge of $T$, and weight at least two means an edge of $H$. We have $a\le8$. Indeed multiplication by two has order greater than nine in $U_m$. For powers up to six this is immediate by size, and the next three differences $2^j-1$ are $127,255,511$, with $255=3\cdot5\cdot17$ and $511=7\cdot73$. None is divisible by an allowed $m$ in this section. Thus the ratio-two graph consists of paths and isolated vertices.

Call a cell unique if its symbol occurs just once. Two unique cells in distinct rows and distinct columns would give a transversal by completing the remaining seven rows using Best et al. Thus all unique cells lie in one row or all lie in one column.

**Claim.** Except possibly for one row, every row $v$ has two distinct partners $w$ with a collision $vi=wj$ where $i\in\{5,7\}$ and $j\in[9]$.

If a row has no unique cell, use its cells in columns $5,7$. They cannot have a common partner, since $5/j=7/j'$ modulo $m$ implies equality as rational numbers and then $j=5,j'=7$, forcing the partner to be $v$. This proves the claim if the unique cells lie in a single row, or there are none.

Otherwise all unique cells lie in one column, with at least two such cells. Consider any row containing one of them. Every other cell in that row has multiplicity at least three. Indeed if its symbol occurs twice, deleting the row and the unique column leaves a unique copy unless the second copy lies in the deleted column. In that case delete the column and a different row having a unique cell there, leaving the first copy unique. Either deletion allows selection of the deleted unique cell, the surviving unique copy and a transversal of order seven, a contradiction. At least one of columns $5,7$ is outside the unique column, so that cell gives two different partners. This proves the claim.

Call the rows satisfying the claim ordinary. In $T$ both partners are at distance at least three from the given row, with disconnected vertices counted at infinite distance. In $H$ the same holds with just one possible exception,

$$
m=121,\quad i=7,\quad j=8,\quad w=16v,\quad
v\ \longleftrightarrow\ 4v\ \longleftrightarrow\ 16v. \tag{4}
$$

In (4) the displayed middle vertex is the only possible common neighbor. To check these facts, a product of at most two allowed ratios in $H$ has numerator and denominator at most $16$ with prime factors only $2,3$. It cannot equal $i/j$ rationally since $i$ is $5$ or $7$ and $j\ne i$. A cross difference for a congruence is less than $144$ in magnitude. For a nonzero multiple of $121$ or $143$, writing $i/j=u/v'$ in residues, we need $ju-iv'\ge121$ since $iv'\le112$. This requires $u=16$ and $j\in\{8,9\}$, as the next smaller possible numerator is $12$. Substitution gives only $128-7=121$ with $v'=1$. The ratio $16$ requires two steps of ratio four. In particular both partners are always nonneighbors even in $H$.

### 8.3. Edge counts

Locally use the integer coordinates $(x,y)$ for ratios $2^x3^y$. All adjacency tests among neighbors of one vertex agree with the rational ones, since the product of three ratios has numerator and denominator at most $4^3<m$. For $T$ the same holds for relations of length four since $3^4<m$.

**First, $e(T)\le16$.** The six possible neighbors in $T$ induce a hexagon, as seen from the step vectors $\pm(1,0),\pm(0,1),\pm(1,-1)$. In particular $T$ has no four-clique. Nonadjacent distinct vertices have at most two common neighbors. Indeed a sum of two steps other than zero or a single step uses either two equal steps or a pair of consecutive directions around the hexagon, unique up to order.

If every ordinary vertex has degree at most three, the degree sum is at most $8\cdot3+6$. Otherwise fix an ordinary vertex of degree $d=4,5$ or $6$ and take its closed neighborhood. The internal edge counts are at most $7,9,12$, respectively, by the hexagon. Among the $8-d$ outside vertices two are at distance at least three, and each other outside vertex has at most two edges into the closed neighborhood by the common-neighbor bound. For $d=4$ there are at most five edges among the four outside vertices. Thus the three total bounds are $7+4+5$, $9+2+3$ and $12+0+1$, proving the assertion.

**Next, $e(H)\le19$ except for a possible bound of $20$ at $m=121$.** The ten possible neighbors have the following coordinates.

| $y$ | possible $x$ |
| --- | --- |
| $1$ | $-2,-1,0$ |
| $0$ | $-2,-1,1,2$ |
| $-1$ | $0,1,2$ |

The outer layers are triangles with no edges between them. The middle layer is a path. Between consecutive layers each vertex has at most two neighbors in the other layer. Hence five chosen neighbors span at most eight edges and six span at most eleven. Explicitly, for layer sizes $t,c,b$ the bound is

$$
\binom t2+\binom b2+\max(0,c-1)
+\min(tc,2t,2c)+\min(bc,2b,2c).
$$

For $t+c+b=5,6$ respectively, maximize over $0\le t,b\le3,\ 0\le c\le4$.

Every ordinary vertex has degree at most six by the two partners. For any vertex $v$ let $D$ be its closed neighborhood in $H$. Each ordinary neighbor $w$ of $v$ can have a partner inside $D$ only via (4), since the distance is at most two. The middle vertex would have to be $v=4w$. At most one ordinary neighbor has this property. Thus a vertex of degree seven or more is impossible. It would be exceptional, and all but at most one of its neighbors would require two partners outside $D$, where there is at most one vertex.

If a vertex has degree six, $|D|=7$. For an ordinary center the two outside vertices are its partners. At most one edge joins them to $D$ in total, by (4) and the uniqueness of the middle vertex. For an exceptional center all six neighbors are ordinary. All but at most one require both outside vertices as partners and hence have no neighbors outside. Even that one needs at least one outside partner. Thus again at most one edge leaves $D$. We obtain $e(H)\le6+11+1+1=19$.

Suppose now the maximum degree is at most five. If some ordinary vertex has degree five, its closed neighborhood spans at most $5+8$ edges. Two of the three outside vertices are its partners. Together they have at most one edge to $D$, and none unless $m=121$. They share at most one edge with each other. The third outside vertex contributes at most five further edges. This gives $19$ or $20$ as claimed. If every ordinary degree is at most four the degree sum is at most $8\cdot4+5$.

Combining these bounds with (3) gives $W\le79$ unless $m=121$ and $a=8$. In that case the ratio-two paths form a single path, so $B$ is a translate of the first nine powers of two. The residues of $2^j$ for $1\le j\le8$ are

$$
2,4,8,16,32,64,7,14\pmod{121}.
$$

Only the first two belong to the allowed ratios of $H$ or their inverses. Hence $e(H)=8+7=15$, and again $W<80$. This contradicts (2), proving the nine-element case. $\square$

## 9. All cases with largest class nine

Take $k=9$. The bound in (1) applies for $n\ge32$. For $9\le n\le16$ give the nine-row class the exponents $[9]$, using Sections 6 and 8. If any rows remain, they number at most seven and receive the consecutive tail by Theorem 2 and Section 5. The only obstruction needing a separate check is a pair for $n=11$. The order of its cyclic subgroup would divide $11^2-10^2=21$, impossible since all its prime factors exceed eleven.

For $17\le n\le31$ give a nine-row class the **last** nine exponents

$$
I_n=\{n-8,n-7,\ldots,n\}.
$$

The remaining problem uses the initial interval $[n-9]$, so induction on $n$ applies. All orders there still have prime factors greater than $n$, excluding the obstruction for size $n-9$. To justify the assignment of $I_n$, write $m$ for the order of the reserved subgroup.

If $m>n^2$, ratios again agree only when equal as rational numbers. For each reduced fraction $u/v>1$ its weight is

$$
\max\left(0,\left\lfloor\frac{n}{u}\right\rfloor
-\left\lceil\frac{n-8}{v}\right\rceil+1\right).
$$

If the weight is at least two, two different multiples of $u$ occur in $I_n$, so $u\le8$. More precisely some $j\ge1$ has $vj\ge n-8$ and $u(j+1)\le n$. Thus $j(u-v)+u\le8$ and $n\le8+(u-1)(8-u)\le20$. For $2\le u\le8$ the formula gives the following complete list of weights above one, all equal to two.

| $n$ | Ratios greater than one of weight two |
| --- | --- |
| 17 | $4/3$ |
| 18 | $6/5,\ 3/2$ |
| 20 | $5/4,\ 4/3$ |
| Other $n$ from 17 through 31 | None |

Each ratio accounts for at most nine unordered row pairs. Hence $W\le36+18<72$ and the expectation argument works.

If $m\le n^2$, then $m$ is a prime $p>n$. Use the permanent test in Section 6 with row indices in $I_n$ in place of $[9]$. For clarity, here is the full small-divisor calculation in compressed form. For $L_n=\prod_{n<p\le n^2,\ p\ {\rm prime}}p$ the nonunit values of $g_n=\gcd(P_1(I_n),L_n)$ and the replacement residues are

| $n$ | $g_n$ | $P_3(I_n)\bmod g_n$ |
| --- | --- | --- |
| 23 | 137 | 65 |
| 25 | 59 | 49 |
| 28 | 719 | 678 |

All other $g_n$ in the fifteen cases equal one. These checks can be reproduced with just integer addition, multiplication and division. For each $n$ discard multiples of $2,\ldots,n$ from the integers $n+1,\ldots,n^2$ and multiply the survivors to get $L_n$. Start with the empty subset value one. For subset sizes one through nine apply the last-column recurrence of Section 6 to all subsets of $I_n$, reducing modulo $L_n$ after each sum for $u=1$. Take the indicated gcd and repeat modulo that gcd with $u=3$ in the three nontrivial cases. All three primes are $2\bmod 3$, so cubing is an automorphism. This finishes the induction and Theorem 1. $\square$

## 10. What a smallest counterexample would require

Suppose Sun's original conjecture fails, with $n$ minimal. Then

$$
10\le k<R,\qquad k\le n<4k-4.
$$

No nonempty union of entire finite generator classes can be assigned its own final interval of exponents. Otherwise the rest could take the initial interval by minimality, with no cross-class collision. If the union is the entire set this is immediate without induction. Likewise the identity and infinite-order rows cannot occur, since they could be removed and then assigned the remaining exponents by Section 2.

In particular there is no singleton class and no class of size three through seven, by the progression argument of Section 5. A class of size two would have order dividing $n^2-(n-1)^2=2n-1$, hence the order must equal $2n-1$ and be prime. Its two members must be inverses. There is at most one such pair, since two could use $\{n-3,n\}$ and $\{n-2,n-1\}$, both having sum $2n-3$. There is also at most one class of size eight, since two such classes could take the last sixteen positions by Theorem 2.

There is a bound on the group orders to be checked at any fixed size. For any element $a$ there must be another $b$ in the same class with $a^n=b^i$ for some $1\le i<n$. Otherwise assign $n$ to $a$ and solve the remaining problem by minimality. In a class of size $j$ choose one such arrow $a\to b$ at each vertex. A cycle of length $s\le j$ forces the order $m$ of the class to satisfy

$$
m\mid n^s-\prod_{\nu=1}^s i_\nu,\qquad 0<n^s-\prod_{\nu=1}^s i_\nu<n^j.
$$

Realize each class on its own cyclic factor of a direct product. All assigned powers remain generators of their factors, so this preserves exactly the possible collisions. The resulting finite abelian group has the same prime-factor restriction and order less than $n^n$ by multiplying the bounds $m<n^j$ over the classes.

Thus a failure would already occur among a finite collection of finite abelian groups. The argument gives no practical numerical threshold $R$ and does not check the whole remaining range.
