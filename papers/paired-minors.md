# IX · Third-order coefficientwise positivity of all four Narayana endpoints

*13 December 2026 · AI-assisted working draft · Open to review*

Jiang Zeng's [Conjecture 12.8](https://arxiv.org/pdf/2610.28691v2#page=34) concerns the four matrices below. Theorem 12.12 proves the assertion through order two. [Question (2) of §13](https://arxiv.org/pdf/2610.28691v2#page=38) asks about extending the result to higher orders. We prove the next order for all four matrices, with arbitrary gaps in both index sets. Orders four and above remain open here.

## Statement

Write $G(n,k)$ for the Gaussian binomial, zero when $k>n$, and put $[j]_q=1+q+\cdots+q^{j-1}$. For nonnegative indices let

$$
 A(n,k)=G(n+1,k)G(n,k)/[k+1]_q,\qquad
 B(n,k)=G(n,k)^2 .
$$

**Theorem IX.1.** Every minor of size at most three of each array

$$
 A(n,k),\qquad A(n+k,k),\qquad B(n,k),\qquad B(n+k,k)
$$

is a polynomial in $q$ with nonnegative integer coefficients. The same holds after multiplying column $k$ by $q^{k(k-1)}$.

The two mechanisms behind the theorem apply to multivariate polynomials. Say that a matrix is coefficientwise TN through order $r$ when all its minors of sizes at most $r$ have nonnegative coefficients. All determinants use rows and columns in their given orders.

## 1. Entrywise squaring through order three

For a matrix $M$ over a commutative ring, write $M^{\circ 2}$ for its entrywise square. Use the notation

$$
 M=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix},\quad
 (x,y,z)=(aei,bfg,cdh),\quad (u,v,w)=(bdi,afh,ceg).
$$

Direct expansion gives the identity

$$
\det(M^{\circ 2}) =
\det(M)\big(e(ai-cg)+u+v+y+z\big)
+2(ai-cg)(bf-ce)(dh-eg).
$$

One way to check it is to use $x-w=e(ai-cg)$, expand the two squares in
$(x-w+y+z-u-v)(x-w+y+z+u+v)$ and use $uv-yz=bdfh(ai-cg)$. All three two-by-two factors in the formula are ordered minors of $M$. In size two use the difference of squares. Thus entrywise squaring preserves coefficientwise TN through order three.

This proves the B assertions once we know the two Gaussian matrices are path matrices up to monomial column weights, as shown in §4.

## 2. A paired-minor theorem for planar networks

Use a finite acyclic planar network with sources and sinks on opposite sides in matching orders, directed from input to output. We use only networks that can be swept from left to right, with each edge strictly advancing. Sources and sinks may be moved to the sides by disjoint extensions in the outer face. Give the edges independent commuting indeterminates. Entry $P_{ij}$ of its path matrix is the sum of path weights from source $i$ to sink $j$.

Choose $r$ ordered pairs of source indices and $r$ ordered pairs of sink indices. Within a pair the indices increase strictly. Between pairs the last index of one is at most the first of the next. For example, $(2,3),(3,4),(7,8)$ is allowed. Form $C$ by taking the two-by-two minor of $P$ on source pair $i$ and sink pair $j$ as $C_{ij}$.

**Theorem IX.2.** For $1\le r\le3$, every coefficient of $\det C$ is nonnegative.

If one index occurs twice, attach two consecutive leaves at that vertex using edges of weight one. One can first give all these edges indeterminate weights and specialize at the end. Remove unselected boundary leaves. We have reduced to $2r$ ordered sources and sinks with consecutive pairs $(1,2),(3,4),\ldots$.

Put $N=2r$. On the symmetric group $S_N$ define a function $F$ as follows. If a permutation does not map whole pairs onto whole pairs, set $F=0$. Otherwise take the sign of the induced permutation of pairs times $(-1)^b$, where $b$ is the number of pairs reversed internally. Extend $F$ linearly to the real group algebra. Expanding the outer determinant and all inner determinants gives exactly

$$
 \det C=\sum_{\pi\in S_N} F(\pi)\prod_{j=1}^N P_{j,\pi(j)} .
