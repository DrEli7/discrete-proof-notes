# XXXVI. What do the Schur coefficients of the Kirchhoff function count?

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

[Isaiah Siegl, Problem 6.5](https://arxiv.org/pdf/2610.25036v1#page=27) asks for a combinatorial interpretation of these coefficients. Schur positivity is already [Corollary 5.8](https://arxiv.org/pdf/2610.25036v1#page=26). We give two interpretations, with different guarantees.

* **All loopless multigraphs, §§1–4.** Count pairs of rooted forest fillings with row bijections. Two explicit cancellations and an edge coloring select the pairs to keep. Each counted object has weight one. The construction respects every vertex's total number of nonroot occurrences. It needs no Schur coefficient as input.
* **Cycles with restricted attachments, §§8–10.** Here there are polynomial-time verifiable objects. For cycles attached at a single vertex the rule just uses orientations, orders, marks and tableaux. For a bounded number of attachment vertices per cycle we give an extension using small auxiliary counts. In both cases distinct cycles must be vertex-disjoint.

The distinction matters. The first rule can require very large enumerations to test one object. It gives a finite algorithmic interpretation. The stronger question for general graphs under the $\#\mathrm P$ convention of [Pak and Robichaux, §1.2](https://www.math.ucla.edu/~pak/papers/ConGap18.pdf#page=2) remains open here. The intermediate results include sharp comparison with the monomial coefficients in §5 and a criterion for elementary positivity in the **vertex-refined** problem in §7.

## 1. Statement and normalization

Let $G$ be a finite loopless multigraph with ordered vertex and edge sets. Parallel edges are distinguished. Put $m=|E|$, $\mu\vdash m$, $\lambda=\mu'$, and let

$$
H=H_\mu=H_\lambda=\prod_{\square\in\lambda} h(\square)=m!/f^\lambda,\qquad
c=\prod_j \mu_j!.
$$

Use the diagram of $\lambda$, whose column lengths are $\mu_j$. For any forest $F$ let $R(F)$ be the product of its component sizes, including isolated vertices. This counts choices of one root per component. Siegl's Definition 5.6 gives

$$
b_\mu=[m_\mu]K_G=\sum_F\prod_j R(F_j),
$$

where $F=(F_1,\ldots,F_{\ell(\mu)})$ partitions the labeled edges into ordered forests of sizes $\mu_j$, even when some sizes coincide. Let $a_\mu=[s_\mu]K_G$. The empty graph has the unique empty object, with $a_\varnothing=b_\varnothing=1$. In the sequel $m\ge1$.

**Claim.** There is a finite collection of pairs of rooted forest fillings with rowwise matchings, selected by the rules below. Each object receives one of $H$ colors and exactly $a_\mu$ objects receive each color. Thus one counts precisely the objects of color one. Furthermore

$$
\frac{c}{H}b_\mu\ \le\ a_\mu\ \le\ b_\mu .
$$

In the lower bound equality holds if and only if $b_\mu=0$, $\ell(\mu)=1$, or $G$ is a matching with possible isolated vertices. The lower constant is sharp for every shape. In particular, the Schur and monomial supports agree exactly. The upper inequality is an equality precisely off this support and at its greatest element in dominance order.

Choose a signed incidence matrix $B$ with column $b_e$ equal to the difference of the coordinate vectors of the endpoints of $e$, using the positive sign at the smaller vertex. Write $D=B^t B$. Then

$$
a_\mu=\sum_{\pi\in S_E}\chi^\lambda(\pi)\prod_{e\in E}D_{e,\pi(e)}. \tag{1}
$$

Here the character is unnormalized. To see this directly, the matrix-tree identity and dual Cauchy give $a_\mu=[\prod_e z_e]s_\lambda[B\,\mathrm{diag}(z)\,B^t]$, using squarefree extraction as in [Siegl, Theorems 5.5 and 5.7](https://arxiv.org/pdf/2610.25036v1#page=25). In the Frobenius formula $s_\lambda[A]=\frac1{m!}\sum_\pi\chi^\lambda(\pi)\prod_{C\text{ cycle of }\pi}\operatorname{tr}(A^{|C|})$, taking this coefficient labels the positions bijectively by $E$. The $m!$ labelings give the same sum after conjugation, which proves (1).

Normalization warning. In [Siegl v1, Definitions 2.29 and 2.31](https://arxiv.org/pdf/2610.25036v1#page=15) the immanant is unnormalized and the projector contains $f^\lambda/m!$. The squared norm in Theorem 2.33 therefore equals $(f^\lambda/m!)\operatorname{Imm}_\lambda$, as is immediate by expanding the projector. The last equality of Corollary 5.2 must carry the same factor on the immanant side. The preceding norm equality there does give (1). For example, for two orthogonal unit vectors and shape $(2)$ the permanent is one and the squared projection norm is $1/2$. This correction only concerns normalization.

## 2. A table depending solely on the shape and the edge permutation

For this section the labels $E=[m]$ are abstract. Allow all ordered partitions $F$ with the prescribed sizes, without testing acyclicity. Label each column from top to bottom in increasing edge order. Denote the groups permuting cells within columns and rows by $C_F,R_F$, with each cell identified with its initial label. Use

$$
u_F=\sum_{r\in R_F}r,\qquad v_F=\sum_{s\in C_F}\operatorname{sgn}(s)s .
$$

The group algebra identity behind the rule is

$$
\sum_F v_F u_F v_F
  =H\sum_{\pi\in S_m}\chi^\lambda(\pi)\pi. \tag{2}
$$

Indeed, permuting the initial labels within columns only conjugates $u_F$ by an element of $C_F$, which gives two canceling signs between the two copies of $v_F$. The sum is therefore central. A nonzero contribution of $v_Fu_Fv_F$ on an irreducible module of shape $\nu$ requires both row-subgroup invariant vectors and column-subgroup alternating vectors. By Young's rule this requires $\nu\unrhd\lambda$ and $\nu'\unrhd\mu$, since tensoring with the sign representation conjugates the shape. Hence $\nu=\lambda$. Equivalently one can invoke the ordinary Young symmetrizer theorem for $u_Fv_F$ (Fulton–Harris, *Representation Theory*, §4.1). Thus the sum is proportional to the unnormalized character sum by the central idempotent formula. The coefficient of the identity at each $F$ is $c$, since $R_F\cap C_F=1$ and $v_F^2=cv_F$. There are $m!/c$ choices of $F$. The right-hand coefficient is $Hf^\lambda=m!$. This proves (2).

For each $\pi$, form the following shape table. A row is a tuple

$$
(F,s,t,r),\qquad s,t\in C_F,\quad r\in R_F,\quad t^{-1}rs=\pi.
$$

Its bare sign is $\operatorname{sgn}(s)\operatorname{sgn}(t)$. For fixed $F,t$ there is at most one pair $r,s$ because $R_F\cap C_F=1$. Thus the table has at most $m!$ rows. Order rows by the column lists of $F$ followed by the one-line words of $s,t,r$.

Use the following deterministic cancellation wherever a finite ordered list of signed objects occurs. Read it from left to right keeping a stack. If a new item has sign opposite to the top, pair it with the top and pop that top. Otherwise push the new item. The stack always contains a single sign when nonempty. Multiplying every sign by the same factor in $\{1,-1\}$ changes no pairing. At the end leave each stack item unmatched.

Apply this rule to the table. By (2) the final stack has $H|\chi^\lambda(\pi)|$ rows. Character values for the symmetric group are integral, for instance by the Murnaghan–Nakayama rule. Reading survivors in original order, put consecutive groups of $H$ into stars with ports labeled $1,\ldots,H$. This step never needs the graph or the character values. Only the shape, the label set and the specified permutation are used. Even the star index and port labels are preassigned before incidence data are supplied.

## 3. Signed objects and two partial matchings

For a given $F$ use two halves. A half consists of a column permutation $s\in C_F$ and a choice $a(e)$ of one endpoint for each edge. Move the edge $e$ to the cell labeled $s(e)$, carrying its chosen endpoint as the entry. Write

$$
\epsilon(a)=\prod_e B_{a(e),e},\qquad
\eta(s,a)=\operatorname{sgn}(s)\epsilon(a).
$$

Let $M_{iv}$ count entries equal to vertex $v$ in row $i$. A full object consists of a left half $(s,a)$ and a right half $(t,b)$ with the same $F,M$, together with a bijection of cells in each row preserving the entries, from left to right. Equivalently this bijection is an $r\in R_F$ such that $b(\pi(e))=a(e)$ where $\pi=t^{-1}rs$. The full sign is the product of the two half signs. The following two matchings pair opposite full signs.

### Matching A, carried out within a column partition and row data

First define a partial matching on halves within a fixed $F,M$.

1. If a vertex occurs at least twice in some column, use the least such column, then the least such vertex and its first two occurrences there. Exchange the positions of the two edges. The entries do not change and the sign reverses. The same pair is selected on the return.
2. Otherwise, orient all edges in each column towards the chosen endpoint. Each column has indegree at most one at each vertex. Any undirected cycle is then a directed cycle, because every cycle vertex must receive exactly one cycle edge. In a column with a cycle take its first cyclic component, ordering columns first and components by their least edge. Each component has at most one cycle by the indegree bound. Reverse that cycle and permute its edges among their old cells so that each cell still carries its old endpoint. On a cycle of length $k$ this changes the endpoint sign by $(-1)^k$ and the column-permutation sign by $(-1)^{k-1}$. This works also for a parallel pair. The component is unchanged and the operation reverses itself.
3. The remaining halves have forest columns. In each tree exactly one vertex has indegree zero and every edge points away from this root. Thus a remaining half is equivalently a rooted forest in each column and a bijection of its nonroot vertices to the rows of that column. Within each fixed $F,M$, order these halves by the words of $s,a$ and apply the stack rule of §2. Every final survivor in this class has the same sign.

If the left half is matched, apply its match, leaving the right half fixed. Otherwise use the match of the right half if it exists. To transport the row bijections, record for each $(i,v)$ the permutation between its left and right occurrences in increasing column order. Keep these permutations fixed and reconstruct the bijections after any change of half. This makes A an involution on its domain. The unmatched objects, called $U$, are positive and consist of two surviving rooted forest fillings on the same columns, with the same $M$ and arbitrary row bijections as stipulated.

### Matching B, using the table

Fix $a,b,\pi$ satisfying $a(e)=b(\pi(e))$. The full objects with these data are exactly the corresponding table of §2, since any table row gives the indicated entry-preserving row matching. The full signs equal the bare signs multiplied by the constant $\epsilon(a)\epsilon(b)$. Perform the preassigned table matching. Its remaining objects are partitioned into preassigned stars, each of size $H$, with common full sign. The entire star either retains its bare sign or reverses it. Neither the pairing, the membership of stars nor the port labels depend on $G$.

In particular the signed total over all objects is

$$
H\sum_{\pi}\chi^\lambda(\pi)
  \sum_{a,b:\ a(e)=b(\pi(e))}\epsilon(a)\epsilon(b)
=H\sum_\pi\chi^\lambda(\pi)\prod_e D_{e,\pi(e)}
=H a_\mu .
$$

This is the total computed by B, and A gives $|U|=H a_\mu$. The following step selects an actual unweighted subset of $U$ by a rule determined within components.

## 4. Selecting one color without ranking a set of the desired cardinality

Overlay the A and B matching edges on the signed objects. Every component is a path or an even cycle, allowing isolated vertices and double edges. The missing A ends are exactly $U$ and the missing B ends are the star ports.

Every negative port starts a path with an A edge, reaching a positive object. It either stops there at a positive port or follows B to a negative object and continues. No negative object lacks an A edge. Thus the other end is a positive port. A point of $U$ already has positive sign. If it also lacks a B edge, regard it as attached to that positive port by a length-zero path. Otherwise it starts with B to a negative object and continues as before, again ending at a positive port. Conversely a path from a positive port starts with A when possible, then alternates to reach a negative port or a point of $U$. This also follows by reversing the previous paths. In particular no two points of $U$ are joined together, and every positive port is used once.

Make a bipartite multigraph of the negative and positive stars. Put one ordinary edge between stars for each path from a negative to a positive port. At a positive port ending instead in $u\in U$ put a free end labeled by $u$. Negative stars have ordinary degree $H$. Positive stars have total degree $H$ counting their free ends.

Color ordinary edges by $1,\ldots,H$ properly, independently in each component, by the following deterministic form of König's edge-coloring argument. Order the ordinary edges by their negative star and port, using lexicographic order of $(a,b,\pi,\text{star index},\text{port})$. For a new edge $xy$ with $x$ negative use the least common missing color if one exists. Otherwise take the least colors $\alpha,\beta$ missing at $x,y$ respectively. The already colored $\alpha,\beta$ component of $x$ is a path beginning with $\beta$ and cannot contain $y$. Indeed $y$ is missing $\beta$, so if reached it would be the other endpoint and the final edge would have color $\alpha$. Such a path has even length, impossible between opposite sides. Switch the two colors on the path and give $xy$ color $\beta$. After all ordinary edges have been processed, assign the missing colors in increasing order to the free ends in increasing positive port order at each positive star.

The counted objects are the rooted forest pairs in $U$ assigned color one. For each color all negative stars and all positive stars use it exactly once. Each ordinary edge accounts for one use on each side. Hence the number of free ends of that color in each component is its number of positive stars minus its number of negative stars. Equivalently all $H$ colors have equal populations of free ends. Since $|U|=H a_\mu$, the number of counted pairs is $a_\mu$.

All membership decisions can be made starting from one proposed forest pair. One tests the indicated half packets, then follows its alternating path to a positive port. From every encountered star one can list the $H$ ports using only its table and traverse their paths to recover exactly the needed star component. All other components are immaterial. The sign stacks may require complete enumeration of individual packets, and components can be large. There is no enumeration and division of the final set by rank, no use of its size, and no assumed bijection arising from Schur positivity.

**Refinement.** Both matchings and the grouping into stars preserve $d_v=\sum_i M_{iv}$, the multiplicity of vertex $v$ in either half. Thus the construction applies separately to every prescribed total nonroot multiplicity vector, even if it has many isolated components in the auxiliary graph. Equivalently, weight every nonroot occurrence in a monochromatic forest by $w_v$. Replacing each incidence column by $\operatorname{diag}(\sqrt{w_v})b_e$ in (1) gives this weighted version by Cauchy–Binet. A nonzero maximal square minor for one forest chooses exactly its nonroots, with determinant of absolute value one before scaling. This follows by leaf deletion or the column involutions in §3. Every selected pair contributes its common monomial $\prod_v w_v^{d_v}$ just once. The refined version is an identity of polynomials.

## 5. A positive norm formula and a sharp lower bound

Let $Y=(Y_{iv})$ be a matrix of commuting variables with $\mu_1$ rows and one column per vertex. For a size-$k$ subset $S$ of edges in increasing order put

$$
\Delta_S(Y)=\det(Y_{[k],V}B_{V,S}),\qquad
P_F(Y)=\prod_j\Delta_{F_j}(Y).
$$

Choose the apolar or Fischer norm $\|\sum_M q_M Y^M\|^2=\sum_M M! |q_M|^2$ with $M!=\prod_{i,v}M_{iv}!$. The half sign sum for $F,M$ in §3 is $[Y^M]P_F$ by the determinant expansion. The row bijections supply precisely $M!$. Hence

$$
H a_\mu=\sum_F\|P_F\|^2. \tag{3}
$$

One may sum over just the forest partitions, since cyclic columns give zero. For a single forest the surviving monomials are all distinct. Indeed their row indices specify the ordered nonroot vertices of the forest and thus force all roots and orientations. There are $k!R(S)$ such monomials, each squarefree with coefficient $1$ or $-1$. Consequently $\|\Delta_S\|^2=k!R(S)$.

Here is a short proof of the needed homogeneous Bombieri inequality, included to make strictness transparent. For real homogeneous $P$ of degree $k$ and any real $Q$, the adjoint of multiplication by $P$ is $P(\partial)$. The product rule gives

$$
\|P Q\|^2
=\sum_{\alpha}\frac{1}{\alpha!}
 \|(\partial^\alpha P)(\partial)Q\|^2 . \tag{4}
$$

Indeed first expand $P(\partial)(PQ)$ as $\sum_\alpha(\partial^\alpha P)(Y)(\partial^\alpha P)(\partial)Q/\alpha!$, then take the inner product with $Q$. The terms with $|\alpha|=k$ total $\|P\|^2\|Q\|^2$. This is the classical apolar product bound. See [Aldaz, Bravo and Render, *The apolar inner product and a Bombieri-type inequality for polynomials*](https://link.springer.com/article/10.1186/s13660-025-03343-1) for context and references, including Reznick's homogeneous equality criterion.

Apply (4) repeatedly to (3). This gives the stronger partitionwise estimate

$$
\|P_F\|^2\ \ge\ c\prod_j R(F_j),\qquad H a_\mu\ \ge\ c b_\mu. \tag{5}
$$

For any forest $S$, the vectors of coefficients of the linear polynomials obtained from $\Delta_S$ by differentiating once in each row except row one span the incidence space $U_S=\operatorname{span}\{b_e:e\in S\}$ in row one. To see this, the $k$ columns are independent, so the row functionals dual to those columns exist. Differentiate by the $k-1$ dual functionals belonging to all but a prescribed column, one in each row after the first. The polynomial remaining is the prescribed column evaluated at row one, up to sign. Directional derivatives are linear combinations of coordinate derivatives. Conversely the row-one dependence is through these columns only.

If $S,T$ in different columns have adjacent edges then $U_S,U_T$ are not orthogonal, since the corresponding incidence inner product is $\pm1$ or $\pm2$. With $P=\Delta_S,Q=\Delta_T$, one of the $|\alpha|=k-1$ terms in (4) is nonzero by the span observation applied to both forests. Indeed some row-one coefficient vector of $P$ has nonzero inner product with one of $Q$, so the derivative of $Q$ in that direction is nonzero. Multiply these two factors first, then all other nonzero factors. The inequality in (5) is strict at this $F$. If no edges from distinct columns are adjacent, the determinants depend on disjoint variable sets and equality holds directly.

Now assume a forest partition exists, there are at least two columns and $G$ has adjacent edges. If a chosen partition does not separate any adjacent edges into different columns, its nonempty edge sets are pairwise vertex-disjoint, so $G$ itself is a forest. Reassign two adjacent edges to different columns, filling all prescribed sizes arbitrarily. Every subset of a forest remains a forest, giving strictness. This proves the equality statement. The upper bound follows from the nonnegative Schur expansion and the unit diagonal of the Kostka matrix.

**Prior art for the inequality.** As a numerical estimate (5) after summing over the partitions follows by iterating [Pate, *Immanant inequalities and partition node diagrams* (1992), Corollary 1, p. 74](https://doi.org/10.1112/jlms/s2-46.1.65), which the author also identifies as Theorem 7 of an earlier paper. Pate compares the normalized immanant for a componentwise sum of two partitions with the normalized induced character. Decompose $\lambda$ into the sum of its columns $(1^{\mu_j})$. The normalized induced matrix function is the average of $\prod_j\det D[F_j,F_j]$ over all ordered column partitions. There are $m!/c$ partitions and their determinant products sum to $b_\mu$. The other side is $a_\mu/f^\lambda$, giving (5). Thus no priority claim is warranted for that inequality. The forest proof gives the termwise bound and graph equality analysis directly.

The support criterion also follows from [Gamas's theorem, Berget Theorem 1](https://arxiv.org/pdf/0906.4769#page=1) applied to the incidence columns, since a set of such columns is independent precisely for a forest. For completeness, let $\gamma$ be the rank partition of the graphic matroid. The sum of its first $j$ parts is the maximum number of edges in a union of $j$ forests. By [Dias da Silva's theorem, see Berget, Proposition 3 and Theorem 7](https://ems.press/content/serial-article-files/44686?nt=1#page=5), $b_\mu>0$ exactly for $\gamma\unrhd\mu$. Indeed the independent rows there are our forest columns. Since $b_\mu=\sum_\nu K_{\nu\mu}a_\nu$ and $K_{\nu\mu}>0$ exactly when $\nu\unrhd\mu$, the term indexed by $\gamma$ forces strictness in the upper bound for every other supported shape. At $\gamma$ the unit diagonal gives equality.

The weighted counting refinement of §4 does not imply a coefficientwise version of (5) in the vertex weights. For the triangle and $\mu=(1,1,1)$ the nonroot multiplicity vector $(1,1,1)$ has two opposite half signs at the single-row shape $\lambda=(3)$, giving zero Schur contribution while the monomial contribution is positive.

## 6. Small checks

If $G$ is a matching of $m$ edges, then $D=2I$ and (1) gives $a_\mu=2^m f^\lambda$. There are $m!/c$ choices of $F$ and each has $\prod_j R(F_j)=2^m$. Thus $b_\mu=2^m m!/c$, exactly the lower bound.

For the triangle and $\mu=(2,1)$, $H=3$, $c=2$. Each of three choices of $F$ consists of a two-edge tree and a singleton edge, giving $b_\mu=3\cdot3\cdot2=18$. Choose a cyclic orientation of the incidence columns, which does not change (1). The diagonal entries of $D$ are two and the off-diagonal entries are minus one. The character values for the identity, transpositions and three-cycles are $2,0,-1$. Thus $a_\mu=2\cdot8+2=18$. In (3) each product has squared norm $18$, so there are $54$ free ends, with $18$ of each color. For the same graph and $\mu=(1,1,1)$, $H=6$, $c=1$. Equation (1) is the permanent, $8+6-2=12$, and $b_\mu=48$. Hence both inequalities are strict in the latter case.

## 7. Which simple graphs have a vertex-refined elementary-positive function?

Record for each vertex the number $d_v$ of times it is a nonroot over all forest colors by a monomial $w^d$. On a simple graph $G$, the Kirchhoff function is coefficientwise elementary-positive in these vertex variables if and only if $G$ is a forest. This concerns the refined version, without claiming the same characterization after setting the vertex weights to one.

Orient a forest away from its chosen roots in each color. Then no vertex is the head of two edges of that color, and no directed monochromatic cycle occurs. Conversely these conditions suffice, since an undirected monochromatic cycle under the indegree condition must be directed. Thus $d$ is the indegree vector of the whole orientation. For an underlying forest, any orientation with indegrees $d$ contributes precisely $\prod_v d_v! e_{d_v}$, proving positivity with a direct interpretation.

For a graph with a cycle choose a chordless cycle of length $k\ge3$. Contract that cycle and orient the remaining graph acyclically, with the contracted vertex a source. Restore the cycle and orient it cyclically. Let $d$ be the resulting indegrees. The only other orientation with the same indegrees reverses the entire cycle. Indeed the edges on which two such orientations differ form a balanced digraph in the first orientation and hence split into directed cycles. The only directed cycle here is the prescribed one. The cycle vertices have indegree one and the only extra color restriction excludes a monochromatic cycle. The coefficient of $w^d$ is therefore

$$
2(e_1^k-p_k)\prod_{v\text{ outside the cycle}}d_v!\,e_{d_v}.
$$

For odd $k$ the coefficient of $e_k$ in $p_k$ is $k$, and for even $k\ge4$ that of $e_{k-1}e_1$ is $k$, by Newton's recurrence. The chosen coefficient has a negative elementary term, as claimed. This also gives a direct positive Schur interpretation of these particular refined fibers, since $p_k$ has only signed hook terms by Murnaghan–Nakayama and $e_1^k$ counts standard tableaux. For each positively signed hook exclude one fixed standard tableau, and for each negatively signed hook add one extra object. Multiply by the outside elementary factors using vertical-strip chains. No sign matching is needed in these fibers.

## 8. A direct tableau rule for cycles attached at one vertex

Take a finite loopless graph in which the undirected simple cycles are pairwise vertex-disjoint. Assume that on each such cycle, all edges joining it to the rest of the graph are incident with a single vertex of that cycle. There is no restriction on the number, lengths or degrees of attachment of such cycles. A parallel pair is allowed as a cycle of length two with the same restrictions. A disjoint cycle can use its least vertex as its designated attachment. Edges are distinguished. Fix orders once for all choices of components, factors and labels.

Choose an arbitrary orientation of all edges. Write $d_v$ for the indegree at $v$. Only cycles directed cyclically in this orientation receive a separate rule. In particular a vertex of a noncyclically oriented undirected cycle is treated just like any other ordinary vertex.

* At each vertex outside all directed cycles take an arbitrary ordering of its $d_v$ incoming edges and the Schur factor of column shape $(1^{d_v})$. Ignore factors of degree zero.
* On a directed $k$-cycle let $t$ be the number of incoming edges at the designated attachment vertex apart from the cycle edge entering it. Take an arbitrary ordering of those $t$ edges. Choose a partition $\tau$ of $k+t$ and a local object by the rules below.

For a column $\tau=(1^{k+t})$, if $k$ is odd there are no objects. If $k$ is even choose a mark in $[t+1]$ and a bit.

Otherwise require that $\tau$ contain the column $(1^{t+1})$. Start with a standard skew tableau of $\tau/(1^{t+1})$ and one mark in $[t+1]$. Call the filling by successive integers in row reading order (top to bottom, left to right) with mark one the distinguished choice. It is always a standard tableau. Use the following multiplicities of that distinguished choice.

* If $\tau=(A,2^u,1^v)$ with $A\ge2$ and $A+u\le k\le A+u+v$, give the distinguished choice zero copies when $k-A$ is even and two copies (one bit) when $k-A$ is odd.
* In all other cases give it one copy.

Every nondistinguished choice has one copy throughout. The local Schur factor is of shape $\tau$.

Finally combine all chosen shapes in the fixed order by a Littlewood–Richardson chain with the target partition $\mu$ as outer shape, recording the actual LR skew fillings at each stage. Equivalently use ordinary vertical strips for the single-column factors. The empty product has the unique empty chain for the empty shape. The entire record, including the orientation, orders, local marked fillings and the chain, is an object of weight one. It can be checked in polynomial time in the graph size. If desired impose a prescribed indegree vector $d$ as well.

### Proof of the tableau rule

Orient each monochromatic rooted forest away from its component roots. The equivalent conditions on a colored orientation are that all heads at each vertex have different colors, and there is no monochromatic directed cycle. Indeed any undirected monochromatic cycle under the indegree bound must be directed, since all its vertices then receive exactly one cycle edge. Each remaining monochromatic tree has exactly one vertex of indegree zero and its edges point away from that root. This correspondence respects the multiplicity with which a vertex is a nonroot over all colors.

For a fixed orientation the incoming edges at each ordinary vertex give $d_v!e_{d_v}$. No color constraints link the resulting factors. On a directed $k$-cycle, the $k-1$ ordinary cycle vertices away from the designated attachment each have one entering edge. At the attachment there are $t+1$. The only prohibited choice after enforcing distinct head colors is a single color on all $k$ cycle edges. For that choice the $t$ other incoming edges must have distinct colors different from the cycle color. Hence the cycle factor is exactly

$$
t!\big((t+1)e_{t+1}e_1^{k-1}-m_{(k,1^t)}\big).
\tag{6}
$$

This uses $k\ge2$, so the repeated cycle color is distinguished by the exponents. The absence of other constraints follows by vertex-disjointness of the directed cycles. The rule therefore works more generally for any particular orientation in which all directed simple cycles are pairwise vertex-disjoint and at most one vertex of each directed cycle has indegree greater than one. No assumption on outgoing edges at the other vertices is needed for that orientation.

By Pieri the coefficient of $s_\tau$ in $e_{t+1}e_1^{k-1}$ counts standard skew tableaux of $\tau/(1^{t+1})$. The correction term is especially small. Schur orthonormality and the duality of the monomial and complete bases give

$$
[s_\tau]m_{(k,1^t)}=[h_k h_1^t]s_\tau.
$$

Use Jacobi–Trudi with $l=\ell(\tau)$ rows and entries $h_{\tau_i-i+j}$. Each contributing permutation uses exactly one index $k$ and every other index is zero or one. For $\tau_1=A\ge2$ the first row must take index $k$, at column $j=k-A+1$. Row two then forces $\tau_2\le2$ if present, so only $\tau=(A,2^u,1^v)$ is possible. The next $u$ rows of length two must successively select columns $1,\ldots,u$, since row $i$ of length two can use only columns $i-2$ or $i-1$ and no column is reusable. This requires $u+1\le j\le l$, exactly $A+u\le k\le A+u+v$. Rows of length one can use columns $i-1$ or $i$. Those up to row $j$ must use $i-1$ and all later rows must use $i$, so the permutation is unique and has sign $(-1)^{j-1}=(-1)^{k-A}$. In this nonzero case $t+1=k+t-k+1=A+2u+v-k+1\le1+u+v=l$, so the distinguished tableau exists.

For the column case $l=k+t$ all rows have length one. The unique index $k$ may be in any row $i=1,\ldots,t+1$, with selected column $i+k-1$. All other affected rows from $i+1$ to $i+k-1$ use column one smaller than their own index and the rest use their own column. This gives $t+1$ permutations, all of sign $(-1)^{k-1}$. The uncorrected column coefficient of $(t+1)e_{t+1}e_1^{k-1}$ is $t+1$. These computations prove all the local rules, and multiplication by the LR rule completes the proof.

For example, on a directed triangle with a single other incoming edge at its attachment, $k=3,t=1$. The cycle factor is $2e_2e_1^2-m_{31}$. At shape $(3,1)$ the ordinary contribution is two marked standard skew tableaux and precisely the marked distinguished one is excluded. At shape $(2,2)$ it is two as well, and the distinguished choice has a second copy. At the full column it vanishes. These checks use the orientation alone, before summing over the graph.

## 9. An oriented cycle of arbitrary indegrees

We can say exactly which Schur coefficients survive in the local factor even when **every** vertex on the cycle has extra incoming edges. For an oriented graph with vertex-disjoint directed simple cycles, keep the local factors $d_v!e_{d_v}$ outside those cycles. On one directed cycle of length $k\ge2$, let $d_j=t_j+1$ be the indegree at its $j$th vertex, put $N=\sum_jd_j$, $D_0=\prod_jd_j$ and use the alphabet $X=(x_i)$. The cycle and the other edges entering these vertices contribute $\prod_j t_j!$ times

$$
C_d(X)=D_0\prod_{j=1}^k e_{d_j}(X)-F_d(X),\qquad
F_d(X)=\sum_i x_i^k\prod_{j=1}^k e_{t_j}(X\setminus x_i).
\tag{7}
$$

Indeed distinct colors at each head give the first term and a common cycle color gives the second. Here $X\setminus x_i$ omits exactly the indicated variable. Each edge belongs to the factor at its head or at its head's cycle.

**Theorem.** Write $M_\tau=[s_\tau]\prod_j e_{d_j}=K_{\tau',d}$ for $\tau\vdash N$. Then

$$
0\le [s_\tau] C_d \le 2D_0 M_\tau .
$$

For $M_\tau>0$ the coefficient vanishes exactly in the following cases.

1. The shape is a column and $k$ is odd.
2. All $d_j=1$ and the shape is a row.

In particular each orientation satisfying the directed cycle condition contributes a Schur-positive function on its own. This also applies to orientations of graphs with intersecting undirected cycles if their directed simple cycles meet the condition.

**Proof.** On $N$ positions divided into blocks of sizes $d_j$, let $P$ be the product of the normalized alternating projections within the blocks. Let $L$ cycle one specified position from each block, in cycle order, fixing the others. In the Specht module of shape $\tau$ the projection $P$ has rank $M_\tau$ by the vertical Pieri rule. We claim

$$
[s_\tau] F_d=D_0\operatorname{Tr}_{\tau}(LP).
\tag{8}
$$

Take a diagonal matrix with the variables of $X$ on its diagonal, with at least $N$ variables, and trace $LP$ against its $N$th tensor power. A basis word with any repeated letter in a block is killed by $P$. Otherwise, for the word to return, the cycle must preserve the set of letters of each block. All the transferred letters must therefore be the same. The word after the block permutations must already be the original word, so only the identity block permutations contribute. For a common letter $i$ in the specified positions the remaining choices have weight $x_i^k\prod_j t_j!e_{t_j}(X\setminus x_i)$. The projection denominator is $\prod_j d_j!$. This gives $F_d/D_0$, whereas Schur–Weyl duality gives the coefficients $\operatorname{Tr}_\tau(LP)$ of this trace. This proves (8).

Use a unitary realization and an orthonormal basis of the image of $P$. The trace in (8) is real and is a sum of $M_\tau$ diagonal entries of $L$, each of absolute value at most one. Its maximum $M_\tau$ is attained exactly when $L$ fixes the image pointwise. This proves the bounds.

Suppose some block has an unselected position $b$. Every nonzero vector in the image of $P$ is negated by the transposition of $b$ with the selected position in that block. If $L$ fixes the vector, conjugating by powers of $L$ gives the same property for the transposition of $b$ with every selected position. Together with the within-block transpositions these form a connected graph on all $N$ positions. They generate $S_N$, so the vector spans its sign representation. Hence $\tau$ must be a column, in which case $L$ fixes the vector exactly when $k$ is odd. When all blocks are singletons, $F_d=p_k$ and the result follows from the hook expansion in §7. A nonextreme hook has more than one standard tableau, so its coefficient cannot vanish. This proves the theorem.

## 10. Boundedly many attachments per cycle

Fix a constant $h\ge0$. Suppose undirected simple cycles are pairwise vertex-disjoint, and at most $h$ vertices of each have edges to the outside. The number of cycles, their lengths and the degrees of the attachment vertices can all be unbounded. We give a polynomial-time verifier for an unweighted counting rule, allowing auxiliary counts on each directed cycle. For $h\le1$ the direct rule in §8 avoids these counts.

Here is the calculation that makes the verifier possible. For each $\tau\vdash N$ pad $\tau$ to $n=N$ parts by zeros. Define

$$
r_i=k-\tau_i+i-1,\qquad
\gamma_i=(\tau_1+1,\ldots,\tau_{i-1}+1,\tau_{i+1},\ldots,\tau_n).
$$

Terms with $r_i$ outside $[0,n-1]$ are omitted. Then

$$
[s_\tau]F_d=\sum_{i=1}^n(-1)^{k-\tau_i}
K_{\gamma_i',\,(r_i,t_1,\ldots,t_k)}.
\tag{9}
$$

In fact multiply (7)'s expression for $F_d$ by the Vandermonde $\prod_{a<b}(x_a-x_b)$ and extract exponents $\tau_j+n-j$. The alternant formula gives the Schur coefficient. In the summand with distinguished variable $x_i$, moving that variable first contributes $(-1)^{i-1}$. The factors linking it to the others contribute

$$
\prod_{j\ne i}(x_i-x_j)=\sum_r(-1)^r x_i^{n-1-r}e_r(X\setminus x_i).
$$

The exponent forces $r=r_i$ and the combined sign is as displayed. Subtracting the staircase for the remaining $n-1$ variables leaves precisely $\gamma_i$. The vertical Pieri rule gives (9).

At most $h$ of the $t_j$ are nonzero. Each Kostka number in (9) counts chains from the empty shape to $\gamma_i$ with at most $h+1$ vertical strips of specified sizes, ignoring zero sizes. Every intermediate shape has width at most $h+1$. For fixed $h$ there are only polynomially many such shapes of size at most $2N$, since the column lengths determine them. This covers all intermediate shapes since $|\gamma_i|=N-k+r_i<2N$. One can enumerate all these chains in polynomial time.

To compute $M_\tau$, take the factors with $d_j>1$ first. Again enumerate the bounded number of strip steps to a shape $\eta\subseteq\tau$. If $b$ singleton factors remain, the number of completions from $\eta$ is

$$
f^{\tau/\eta}=b!\det\left(\frac{1}{(\tau_i-\eta_j-i+j)!}\right)_{i,j=1}^{n}
$$

with reciprocal factorials at negative arguments set to zero. This follows from skew Jacobi–Trudi under $h_j\mapsto1/j!$, or by extracting the product of $b$ distinct variables. Exact rational arithmetic takes polynomial time. For example, clearing each row by $(2N)!$ yields integers with polynomial bit length, as do all minors by the determinant expansion. All the strip counts and factorial factors also have polynomial bit length.

The record consists of an orientation, the outside orders of §8, an order of the $t_j$ extra incoming edges at each directed cycle vertex, a shape $\tau$ per directed cycle, and a separate positive integer for each directed cycle even when several shapes coincide. For a cycle with chosen shape $\tau$ the integer is at most

$$
D_0 M_\tau-\sum_i(-1)^{k-\tau_i} K_{\gamma_i',\,(r_i,t_1,\ldots,t_k)}.
$$

Use the same omissions as in (9) and canonical binary encodings. Finish with the LR chain of §8, taking the outside column shapes and the cycle shapes in a fixed order. All bounds are nonnegative by §9. The number of choices is correct by (7) and (9). In this graph class the undirected cycles can be listed in polynomial time, for instance by finding a path between the endpoints of each edge with that edge deleted, then discarding duplicates. Their directedness, the orders, shapes and tableaux are all polynomially checkable. The LR chains have polynomial size even with every intermediate shape written out. This proves the asserted $\#\mathrm P$ interpretation. As before, one may fix all vertex indegrees.

The bounded-width calculation uses the number of vertices with extra incoming edges on a directed cycle. No such bound is needed for (7)–(9), for the support theorem of §9 or for the all-graph interpretation of §§1–4.
