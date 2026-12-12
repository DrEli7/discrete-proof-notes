# XXXVII. A rank bound for immanants, with equality and a quantitative gap

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

How much of an immanant of a positive semidefinite matrix can be guaranteed by products of principal minors? A comparison of [Pate, Corollary 1, p. 74](https://doi.org/10.1112/jlms/s2-46.1.65) gives one answer by adding the columns of the indexing partition. Here we incorporate the rank of the matrix. The gain can involve many pairs of columns. We determine exactly which dimensions permit equality, give a further factor throughout the remaining range, and characterize equality for [Kirchhoff symmetric functions](kirchhoff.md) using the graph alone.

In the two-column case of lengths $r\ge s$ and matrix rank $\rho$, for example, the lower ratio on nonempty support improves from $(r-s+1)/(r+1)$ to $(r-s+1)/(\rho-s+1)$. This last constant is optimal even on incidence Gram matrices of loopless multigraphs. The general estimate also treats shapes for which no rank correction from any single pair is available but the whole family cannot attain the old bound.

## 1. The two inequalities

Let $V=\mathbb C^\rho$ with its usual Hermitian metric. Let $\mu=(r_1,\ldots,r_L)$ be a partition of $m>0$, with $\rho\ge r_1\ge\cdots\ge r_L>0$. Denote its hook product by $H_\mu$. The empty hook product and the determinant of order zero are one. For subspaces $U_i\subset V$ of dimension $r_i$ choose orthonormal column frames $A_i$. With a matrix $Y$ of $r_1$ rows and $\rho$ columns of commuting variables put

$$
D_i=\det(Y_{[r_i]}A_i),\qquad
P=\prod_i D_i,\qquad
\left\|\sum_\alpha c_\alpha Y^\alpha\right\|^2
=\sum_\alpha |c_\alpha|^2\,\alpha! .
$$

Here $[a]$ selects the first $a$ rows. This Fischer norm squared is also the expectation of the squared modulus at independent standard complex Gaussian entries, by the scalar moments. In particular it is invariant under unitary changes of row and column coordinates.

**Theorem A.** For all these subspaces,

$$
\frac{\|P\|^2}{H_\mu}\ge
\mathcal R(\mu,\rho):=
\prod_{1\le i<j\le L}
\frac{r_i-r_j+j-i}{\min(r_i,\rho-r_j)+j-i}.
\tag{1}
$$

Equality holds exactly when every pair satisfies the following condition.

* If $r_i+r_j\le\rho$, then $U_i\perp U_j$.
* If $r_i+r_j\ge\rho$, then $U_i^\perp\perp U_j^\perp$.

At sum $\rho$ the conditions agree. In fact, after full spaces $U_i=V$ are discarded, equality requires **all** remaining spaces to be mutually orthogonal or **all** their complements to be mutually orthogonal.

**Theorem B.** Let $M=B^*B$ be an $m$ by $m$ positive semidefinite matrix of rank $\rho$, with columns of $B$ in $V$. Sum over all ordered partitions $F=(F_1,\ldots,F_L)$ of $[m]$ with $|F_i|=r_i$. Define

$$
b_\mu(M)=\sum_F \prod_i \det M[F_i,F_i],\qquad
a_\mu(M)=\operatorname{Imm}_{\mu'} M
=\sum_{\pi\in S_m}\chi^{\mu'}(\pi)\prod_{e=1}^m M_{e,\pi(e)}.
$$

Use the ordinary irreducible character, with $\mu'$ denoting the conjugate partition. Then

$$
a_\mu(M)\ge \mathcal R(\mu,\rho)\, b_\mu(M).
\tag{2}
$$

If $b_\mu(M)=0$ both sides vanish. Otherwise equality holds exactly when the spans of the column blocks of $B$ pass the test of Theorem A in every partition with independent blocks. For an incidence matrix $B$ these quantities are the Schur and monomial coefficients $[s_\mu]K_G$ and $[m_\mu]K_G$ from [Note XXXVI](kirchhoff.md). One may take coordinates in its column span.

To see the reduction, first take the original columns of $B$ in place of $A_i$ in each determinant product, calling the product $P_F$. Then

$$
H_\mu a_\mu(M)=\sum_F\|P_F\|^2.
$$

Here is the extension of [Note XXXVI, equations (2)–(3)](kirchhoff.md) to complex columns. Put the blocks in the columns of the diagram of $\mu'$. Expand the determinants in the two copies of the product in the norm, conjugating the second. Gaussian moments pair all the cells row by row, each bijection contributing a product of inner products. For within-column permutations $s,t$ and a within-row bijection $u$ this is the matrix product indexed by $t^{-1}us$ or its inverse, according to the inner product convention. The sign is $\operatorname{sgn}(st)$. Summed over the ordered partitions, the group algebra identity in that note gives $H_\mu\chi^{\mu'}(\pi)$ at each permutation $\pi$, unchanged by inversion. This proves the formula.

Dependent blocks contribute zero. For independent blocks orthonormalization extracts the squared volume $\prod_i \det M[F_i,F_i]$ from the squared norm. Thus $a_\mu/b_\mu$ is a positive weighted average of the left side of (1), proving the reduction including its equality statement.

**Comparison with earlier work.** [Pate's comparison](https://citeseerx.ist.psu.edu/document?doi=ac666faf2335c3c3bd684a451ae1a2f46788f5b5&repid=rep1&type=pdf#page=10) for componentwise sums of partitions compares normalized irreducible and induced characters. Iteration on the columns $(1^{r_i})$ of $\mu'$ gives $a_\mu/f^{\mu'}\ge b_\mu\prod_i r_i!/m!$. By the hook formula the resulting constant in (2) is

$$
\frac{\prod_i r_i!}{H_\mu}
=\prod_{i<j}\frac{r_i-r_j+j-i}{r_i+j-i}.
$$

Thus (2) adds a factor $(r_i+j-i)/(\rho-r_j+j-i)$ for each pair with sum exceeding $\rho$. The norm and forest comparison without this extra factor is also discussed in [Note XXXVI, §5](kirchhoff.md). These rank estimates develop a separate question suggested by [Siegl's Kirchhoff function](https://arxiv.org/pdf/2610.25036v1#page=26). Siegl's Problem 6.5 asks for a combinatorial interpretation.

For the exact equality regimes see §4 and the graph criteria in §5. The quantitative estimate in §§6–8 uses the angles between the subspaces. It gives a strictly larger factor depending on dimensions alone whenever neither equality regime is possible. We do not determine the optimal constant throughout that intermediate range. Section 9 gives a separate bound for the permanent which is independent of matrix order.

## 2. The determinant multiplier

For a square $r$ by $r$ matrix of variables $X$, let $T$ be multiplication by $\det X$ followed by $\det(\partial_X)$. The latter is the adjoint for the displayed norm. On the irreducible component of row type $\nu$ in the polynomial ring in $X$, it acts as the scalar

$$
t_\nu=\prod_{a=1}^r(r+1-a+\nu_a).
\tag{3}
$$

This is the determinant version of the Capelli calculation. See [Sahi, §1.1, equation (1.2)](https://sites.math.rutgers.edu/~sahi/Reprints/13Capelli-ERT.pdf#page=2). There the order of the two operators is reversed. Apply that formula to $\det(X)Q$ of type $\nu+(1^r)$ and cancel the determinant to obtain (3). For clarity, the representation-theoretic inputs used below are the classical Cauchy decomposition of polynomials on matrices under the two unitary groups, the highest weight vectors given by products of nested minors, and the vertical-strip Pieri rule. In each homogeneous degree the Cauchy decomposition is multiplicity free for the product group, with one component of paired types $(\nu,\nu)$ per partition of that degree having at most $r$ rows. The actions can be taken on the generators by independent standard transformations of their row and column indices. The operator $T$ commutes with the action, since the determinant transforms by unitary characters and its adjoint by their inverses. Hence it acts by scalars. Distinct types are orthogonal. Polynomial variables other than $X$ can simply be treated as coefficients, by monomial orthogonality.

Here is a direct verification of the scalar. Use the joint highest vector $\prod_{a=1}^r\det(X_{[a],[a]})^{\nu_a-\nu_{a+1}}$ with $\nu_{r+1}=0$, evaluated at the identity. Multiply by one extra $\det X$ first. For each permutation $\pi$ in the differential determinant, distribute its derivatives among the labeled determinant factors of that product. At the identity the rows and columns differentiated in any one factor must form identical index sets, hence a union of cycles of $\pi$. For each cycle $C$ there are $1+\nu_{\max C}$ eligible factors. These choices are independent since a factor can receive several disjoint cycles. The signs multiply to the sign of $\pi$, canceling the differential sign. Thus the eigenvalue is $\sum_\pi\prod_C(1+\nu_{\max C})$. Insert the indices from largest down to smallest. When $a$ is inserted it either forms its own cycle, of weight $1+\nu_a$, or goes after any of $r-a$ existing entries without changing the maxima. Multiplication gives (3).

For two partitions $\nu\unlhd\gamma$ of the same size and length at most $r$,

$$
t_\nu\ge t_\gamma,
$$

strict unless $\nu=\gamma$. Along the segment $x=(1-u)\nu+u\gamma$ the derivative of $\sum_a\log(r+1-a+x_a)$ is $\sum_a(\gamma_a-\nu_a)/(r+1-a+x_a)$. The reciprocal denominators strictly increase with $a$ and the partial sums of the numerator are nonnegative with total zero. Summation by parts gives the assertion. The scalar increases strictly under a nontrivial coordinatewise increase.

## 3. Necessity and the numerical bound

Multiply determinants in order $L,\ldots,1$. At step $i$, write $r=r_i$, $d=\rho-r$, $Q=\prod_{j>i}D_j$. Choose coordinates with $U_i$ the first $r$ directions, taking its frame as those coordinate vectors. Thus $D_i=\det X$ for the first $r$ columns of $Y_{[r]}$, and denote the remaining $d$ columns there by $Z$. For $j>i$ put

$$
h_j=\max(0,r_j-d),\qquad p_j=\dim(\operatorname{proj}_{U_i}U_j).
$$

The factor $D_j$ has $X$-degree at least $h_j$ in each term since it uses only $d$ external directions, and has maximum $X$-degree exactly $p_j$. For the latter statement choose a basis of $U_j$ given by $r_j-p_j$ vectors in $U_i^\perp$ followed by lifts of a basis of its projection. The highest part uses the projected vectors of the lifts and the original vectors in the perpendicular space. These vectors are independent, so the highest part is nonzero. Changing basis only multiplies by a nonzero constant.

Cauchy–Binet and Laplace expansion write $Q$ as a sum of products of $X$ minors of sizes $t_j\ge h_j$, one per factor, with $Z$-polynomial coefficients. The $t_j$-minors as row representations are copies of the exterior power. Under the row action on $X$ only, each such product has possible types $\nu$ satisfying

$$
\sum_{a\le k}\nu_a\le\sum_{j>i}\min(k,t_j)
\quad\text{for all }k,\qquad
|\nu|=\sum_{j>i}t_j .
$$

Indeed each tensor multiplication adds a vertical strip by Pieri, and ordinary multiplication is equivariant. Write $\gamma(t)_a=\#\{j>i:t_j\ge a\}$ for $1\le a\le r$. Then $\nu\unlhd\gamma(t)$ and $\gamma(t)\ge\gamma(h)$ coordinatewise. By (3) every contributing type has multiplier at least $t_{\gamma(h)}$. This is strict whenever its total degree exceeds $\sum h_j$. Hence

$$
\frac{\|D_i Q\|^2}{r!\,\|Q\|^2}
\ge \frac{t_{\gamma(h)}}{r!}
=\prod_{j>i}\frac{r+j-i}{r+j-i-h_j}.
\tag{4}
$$

For the last identity write each factor $1+\gamma(h)_a/(r+1-a)$ as a telescoping product indexed by $1,\dots,\gamma(h)_a$ and instead telescope in $a$. The $h_j$ are already weakly decreasing in $j$. Multiplying (4) and using the hook formula gives (1).

Since a polynomial ring is a domain, the maximum $X$-degree of $Q$ is the sum of the $p_j$. Thus equality in (4) forces every $p_j=h_j$. If $r_j\le d$ this says $U_j\subseteq U_i^\perp$. If $r_j>d$ it says $\dim(U_j\cap U_i^\perp)=d$, i.e. $U_i^\perp\subseteq U_j$. These are exactly the two conditions of §1. No assumption of genericity for the given subspaces is needed.

## 4. Complementation and equality

First we need a symmetry. Put $\nu=(\rho-r_L,\ldots,\rho-r_1)$. Let $P^\vee$ use orthonormal bases of $U_i^\perp$ in reversed order and sizes $\nu$. Then

$$
\frac{\|P\|^2}{H_\mu}=\frac{\|P^\vee\|^2}{H_\nu}.
$$

Take $\rho$ independent rows of standard complex Gaussian entries and orthogonalize in order, writing the matrix as $TQ$ with $T$ lower triangular of positive diagonal and $Q$ Haar unitary. Right invariance gives $Q$ independent of $T$. The squared diagonal entries $|T_{aa}|^2$ have independent unit-scale gamma laws of shapes $\rho+1-a$, by projecting a new Gaussian row orthogonally to the preceding rows. Thus the squared Fischer norm is the Haar integral of $\left|\prod_i\det(Q_{[r_i]}A_i)\right|^2$ times

$$
\prod_i\prod_{a=1}^{r_i}(\rho+i-a)=H_\mu s_{\mu'}(1^\rho).
$$

Indeed row $a$ contributes the rising factorial of $\rho+1-a$ of length $\#\{i:r_i\ge a\}$. For each determinant, extend $A_i$ to a unitary basis matrix by an orthonormal basis of its complement. The complementary-minors identity in this unitary matrix after multiplication by $Q$ equates the absolute determinant with that using the last $\rho-r_i$ rows and complementary columns. Reverse the rows of $Q$ once for all factors. The Haar integral is therefore identical for the complement. Finally $s_{\mu'}(1^\rho)=s_{\nu'}(1^\rho)$ by the Weyl dimension formula for complementary diagrams in the $L$ by $\rho$ rectangle. This proves the identity.

Write

$$
f=\#\{i:r_i=\rho\},\qquad k=L-f,\qquad
D=m-f\rho=\sum_{i>f}r_i,\qquad
D^\vee=L\rho-m=\sum_{i>f}(\rho-r_i).
$$

A full color has size $\rho$ and a proper color has size strictly less than $\rho$. Thus $D+D^\vee=k\rho$. Full colors pass the pair tests automatically.

**Dichotomy.** The pair tests hold if and only if at least one of the following holds.

1. The proper spaces $U_i$ are mutually orthogonal.
2. The complements $U_i^\perp$ of the proper spaces are mutually orthogonal.

Indeed, each condition suffices, because orthogonality forces the corresponding dimension sum to be feasible. Conversely, suppose that there is an orthogonal pair $U_i,U_j$ of proper spaces at equality. For a third proper color $h$ we cannot have $r_i+r_h>\rho$. Otherwise $U_i^\perp\subseteq U_h$, hence $0\ne U_j\subseteq U_h$. The pair $j,h$ cannot be orthogonal, so $U_j^\perp\subseteq U_h$ as well, contrary to $U_h$ being proper. Consequently $U_i$ is orthogonal to every other proper space. Repeat the same argument with each such space and $U_i$ as the starting pair. This gives the first alternative. If there is no orthogonal pair of proper spaces, all pairs of proper spaces pass the complementary test, giving the second alternative. The cases $k=0,1$ are vacuous.

In particular, equality for any arrangement requires $D\le\rho$ or $D^\vee\le\rho$. These two size conditions are also sufficient for the **existence** of some equality arrangement, by taking disjoint coordinate sets for the proper spaces or their complements. If both conditions fail, the bound is strict for every arrangement. For $k=2$ and $D=D^\vee=\rho$ the alternatives are equivalent. For $k\ge3$ they cannot both hold.

**Sufficiency in Theorem A.** If the proper spaces are mutually orthogonal, first delete the $f$ full factors. This does not change $\|P\|^2/H_\mu$. In the Haar expression each full minor has modulus one and deleting full columns subtracts the same $f$ from all $\rho$ entries of the highest weight $\mu'$ padded to length $\rho$, so its Weyl dimension is unchanged. Also each pair involving a full color contributes one to $\mathcal R$. For the remaining factors orthogonal coordinates separate the variables of distinct determinants. Thus the normalized ratio is the product of the individual factorials divided by the remaining hook product, equal to $\mathcal R$ by the small-sum formula. In the second alternative, complement and reverse all the spaces as in the preceding identity. The new positive-dimensional spaces are mutually orthogonal and the pair factors agree with the complementary hook ratio by reversing the indices. This proves equality in both alternatives.

## 5. Graph criteria and the exact range of sharpness

Let $G$ be a finite loopless multigraph of rank $\rho=|V(G)|-c(G)$, where $c(G)$ counts connected components including isolated vertices. Assume $[m_\mu]K_G>0$. In particular $\rho\le m$. A spanning forest below always means one tree on each connected component **of the original graph**. The ratio $[s_\mu]K_G/[m_\mu]K_G$ is the positive weighted average in §1. Thus equality with $\mathcal R$ means equality of the pair tests for every ordered partition into forests of the prescribed sizes. A full color is necessarily a spanning forest.

The following tests are exhaustive.

* If $k\le1$, equality always holds.
* If $k\ge2$ and $D\le\rho$, equality holds if and only if the complement in $E(G)$ of every packing of $f$ edge-disjoint spanning forests is a matching. Equivalently, for each two distinct incident edges $e,e'$, $G-\{e,e'\}$ must fail to contain $f$ such spanning forests. For $f=0$ the unique empty packing has complement $E(G)$, so this means exactly that $G$ is a matching up to isolated vertices. An equivalent test using minimal forbidden edge sets is given in §5.2.
* If $k\ge2$, $D>\rho$ and $D^\vee\le\rho$, equality holds if and only if
  $$
  \delta_C=L(|V(C)|-1)-|E(C)|\le1
  $$
  on every connected component $C$.
* Otherwise the inequality is strict.

In the overlap $k=2$, $D=D^\vee=\rho$ the sparse test and the component-deficit test are both valid and hence equivalent. The decision order above chooses the sparse test. No claim is made for the ratio on empty support.

### 5.1. Proper sizes of total at most the rank

Assume $k\ge2$ and $D\le\rho$. Every pair of proper sizes has sum at most $\rho$. At equality in each feasible partition no edge of one proper color is incident to an edge of a different proper color, since two distinct incidence columns have nonzero inner product exactly when the two edges meet. This includes parallel edges.

In fact the **whole union** of the proper colors in every feasible partition is a matching. If a proper color has two incident edges, exchange one with any edge of a second proper color. The two colors originally have disjoint vertex supports, so the exchange preserves both forest conditions. The two originally incident edges now have different proper colors, a contradiction. Conversely, if all such unions are matchings then all pair tests hold.

This condition extends from feasible partitions to all packings of the full colors, even when the complementary edge set has not been assumed colorable. Here are details. A full packing exists by nonempty support. If $f=0$ the claim is immediate. If $f\ge1$, the unions of $f$ edge-disjoint spanning forests are the bases of the union of $f$ copies of the graphic matroid. One can use the [matroid union theorem, Theorem 4 here](https://math.mit.edu/~goemans/18438F09/lec12.pdf#page=4), or the following elementary representation.

Choose coordinates for the incidence span, denoting the columns in this span by $b_e$. Over a rational function field with independent variables $t_{ei}$, assign to edge $e$ the column

$$
w_e=(t_{e1}b_e,\ldots,t_{ef}b_e)\in V^{\oplus f}.
$$

A determinant on $f\rho$ columns expands along the $f$ row groups. The summands indexed by different assignments of edges to groups carry distinct monomials, with coefficients equal, up to signs, to products of incidence determinants. Hence the determinant is nonzero exactly when the columns can be partitioned into $f$ spanning forests. The whole matrix has rank $f\rho$ by existence of a packing. This also proves directly that such unions are connected by one-edge exchanges. Given bases $B,B'$ and $e\in B'\setminus B$, expand $w_e$ in $B$. Some nonzero coefficient belongs to a member of $B\setminus B'$, since $B'$ is independent. The resulting exchange increases the size of the intersection with $B'$.

Complements are therefore connected by one-edge exchanges as well. Start from a feasible partition, whose proper union is a matching at equality. If any packing had a nonmatching complement, there would be a first step along a chain where a matching complement becomes a nonmatching one. This new complement is a matching minus one edge plus one new edge. Its only possible cycle consists of the new edge and one parallel old edge, since deleting the new edge leaves a matching. If this cycle occurs, give its edges two distinct proper colors and fill the remaining prescribed capacities arbitrarily. There are at least two proper colors, both of positive size. Without the cycle every assignment of the given sizes works. In either case the new complement is colorable by the prescribed proper forests. With the associated full packing this contradicts our condition for every feasible partition. This proves the stated packing criterion. Its reformulation by deleting pairs follows directly. In that test the spanning requirement is still relative to the original vertex components, even if deletion disconnects them.

### 5.2. Equivalent sparse test without quantifying over packings

Call an edge set dependent here if it cannot be partitioned into $f$ forests, allowing empty forests. Use inclusion-minimal dependent sets. For $f=0$ these are singleton edges. For $f=1$ they are ordinary cycles, including parallel pairs. In general these are exactly the circuits of the column system in §5.1. Indeed the same determinant argument for a rectangular minor shows independence if and only if such a partition exists. Given a partition, select a nonzero minor in each row group for the assigned forest. Conversely a nonzero minor must have a nonzero Laplace summand and hence every assigned part is independent. A circuit is connected on its incident vertices, since partitions into forests on disjoint vertex components can be combined.

**Equivalent test.** In the sparse branch with $k\ge2$, equality holds if and only if distinct minimal dependent sets are vertex-disjoint. In particular for $f=1$ the condition is that no vertex lie on two different cycles.

If a packing complement contains distinct incident edges $e,e'$, adding $e$ to the packing basis gives a circuit containing $e$ and missing $e'$, and adding $e'$ gives a different circuit containing $e'$ and missing $e$. They meet at a vertex.

Conversely, let distinct circuits $A,B$ meet at a vertex. There exists an edge $h\in B\setminus A$ incident to a vertex of $A$. To see this, start from a common vertex and follow a walk in the connected circuit $B$ up to its first edge outside $A$, which exists by minimality and distinctness. Choose an edge $e\in A$ incident to that vertex. Removing $h$ does not lower column rank since $h$ lies in the circuit $B$. In the system without $h$, removing $e$ does not lower rank either, since $A$ is still a circuit. Thus some basis avoids both incident edges, contradicting the packing test. For $f=0$ this is the matching assertion directly.

### 5.3. Complementary sizes of total at most the rank

Assume $D^\vee\le\rho$. Then all pair sums $r_i+r_j$ are at least $\rho$. At equality each pair passes the complementary test, also for pairs whose sizes sum exactly to $\rho$. In one connected component $C$ the ambient incidence span is the space of mean-zero vectors. The orthogonal complement in that span of a forest's incidence space consists of mean-zero functions constant on its tree components. For two colors, call their tree components red and blue, including isolated vertices. Orthogonality of the complementary spaces is equivalent to

$$
|A\cap B|=\frac{|A|\,|B|}{|V(C)|}
$$

for every red component $A$ and blue component $B$ of $C$. This follows by centering the indicator functions, which then span the respective complements. It implies in particular that every red component meets every blue component.

The quantifiers in the next step matter. At graph equality, for **every partition, every pair of colors and every component**, at least one of those two colors spans that component. The choice of which color spans may depend on the partition. For example, with a parallel pair and two separate single-edge components and sizes $(2,2)$ the colors on the two single edges can interchange.

To prove the claim, suppose both forests are disconnected on $C$. If some red and blue components are disjoint we are done. Otherwise choose a red tree and contract its edges with ends in the same blue component. The resulting tree has at least two vertices, since every red tree meets all the blue components and there are at least two of the latter. A leaf represents a connected set $A_0$ inside a blue component $X$. Its unique outgoing red edge $e$ enters another blue component $Y$. That blue tree meets at least two red components, so has an edge $h$ crossing between red components. Swap $e,h$. The two additions are each between previously distinct components of the receiving color, preserving acyclicity. Now $A_0$ is an entire red component, since $h$ has both ends in $Y$. One half of $Y-h$ does not contain the end of $e$ and remains a blue component disjoint from $A_0$. This violates the complementary test in the new partition.

Consequently in any feasible partition all the deficit of a component, if any, is in one color. If $k\ge2$ and some $C$ has $\delta_C\ge2$ carried by color $i$, take another proper color $j$. It has a deficit on some other component $C'$. On $C$ move one edge of the spanning $j$-tree crossing two components of $i$ to $i$. On $C'$ move one edge of the spanning $i$-tree crossing two components of $j$ to $j$. This preserves total sizes and forest conditions, but now both colors are deficient on $C$. This contradicts the preceding claim. Conversely $\delta_C\le1$ for every $C$ ensures that in each pair at least one color spans on each component. The corresponding complementary space is zero on that component, giving equality. A single proper color or none gives equality without restrictions on $\delta_C$.

### 5.4. Exact regimes for attaining the numerical constant

For allowed $\mu,\rho$ with $\rho\le m$, a loopless multigraph of rank $\rho$ and nonempty support at $\mu$ attains the rank bound if and only if the dimensions allow one of the alternatives $D\le\rho$ or $D^\vee\le\rho$. Here the assertion is existential over graphs. For necessity use §4 in any partition. Two constructions give sufficiency.

* When $D\le\rho$ start with $\rho$ disjoint pairs of vertices. Use $f$ parallel edges on each pair and one additional edge on exactly $D$ of the pairs. When $f=0$ the hypothesis $\rho\le m$ forces $D=\rho$, so no pair is empty. Each of the $f$ full forests takes one edge from each pair. Assign the remaining $D$ disjoint edges arbitrarily to proper colors in their prescribed numbers. Every partition has the matching property.
* When $D^\vee\le\rho$ and $L\ge2$, put $L-1$ parallel edges on $D^\vee$ of the $\rho$ disjoint pairs and $L$ parallel edges on all the others. Omit color $i$ on exactly $\rho-r_i$ of the first group of pairs, possible since these numbers sum to $D^\vee$. Every component deficit is at most one. For $L=1$ the only admissible positive-support rank is $r_1=\rho$, already covered.

These constructions specify the exact dimensions permitting equality. They do not give the optimal stronger constant in the strict intermediate region, or imply sharpness among simple graphs.

## 6. Quantitative estimates

Remove the initial $f$ full colors as in §4. Relabel the $k=L-f$ proper colors from $1$ to $k$, so $\rho>r_1\ge\cdots\ge r_k\ge1$. Write $P_i$ for orthogonal projection onto $U_i$, $A_i$ for an orthonormal frame and $P$ for the determinant product. Set

$$
D=\sum_i r_i,\quad D^\vee=k\rho-D,\qquad
h_{ij}=(r_i+r_j-\rho)_+,\qquad
a_{ij}=\operatorname{tr}(P_iP_j)-h_{ij},\qquad
\mathcal A=\sum_{i<j}a_{ij}.
$$

Thus $\sqrt{a_{ij}}$ is $\|P_iP_j\|_F$ for $r_i+r_j\le\rho$ and $\|(I-P_i)(I-P_j)\|_F$ otherwise. These agree at equality of the dimension sum. Write

$$
\mathcal R=\prod_{i<j}\frac{r_i-r_j+j-i}{\min(r_i,\rho-r_j)+j-i},\qquad
G=\frac{\|P\|^2}{H_{(r_1,\ldots,r_k)}\mathcal R}.
$$

Assume $k\ge2$. Put $d_i=r_i+k-i-1$ for $1\le i<k$. These are positive integers decreasing by at least one. By the complement norm identity, $G$ and $\mathcal A$ are unchanged upon taking all perpendiculars and reversing the order. Hence either $d_1$ or its complementary counterpart can be used, and we set

$$
d_*=\min(r_1,\rho-r_k)+k-2.
$$

Then

$$
G\ \ge\ 1+\frac{2\mathcal A}{3d_*},
\qquad
G\ \ge\ (1+1/d_*)^{2\mathcal A/3}.
\tag{5}
$$

Without using the complement norm identity, these two inequalities hold with $d_1$ in place of $d_*$. If all pair sums are at most $\rho$, then additionally

$$
G\ \ge\ 1+\sum_{j<i}\frac{a_{ji}}{r_j+k-j}
\ \ge\ 1+\frac{\mathcal A}{r_1+k-1}.
\tag{6}
$$

If all pair sums are at least $\rho$, apply (6) to the reversed perpendiculars. If $D>\rho$ and $D^\vee>\rho$, necessarily $k\ge3$, and

$$
\mathcal A\ \ge\ \frac{k}{2(k-1)} .
\tag{7}
$$

We prove the overlap bound below and the norm bounds in §§7–8. In particular $G\ge 1+k/(3(k-1)d_*)$ throughout the strict intermediate region. All linear-in-$\mathcal A$ estimates apply to the ratio in Theorem B divided by $\mathcal R$ with the appropriately weighted average of the angles over independent partitions. Jensen gives the analogous exponential result. Dimension-only estimates need no averaging correction.

### A sharp gap for the sum of squared overlaps

**All sums at most $\rho$.** Assume $s=D-\rho>0$, and let $W=\sum_i\min(r_i,s)$. We have $W>s$ since either some summand equals $s$ and another is positive, or $W=D$. The stronger inequality is

$$
\mathcal A\ge \frac{sW}{2(W-s)}\ \ge\ \frac{s k}{2(k-1)}.
\tag{8}
$$

Take the block Gram matrix $C=(A_i^* A_j)_{i,j}$ of the concatenated frames. Since it has rank at most $\rho$, take an orthogonal projection $\Pi$ of rank exactly $s$ supported on its kernel. Each $\Pi_{ii}$ has rank at most $\min(r_i,s)$. Cauchy–Schwarz on the block eigenvalues gives $\sum_i\|\Pi_{ii}\|_F^2\ge s^2/W$, and hence

$$
\sum_{i\ne j}\|\Pi_{ij}\|_F^2\le s-s^2/W.
$$

On the other hand $\operatorname{tr}(\Pi C)=0$ with diagonal-block contribution $s$, so

$$
s^2=
\left|\sum_{i\ne j}\langle\Pi_{ij},C_{ij}\rangle_F\right|^2
\le (s-s^2/W)\,2\mathcal A.
$$

This proves (8) using $W\le ks$. If only the weaker version (7) is needed, choose a unit relation $\sum_i u_i=0$ with $u_i\in U_i$ and $\sum_i\|u_i\|^2=1$. Then

$$
1=\left|\sum_{i\ne j}\langle u_i,u_j\rangle\right|
\le \sqrt{2\mathcal A}\sqrt{1-\sum_i\|u_i\|^4}
\le \sqrt{2\mathcal A(k-1)/k}.
$$

**All sums at least $\rho$.** Use the preceding argument on the complements, replacing $s$ by $D^\vee-\rho$ and $r_i$ by $\rho-r_i$. Neither of the two angular arguments requires a determinant identity.

**Mixed sums.** Find three distinct indices $i,j,h$ with $r_i+r_j\le\rho$ and $r_i+r_h\ge\rho$. When both strict kinds occur, such a triple follows by the connectivity of the line graph of the complete graph of indices, treating equality edges as one chosen kind. Put $p=\min(r_j,\rho-r_h)\ge1$. Then

$$
a_{ij}+a_{ih}+a_{jh}\ \ge\ 3p/4 .
\tag{9}
$$

Choose $p$ principal vector pairs $c_l\in U_j$, $v_l\in U_h^\perp$, orthonormal within each list, with mutual inner products $\langle c_l,v_t\rangle=\sigma_l\mathbf 1_{l=t}$, $0\le\sigma_l\le1$. Use an ordinary singular value decomposition of the cross Gram matrix, retaining zero singular values too. Now

$$
a_{jh}=p-\operatorname{tr}(P_j(I-P_h))=\sum_l(1-\sigma_l^2).
$$

The other two angles dominate $\sum_l(\|P_i c_l\|^2+\|(I-P_i)v_l\|^2)$. The $l$th summand equals $1+\operatorname{tr}(P_i(c_lc_l^*-v_lv_l^*))$ and is at least $1-\sqrt{1-\sigma_l^2}$, since the indicated difference of rank-one projections has possible nonzero eigenvalues $\pm\sqrt{1-\sigma_l^2}$. Add the preceding expression for $a_{jh}$ and use $1-u+u^2\ge3/4$. This proves (9), including equality-sum cases. As $3/4\ge k/(2(k-1))$ for $k\ge3$, (7) follows in all cases.

One can add (9) over any family of edge-disjoint such triples, or with nonnegative triple weights summing to at most one on each pair. The constant in (7) itself is attained for each $k\ge3$ by taking $\rho=k-1$ and the $k$ lines of the vertices of a regular centered simplex. Their pairwise inner products on unit representatives are $-1/(k-1)$ and $\mathcal A=k/(2(k-1))$. The dimensions indeed have $D=k>\rho$ and $D^\vee=k(k-2)>\rho$. Taking $s$ orthogonal copies of the simplex and grouping like-indexed lines gives equality in (8) for $\rho=s(k-1)$, $r_i=s$.

## 7. Iterating the determinant estimate

We strengthen the determinant estimate to retain information about the **current** subspaces, which change during the process. The local inequality on a tail of orthonormal frames is

$$
\|D_i Q\|^2\ge b_i t_i^{-H_i}\, \|Q(\sqrt{t_i}X,Z)\|^2,
\qquad H_i=\sum_{j>i}h_{ij},\quad 1\le t_i\le1+1/d_i.
\tag{10}
$$

Here $b_i$ is the multiplier $t_{\gamma(h)}$ from the determinant calculation in §3, $D_i$ is the current first determinant of the tail, $Q$ the remaining product, and $X$ the block in the first space's directions. The product of all the $b_i$, including the last factorial, is $H_{(r_1,\ldots,r_k)}\mathcal R$. To see why (10) holds, each nonzero component of $X$ degree $a$ has at least one contributing tuple of minor sizes $u_j\ge h_{ij}$ and thus has scalar at least $\tau_{\gamma(u)}$. Relative to $\gamma(h)$ this increases the coordinates by $a-H_i$ units. Here $\tau_\nu$ denotes the scalar named $t_\nu$ in §2, to distinguish it from the stretch $t_i$. Before any such unit increase the factor in the scalar is at most $r_i+k-i-1=d_i$. The scalar is therefore at least $b_i t_i^{a-H_i}$. Orthogonality and scaling give (10).

At stage $i$, write $U_j^{(i)},P_j^{(i)},A_j^{(i)}$ for the current spaces, projections and orthonormal frames, $j\ge i$. Initially they are the original ones. Set

$$
e_{ij}^2=\operatorname{tr}(P_i^{(i)}P_j^{(i)})-h_{ij},\qquad
E_i=\sum_{j>i}e_{ij}^2,\qquad
T_i=I+(\sqrt{t_i}-1)P_i^{(i)}.
$$

Pass to $U_j^{(i+1)}=T_i U_j^{(i)}$ for $j>i$. Scaling in (10) gives these new determinants, with each squared volume factor extracted upon orthonormalization. Repeating (10) now proves

$$
G\ \ge\ \prod_{i<j}
\frac{\det(I+(t_i-1)(A_j^{(i)})^*P_i^{(i)}A_j^{(i)})}{t_i^{h_{ij}}}.
\tag{11}
$$

After removing $h_{ij}$ eigenvalues one from the compression, the remaining eigenvalues lie in $[0,1]$ and sum to $e_{ij}^2$. Set $t_i=1+1/d_i$. Expanding positive factors and also using $\log(1+(t_i-1)x)\ge x\log t_i$ gives two separate consequences

$$
G\ge1+\sum_{i<k} E_i/d_i,
\qquad
\log G\ge\sum_{i<k} E_i\log(1+1/d_i).
\tag{12}
$$

It remains to compare these current angles with the original ones.

### Comparing the changing spaces to the initial spaces

For equal-rank projections $P,P'$ put $\delta(P,P')=\|(I-P')P\|_F$. This is symmetric and unchanged by replacing both projections by their complements, as follows by taking traces. For any projection $B$,

$$
\big|\,\|PB\|_F-\|P'B\|_F\,\big|\le \delta(P,P').
$$

Indeed insert $P'+(I-P')$ in the first product and use that projections are contractions in operator norm. Thus each $\sqrt{a_{jl}}$ is Lipschitz with this constant under a change of one argument.

The movement of $U_j^{(i)}$ at stage $i$ is at most $(\sqrt{t_i}-1)e_{ij}$ in this metric. To see this, abbreviate $P=P_j^{(i)}$, $B=P_i^{(i)}$, $A=A_j^{(i)}$. A new orthonormal frame is $T_i A(A^*T_i^*T_iA)^{-1/2}$, with the last matrix having operator norm at most one. Write $C=A^* B A$. Then

$$
\|(I-P)T_i A\|_F^2=(\sqrt{t_i}-1)^2\operatorname{tr}(C-C^2)
\le(\sqrt{t_i}-1)^2 e_{ij}^2.
$$

The last step uses the $h_{ij}$ forced eigenvalues one and $x(1-x)\le x$ for the rest.

Let $\mathcal A_i$ be the sum of **all** pairwise angles $a$ on indices $i,\ldots,k$ before step $i$, so $\mathcal A_1=\mathcal A$ and $\mathcal A_k=0$. The preceding two estimates give

$$
\mathcal A_i\le E_i+
\left(\sqrt{\mathcal A_{i+1}}+\beta_i\sqrt{E_i}\right)^2,\qquad
\beta_i=(\sqrt{t_i}-1)\sqrt{2(k-i-1)}.
\tag{13}
$$

Indeed take the Euclidean norm over pairs among the $k-i$ later indices. The change in each square root is at most $(\sqrt{t_i}-1)(e_{ij}+e_{il})$, and $\sum_{j<l}(x_j+x_l)^2\le2(N-1)\sum_j x_j^2$ for $N$ entries.

For weights $w_i>0$ with $w_i-w_{i+1}\ge1$ apply

$$
(x+y)^2\le\frac{w_i}{w_{i+1}}x^2+
\frac{w_i}{w_i-w_{i+1}}y^2
$$

in (13), for $i<k-1$. It follows that

$$
\frac{\mathcal A_i}{w_i}
\le\frac{\mathcal A_{i+1}}{w_{i+1}}+
\left(1+\frac{w_i\beta_i^2}{w_i-w_{i+1}}\right)\frac{E_i}{w_i}.
$$

For $i=k-1$ simply use $\mathcal A_i=E_i$. First take $w_i=d_i$. Since $\sqrt{1+1/d_i}-1\le 1/(2d_i)$ and $k-i-1\le d_i-1$, we have $w_i\beta_i^2\le1/2$. Summation yields $\mathcal A/d_1\le(3/2)\sum_i E_i/d_i$. This proves the first inequality in (5) before complementing.

For the logarithmic variant take $w_i=1/\log(1+1/d_i)$. The function $w(x)=1/\log(1+1/x)$ has derivative at least one for $x>0$ since

$$
\log(1+1/x)\le1/\sqrt{x(x+1)} .
$$

This last inequality is $u\le2\sinh(u/2)$ with $u=\log(1+1/x)$. Also $w(x)\le x+1/2$, by Jensen applied to $\log(1+1/x)=\int_0^1 (x+t)^{-1}dt$. Consequently the weights again decrease by at least one and $w_i\beta_i^2\le(d_i+1/2)(d_i-1)/(2d_i^2)\le1/2$. Telescope and apply the second half of (12) to obtain $\log G\ge(2\mathcal A/3)\log(1+1/d_1)$. Finally complement and reverse to optimize the two assertions as stated in (5).

## 8. An improved bound when every pair sum is small

Assume $h_{ij}=0$ for every pair. In (10) we can now take a larger stretch. Set

$$
\ell_i=k-i,\qquad
t_i=(1+\ell_i/r_i)^{1/\ell_i},\qquad c_i=1-1/t_i
\qquad (i<k).
$$

In fact, each row length $u$ of the partition $\gamma$ from the contributing minors lies in $[0,\ell_i]$. Its factor in the scalar divided by the baseline is at least $1+u/r_i\ge t_i^u$ by log concavity. Multiplication over the rows gives precisely the comparison used in (10). Also $t_i\ge 1+1/d_i$, since $t_i$ is the geometric mean of $1+1/(r_i+a)$ over $0\le a<\ell_i$. In particular $c_i\ge1/(d_i+1)$.

Write the cumulative transformation before stage $i$ as $M_i$, so $M_1=I$ and $M_{i+1}=T_iM_i$. Set

$$
W_i=M_i^*M_i,\qquad g_i=\det(A_i^* W_i A_i).
$$

Here $A_i$ is the **original** orthonormal frame. Every $W_i\succeq I$, since each stretch is expansive. For any fixed $j$ the product in (11) of the successive determinant factors for that subspace is exactly $g_j$. Indeed each determinant is the squared volume change of the current $j$th frame and these changes telescope. There are no denominators $t_i^{h_{ij}}$. Hence $G\ge\prod_i g_i$.

Using $T_j^{-2}=I-c_j P_j^{(j)}$ and the formula for the projection onto the columns of $M_j A_j$ gives the exact inverse update

$$
W_{j+1}^{-1}=W_j^{-1}-
c_j A_j(A_j^* W_j A_j)^{-1}A_j^*.
\tag{14}
$$

All eigenvalues of $A_j^* W_j A_j$ are at least one, so its inverse is bounded below by $I/g_j$ in the Loewner order. Also $W_i-I\succeq I-W_i^{-1}$, by the scalar inequality $x+1/x\ge2$. Apply these facts and (14) to get

$$
g_i-1\ge \operatorname{tr}(A_i^*(W_i-I)A_i)
\ge \sum_{j<i}c_j\frac{\|A_j^* A_i\|_F^2}{g_j}
=\sum_{j<i}c_j\frac{a_{ji}}{g_j}.
$$

The first inequality follows by expanding the determinant as a product of one plus nonnegative eigenvalue increments. Since all $g_i\ge1$,

$$
G-1\ge\prod_i g_i-1
=\sum_i (g_i-1)\prod_{j<i}g_j
\ge\sum_{j<i}c_j a_{ji}.
$$

This proves (6) and the refinement with $c_j$ in place of $1/(d_j+1)$. Either estimate can be used on the complements if all original pair sums are at least $\rho$.

### A permanent consequence

For a complex correlation matrix $M$ of order $k\ge2$ take the $k$ lines spanned by its unit Gram vectors, using ambient dimension $k$ even for singular matrices. Then $G=\operatorname{per}M$ by Gaussian moments, and $a_{ij}=|M_{ij}|^2$. All orders of the lines are allowed. Averaging the refined inequality over these orders gives

$$
\operatorname{per}M\ge 1+C_k\sum_{j<i}|M_{ji}|^2,\qquad
C_k=\binom{k}{2}^{-1}\sum_{\ell=1}^{k-1}\ell\left(1-(1+\ell)^{-1/\ell}\right).
\tag{15}
$$

Indeed an earlier index with $\ell$ later indices supplies exactly $\ell$ such pairs. Since $\ell(1-(1+\ell)^{-1/\ell})\sim\log\ell$, we have $C_k\sim2\log(k)/k$. For comparison, the all-order Frobenius inequality of [Grone and Pierce](https://doi.org/10.1137/0609016) gives the coefficient $2/k$ in this notation. Their bound and (15) can be used together. The asymptotic comparison of these two coefficients does not settle the minimum permanent at a fixed rank.

## 9. A dimension-free estimate for the permanent

For the permanent there is a separate argument that avoids the decay of $C_k$ in (15). Let $A$ be any complex correlation matrix of order $n$ and put $S=\sum_{i\ne j}|A_{ij}|^2$. Here we count ordered pairs. Then

$$
\log\operatorname{per} A\ \ge\
\frac1{179}\min(S,\sqrt S).
\tag{16}
$$

In particular $\operatorname{per}A\ge1+S/64082$. For $S\le1$ use $e^x\ge1+x$ and for $S\ge1$ use $e^x\ge1+x^2/2$. The constants here leave considerable room for improvement.

We use two consequences of the product bound for the Fischer norm. For a Gram matrix the permanent is the squared norm of a product of linear forms. Splitting those forms into groups shows that the permanent dominates the product of the corresponding principal permanents. In particular it dominates any one principal permanent for a correlation matrix. This is also [Lieb's permanent inequality](https://doi.org/10.1512/iumj.1967.16.16008). For complex coefficients the proof in [Note XXXVI, (4)](kirchhoff.md) takes the conjugated coefficients in the differential operator adjoint to multiplication. Thus the same proof works. It follows also that
$\operatorname{per} A\ge\operatorname{per}(I+t(A-I))$ for $0\le t\le1$. The latter is the expected principal permanent when each index is retained independently with probability $t$, by expanding on the diagonal part $(1-t)I$.

**First bound on one group.** We claim

$$
\log\operatorname{per} A\ge \frac14\min(S,4/25).
\tag{17}
$$

For $x=\sqrt S\le 2/5$, expand the permanent by the number of moved indices. The terms with two moved indices give $x^2/2$. The total absolute contribution with $j\ge3$ moved indices is at most $D_j x^j/j!$, where $D_j$ counts derangements of $j$ letters. Indeed fix the derangement on ordered slots and sum over all distinct labels for the slots, then divide the combined sum by $j!$. Dropping distinctness in this absolute-value bound gives a trace of $B^a$ for each cycle of length $a$, where $B$ is the real symmetric matrix of entrywise absolute values of $A-I$. Each such trace is at most $\|B\|_F^a=x^a$ since $a\ge2$.

Now $D_j/j!\le3/8$ for $j\ge3$, by the alternating formula for derangements. Consequently

$$
\operatorname{per} A\ge1+x^2/2-\frac{x^3}{3}
-\frac{3x^4}{8(1-x)}
\ge1+\frac4{15}x^2 .
$$

The final inequality uses $x\le2/5$. Applying $\log(1+u)\ge u/(1+u)$ gives (17) in this range. For larger $S$ use the preceding interpolation with $t=2/(5\sqrt S)$.

**Combining groups.** For $S\ge1$ assign each index independently and uniformly to one of $q=\lfloor\sqrt S\rfloor$ groups. Let $p=1/q$, $w=p\sqrt S\in[1,2)$, and $X$ be the off-diagonal squared sum for one specified group. Then

$$
\mathbb E X=p^2 S,\qquad
\mathbb E X^2\le p^4S^2+4p^3 S^{3/2}+2p^2 S=(w^2+4w+2)\mathbb E X.
$$

Indeed $s_i=\sum_{j\ne i}|A_{ij}|^2=(A^2)_{ii}-1\le\|A\|_{\rm op}-1\le\sqrt S$ by positive semidefiniteness and the unit diagonal. In the second moment the ordered pairs of edges on four vertices contribute at most the first term, those sharing one vertex at most $4p^3\sum_i s_i^2$, and those on just two vertices at most $2p^2 S$ using $|A_{ij}|\le1$.

Put $b=4/25$. Cauchy–Schwarz gives

$$
\mathbb E\min(X,b)\ \ge\
b\,\mathbb E\frac{X}{b+X}
\ \ge\ \frac{b(\mathbb E X)^2}{b\,\mathbb E X+\mathbb E X^2}
\ \ge\ \frac b{b+w^2+4w+2}\mathbb E X .
$$

Taking expectations of the sum of (17) over the $q$ groups and using the principal product inequality gives

$$
\log\operatorname{per} A\ge \frac{b\sqrt S}{4(w+4+(b+2)/w)}.
$$

The expression in parentheses is convex in $w$ on $[1,2]$, with endpoint values $7.16$ and $7.08$. This proves the asserted lower bound $\sqrt S/179$. For $0\le S\le1$ formula (17) already implies (16).