$$

### A coefficient as a product of interval sums

Fix the edge multiplicities of a contributing monomial. They are a conserved integral flow with one unit entering or leaving at every boundary leaf. Replace each edge of multiplicity $m>0$ by $m$ ordered parallel lanes. At a vertex carrying $d$ units, match the incoming lanes arbitrarily to the outgoing lanes. In the sweep these are consecutive positions. The local choices therefore give the group algebra element

$$
 Z_I=\sum_{\pi\in S_I}\pi
$$

for an interval $I$ of $d$ positions, where $S_I$ fixes the other positions. Composing the local choices in sweep order yields a product of such elements. This argument also works with a sweep by a moving cut following a topological ordering, provided the incident positions form an interval at each step. Reversing the permutation convention merely inverts each resulting permutation, and $F(\pi^{-1})=F(\pi)$.

A path tuple in the original graph occurs exactly $\prod_e m_e!$ times, since its distinct source labels using edge $e$ can be assigned bijectively to that edge's lanes, independently for each edge. After those assignments the vertex matchings are forced. Thus its monomial coefficient in $\det C$ is $F$ of the product divided by this positive integer. A multiplicity choice with no contributing tuple has coefficient zero.

This is the group algebra argument behind the positivity of Kazhdan–Lusztig immanants. Compare [Rhoades and Skandera, Propositions 2.1 and 2.2](https://mathweb.ucsd.edu/~bprhoades/klimm.ps.pdf#page=4). We include a small exact certificate so that no general positivity theorem about the Hecke algebra is required.

## 3. A finite cone certificate

For each $N=2,4,6$ the [standalone certificate](../formal/paired_minors.py) constructs $N!$ integer vectors $b_w$ in the group algebra. It then checks the following facts by ordinary integer arithmetic, independently of how the vectors were found.

1. The identity permutation is $b_{\mathrm{id}}$. Each $b_w$ has coefficient one at $w$ and all remaining support at smaller inversion count. Thus these vectors are a basis.
2. For every basis vector and every adjacent transposition $s_i$, the product $b_w(1+s_i)$ is a nonnegative integer combination of these vectors.
3. Every $F(b_w)$ is nonnegative.

Here are all the nonzero values. Each listed permutation in one-line notation gives value one.

| $N$ | Vectors | Products checked | Permutations |
| --- | ---: | ---: | --- |
| 2 | 2 | 2 | 12 |
| 4 | 24 | 72 | 1234, 1324 |
| 6 | 720 | 3600 | 123456, 123546, 132456, 132546, 153426, 351624 |

For clarity, the following is the full basis discovery rule. Write $H_y$ for a formal label with Laurent polynomial coefficient in $v$. Start with $B_{\mathrm{id}}=H_{\mathrm{id}}$. Choose the leftmost descent $i$ of $w$, let $u=ws_i$ and apply to $B_u$ the linear map

$$
 H_y\longmapsto H_{ys_i}+
 \begin{cases}
 v^{-1}H_y & y_i>y_{i+1},\\
 vH_y & y_i<y_{i+1}.
 \end{cases}
$$

From the result subtract $\sum_y \left[v\right]\,(B_u)_y B_y$ over $y$ with descent $i$, where $(B_u)_y$ is the coefficient of $H_y$. This gives $B_w$. Specialize $v=1$ and $H_y=y$ to obtain $b_w$. For the actual checks, subtract basis vectors in decreasing inversion count, recording the current coefficient at each pivot. The script checks every pivot and checks that every final residual vanishes. No floating-point operations or external data are used. Run from the repository root with assertions enabled.

    python formal/paired_minors.py

**Why the three checks suffice.** The closed cone spanned by the basis with nonnegative real coefficients is stable under right multiplication by $(1+s_i)/2$. For an interval $I$ with at least two positions, let $T$ be the average of these operators over adjacent transpositions in $I$. Each summand is an orthogonal projection in the orthonormal permutation basis. Hence $T$ is self-adjoint with spectrum in $[0,1]$. Its 1-eigenspace consists precisely of vectors fixed by every such transposition, by equality in the average of the squared projection norms. These transpositions generate $S_I$. Thus $T^m$ converges to the orthogonal projection onto the right-invariant subspace, which is right multiplication by $Z_I/|S_I|$. The cone is closed because its generators are a basis. This proves stability under every $Z_I$, including the trivial singleton case.

Starting from the identity and applying $F$ now proves the desired sign for every product in §2. The finite verification concerns the number of strands only. The number of network vertices, path lengths and matrix indices are unrestricted.

## 4. From planar paths to all four endpoints

Write $X_m=(x_1,\ldots,x_m)$. Two path matrices with entries $e_k(X_m)$ and $h_k(X_m)$, the elementary and complete homogeneous symmetric polynomials, are obtained as follows. Start at $(m,0)$, travel toward smaller first coordinates, and end at $(0,k)$. The horizontal edges have weight one. At stage $j$, for the elementary matrix allow one diagonal up-step of weight $x_j$ in place of the horizontal edge. For the complete matrix allow any number of vertical up-steps of weight $x_j$ before the horizontal edge. Truncate at the largest height requested. The sources on the bottom and sinks on the left are in compatible boundary orders.

For a literal sweep, process stages from the largest $j$ downwards, inserting each new source below the existing lanes. Source leaves can be fed from the input boundary along the outside below the grid in this order. Within a stage for the complete matrix, process the vertical edges upwards in order. Equivalently one can tilt vertical edges slightly forward. Use a separate terminal leaf even for a path of length zero. These drawings have the interval property used in §2.

The elementary and complete matrices have nonnegative polynomial minors of every order by the disjoint-path lemma. Specializing $x_j=q^{j-1}$ gives

$$
 e_k(X_n)=q^{\binom{k}{2}}G(n,k),\qquad h_k(X_{n+1})=G(n+k,k).
$$

Consequently §1 proves the B cases. For A, take the following paired minors, with all symmetric polynomials inside each matrix evaluated on the indicated alphabets.

$$
\begin{aligned}
 \det\begin{pmatrix}
 e_k(X_n)&e_{k+1}(X_n)\\
 e_k(X_{n+1})&e_{k+1}(X_{n+1})
 \end{pmatrix}
 &=x_{n+1}s_{(2^k)}(X_n),\\
 \det\begin{pmatrix}
 h_k(X_{n+1})&h_{k+1}(X_{n+1})\\
 h_k(X_{n+2})&h_{k+1}(X_{n+2})
 \end{pmatrix}
 &=x_{n+2}s_{(k,k)}(X_{n+2}).
\end{aligned}
$$

Indeed use $e_j(X_{m+1})=e_j(X_m)+x_{m+1}e_{j-1}(X_m)$ in the bottom row of the first determinant. In the second use $h_j(X_{m-1})=h_j(X_m)-x_mh_{j-1}(X_m)$ in the top row. The results follow from the two Jacobi–Trudi identities with negative subscripts interpreted as zero. For $k=0$ both Schur functions are one.

For strictly increasing selected row and column indices, the corresponding pairs satisfy exactly the weak between-pair inequalities of Theorem IX.2. The extra $x$ factors are row monomials. Removing them preserves coefficientwise nonnegativity. This proves the multivariate statement before specializing. Finally, by the hook-content specialization, also used in [Zeng, Theorem 12.12](https://arxiv.org/pdf/2610.28691v2#page=35),

$$
 s_{(2^k)}(X_n)=q^{k(k-1)}A(n,k),\qquad
 s_{(k,k)}(X_{n+2})=q^k A(n+k,k)
 \quad (x_j=q^{j-1}).
$$

Each determinant has only a common column monomial to remove. The unweighted entries are regular at $q=0$ since $[k+1]_q$ has constant term one. Removing these powers therefore introduces no negative exponents. This completes the proof.

## Scope

Theorem IX.1 goes beyond a finite leading block. The proof of IX.2 is computer-assisted at one fixed symmetric group size, and the complete certificate is supplied for inspection. The two-by-two and three-by-three identities for B need no computation. No conclusion for order four or higher, or claim of publication priority, is intended.
