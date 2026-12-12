# XXVII. Product-preserving bijections for prescribed descents and left peaks

**13 December 2026 · Research draft** &nbsp; [Chinese overview](../README.md) · [Evidence and scope](../REVIEW-III.md)

We give explicit bijections for [Siegl, Problems 6.12 and 6.13](https://arxiv.org/pdf/2610.25036v1#page=29). Both maps work inside a fixed product in the symmetric group. The construction first sorts decorated permutations, then follows alternating paths to remove the extra choices. On the left-peak side there is one further operation on even cycles.

## 1. The two maps and a more general question

Write permutations of $[n]$, $n\ge1$, in one-line notation and compose by $(\pi\sigma)(k)=\pi(\sigma(k))$. Let $\operatorname{des}$ count indices $i<n$ with $\pi(i)>\pi(i+1)$, and $\operatorname{lpk}$ count indices $1\le i<n$ with $\pi(i-1)<\pi(i)>\pi(i+1)$, using $\pi(0)=0$.

**Theorem 1.** For either $s=\operatorname{des}$ or $s=\operatorname{lpk}$, put $U_i=\{\pi\in S_n:s(\pi)=i\}$. The algorithm in Sections 2–4 gives a bijection

$$
U_i\times U_j\longrightarrow U_j\times U_i,\qquad
(\pi,\sigma)\longmapsto(\sigma',\pi'),\qquad
\sigma'\pi'=\pi\sigma .
\tag{1}
$$

It needs neither the equality of the two factorization counts in advance nor a listing and ranking of the factorizations of a given product.

The group-algebra commutation identities themselves are known, as recorded in [Siegl, Theorems 6.8 and 6.10](https://arxiv.org/pdf/2610.25036v1#page=28). We use the ordinary and enriched $P$-partition product constructions of Gessel and Petersen. See [Fulman and Petersen, Proposition 3.4](https://arxiv.org/pdf/2004.01659#page=14) and [Petersen, Theorems 3.1, 3.3 and 3.5](https://arxiv.org/pdf/math/0508041#page=12). The task here is to extract bijections for **exact statistics on undecorated factors** from those constructions. We also determine when two entire arrays of factorization counts coincide, allowing different products, many factors and four peak conventions.

### Four peak conventions

For $1\le k<n$ let $d_k$ be the descent bit of $\pi$ at $k$. Specify two boundary bits $d_0,d_n$ and put

$$
P=\#\{k\in[n]:(d_{k-1},d_k)=(0,1)\}.
$$

We use a normalized statistic $s$ in the last case so that its minimum too is zero. The two parameters $\tau$ and $\eta$ will record alphabet length parity and first sign.

| Type | $(d_0,d_n)$ | Statistic $s$ | $\tau$ | $\eta$ |
|---|---|---|---|---|
| $L$ | $(0,0)$ | left peaks $P$ | 0 | $+$ |
| $R$ | $(1,1)$ | right peaks $P$ | 0 | $-$ |
| $I$ | $(1,0)$ | interior peaks $P$ | 1 | $-$ |
| $X$ | $(0,1)$ | exterior peaks minus one, $P-1$ | 1 | $+$ |

The exterior convention forces at least one transition $0\to1$. All formulas use the displayed normalized statistics, including for $n=1$.

## 2. The first bijection uses signed alphabets

A letter in a finite ordered alphabet has a sign $+$ or $-$. A decoration of $\pi$ is a weakly increasing sequence of letters along its one-line word. Within a constant-letter block the permutation values must increase for $+$ and decrease for $-$.

At any integer level $a\ge0$ use the following alphabets.

* For descents take $0,1,\ldots,a$, all positive.
* For peak type $T$, take the alternating signs starting at $\eta_T$, of length $2a+1+\tau_T$. In particular the left-peak alphabet is $0,-1,+1,\ldots,-a,+a$ in that order, with zero positive.

For alphabets $A,B$ form $B\otimes A$ on pairs $(b,h)$. Read $b$ in increasing order. Within a fixed $b$, read $h$ forwards if $b$ is positive and backwards otherwise. The new sign is the product of signs.

**Lemma 2 (decorated multiplication).** For fixed $\rho$, factorizations $\rho=\pi\sigma$ decorated by $A$ on $\pi$ and $B$ on $\sigma$ correspond bijectively to $B\otimes A$ decorations of $\rho$.

**Forward map.** From decorations $(a_k)$ and $(b_k)$ form

$$
c_k=(b_k,a_{\sigma(k)}).
\tag{2}
$$

Within each constant $b$-block the indices $\sigma(k)$ are monotone in the direction determined by $b$. Thus the inner letters are ordered correctly and ties give the product sign on the values of $\rho$.

**Inverse map.** Given $c_k=(b_k,h_k)$, sort the positions $k$ by $h_k$ in the original order of $A$. Break ties by $\rho(k)$, increasingly for a positive $h_k$ and decreasingly for a negative $h_k$. Let $\sigma(k)$ be the rank starting at one, and set

$$
\pi(\sigma(k))=\rho(k),\qquad a_{\sigma(k)}=h_k .
$$

This makes $(a_k)$ an $A$-decoration. Within a constant $b$-block, unequal inner letters have ranks ordered according to the sign of $b$. For equal inner letters the product sign on $\rho$ combines with the tie-breaking sign to give that same direction on the ranks. Thus $(b_k)$ is a $B$-decoration. The order of positions in the sort is forced by the original $A$-decoration, proving invertibility. $\square$

Apply (2) repeatedly, combining factors from the left. For ordinary descents the resulting alphabet is all positive, of length $\prod_h(a_h+1)$. For two left-peak factors the product alphabet alternates from $+$ and has length $(2a_1+1)(2a_2+1)$. In either case swapping levels leaves exactly the same ordered list of signs. Identify letters by rank and undo the sort with the levels swapped. This is the decorated bijection for (1).

For general peak types, an alternating inner list of odd length starts and ends with its first sign. Reversing it and negating the signs changes its first sign. For an even alternating list, reversing and negating leaves the list unchanged. In both cases the blocks alternate across their joins when the outer signs alternate. In factor order $T_1,\ldots,T_r$ with $r\ge1$, the total alphabet therefore has length and first sign

$$
N=\prod_{h=1}^r(2a_h+1+\tau_{T_h}),\qquad
\eta_*=\prod_{h=1}^{b}\eta_{T_h},
\tag{3}
$$

where $b$ is the first index of type $I$ or $X$, or $r$ if there is none. The total type $T_*$ is determined by $\eta_*$ and $\tau_*=\max_h\tau_{T_h}$. Its level is $(N-1-\tau_*)/2$. In particular, the signs of later factors cease to affect the first sign once an even alphabet appears.

## 3. Encoding the extra choices

The crucial property of the following codes is that every permutation of a given statistic uses **the same set of codes**. This holds even for two different peak conventions of the same alphabet parity. A weak composition here is an ordered list of nonnegative integers of prescribed sum. A negative sum allows no codes.

**Descents.** Record the $n+1$ gaps of the decoration from zero up to the first letter, between letters, and from the last letter up to $a$. Subtract one from every interior gap after a descent. The code is an arbitrary weak composition of $a-p$ into $n+1$ parts, with $p=\operatorname{des}(\pi)$. To invert, restore those ones and sum the gaps. At the minimum level $a=p$ the code is unique.

**Peaks.** Write $\xi=1$ for type $X$ and $\xi=0$ otherwise, and $m=a+\xi$. Realize the alphabet by listing

$$
-0,+0,-1,+1,\ldots,-m,+m,
$$

omitting the first letter when $d_0=0$ and the last letter when $d_n=1$. The two signs at zero are distinct formal letters. This list has precisely the length and signs in Section 2.

Write $r_k$ for the absolute level of the $k$th letter and $\epsilon_k$ for its negative-sign bit. The necessary and sufficient lower bounds on the gaps are

$$
\begin{aligned}
r_1 &\ge (1-d_0)\epsilon_1,\\
r_{k+1}-r_k &\ge
\begin{cases}
\epsilon_{k+1},&d_k=0,\\
1-\epsilon_k,&d_k=1
\end{cases}
\qquad (1\le k<n),\\
m-r_n &\ge d_n(1-\epsilon_n).
\end{aligned}
\tag{4}
$$

Indeed at equal absolute levels a rise needs the second sign positive, and a descent needs the first sign negative. These rules enforce both the order of letters and the rule for ties. A deleted initial letter cannot occur later, by weak increase, and similarly for the terminal letter.

Collect the terms on the right of (4) by their position $k$. The local costs are

| $(d_{k-1},d_k)$ | $01$ | $10$ | $00$ | $11$ |
|---|---|---|---|---|
| Cost | $1$ | $0$ | $\epsilon_k$ | $1-\epsilon_k$ |

Let $p=P-\xi$ be the normalized statistic. The number of $10$ transitions is $P+d_0-d_n$. Thus the two transition types together occupy $2p+\tau$ positions. Their signs are free. At every other position the cost determines the sign. This gives the following code.

1. Record the free signs in order, a word of $2p+\tau$ bits.
2. In the remaining list of $n-2p-\tau$ positions record the subset $S$ of ranks with cost one.
3. Subtract the lower bounds from the gaps. Record the resulting weak composition of $m-P-|S|=a-p-|S|$ into $n+1$ parts.

All choices of this form are allowed. Recover the signs, add the lower bounds back, and recover the letters by cumulative sums. At level $a=p$ only the $2p+\tau$ bits remain. For example, $213$ has a left peak at position one. At level one its four decorations are

$$
(0,-1,+1),\quad (0,+1,+1),\quad
(-1,-1,+1),\quad (-1,+1,+1).
$$

These codes give the ordinary and enriched order-polynomial series directly. Compare [Petersen, Theorems 4.5 and 4.6](https://arxiv.org/pdf/math/0508041#page=18). In particular, if $c_a(p)$ counts the decorations at level $a$, then

$$
\sum_{a\ge0} c_a(p)z^a=
\begin{cases}
z^p/(1-z)^{n+1},&\text{descents},\\[2mm]
2^{2p+\tau}z^p(1+z)^{n-2p-\tau}/(1-z)^{n+1},&\text{peaks}.
\end{cases}
\tag{5}
$$

## 4. Extracting the exact factors

Here is a version of the algorithm that also works for many factors. Take two lists of factor slots, called the source and target, and a fixed matching of their slots. Use descents throughout, or use peak types throughout with $\tau$ preserved by the matching. A list of levels $\mathbf a=(a_1,\ldots,a_r)$ is transported to the target along this matching. Prescribe products $\rho$ and $\rho'$ for the two lists.

Assume for now that at **every** list of levels we have a reversible map $F_{\mathbf a}$ between all decorated factorizations with the prescribed products and levels. For (1) this is the rank identification and inverse sort of Section 2 with two slots matched in reverse order and $\rho'=\rho$. We use this family to construct bijections on factorizations having the prescribed statistics exactly.

### Step A. Subtracting the smaller levels

Induct on $\sum_h a_h$. Each factor with a decoration at level $a_h$ has actual statistic $p_h\le a_h$. Call a decorated point exact if every $p_h=a_h$. On the nonexact points define a second bijection $B_{\mathbf a}$ by three operations.

1. Save each decoration as its code.
2. Apply the already constructed **undecorated** bijection for the actual statistics $\mathbf p$.
3. Move each code along its slot matching and decode it on the corresponding new factor, still using the original level of that slot.

The sum of the actual statistics is strictly smaller. Section 3 guarantees that the moved codes fit the new factors. This procedure has an inverse by saving the new codes, invoking the smaller inverse, and moving the codes back. At total level zero both nonexact sets are empty.

From an exact decorated source point, apply $F_{\mathbf a}$. If the target is nonexact, return by $B_{\mathbf a}^{-1}$ and apply $F_{\mathbf a}$ again. Continue until reaching an exact target. To prove termination, draw the two maps as edges between the source and target, kept as disjoint copies. Exact vertices have degree one and every other vertex has degree two. The component of the starting vertex is a finite path, and both end edges are $F_{\mathbf a}$ edges. Its other end is thus on the target side. Traversal backwards supplies the inverse. This is the subtraction form of the [Garsia–Milne involution principle](https://users.math.msu.edu/users/bsagan/Books/Aoc/GSM210.pdf#page=66).

For descents the exact codes are unique, so the construction is finished. For peaks, concatenate the free words in factor order at each end. We have obtained a bijection

$$
U\times\{0,1\}^D\longrightarrow V\times\{0,1\}^D,\qquad
D=\sum_h(2a_h+\tau_{T_h}),
\tag{6}
$$

where $U,V$ are the two undecorated sets at the prescribed statistics. Finish the induction at the current level by the following operation.

### Step B. Removing one bit at a time

For a bijection $M:A\times\{0,1\}\longrightarrow B\times\{0,1\}$ draw one edge for each matched pair between the underlying elements of $A$ and $B$. Record the two bits at the respective ends of that edge. Each vertex is incident to exactly one edge marked zero there and one marked one. Each component is an even cycle, possibly two parallel edges.

For each traversal once around a cycle, starting on the left, record the bit on the departing edge at each vertex. Among all starts on the left and both directions, take the lexicographically least word. **This determines a direction uniquely.** If a word $w$ occurred in both directions, index it from zero modulo the cycle length. The reverse start would be at an even offset $2h$, and departure in reverse uses the other local bit. Thus

$$
w_k=1-w_{2h-k}.
$$

Taking $k=h$ is impossible. Multiple minimizing starts in the same direction select the same edges. Keep every edge that goes left to right in this direction. Each vertex then has exactly one selected edge. This gives a bijection $A\to B$ and the selected edges read backwards give its inverse.

Remove the last bit in (6) repeatedly until none remain. This finite division procedure needs only the cycle containing the point being processed. For related general constructions see [Doyle and Conway, §5](https://math.dartmouth.edu/~doyle/docs/three/three.pdf#page=9) and [Bajpai and Doyle, Proposition 1, after Feldman and Propp](https://arxiv.org/pdf/1704.04089#page=3).

The two steps complete the induction, proving Theorem 1 for both statistics. The algorithm stays within the prescribed product throughout when $\rho'=\rho$. For equal levels in (1) one may simply take the identity. For a pair of distinct levels, one can choose one ordering and use the inverse for the other. There is no polynomial running-time assertion. $\square$

### A descent example where subtraction matters

Take $\pi=2314,\ \sigma=4213$, so the product is $4321$ and the levels are $(1,2)$. The unique exact decorations are $0011$ and $0122$. Number the product letters from zero. Formula (2) gives the rank word $1245$ since the ranks are $2b_k+a_{\sigma(k)}$. Read the same ranks as $3b'_k+h_k$. This gives $b'=0011$ and $h=1212$. Sorting produces the pair $(2413,2413)$ with decorations $1122,0011$. Its statistics are $(1,1)$, so it is **not exact** on the target side.

Use the identity at equal smaller levels. Moving the two codes back gives the same pair $(2413,2413)$ with decorations $0011,1122$ on the source side. Its rank word is now $2345$. Reading it in the target alphabet gives $b'=0111$ and $h=2012$. The sort returns

$$
(\sigma',\pi')=(3214,4123),\qquad 3214\cdot4123=4321.
$$

These statistics are $(2,1)$, so the path stops.

## 5. Which products have the same factorization counts?

For $r\ge1$, fix source and target lists of types and a matching of slots as in Section 4. Given a prescribed product $\rho$, the **array of counts** records, for each tuple of nonnegative integers, the number of factorizations with exactly those statistics in factor order.

**Theorem 3.** The source array at $\rho$ and target array at $\rho'$ agree under the matching if and only if the following test holds.

* For descents, $\operatorname{des}(\rho)=\operatorname{des}(\rho')$.
* For peaks, use (3) separately for the two lists to find $T_*$ and $T_*'$. The test is $s_{T_*}(\rho)=s_{T_*'}(\rho')$.

Whenever the test holds, each entry is matched by an explicit bijection.

**Proof.** The slot matching preserves the lengths of the individual alphabets at matched levels. The two total alphabets have the same length and, for peaks, the same $\tau_*$. Their signs may differ. Collapse the source factorization to a decoration of $\rho$ by Lemma 2. Encode this one decoration by Section 3 and decode the same code on $\rho'$ in its own total alphabet. The displayed test is exactly what makes the two code sets identical. Apply the target inverse sorts to obtain the required $F_{\mathbf a}$ for every tuple of levels. Section 4 now applies.

Conversely, equality of the arrays implies equality of all decorated counts by summing against the individual code counts, which match slot by slot. By Lemma 2 these are the decoration counts of the two total products. For a fixed parity, the counts distinguish different statistics at all sufficiently large levels. Indeed, the difference between (5) at consecutive feasible statistics $p$ and $p+1$ is

$$
\begin{cases}
z^p/(1-z)^n,&\text{descents},\\[2mm]
2^{2p+\tau}z^p(1+z)^{n-2p-\tau-2}/(1-z)^{n-1},&\text{peaks}.
\end{cases}
$$

In the second line feasibility of $p+1$ implies $n\ge2$ and the numerator exponent is nonnegative. In either case the coefficients are strictly positive from degree $p$ onwards. Taking arbitrarily large total levels proves necessity. $\square$

For instance, the order of any number of left and right peak factors may be changed while keeping their product. Swapping a right-peak factor past an interior-peak factor generally requires a change of convention. Write $T_j$ for the permutations of type $T$ statistic $j$. Formula (3) gives a product-preserving bijection

$$
R_j\times I_i\ \longrightarrow\ X_i\times R_j.
$$

Here $X_i$ means **$i+1$ exterior peaks**. For $n\ge3$ opposite first signs of the same total parity can always be distinguished by some product. For even alphabets use $(1,2,\ldots,n-2,n,n-1)$, with one interior peak and normalized exterior statistic zero. For odd alphabets use the identity, with zero left peaks and one right peak.

### A complete two-factor commutation table

For different statistics among descents and the four peak conventions, the table gives the sizes $n\ge1$ for which every pair of prescribed levels admits product-preserving exchange with both conventions kept on their corresponding factors. A statistic commutes with itself in this sense.

| Pair | Sizes admitting all exchanges |
|---|---|
| $L,R$ or $L,I$ or $L,X$ | All $n$ |
| $R,I$ or $R,X$ or $I,X$ | $n\le2$ |
| $\operatorname{des},I$ or $\operatorname{des},X$ | $n\le2$ |
| $\operatorname{des},L$ or $\operatorname{des},R$ | $n\le3$ |

For peak pairs this follows from (3) and Theorem 3, using that $S_n$ is abelian for $n\le2$. To check the remaining entries, denote the decreasing permutation by $w$. Its descent level $n-1$ is a singleton. Conjugation by $w$ reverses the descent bit string, which interchanges the interior statistic and normalized exterior statistic. These differ on $(1,2,\ldots,n-2,n,n-1)$ for $n\ge3$, since only the last comparison is a descent.

For left peaks at $n\le3$ the only possible classes are the identity and its complement, so both commute with any class sum. The right-peak class $R_j$ equals $L_j w$ because reversing the word reverses and complements its interior descent bits, exchanging runs of ones with runs of zeros. Each descent-number class commutes with $w$, so the right-peak and left-peak thresholds are the same.

For $n\ge4$ there is an explicit obstruction already at levels $(1,1)$. Fix $\rho=21345\cdots n$. At level one the ordinary and left-peak alphabets have sign words $++$ and $+-+$. In the two orders the total words are

$$
W_1=++--++,\qquad W_2=+-++-+.
$$

For any sign word $W$, the generating function counting its decorations of the identity with its first two values interchanged for $n\ge2$ by $t^{n-1}$ is

$$
\sum_{j=1}^{|W|}\big(j-1+\mathbf 1_{\{W_j=-\}}\big)
\frac{t(1+t)^{\#\{h>j:W_h=-\}}}
{(1-t)^{\#\{h\ge j:W_h=+\}}}.
$$

Fix the second letter to have rank $j$ starting at one. The first comparison is a descent, giving the prefactor. The remaining word rises, so a negative letter can occur at most once in the suffix beginning at position two. Substituting the two words and subtracting gives $-4t^3/(1-t)^3$. The terms with either statistic zero cancel since that factor is the identity. Each pair of exact level-one factors contributes four decorations by Section 3. Consequently the difference of the **undecorated** counts in the two orders, descents first minus left peaks first, is

$$
-\binom{n-2}{2}.
$$

This establishes the last row.

## 6. When can the entire descent sets be exchanged?

Fix a product $\rho$. Can we carry each factor's **exact descent set** along with it under a reordering?

**Theorem 4.** For any $r\ge2$ and any fixed nonidentity reordering of the $r$ slots, product-preserving bijections exist for every tuple of exact descent sets if and only if $\rho$ is the identity or the decreasing permutation $w$.

In fact, for every other $\rho$, and for **every** $1\le j<n$, even the following two classes have unequal counts in the two orders at $\rho$.

$$
A=\{\pi:\operatorname{des}(\pi)=1\},\qquad
B_j=\{\sigma:j\notin\operatorname{Des}(\sigma)\}.
$$

**Proof of necessity.** In a nonidentity reordering choose two slots whose relative order is reversed and require every other factor to have empty descent set. This forces the other factors to be the identity. If exchanges existed for all exact sets then the count for $(A,B_j)$ would equal that for $(B_j,A)$ by taking unions.

Replace $A$ in both orders by all permutations decorated at ordinary level one. Equivalently, assign a bit to every value in $[n]$ and form $\pi$ by putting the zeros in increasing value order followed by the ones in increasing value order. By Section 3 we obtain each member of $A$ once and the identity $n+1$ times. The latter contributions cancel between the orders.

Write $d_k=d_k(\rho)$. In the first order test whether $\pi^{-1}\rho$ ascends at $j$. If the two values $\rho(j),\rho(j+1)$ have different bits, exactly half the assignments work. If they have equal bits, all such assignments work for $d_j=0$ and none for $d_j=1$.

In the other order test whether $\rho\pi^{-1}$ ascends at $j$. If the values $j,j+1$ have different bits, switching those bits interchanges their two ranks since no value lies between them. Exactly half work, giving the same contribution as before. If their bits agree, they occupy consecutive ranks $k,k+1$ in that order. The number of assignments with these ranks is

$$
c_{jk}=2^{n-j-1}\binom{j-1}{k-1}
       +2^{j-1}\binom{n-j-1}{k-j},
$$

using zero for out-of-range binomial coefficients. For two zeros choose $k-1$ earlier values to be zero. For two ones choose $k-j$ later values to be zero. Thus **every** $k\in[n-1]$ has positive weight. Subtracting the two counts at product $\rho$ gives

$$
\#(A,B_j)_\rho-\#(B_j,A)_\rho
=\sum_{k=1}^{n-1}c_{jk}(d_k-d_j).
\tag{7}
$$

If the descent bits are nonconstant this is strictly positive for $d_j=0$ and strictly negative for $d_j=1$. This proves necessity.

**Proof of sufficiency.** Use the alphabet product with prescribed multiplicities, as in [Gessel's formula in Petersen, Theorem 6.7](https://arxiv.org/pdf/math/0508041#page=37). For earlier counting results for three factors at the identity see [Mayorova and Vassilieva, Theorem 2 and Corollary 1](https://arxiv.org/pdf/1611.08904#page=6). Initially require $\operatorname{Des}(\pi_h)\subseteq I_h$ in each slot. Cutting the $n$ positions after the indices in $I_h$ gives an ordered list of block lengths $\alpha_h$. The condition is equivalent to the existence of an all-positive decoration with exactly $\alpha_{h,i}$ occurrences of letter $i$. This decoration is unique.

Apply Lemma 2 repeatedly. Each coordinate of the total decoration retains its multiplicities, by (2). For product the identity, the weakly increasing total word is fully specified by a nonnegative integer array recording the multiplicities of the letter tuples. Its one-dimensional margins are the $\alpha_h$. For product $w$ the total word must be strictly increasing, so the arrays have entries in $\{0,1\}$. Conversely every such array gives the total word by reading the tuples in alphabet order with the given multiplicities. Inverting the sorts recovers the factors with the desired inclusions.

Permute the coordinate axes of the array according to the slot reordering, read it in the new alphabet order and undo the sorts. This proves the inclusion version bijectively. Now use Step A of Section 4, inducting on $\sum_h |I_h|$. On a nonexact tuple invoke the smaller bijection for its tuple of actual descent sets and restore the unique decorations for the target inclusions. The alternating path then exchanges the exact sets. No bits remain. $\square$

### A strict inequality at every intermediate descent cutoff

The obstruction in (7) persists if $A$ is replaced by the permutations with **at most** $i$ descents, for each $1\le i\le n-3$. More precisely let $A(t)=\sum_{\pi\in S_n}t^{\operatorname{des}(\pi)}\pi$ and regard $B_j$ also as a group-algebra sum. Write $[\rho]$ for the coefficient of $\rho$. Then

$$
[\rho]\big(A(t)B_j-B_jA(t)\big)
=(1-t)\sum_{k=1}^{n-1}(d_k-d_j)
\sum_{\substack{\tau\in S_{n-1}\\ \tau(k)=j}}t^{\operatorname{des}(\tau)}.
\tag{8}
$$

To see this, replace the two bits in the necessity proof by the letters $0,\ldots,a$. Unequal letters still give equal contributions in both orders by switching the two letters. For the equal-letter contribution in the second order, the values $j,j+1$ have consecutive ranks $k,k+1$. Delete $j+1$ and subtract one from larger values. This is a bijection to level-$a$ decorated permutations $\tau$ of $[n-1]$ with $\tau(k)=j$. Insert the new value with the same letter to invert it. In the first order the total number of equal-letter assignments is the same, and each is tested at $j$. Sum these count differences over $a$ with weight $t^a$. By (5) the original expression has denominator $(1-t)^{n+1}$ and the shortened one has denominator $(1-t)^n$, proving (8).

Divide (8) by $1-t$ and take the coefficient of $t^i$. All nonzero summands have the same sign, and for $k\ne j$ every inner polynomial contains all powers $t^i$ with $1\le i\le n-3$. Here are details of the support assertion. Write $m=n-1$. For one descent move $j$ to position $k$ in the increasing word. This settles $m=3$ for $k\ne j$. For $m\ge4$ even $k=j$ is possible by swapping two adjacent values away from $k$. Complementing values gives $m-2$ descents for every $k,j$ as well. For intermediate $i$ use induction on $m$. If neither $k$ nor $j$ is $m$, append $m$ to a shorter solution. If neither is one, prepend one and increase all other values by one, using the shorter problem at $(k-1,j-1)$. The only remaining pairs are opposite endpoints, where the fixed entry contributes one descent and the remaining word can have any $i-1$ descents. This proves the strict inequality with the sign in (7) for every stated cutoff whenever $\rho$ is neither extreme. At cutoff $i=n-2$ only the decreasing permutation of $[n-1]$ contributes to the right after division, so the difference is $d_{n-j}-d_j$.

### Extra control at the decreasing product

For $\pi\sigma=w$ there is a short two-factor version. Write the Robinson–Schensted pair of $\pi$ as $(P,Q)$. Let $\pi'$ have pair $(\operatorname{evac}P,Q)$ and set $\sigma'=w(\pi')^{-1}$. The map on $\pi$ is involutive and determines both output factors, giving a bijection.

Write $R(S)=\{n-i:i\in S\}$ and take complements in $[n-1]$. The [standard descent and evacuation rules](https://arxiv.org/pdf/1806.07429#page=4) give

$$
\operatorname{Des}(\pi')=\operatorname{Des}(\pi),\qquad
\operatorname{Des}((\pi')^{-1})=R(\operatorname{Des}(\pi^{-1})).
$$

Since $\sigma=\pi^{-1}w$, we have

$$
\operatorname{Des}(\sigma)=R(\operatorname{Des}(\pi^{-1})^c)
=\operatorname{Des}((\pi')^{-1})^c
=\operatorname{Des}(\sigma').
$$

Both inverse descent sets are reflected. If instead we evacuate $Q$ and keep $P$, the ordinary descent sets of the corresponding factors are both reflected and their inverse descent sets are both preserved. This preserves descent numbers, left peaks and right peaks because reversal of the descent string preserves its numbers of runs of ones and of zeros.

### Limits for inverse statistics at arbitrary products

Already for $n=4$, the exchanges in (1) cannot in general preserve the two corresponding inverse statistic values as well.

* For descents take $\pi=2413$ and $\sigma=3214$. The unique permutation with one descent and two inverse descents is $2413$. Indeed, label each value in increasing order by the increasing run containing it. Two inverse descents force the binary word $2121$. Hence $\pi'=\pi$, forcing $\sigma'=\pi\sigma\pi^{-1}=2134$, which has only one descent.
* For left peaks take $\pi=2413$ and $\sigma=2143$, with $\rho=4231$. The permutations with two left peaks are $2143,3142,3241,4132,4231$, the five alternating words of pattern $a_1>a_2<a_3>a_4$. Of these only $2143,4231$ have two inverse left peaks. Either choice for $\sigma'$ forces $\pi'=(\sigma')^{-1}\rho$ to be $3142$ or the identity. Neither has one left peak.

The bijections here address the commutation questions. The Schur-positivity conjectures [6.9 and 6.11](https://arxiv.org/pdf/2610.25036v1#page=28) would require additional arguments.
