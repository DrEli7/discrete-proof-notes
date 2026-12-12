# XXVIII. What weak subsequence counts determine

**13 December 2026 · Research draft** &nbsp; [Chinese overview](../README.md) · [Evidence and scope](../REVIEW-III.md)

A wildcard in a subsequence pattern uses one position but accepts either bit. If we can specify at most $r$ bits and fill the remaining positions with wildcards up to a fixed finite length, how much of the ordinary subsequence data do we know?

We answer [Dudík and Schulman, *Reconstruction from subsequences*, §5.3, Question 1](https://users.cms.caltech.edu/~schulman/Papers/reconstruction_subsequences.pdf#page=11). For $r\ge1$, the uniform limit is **exactly $r+1$** once the allowed pattern length reaches $r+1$. For every finite bound $h\ge r$ there are words agreeing on all these weak counts but differing by exactly one on the ordinary pattern $1^{r+1}0$. We give a polynomial bound on the required word length for fixed $r$.

The proof yields a classification for whole families of counts. Section 5 gives a more general algorithm for arbitrary finite alphabets and overlapping sets of allowed letters. Section 6 applies the classification to the signed permutation model in [XXVII](factor-swaps.md).

## 1. The precise question

An occurrence of a pattern uses strictly increasing positions in a word $x$. Write $N(p,x)$ for the number of occurrences, with multiplicity. The ordinary $k$-deck records the counts for binary patterns through length $k$. When the common word length $n$ satisfies $n\ge k$, recording only length $k$ gives equivalent information. Each occurrence of length $j$ lies in $\binom{n-j}{k-j}$ choices of $k$ positions.

Following [Dudík and Schulman, Definitions 5 and 6](https://users.cms.caltech.edu/~schulman/Papers/reconstruction_subsequences.pdf#page=3), $U_r(h)$ tests all patterns of lengths $r,\ldots,h$ containing **exactly** $r$ specified bits and otherwise wildcards. Throughout the discussion of this problem take $h\ge r\ge1$ and compare words of the same length $n\ge r$. These tests also give all counts through length $h$ with *at most* $r$ specified bits. For lengths at least $r$, sum over both ways to specify each extra position. Shorter lengths follow from the ordinary $r$-deck. If $n\ge h$, the exact length-$h$ weak deck alone suffices, by the same summation followed by counting extensions of each occurrence to $h$ positions.

**Theorem 1.** For every $k\ge1$, equality on $U_r(h)$ forces equality of the ordinary $k$-decks uniformly over word lengths if and only if

$$
k\le\min(h,r+1).
\tag{1}
$$

For every $h\ge r\ge1$ there are words $x,y$ of the same length with equal $U_r(h)$ counts and

$$
N(1^{r+1}0,x)-N(1^{r+1}0,y)=1.
\tag{2}
$$

One can take their length to be $O_r(h^{r+1}\log(h+2))$, and (2) is achievable at **every** sufficiently large length.

For example $0110$ and $1001$ agree on $U_1(2)$. Both have two ones, with the same sum of positions. The first has one occurrence of $110$ and the second has none.

The positive implication at $r=k-1$ was already noted by Dudík and Schulman. If $r=0$ only length information is available. No positive $k$ then works. Also, when $n<r$ the literal tests with exactly $r$ specified bits all vanish, hence the length convention above matters.

**Scope.** Here $h$ is fixed independently of $n$. At $h=n$ a single specified bit can test any desired position. This distinction separates Question 1 from the length thresholds in Question 2. See [Angal et al., Theorem 1.4](https://arxiv.org/pdf/2610.41110v1#page=3) for progress on the latter and [their Lemma 2.1](https://arxiv.org/pdf/2610.41110v1#page=4) for the moment description of weak equivalence. Our quantitative statement requires a particular ordinary count to differ by a unit.

## 2. A classification by numbers of wildcards and ones

Use two **noncommuting** variables $U,V$ for a wildcard and a specified one. For a binary word $x=x_1\cdots x_n$, set

$$
P_x=\prod_{i=1}^n(1+U+x_iV).
$$

A monomial is itself an ordered pattern, and its coefficient is the corresponding occurrence count, by choosing positions in the product. A specified zero is the linear test $U-V$, interpreted by expanding the pattern in each slot. Thus the ordinary deck through $k$ amounts to all coefficients of total degree at most $k$. The weak data above amount to all coefficients with

$$
a+b\le h,\qquad b\le r,\qquad a=\#U,\quad b=\#V.
$$

Indeed expanding a zero never increases the number of specified positions, and the tests involving just ones and wildcards are included.

Let $I$ be a finite lower set in $\mathbb N_0^2$, so decreasing either coordinate preserves membership. Say $x\equiv_I y$ when all coefficients with $(a,b)\in I$ agree. Put

$$
I^\circ=I\cap\left(\{(0,1)\}\cup\{(a,b):a,b\ge1\}\right).
$$

**Theorem 2.** For finite lower sets $I,J$, the following are equivalent.

1. For every pair of equal-length words, $x\equiv_I y$ implies $x\equiv_J y$.
2. $J^\circ\subseteq I^\circ$.

For any missing mixed pair $(a,b)\in J\setminus I$, one can prescribe a difference of one on $V^bU^a$ while keeping all $I$ counts equal and all counts of total degree below $a+b$ equal. The same words give a difference of one on the ordinary pattern $1^b0^a$.

Pure $U$ coefficients depend only on the length. Pure $V$ coefficients are binomial coefficients in the number of ones. This proves sufficiency and explains the two axes. If $(0,1)$ is missing, the source tests use only $U$, so two different one-letter words suffice. We construct the mixed witnesses next.

## 3. From group expressions to actual words

Fix a truncation degree $m$ at least as large as the degrees in $I\cup J$. In the noncommutative polynomial ring over $\mathbb Z$ discard terms of degree greater than $m$. This gives an associative quotient. Every element of constant term one is invertible by the finite geometric series. Write

$$
X=1+U,\qquad Y=1+U+V,\qquad Z=YX^{-1}=1+V(1+U)^{-1}.
$$

Products of $X,Y$ without inverses are exactly the $P_x$ in this quotient, including the empty word.

**Lemma 3 (positive words).** In any associative algebra with a nilpotent ideal $\mathfrak n$ satisfying $\mathfrak n^{m+1}=0$, let $S$ be the monoid generated by elements of $1+\mathfrak n$. Each element of the group they generate can be written as $P Q^{-1}$ with $P,Q\in S$.

**Proof.** For $A,B\in S$ take $L_0=A,R_0=B$ and iterate

$$
L_{i+1}=L_i R_i,\qquad R_{i+1}=R_i L_i.
$$

The new difference is $(L_i-R_i)(R_i-1)-(R_i-1)(L_i-R_i)$, so $L_i-R_i\in\mathfrak n^{i+1}$. Hence $L_m=R_m$, giving an explicit common right multiple $AC=BD$. This is the familiar two-word Thue–Morse recursion. If $QC=RD$, then

$$
(PQ^{-1})(RT^{-1})=(PC)(TD)^{-1}.
$$

Inversion exchanges numerator and denominator. This proves the lemma. $\square$

**Proof of Theorem 2, continued.** Write $(g,h)=ghg^{-1}h^{-1}$ for a group commutator. Start with $X$, replace the current element $g$ by $(Z,g)$ exactly $b$ times and then by $(X,g)$ exactly $a-1$ times. The identity

$$
(g,h)-1=\big((g-1)(h-1)-(h-1)(g-1)\big)g^{-1}h^{-1}
$$

shows that every term of the final $g-1$ has at least $a$ occurrences of $U$ and at least $b$ of $V$. Its homogeneous part of degree $a+b$ is

$$
\operatorname{ad}_U^{a-1}\operatorname{ad}_V^b(U),
\qquad \operatorname{ad}_A(B)=AB-BA.
\tag{3}
$$

Here the constant term of each inverse is one and the first terms of $X-1,Z-1$ are $U,V$. The coefficient of $V^bU^a$ in (3) is $(-1)^{a-1}$. To obtain this word one must put all new $V$ letters on the left and then all new $U$ letters on the right.

By Lemma 3 write $g=P_xP_y^{-1}$. Then

$$
P_x-P_y=(g-1)P_y.
$$

The same coordinate lower bounds and the same leading homogeneous part hold. In degree one the two words agree in length and number of ones. The lower set $I$ avoids the whole upper cone of $(a,b)$, so all of its tests agree. In $V^b(U-V)^a$ every term other than $V^bU^a$ has too few $U$ letters to contribute. Exchange $x,y$ if necessary for the positive sign. Appending any common suffix multiplies the difference on the right by a series of constant term one, preserving all these assertions. This proves Theorem 2. $\square$

For $k\ge2$ the mixed pairs of total degree at most $k$ have largest second coordinate $k-1$, attained at $(1,k-1)$. Theorem 2 therefore gives (1). At $k=1$ only the number of ones matters. Taking $(a,b)=(1,r+1)$ proves (2), with the length estimate still to follow.

## 4. Short witnesses with a prescribed difference

Lemma 3 provides a terminating construction, but iterating it can produce long words. To bound the length in (2), retain only monomials of bidegree in

$$
I_*=\{(a,b):a+b\le h,\ b\le r\}\ \cup\
\{(a,b):a\le1,\ b\le r+1\}.
$$

All discarded monomials span a two-sided ideal because $I_*$ is a lower set. The commutator $g$ used for $(1,r+1)$ still works. It has an expression of length $\ell=O_r(1)$ over $X,Y$ and their inverses. In this smaller quotient the coefficient of $V^{r+1}U$ is still one in $g-1$. The pure $V^{r+2}$ coefficient is already determined by the common number of ones, so its omission cannot affect (2).

Let $S_L$ be the set of distinct products of at most $L$ generators $X,Y$ without inverses in this quotient, including the empty product. We claim

$$
|S_L|\le (L+1)^D,\qquad
D=1+\sum_{\substack{(a,b)\in I_*\\ b>0}}
(a+b)\binom{a+b-1}{b-1}=O_r(h^{r+1}).
\tag{4}
$$

It suffices to store the length $s$ and the coefficients of patterns ending in $V$. For a pattern $T$ of length $j$, summing the counts obtained by inserting a wildcard in all $j+1$ slots, with repetitions, gives $(s-j)N(T,x)$. Each occurrence leaves $s-j$ possible extra positions. Given a pattern ending in exactly $d\ge1$ wildcards, remove the final wildcard to form $T$. Exactly $d$ slots produce the original pattern. All other terms have shorter trailing wildcard runs and the same bidegree. Induction on length and then on trailing run length recovers all coefficients. A stored pattern of length $j$ has an integer count between zero and $\binom Lj$, giving (4). For fixed $b$ the sum over lengths $j\le h$ of $j\binom{j-1}{b-1}$ is $O_b(h^{b+1})$.

For a generator $s$ the sets $S_L,sS_L$ have equal size and their union lies in $S_{L+1}$. The same symmetric-difference bound holds for $s^{-1}$ by translation. The triangle inequality therefore gives

$$
|S_L\mathbin\triangle gS_L|
\le 2\ell\big(|S_{L+1}|-|S_L|\big).
$$

For some $L=O(\ell D\log(2+\ell D))$ we must have $|S_{L+1}|<(1+1/\ell)|S_L|$. Otherwise for $M=\lceil16\ell D\log(2+\ell D)\rceil$ iteration would give

$$
|S_M|\ge(1+1/\ell)^M\ge\exp(M/(2\ell))>(M+1)^D,
$$

contradicting (4). Indeed, with $u=2+\ell D\ge3$ one has $M+1\le16u^2+2<u^8$. At this $L$ the symmetric difference is smaller than $2|S_L|$, forcing an intersection. In other words $P_x=gP_y$ for words of lengths at most $L$. The degree-one coefficients force those lengths to agree. We may append a common suffix to reach length at least $\max(h,r+2)$ and afterwards any larger length. This proves the estimate in Theorem 1. $\square$

## 5. Deciding implication for arbitrary sets of allowed letters

There is a finite linear-algebra test even when information depends on the **order** of the specified positions. This also handles partial information about a letter, such as “one of these three symbols.”

Let $\Sigma$ be any nonempty finite alphabet. A mask is a nonempty subset $A\subseteq\Sigma$. A pattern $A_1\cdots A_d$ requires membership in the corresponding sets at strictly increasing positions. The full mask $\Sigma$ is a wildcard. A **factor** of a pattern means a contiguous block of its masks, even though occurrences in the input word are scattered.

Take a finite source family $\mathcal I$ closed under taking factors, and any finite target list. Add the empty pattern to the source and the single wildcard to record the common length. Let $\mathcal J$ consist of the targets and all their factors, including the empty pattern.

**Theorem 4.** Whether the source counts determine every target count for all pairs of equal-length words is decidable by a rational matrix rank test, polynomial in the size of the explicitly listed data. If the answer is yes, every target count is a rational polynomial in the source counts and the length. If the answer is no, pairs witnessing failure exist at all sufficiently large lengths.

**The target closure.** The source equivalence is preserved by adding the same prefix and suffix to both words. Indeed each occurrence splits across the three pieces, and the test on the middle piece is a factor of the original test. If equivalence forces the count of $p u q$, it therefore forces that of $u$. Choose concrete strings matching $p$ and $q$ letter by letter, attach them as prefix and suffix, then take inclusion-exclusion over deletion of their positions. Only occurrences using all attached positions survive, and these are counted by $N(u,x)$. Thus replacing the targets by $\mathcal J$ does not change the answer.

**The matrix.** Form the rational algebra with basis $\mathcal I\cup\mathcal J$ and multiplication by concatenation, setting a product to zero when absent from the basis. Factor closure makes the omitted words a two-sided ideal. Use the empty pattern as identity and write $x_A$ for a one-mask basis element. If $m$ is the maximum pattern length, the nonempty words span an ideal $\mathfrak n$ with $\mathfrak n^{m+1}=0$. Set

$$
g_c=1+\sum_{A\ni c}x_A,\qquad
G(x)=g_{x_1}\cdots g_{x_n},\qquad
\mathcal L=\operatorname{Lie}_{\mathbb Q}\langle\log g_c:c\in\Sigma\rangle .
$$

The sum uses only masks in the basis. Here $\mathcal L$ is the linear span generated by the displayed logarithms and all their iterated brackets $[u,v]=uv-vu$. Logarithms on $1+\mathfrak n$ and exponentials on $\mathfrak n$ are the usual finite series. The pattern coefficients of $G(x)$ are its counts. Both coordinate projections $\pi_{\mathcal I},\pi_{\mathcal J}$ onto their own truncated algebras are algebra homomorphisms.

The test is

$$
\ker(\pi_{\mathcal I}|_{\mathcal L})\subseteq
\ker(\pi_{\mathcal J}|_{\mathcal L}).
\tag{5}
$$

Equivalently, in a basis of $\mathcal L$, stacking the target rows below the source rows must leave the rank unchanged.

**Why the test is sufficient.** The Baker–Campbell–Hausdorff formula gives $\log G(x)\in\mathcal L$. Only its finite Lie-polynomial property is needed here. To recall a proof, for $A,B\in\mathfrak n$ put $Z(t)=\log(e^{tA}e^{tB})$. Differentiating the finite series for $e^Z$ and multiplying on the right by $e^{-Z}$ gives

$$
\left(\sum_{j\ge0}\frac{(\operatorname{ad}Z)^j}{(j+1)!}\right)Z'
=A+e^{t\operatorname{ad}A}B .
$$

The operator on the left has a finite inverse series in $\operatorname{ad}Z$ with rational coefficients. Starting at $Z(0)=0$, comparison of powers of $t$ gives the coefficient of $t^s$ as a sum of brackets of length $s$ in $A,B$, with rational multipliers. The first two terms are $t(A+B)+t^2[A,B]/2$. This applies also to products with inverses.

Under (5) a rational linear map $T$ on the source image satisfies $\pi_{\mathcal J}=T\pi_{\mathcal I}$ on $\mathcal L$. Thus a decoder is

$$
\pi_{\mathcal J}G(x)=\exp\!\left(T\log(\pi_{\mathcal I}G(x))\right).
\tag{6}
$$

The series terminate, giving the polynomial assertion.

**Why the test is necessary.** Suppose $v\in\mathcal L$ has zero source projection but nonzero target projection. We show that $\exp(Nv)$ belongs to the group generated by the $g_c$ for some positive integer $N$. This step ensures that failure over the rationals gives genuine word witnesses.

Let $C_1=\mathcal L$ and $C_{s+1}=[\mathcal L,C_s]$, using spans of brackets. By the Jacobi identity, $[C_i,C_j]\subseteq C_{i+j}$. We have $C_{m+1}=0$. Modulo $C_{s+1}$, the space $C_s$ is spanned by brackets of length $s$ of the given generator logarithms. Indeed arbitrary brackets reduce to nested ones by Jacobi, and contributions of length greater than $s$ vanish there. Each such bracket is the logarithm, modulo $C_{s+1}$, of the corresponding group commutator word. This follows inductively from the Lie series above, since

$$
\log(e^A e^B e^{-A}e^{-B})\equiv [A,B]\pmod{C_{i+j+1}}
\quad (A\in C_i,\ B\in C_j).
$$

The degree-two part is $[A,B]$ and all higher brackets involve both entries.

Start with the group element $g=1$, $N=1$, and $\log g-Nv\in C_1$. Suppose $e=\log g-Nv\in C_s$. Clear denominators in the spanning statement to choose a positive integer $d$ and a product $h$ of commutator words and their inverses with $\log h\in C_s$ and $\log h\equiv-de\bmod C_{s+1}$. Then

$$
\log(g^d h)-dNv\in C_{s+1},
$$

since the mixed brackets with $\log h$ lie in $C_{s+1}$. Replace $(g,N)$ by $(g^d h,dN)$ and repeat. After step $m$ we have the desired exact equality.

Lemma 3 writes this element as $G(x)G(y)^{-1}$. Projecting to the source algebra gives the identity, while projecting to the target algebra does not, because exponential and logarithm are inverse. The single wildcard ensures equal lengths. The target closure argument gives a witness for an original target. Appending $t$ copies of a fixed letter to both words preserves source equality. The difference at the failing target is a polynomial in $t$ by the finite binomial expansion of $g_c^t$, nonzero at $t=0$, so it remains nonzero for all sufficiently large $t$. This proves necessity.

**Cost of the decision.** Closing the target list under factors adds at most quadratically many patterns in its total length. Compute spans of brackets of each length through $m$, bracketing the previous basis with each generator logarithm and always keeping a subset of actual bracket vectors as a basis. Jacobi gives the full span. After multiplying each generator logarithm by $m!$ all coordinates are integers. A bracket of length $s$ in these scaled generators has entries bounded in absolute value by

$$
2^{s-1}\binom{m-1}{s-1}(m!)^s,
$$

by expanding the bracket and counting cuts into nonempty pieces. This gives polynomial bit length. Each span has dimension at most the number of listed factors. Rational elimination and the final rank comparison are therefore polynomial-time operations. Formula (6) gives an arithmetic circuit without having to expand its monomials. $\square$

**A small example.** With binary letters the three counts for $0,1,01$ determine the count for $10$ by $N(10)=N(0)N(1)-N(01)$. Even knowing all counts through length two, together with $N(1\ast0)$, need not determine $N(10\ast)$, where $\ast$ is a wildcard. The two words $0110,1001$ agree on all the given counts, including $N(1\ast0)=1$. Their counts for $10\ast$ are zero and three respectively.

**Rational weights.** The same test applies if a mask is any nonzero rational-valued function $f$ on $\Sigma$, with an occurrence contributing the product of the indicated values. Use $g_c=1+\sum_f f(c)x_f$ and the constant-one mask for the length. In the closure argument choose each external letter with nonzero weight. Inclusion-exclusion gives the desired factor count multiplied by a known nonzero scalar. For the complexity bound, let $D$ clear all input denominators and let $B\ge1$ bound $|Df(c)|$. Scale the generator logarithms by $m!D^m$ and replace the bound $m!$ in each factor of the previous estimate by $m!\max(B,D)^m$. The bit lengths are still polynomial.

### A consequence for larger alphabets

For an alphabet $\{0,1,\ldots,q\}$, use $U$ for any symbol and $V_i$ for symbol $i$ with $1\le i\le q$. A fixed zero is represented by $U-\sum_i V_i$. For a lower set of multiplicity vectors, observe all ordered patterns with those multiplicities. The implication criterion in Theorem 2 holds with the significant vectors now given by

* the individual unit vectors for the $V_i$, and
* all vectors with at least two positive coordinates.

Pure powers are again determined by the corresponding first counts. A missing unit test for $V_i$ is separated by the letters $i$ and $0$. For a missing mixed vector use $X=1+U$ and $Z_i=(1+U+V_i)X^{-1}$. Begin with (3) on two of the required variables and then bracket on the left with each remaining variable as many times as required, one type at a time. The leading part stays nonzero. Indeed the new variable block can all be placed on the left of the previous distinguished word, in exactly one way. The coordinate lower bounds are unchanged except for the required increments. Lemma 3 again produces two actual words.

Thus over an alphabet of at least three symbols, weak counts with $r\ge1$ specified positions through length $h\ge r$ force the ordinary $k$-deck uniformly over common lengths $n\ge r$ **exactly for $k\le r$**. The pattern with $r$ letters $V_1$ and one $V_2$ is already a missing mixed type. The extra unit of information in (1) is special to the binary alphabet.

## 6. What a signed shuffle sees

An ordered alphabet of length $q\ge1$ has a sign at each letter. Encode it by $x\in\{0,1\}^q$, with one for a negative sign. Independently assign each of the values $1,\ldots,n$ a uniform letter. List the values in letter order, breaking ties increasingly at a positive letter and decreasingly at a negative one. Call the resulting permutation law $\mathcal P_n(x)$. Counts of assignments are precisely the decoration counts of [XXVII, Section 2](factor-swaps.md).

The qualitative identification of this alphabet from the laws at *all* sizes follows from [Gnedin and Olshanski, Corollary 35](https://arxiv.org/pdf/math/0508131v2#page=28), using their oriented paintbox with $q$ equal open subintervals, retaining a cut even between consecutive letters of the same sign. We ask what a **single** size determines, comparing sign words of equal length.

**Theorem 5.** Give $U,V$ weights $1,2$ respectively. Then

$$
\mathcal P_n(x)=\mathcal P_n(y)
\quad\Longleftrightarrow\quad
x\equiv_{I_n} y,\qquad
I_n=\{(a,b):a+2b\le n\}.
\tag{7}
$$

Consequently, uniformly over alphabet lengths,

* for $k\ge1$ the size-$n$ law determines the ordinary $k$-deck of the sign word exactly when $n\ge\max(2,2k-1)$,
* the ordinary $k$-deck determines the size-$n$ law exactly when $k\ge n-1$, allowing $k=0$ for $n=1$.

Here ordinary decks still mean counts **through** the stated length. The thresholds concern implication between data, not the minimum size for recovering a word of one given length.

**Proof.** Use a multiplication of permutations of possibly different sizes. The product of permutations of sizes $i,j$ is the formal sum of all permutations of size $i+j$ whose first $i$ entries have the first prescribed relative order and whose last $j$ have the second. This multiplication is associative by the same block description for three factors. Use rational coefficients and allow formal series by size.

Let $H_i$ denote the increasing permutation of size $i$, with $H_0=1$. The $H_i$ for $i\ge1$ freely generate their subalgebra. Indeed, in degree $d$ the products indexed by compositions of $d$ have coefficient functions $\mathbf 1_{\{\operatorname{Des}(\pi)\subseteq S\}}$, where $S$ runs through the sets of cuts between parts. Every descent set occurs, by using decreasing runs of consecutive values with increasing comparisons between the runs. The Boolean inclusion matrix is invertible.

Put $H=\sum_{i\ge0}H_i$, and let $E$ sum the decreasing permutations in the same way. Then $E=(\sum_i(-1)^i H_i)^{-1}$. In degree $d>0$ the geometric expansion of this inverse gives a permutation of descent set $D$ the coefficient $\sum_{S\supseteq D}(-1)^{d-1-|S|}$, selecting just the decreasing permutation.

Each letter contributes a block, possibly empty, of increasing or decreasing values. The series counting all assignments is therefore

$$
P_x(H-1,E-H).
$$

The lowest parts of the two substituted series are $H_1$ and $H_1^2-2H_2$, of degrees one and two. These are free generators of the subalgebra generated by $H_1,H_2$, by an invertible triangular change of variables. Hence the lowest nonzero weighted component of $P_x-P_y$ survives substitution in precisely its own degree.

Equality of laws at size $n$ gives equality at every smaller size by restricting to the smallest values. Since $q$ is common, the assignment counts through degree $n$ agree as well. The preceding lowest-degree argument proves (7) in both directions.

Finally apply Theorem 2. For $k\ge2$ the largest weight of a mixed pair of total degree at most $k$ is $2k-1$, at $(1,k-1)$. Conversely, for $n\ge3$ the largest total degree of a mixed pair of weight at most $n$ is $n-1$, at $(n-2,1)$. The unit coordinate $(0,1)$ has weight two, giving the small cases. $\square$

## 7. Relation to prior work

For earlier work on independence of scattered subword counts see [Salomaa](https://www.sciencedirect.com/science/article/pii/S0304397506003860). The connection to nilpotent groups already appears, for example, in [Lejeune, Rigo and Rosenfeld](https://arxiv.org/pdf/2001.11732) for $2$-binomial equivalence. [Nilforoushan and Parvaresh, Proposition 4.7 and Corollary 4.12](https://arxiv.org/pdf/2609.23106#page=9) study degrees of freedom by content when shorter ordinary decks are fixed. The issue in Theorem 1 is different. We must keep the specified weak data fixed even in degrees much **higher** than the first ordinary count that changes. The coordinate bounds on every term of the commutator, followed by passage to two actual words, do this simultaneously.
