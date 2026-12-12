# XXV. Schur positivity for generalized spiders and line graphs of forests

**13 December 2026** · [Shelburne and van Willigenburg, end of §5](https://arxiv.org/pdf/2409.00943v2#page=23) · [Sokal's factorial question](https://arxiv.org/pdf/2511.08969v1#page=27) · [Review record](../REVIEW-III.md) · [中文导读](../README.md)

## 1. The graph problem

A **generalized spider** $GS_{n,\lambda}$ consists of a clique $K_n$, $n\ge3$, with paths of positive lengths $\lambda_1,\ldots,\lambda_k$ attached at distinct clique vertices, $k\le n$. Length counts edges. [Shelburne and van Willigenburg](https://arxiv.org/pdf/2409.00943v2#page=19) prove Schur positivity for generalized nets, where all the lengths are one. At the end of [their Section 5](https://arxiv.org/pdf/2409.00943v2#page=23) they discuss the family with one length two and the rest one, and identify three outstanding Schur coefficients.

We prove Schur positivity for **all leg lengths**. Section 3 also evaluates the three indicated coefficients explicitly. A further application concerns a conjecture on factorial Hadamard products of dual Jacobi–Trudi matrices. Sections 5–6 explain how a sum over graphs can have a positivity proof even when the proof does not separate its summands.

For a finite simple graph $G$ let $X_G(Z)$ be the sum of $\prod_{v\in V(G)} z_{\kappa(v)}$ over all proper colorings $\kappa$. We use an arbitrary finite alphabet $Z=(z_1,\ldots,z_d)$, and let $d$ grow to obtain the symmetric function. Schur positivity means nonnegative coefficients in the Schur basis. For a loopless multigraph $H$, its line graph $L(H)$ has the edges of $H$ as vertices, adjacent when they have an endpoint in common. Parallel edges are distinguishable and adjacent. Thus $X_{L(H)}$ counts proper edge colorings of $H$.

**Theorem 1.** Begin with a forest, allowing isolated vertices. Replace each edge by any positive number of parallel edges. At any of the original vertices one may also attach any number of cycles of lengths at least two. Each cycle meets the previous graph only at its attachment vertex and uses fresh internal vertices. A cycle of length two is a pair of parallel edges. For every resulting $H$, the symmetric function $X_{L(H)}$ is Schur-positive.

To obtain $GS_{n,\lambda}$ take a star with $n$ edges and extend the $i$th of $k$ chosen edges by $\lambda_i$ additional edges at its leaf. The line graph is precisely the required graph. In particular the forest case alone settles the generalized spider problem.

The broader conjecture on claw-free graphs has counterexamples, even among line graphs. See [Matherne and Morales](https://arxiv.org/abs/2607.21508) and [Prajapati, Theorem 1](https://arxiv.org/pdf/2607.26364v2#page=2). We return to the distinction between the two cycle conditions in this note at the end of Section 5.

## 2. Forests with parallel edges

Suppose first that the underlying simple graph is a forest. Use its bipartition $U,V$, label the $N$ edges of $H$ by $1,\ldots,N$, and write $m_{uv}$ for the number of edges joining $u,v$. Let $P,Q\le S_N$ be the products of the permutation groups on the edge sets incident to individual vertices on the $U,V$ sides, respectively. In the group algebra put

$$
A=\sum_{p\in P}\operatorname{sgn}(p)p,\qquad
B=\sum_{q\in Q}\operatorname{sgn}(q)q.
$$

For an irreducible unitary representation $S^\lambda$ of $S_N$ let $\Pi_P=A/|P|$ and $\Pi_Q=B/|Q|$ act on that space. They are orthogonal projections by the sign character identities. We claim the formula

$$
[s_\lambda]X_{L(H)}=
\frac{|P||Q|}{\prod_{u,v}m_{uv}!}
\|\Pi_P\Pi_Q\|_{\mathrm{HS},S^\lambda}^2, \qquad \lambda\vdash N. \tag{1}
$$

Here $\|T\|_{\mathrm{HS}}^2=\operatorname{tr}(T^*T)$. This is related to the two positive operators in [Pawlowski, §2, especially Theorem 2.31](https://www.numdam.org/item/ALCO_2022__5_1_1_0.pdf#page=10). His hypergraph coloring condition prohibits monochromatic hyperedges. Here every color at a vertex must be distinct, so we use full antisymmetrization.

**Proof.** Let $D=\operatorname{diag}(z_1,\ldots,z_d)$ and let permutations act on tensor positions in $(\mathbb C^d)^{\otimes N}$. We first prove

$$
\operatorname{tr}(D^{\otimes N}AB)=
\left(\prod_{u,v}m_{uv}!\right)X_{L(H)}(Z). \tag{2}
$$

For a basis word $w$ the diagonal entry of $AB$ is $\langle Aw,Bw\rangle$. If two edges incident to a vertex have the same color, their transposition kills the corresponding alternating sum. Otherwise every word in each sum occurs just once, with a sign.

Consider a word $w'$ occurring in both sums. At every vertex it has exactly the same colors as $w$. For each color separately, label every edge of the underlying simple forest by the number of times that color occurs in the corresponding parallel family. The sums of labels at vertices determine the labels uniquely. A leaf forces its incident label, and after removing the leaf and subtracting this label at its neighbor one continues by induction. Thus $w'$ can only rearrange colors within each parallel family. Conversely all such rearrangements occur in both sums, with identical signs because the same permutation gives the word on both sides. This proves (2).

For a permutation $\pi$, $\operatorname{tr}(D^{\otimes N}\pi)$ is the power sum indexed by its cycle type. By the Frobenius character formula, with $d\ge N$ the coefficient of $s_\lambda$ on the left of (2) is $\operatorname{tr}_{S^\lambda}(AB)$. Since the two normalized operators are projections,

$$
\operatorname{tr}(\Pi_P\Pi_Q)
=\operatorname{tr}(\Pi_Q\Pi_P\Pi_P\Pi_Q)
=\|\Pi_P\Pi_Q\|_{\mathrm{HS}}^2.
$$

This proves (1). $\square$

**A set-coloring consequence.** In the Kromatic symmetric function $\overline X_G$, each vertex receives a nonempty finite set of colors, disjoint from the sets at adjacent vertices. Each assigned color contributes a factor of its variable at that vertex. Replace each vertex $v$ by a clique of size $a_v\ge1$ and put all edges between cliques of adjacent vertices, obtaining $G^a$. Counting the orderings within each clique gives the known identity

$$
\overline X_G=\sum_{a_v\ge1}\frac{X_{G^a}}{\prod_v a_v!}.
$$

See [Marberg, Remark 1.7](https://arxiv.org/pdf/2312.16474#page=2). For $G=L(H)$ in the forest case, each $G^a$ simply replaces edges of $H$ by more parallel edges before taking the line graph. Thus every homogeneous part of $\overline X_G$ is Schur-positive. This assertion concerns ordinary Schur functions.

## 3. The three coefficients for one longer leg

Write $G_m=GS_{n,(2,1^{m-1})}$ for $1\le m\le n$, and set $h=\lfloor n/2\rfloor$, $j=\lceil n/2\rceil$, $\delta=n\bmod 2$.

**Proposition 2.** The coefficients singled out by Shelburne and van Willigenburg are

$$
\begin{aligned}
[s_{(3,2^{n-1})}]X_{G_n}
&=(n-1)!\big(n(n-1)-h\big),\\
[s_{(2^n,1)}]X_{G_n}
&=(n-1)!\big(2n(n+1)-h-2j-\delta\big),\\
[s_{(2^n)}]X_{G_{n-1}}
&=(n-2)!\big(2\lfloor n^2/2\rfloor-n(1-\delta)\big).
\end{aligned} \tag{3}
$$

For example, at $n=3$ these are $10,36,8$.

**Proof.** Let $P=e_1(Z)$, $W_i=P-z_i$, and define in the symmetric-function ring

$$
U_d=\sum_{k=0}^d(-1)^ke_kP^{d-k},\quad
V_n=\sum_{k=0}^{n-1}(-1)^k(n-k)e_kP^{n-1-k},\quad
F=2e_2V_n-PU_n.
$$

In exactly $d$ variables $U_d=\prod_i W_i$. In exactly $n$ variables $V_n=\sum_i\prod_{l\ne i}W_l$. A one-edge leg at color $i$ contributes $W_i$. A two-edge leg contributes $\sum_{l\ne i}z_lW_l=2e_2-z_iW_i$.

In $n$ variables all colors are used on the clique. Fix the color of the special vertex carrying the long leg and order the other colors in $(n-1)!$ ways. Summing over the special color gives $X_{G_n}=(n-1)!e_n F$ in these variables. Define $K,C$ on symmetric functions of degree $n+1$ to extract $s_{(2,1^{n-1})}$ and $s_{(1^{n+1})}$ respectively, before any specialization. Multiplication by $e_n$ in $n$ variables adds one to each part, so the first answer divided by $(n-1)!$ is $K(F)$.

By the Pieri rule, with the ranges $0\le k<n$ and $0\le k\le n$ respectively,

$$
\begin{aligned}
K(e_2e_kP^{n-1-k})&=n-k-\mathbf1_{k=0},\\
K(e_kP^{n+1-k})&=n+1-k-\mathbf1_{k=0}.
\end{aligned}
$$

For the second count, start with a column of height $k$ and choose when to add the box in column two. For $k=0$ the top left box must come first. For the first count remove a vertical strip of size two from the hook, leaving either a column of height $n-1$ or the hook $(2,1^{n-3})$, then use the same count. A product of elementary generators of degree $n+1$ has column coefficient one. Using

$$
\sum_{k=0}^{n-1}(-1)^k(n-k)=j,\qquad
\sum_{k=0}^{n-1}(-1)^k(n-k)^2=\frac{n(n+1)}2
$$

gives $K(F)=n(n-1)-h$ and $C(F)=2j-(1-\delta)$.

For the second answer take $n+1$ colors. Classify clique colorings by the missing color $l$, and write $Q_l=\prod_{i\ne l}z_i$. For $k\ge1$,

$$
\sum_l Q_l e_k(Z\setminus z_l)
=e_ne_k-(n+2-k)e_{n+1}e_{k-1}.
$$

Indeed each choice of $k-1$ other variables permits $n+2-k$ choices of $l$ in the correction. The negative part of the long leg contributes $-\sum_l Q_l U_{n+1}$ after summing its anchor color and dividing out $(n-1)!$. The positive part uses the displayed identity, giving

$$
\begin{aligned}
\frac{X_{G_n}}{(n-1)!}
={}&e_n\big(F+(-1)^n e_{n+1}\big)\\
&-2e_{n+1}e_2\sum_{k=1}^{n-1}(-1)^k(n-k)(n+2-k)e_{k-1}P^{n-1-k}.
\end{aligned}
$$

Removing a vertical strip of size $n$ from $(2^n,1)$ leaves the hook or column counted by $K,C$. Removing a strip of size $n+1$ leaves only a column. Thus the second answer divided by $(n-1)!$ is

$$
K(F)+C(F)+(-1)^n
-2\left(\frac{n(n+1)}2+2j-n(n+2)\right),
$$

as required.

For the third answer return to $n$ variables and distinguish the colors of the long-leg vertex and of the vertex with no leg. Summing over these ordered colors gives

$$
\frac{X_{G_{n-1}}}{(n-2)!\,e_n}
=2e_2\sum_{k=0}^{n-2}(-1)^k(n-k)(n-k-1)e_kP^{n-2-k}-nU_n.
$$

Here the first coefficient counts ordered choices of two omitted indices outside a fixed $k$-set. In the negative part the sum over the long-leg color other than the bare color $l$ is $W_l$, completing the product $U_n$. Taking the column coefficient in degree $n$ yields $n(n+1)-2j-n(1-\delta)$, giving the last line of (3). $\square$

## 4. Attaching cycles

We finish the proof of Theorem 1. At a chosen vertex of the forest add a cycle of length $l\ge2$, fixing a direction of traversal once and for all. If the initial and final edges at this vertex have the distinct colors $i,j$, its edge colorings are words of length $l$ from $i$ to $j$ with adjacent letters unequal. Each letter $a$ contributes $z_a$.

Let $D=\operatorname{diag}(z_1,\ldots,z_d)$, let $\mathbf 1$ denote the all-ones column and put

$$
M=(\mathbf 1\mathbf 1^t-I)D,\qquad
\mathcal D(t)=\det(I-tM)
=1-\sum_{k=2}^d(k-1)e_k(Z)t^k.
$$

The determinant identity follows by factoring $I+tD$ out of the rank-one update, yielding $\prod_a(1+tz_a)(1-\sum_a tz_a/(1+tz_a))$. In particular every $b_s=[t^s]\mathcal D(t)^{-1}$ is a nonnegative combination of products of elementary symmetric functions.

For $i\ne j$ the generating function of the words above, with length $l$ marked by $t^{l-1}$, is

$$
[D(I-tM)^{-1}]_{ij}
=\frac{t z_i z_j \prod_{a\notin\{i,j\}}(1+tz_a)}{\mathcal D(t)}.
$$

The left side follows from the transition matrix $M$ and the right side by the same rank-one inversion. The contribution at length $l$ is therefore

$$
z_i z_j\sum_{r=0}^{l-2} e_r(Z\setminus\{z_i,z_j\})\, b_{l-2-r}.
$$

For the term indexed by $r$ replace the cycle by two parallel edges to a fresh vertex $w$ and attach $r$ distinguishable leaf edges at $w$. With the two parallel colors fixed in order, the local weight in the replacement is exactly $r!z_i z_j e_r(Z\setminus\{z_i,z_j\})$.

Apply this to every added cycle $C$, of length $l_C$, leaving the original forest edges and multiplicities unchanged. Write $H_{\mathbf r}$ for the graph after all replacements. Summing the ordered colors at the attachment vertices, always enforcing distinctness there, proves

$$
X_{L(H)}=
\sum_{0\le r_C\le l_C-2}
\left(\prod_C\frac{b_{l_C-2-r_C}}{r_C!}\right)
X_{L(H_{\mathbf r})}. \tag{4}
$$

Different cycles at the same vertex impose disjoint color choices there, exactly as their replacements do. Each new graph has underlying simple graph a forest. Equation (1) and the Littlewood–Richardson rule now prove Theorem 1, including odd cycles. The intermediate rational coefficients cause no integrality issue since the chromatic symmetric function is integral in the monomial basis, and the Schur basis is an integral basis. $\square$

**Triangles with multiplicities.** In Theorem 1 one may also replace all three edges of any attached triangle by arbitrary positive parallel families. If the two families at the root have sizes $p,q$ and the remaining family has size $r$, use $p+q$ parallel edges from the root to a fresh vertex and $r$ parallel edges from that vertex to a second new one. The line graph is unchanged. Indeed all $p+q+r$ edges form a clique in the line graph and just the first $p+q$ see other edges at the root. This replacement also explains why an attachment at a single vertex is useful.

## 5. A determinant for a sum over multiplicities

Now let $T=(U,V;E)$ be a finite **simple bipartite** graph, with a variable $x_u$ or $y_v$ at each vertex. Write

$$
F_T(t)=\sum_{M\ {\rm matching\ in}\ T}
t^{|M|}\prod_{uv\in M}x_u y_v.
$$

A cactus here means a graph in which each edge belongs to at most one simple cycle. Disconnected graphs are allowed. Put $D_x=\operatorname{diag}(x_u)$ and similarly for $D_y$.

**Theorem 3.** There exists a complex $U$-by-$V$ matrix $A$ with

$$
F_T(t)=\det(I+tD_x A D_y A^*) \tag{5}
$$

if and only if $T$ is a cactus. For every such $T$ the product $\prod_i F_T(z_i)$ is Schur-positive in $Z$ coefficientwise in $x,y$.

**Proof of the characterization.** Cauchy–Binet says that (5) is equivalent to

$$
|\det A_{I,J}|^2
=\#\{\text{perfect matchings of } T[I\cup J]\}
\quad (I\subseteq U,\ J\subseteq V,\ |I|=|J|).
$$

In particular the entries on edges must have modulus one, and the others must vanish.

For a cactus choose one edge of each cycle and put $\mathrm i=\sqrt{-1}$ on that edge, one on all other edges and zero elsewhere. For any square submatrix with a perfect matching fix one matching $M$. Simple cycles alternating with $M$ are pairwise vertex-disjoint, since at a common vertex they would share its matching edge. By symmetric difference, all perfect matchings are obtained by independently flipping subsets of these alternating cycles. Each flip changes the signed determinant term by a factor $\mathrm i$ or $-\mathrm i$, since exactly one edge of the cycle carries a phase. The determinant is therefore the term of $M$ times a product of factors $1\pm\mathrm i$. Its squared modulus counts the matchings. If there is no matching both sides vanish.

Conversely suppose $T$ is not a cactus. There is a theta subgraph, three internally disjoint paths between two vertices. Indeed two distinct simple cycles sharing an edge give an excursion of one cycle outside the other, together with the two arcs of the other cycle. A theta with as few vertices as possible is induced. An additional edge outside the theta with both ends on one path would shorten it. An extra edge between internal vertices of different paths gives a subdivision of $K_4$. As $T$ is bipartite, at least one of its six segments has length greater than one. Discarding that segment and its internal vertices leaves a smaller theta between the two opposite branch vertices.

Orient each path from the first endpoint to the second and let $r_j$ be the product of the edge entries in odd positions divided by their product in even positions on path $j$. If no path is a single edge, any two paths give an induced even cycle. Its two matching terms have modulus one, with ratio $\pm r_j/r_k$ since the paths have the same parity. For their sum to have squared modulus two requires $r_j/r_k=\pm\mathrm i$. This cannot hold for all three pairs.

If one path is a single edge, the other two are odd paths. Each longer path has an even number of internal vertices, so in a perfect matching it uses both endpoints or neither. There are exactly three perfect matchings. Relative to the term using the single edge, the other terms have ratios $\pm\mathrm i$ by the two induced cycles containing that edge. The squared modulus of $1\pm\mathrm i\pm\mathrm i$ is one or five, never three. This proves necessity.

**Proof of positivity.** Apply [Siegl, Theorem 5.1](https://arxiv.org/pdf/2610.25036#page=24). We recall the projection argument to specify why the claim is coefficientwise. The two matrices $B=D_x$ and $C=A D_y A^*$ are sums of rank-one positive semidefinite matrices with the vertex variables as coefficients. By dual Cauchy the coefficient of $s_{\lambda'}(Z)$ in $\prod_i\det(I+z_iBC)$ is the Schur polynomial $s_\lambda$ evaluated on the eigenvalues of $BC$.

Put $N=|\lambda|$ and let $\Pi_\lambda$ be the orthogonal projector onto the $\lambda$-isotypic part of $(\mathbb C^{|U|})^{\otimes N}$ for the permutation of tensor positions. By Schur–Weyl duality the coefficient times the Specht dimension $f^\lambda$ is

$$
\operatorname{tr}(\Pi_\lambda B^{\otimes N}C^{\otimes N})
=\operatorname{tr}(\Pi_\lambda B^{\otimes N}\Pi_\lambda C^{\otimes N}),
$$

since the tensor powers commute with the projector. Expand the two tensor powers. A pair of index words $\mathbf u,\mathbf v$ gives the corresponding vertex monomial times

$$
|\langle e_{\mathbf u},\Pi_\lambda a_{\mathbf v}\rangle|^2,
$$

where the tensors are made of standard basis vectors and columns of $A$ respectively. Summation proves the assertion. $\square$

### Which graphs are included in a coefficient?

Write $T^c$ for the multigraph using $c_{uv}\ge0$ copies of each permitted edge. For prescribed degrees $\alpha,\beta$ on the two sides, respectively,

$$
[x^\alpha y^\beta]\prod_i F_T(z_i)
=\sum_{c:\,\deg T^c=(\alpha,\beta)}
\frac{X_{L(T^c)}(Z)}{\prod_{uv\in E}c_{uv}!}. \tag{6}
$$

Indeed each color forms a matching and the factorials count the orderings of colors on labeled copies. On a forest the degrees determine all the multiplicities by leaf removal, recovering the positivity in Section 2. On a cactus the coefficient generally includes several choices of $c$.

This distinction is necessary. In [Prajapati's example](https://arxiv.org/pdf/2607.26364v2#page=2) a four-cycle has a triangle at each of two opposite vertices and a leaf edge at each of the other two. The line graph has coefficient $-64$ at $s_{(3,3,3,3)}$. Replace both triangles by the parallel-edge construction of Section 4. The line graph stays the same, and the underlying simple graph becomes a bipartite cactus. Thus even for this support some individual summands in (6) fail to be Schur-positive. The central four-cycle also explains why Theorem 1 does not apply. Its vertices carry additional edges at more than one place.

## 6. Coefficients in Sokal's factorial Hadamard problem

For two independent alphabets $X=(x_u)$ and $Y=(y_v)$, put $a_j=j!e_j(X)e_j(Y)$ for $j\ge0$, and $a_j=0$ otherwise. In [Angarone, Kim, Oh and Soskin, Conjecture 5.1](https://arxiv.org/pdf/2511.08969v1#page=27) take $k=2$ and $r=1$. The question is whether

$$
\det\big(a_{\lambda_i-\mu_j-i+j}\big)_{1\le i,j\le n} \tag{7}
$$

has nonnegative monomial coefficients for all partitions $\mu\subseteq\lambda$ with at most $n$ parts. This is the factorial version. [Note XV](elementary.md) treats different cases without the factorial.

**Theorem 4.** In any matrix size and for any skew shape as above, the coefficient of $X^\alpha Y^\beta$ in (7) is nonnegative under any of the following conditions.

* In one alphabet at most one exponent exceeds one. All exponents in the other alphabet are unrestricted.
* In each alphabet at most two exponents exceed one. The four exceptional exponents may be arbitrarily large.
* Across both alphabets together at most one exponent exceeds two. There may be arbitrarily many exponents equal to two.

The first condition allows arbitrarily many exponents greater than one on the opposite side. In all three cases the number of variables of exponent one is unrestricted.

**Proof.** Restrict each alphabet to the variables in its target monomial. For the complete bipartite graph on the two alphabets,

$$
F_{K}(t)=\sum_{j\ge0} j!\,e_j(X)e_j(Y)t^j,
$$

since one chooses $j$ vertices per side and then a bijection. Define the homomorphism $\Psi$ from symmetric functions by $\Psi(e_j)=a_j$ for $j\ge1$. Dual Cauchy gives

$$
\prod_{i=1}^d F_K(z_i)
=\sum_{\ell(\theta)\le d}s_\theta(Z)\,\Psi(s_{\theta'}).
$$

This follows by first applying $\Psi$ to the full symmetric-function ring in the second alphabet of the dual Cauchy identity. We may take $d$ at least the total degree of the chosen monomial in $X$. Thus Schur positivity of the coefficient of $X^\alpha Y^\beta$ on the left suffices for nonnegativity of the corresponding coefficient in every $\Psi(s_\eta)$, by homogeneity. Dual Jacobi–Trudi identifies (7) with $\Psi(s_{\lambda'/\mu'})$, so the Littlewood–Richardson rule gives the desired implication for skew shapes. Unequal total degrees in $X$ and $Y$ give zero.

Use (6), which as a counting identity holds for every bipartite graph. In the first case a simple cycle would require two vertices of degree at least two on each side. Every feasible underlying simple graph is therefore a forest, and (1) applies term by term.

In the third case a connected component of the multigraph has at most one vertex of degree greater than two. A component with no such vertex is a path or a cycle, allowing a parallel pair. If there is such a vertex, follow each incidence through degree-two vertices until a leaf or a return to the start. The component is a tree of paths with cycles attached only at their common root. Theorem 1 applies term by term.

For the second case, group the terms in (6) by specifying the neighbor of every degree-one vertex, including any pairs of leaves matched to each other. Use only consistent specifications. For a fixed specification form a simple support $T$ with these leaf edges and **all** possible edges between the remaining vertices of degrees at least two. Its nonleaf part is contained in $K_{2,2}$, so $T$ is a cactus. In (6) for this $T$, the prescribed degrees force all specified leaf edges to have multiplicity one. Conversely every term of the chosen group occurs, with exactly the same factorial denominator. Theorem 3 proves Schur positivity of the whole group. Summing over the specifications proves Theorem 4. $\square$

The argument does not establish Conjecture 5.1 for all exponent lists. In particular, the necessity in Theorem 3 is a limitation on the specific representation (5), and gives no negative coefficient for (7).
