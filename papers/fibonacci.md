# Fibonacci–Catalan polynomials from blocks of path–domino tilings

*AI-assisted research draft. This is a proposed solution, with no claim of priority or independent peer review.*

## 1. The question and the result

Which path–domino tilings count the rational Fibonacci–Catalan polynomial? We give a rule to select them from the original rectangle. The rule uses a finite matching problem on partitions into Fibonacci numbers. Algebra proves that the required matchings exist. The selection rule itself uses only integer operations, matchings and walks on finite graphs.

Write $F_0=0$, $F_1=1$, $F_{i+2}=F_{i+1}+F_i$, and $[a]_q=1+q+\cdots+q^{a-1}$ for $a\ge1$. Put $A_k=\prod_{i=1}^k[F_i]_q$, with $A_0=1$. For positive $m,n$ let

$$
P_{m,n}=\frac{A_{m+n}}{A_m A_n},\qquad
C_{m,n}=\frac{P_{m,n}}{[F_{m+n}]_q},\qquad
g=\gcd(m,n),\quad G=F_g,\quad H=F_{m+n}.
$$

The number $G$ divides $H$. Let $I_a$ be the digits $0,\ldots,a-1$, each weighted by its value. Weights add under products. Write $\mathcal T_{m,n}$ for the Bergeron–Ceballos–Küstner tilings, with exponent $w(T)$ as defined in Section 5.

**Theorem.** There is a deterministic bijection

$$
\mathcal T_{m,n}\longleftrightarrow
\mathcal B_{m,n}\times I_{H/G},\qquad
T\longleftrightarrow (\alpha,k),\qquad
w(T)=|\alpha|_F+Gk.
$$

Here $\mathcal B_{m,n}$ is the set of unmatched partitions in Section 2. Thus each block has $H/G$ elements. Reading its digits in order increases the exponent by $G$ at every step. The rule for membership in the selected subset of tilings is to compute the pair and retain those with $k=0$. Their generating polynomial is

$$
\sum_{T:\ k(T)=0}q^{w(T)}=[G]_q C_{m,n}.
$$

For $g=1,2$ this gives $C_{m,n}$ itself. The ordinary and Fuss cases have parameters $(rn+1,n)$, with $r=1$ and $r\ge1$ respectively, since

$$
C_{rn+1,n}=\frac{A_{(r+1)n}}{A_{rn+1}A_n}
=\frac{P_{rn,n}}{[F_{rn+1}]_q}.
$$

At size $n=0$ in these families the empty tiling gives $1$. For $g>2$ the theorem counts the normalized polynomial $[G]_q C_{m,n}$.

**Context.** Bergeron, Ceballos and Küstner ask for combinatorial interpretations in [Open Problems 4.3 and 5.4](https://sigma-journal.com/2020/076/sigma20-076.pdf). Connelly, Ito, Martinez, Shevchenko and Yang restate the rational and ordinary cases in [Problems 5.7 and 5.8](https://arxiv.org/html/2605.12822v1#S5.SS3). Their Problems 5.1 and 5.2 concern symmetries. Schubr's [two bijections for those symmetries](https://research.luminaryoddities.org/all-research?edition=1&paper=two-bijections-for-the-symmetries-of-q-fibonomial-path-domino-tilings) use strip encoding and auxiliary digits, techniques we also use here.

The [Evidence Press candidate of 25 November 2026](https://www.evidencepress.org/releases/rational-fibonacci-catalan-positivity/) gives the complete intersection and positivity for the normalized polynomial in Theorem 3.1 and distinguishes that result from a model on tilings. Our argument uses its Fibonacci semigroup method. We give the algebraic details below, then use the **support of the Koszul differentials** to obtain a matching with specified moves. A second matching and the strip encoding transport the surviving partitions to actual tilings. The algorithm can involve large graphs. We make no efficiency claim or assertion that consecutive tilings differ by a local move.

## 2. A rule on Fibonacci partitions

Take $m\ge n$ for the arithmetic and partition construction. For a rectangle with the opposite orientation, sort the two side lengths for these steps only. Put

$$
p=n-1,\quad J_0=\{1,\ldots,n\}\setminus\{g\}
=\{j_1<\cdots<j_p\},\quad
w_i=F_{j_i},\quad e_i=F_{m+i}\quad(1\le i\le p).
$$

Coordinates with equal weights remain distinct. Write $|\alpha|_F=\sum_i w_i\alpha_i$ for a nonnegative integer vector. For each integer $D\ge0$ form a finite graph with vertices

$$
(\alpha,S),\qquad S\subseteq\{1,\ldots,p\},\qquad
|\alpha|_F+\sum_{i\in S}e_i=D.
$$

An edge removes one tag $i\in S$ and adds a partition of its weight to the vector. Its other endpoint is $(\alpha+\beta,S\setminus\{i\})$ for any nonnegative $\beta$ with $|\beta|_F=e_i$. Edges are undirected. The sign of a vertex is $(-1)^{|S|}$.

Choose a matching covering **every vertex with a nonempty tag set**. To specify one unambiguously, order vertices lexicographically by the vector followed by the indicator word of the tag set. Order edges by their sorted endpoint pairs and take the lexicographically first admissible incidence word, with $0<1$. This finite choice needs no knowledge of the target coefficients. Section 3 proves existence.

Let $\mathcal B_{m,n}$ contain exactly those $\alpha$ for which $(\alpha,\varnothing)$ survives unmatched. Cancelling paired signs at every weight gives

$$
\sum_{\alpha\in\mathcal B_{m,n}}q^{|\alpha|_F}
=\frac{\prod_{i=1}^p(1-q^{e_i})}{\prod_{i=1}^p(1-q^{w_i})}
=[G]_q C_{m,n}.
$$

For instance, $(m,n)=(4,3)$ gives parts $1,2$ and tags of weights $5,8$. In weight $5$ there are three untagged vectors $(1,2),(3,1),(5,0)$ and one tagged vector $(0,0)$ with tag $1$. The least admissible incidence word is $001$, leaving $(1,2)$ and $(3,1)$ as the two representatives. In Section 6 each representative gives a block with exponents $5,6,\ldots,17$ since $H=13$ and $G=1$.

## 3. Why the matching exists

### 3.1. Enough representable degrees

We verify the sufficient condition of [Gatzweiler, Levicán-Santibáñez and Yoshida, Proposition 3.3](https://arxiv.org/pdf/2603.22226#page=9), which builds on [Pizzato, Sano and Tasin](https://arxiv.org/abs/1703.07344). For every nonempty $J\subseteq J_0$ of size $t$, at least $t$ of the degrees $e_i$ are nonnegative integer combinations of $F_j$ with $j\in J$.

Write $a=\min J$, $b=\max J$, $d=\gcd(J)$ and $h=F_d$. We use

$$
F_{u+v}=F_u F_{v+1}+F_{u-1}F_v,\qquad
\gcd(F_u,F_v)=F_{\gcd(u,v)}.
$$

The first identity follows by induction on $v$ for $u\ge1$. Consecutive Fibonacci numbers are coprime by the recurrence, so the first identity gives $\gcd(F_u,F_{u+v})=\gcd(F_u,F_v)$, proving the second by Euclid's algorithm.

The scaled parts $F_j/h$ have gcd one, minimum $A=F_a/h$ and maximum $B=F_b/h$. Every integer at least $(A-1)B$ is a sum of these parts. Indeed, addition of the parts modulo $A$ reaches every residue from zero, since a submonoid of a finite group is a subgroup. A shortest path repeats no residue and uses at most $A-1$ steps. Its ordinary sum is at most $(A-1)B$, and copies of $A$ supply the difference.

If $d\le2$, then $h=1$. The largest $t$ indices among $m+1,\ldots,m+n-1$ start at

$$
m+n-t\ge 2b-t\ge a+b-1.
$$

Here $b-a\ge t-1$, and $F_{a+b-1}=F_aF_b+F_{a-1}F_{b-1}\ge F_aF_b$. This suffices by the residue bound.

If $d\ge3$, the interval $m+1,\ldots,m+n-1$ contains at least $\lfloor n/d\rfloor$ multiples of $d$ except possibly when $d$ divides both $m$ and $n$. Indeed, its length is $n-1$, and if $d\mid n$ the last deleted endpoint $m+n$ costs a multiple only when $d\mid m$. In that exceptional case $d\mid g$, and the missing index $g$ in $J_0$ already forces $t\le\lfloor n/d\rfloor-1$. Thus at least $t$ multiples are available in all cases. The smallest of the largest $t$ multiples is at least

$$
m+n-td\ge 2b-td+1\ge a+b-d+1.
$$

Indeed $m=n=b$ would give $b=g\notin J_0$, and $b-a\ge(t-1)d$. For each such multiple $s$, $h\mid F_s$ and

$$
F_s F_d\ge F_a F_{b-d+2}F_d\ge F_aF_b.
$$

For the last inequality expand $F_b=F_{b-d+1}F_d+F_{b-d}F_{d-1}$. Hence $F_s/h\ge AB$, proving the test.

### 3.2. Regularity and exactness

Here are details to make the algebraic existence argument independent of the candidate release. For $p=0$ there is only the empty vector, the empty tag set and the empty matching. Otherwise take

$$
R=K[x_1,\ldots,x_p],\qquad \deg x_i=w_i,\qquad
f_i=\sum_{|\beta|_F=e_i}c_{i,\beta}x^\beta,
$$

where $K$ is the rational function field over $\mathbb Q$ in all the independent coefficients $c_{i,\beta}$. Write $I=(f_1,\ldots,f_p)$.

There is no common nonzero root over any field extension of $K$. Suppose one had $t$ nonzero coordinates. After extending the field if needed, weighted scaling $x_j\mapsto\lambda^{w_j}x_j$ makes one of them $1$. By the support test at least $t$ distinct equations each contain a monomial nonzero at that point. Solve each of these $t$ equations for the coefficient of one such monomial. No chosen coefficient occurs in any other equation. If there are $N$ coefficients altogether, they now all belong to a field generated over $\mathbb Q$ by the remaining $N-t$ coefficients and at most $t-1$ coordinates. This contradicts their algebraic independence.

Consequently $I$ contains some power of each $x_j$. Otherwise inverting that variable in $R/I$ gives a nonzero ring, and passage to a maximal ideal's residue field gives a forbidden root. In particular $R/I$ is finite dimensional. The chosen pure powers in distinct variables are a regular sequence, since modulo earlier powers the monomials avoiding those powers are a basis and multiplication by the next power remains injective.

For an $R$-module $M$ let $K_s(f,M)$ be the direct sum of copies of $M$ indexed by the $s$-element tag sets, with boundary

$$
\partial(v,S)=\sum_{i\in S}(-1)^{\#\{j\in S:j<i\}}
(f_i v,S\setminus\{i\}).
$$

Deleting two tags in opposite orders shows $\partial^2=0$. Multiplication by $f_i$ acts as zero on homology, since insertion of $i$ with the same position sign, or zero if present, gives an operator $u_i$ with $\partial u_i+u_i\partial=f_i$. Thus every $y\in I$ kills the homology.

If $I$ contains an $M$-regular sequence of length $r$, then $H_s(f,M)=0$ for $s>p-r$. Induct on $r$, the case $r=0$ following from the length of the complex. For the first regular element $y$, lift a cycle $z$ of degree $s$ to the equation $yz=\partial v$, possible by the previous paragraph. Modulo $y$, the element $v$ is a cycle of degree $s+1>p-(r-1)$, hence a boundary by induction on $M/yM$. Write $v=\partial u+yv'$ after lifting. Then $y(z-\partial v')=0$, so $z=\partial v'$ by injectivity. Applying this to the pure powers gives exactness in all positive degrees for $M=R$.

For completeness this also proves regularity of the $f_i$. Write $K'$ for the complex omitting the last form, with boundary $\partial'$, and $v^+$ for appending tag $p$ to each term of $v\in K'_s$. Then

$$
\partial(v^+)=(\partial'v)^+ + (-1)^s f_p v.
$$

If $z$ is a cycle of $K'$ in degree $s>0$, write $z=\partial(u+v^+)$ by exactness of the full complex. Comparing the two parts gives $\partial'v=0$ and $z=\partial'u+(-1)^s f_pv$. Thus multiplication by $f_p$ is surjective on positive homology of $K'$. Such homology must vanish, since total weights are nonnegative and multiplication raises weight by $e_p>0$, ruling out surjectivity in the least nonzero weight. If $v\in K'_0$ and $f_pv=\partial'u$, then $v^+-u$ is a cycle of degree one in the full complex. It is a boundary, so its part with tag $p$ shows that $v$ is a boundary in $K'$. This proves injectivity of $f_p$ on $R/(f_1,\ldots,f_{p-1})$. Repeat with the shorter list. The full ideal is proper because the forms have positive degree.

### 3.3. Extracting edges

Fix the total weight $D$, giving finite dimensional vector spaces over $K$. The monomial basis vectors $(x^\alpha,S)$ are precisely the vertices of Section 2. Each nonzero boundary entry is an allowed edge.

Start at level $p$ and descend through level $1$. At each level $s$ use the basis vectors left unmatched from above as columns of the boundary to level $s-1$. These columns are independent. At the top this follows by exactness. In general the rows selected at the preceding step give coordinates on the image from above, since the selected square minor was nonsingular and the preceding columns spanned that image. By exactness this image equals the kernel of the current boundary. The remaining basis vectors span a complement of that kernel, so their columns are independent and span the current image.

Choose a nonsingular square minor on those columns, using the empty minor when necessary. A nonzero term of its determinant pairs the columns with distinct rows along allowed edges. Mark those rows matched and continue. Every positive level is covered. This proves existence of the combinatorial matching specified in Section 2, regardless of which algebraic choices witness it.

## 4. From partitions to digits

Define $L_s=\prod_{j=1}^s I_{F_j}$, with $L_0$ a singleton of weight zero. Let $U=L_m\times L_n$ and $Z=I_{H/G}$, giving a digit $k$ in $Z$ weight $Gk$. In this section the two sides are still sorted so $m\ge n$. We construct a weight-preserving bijection

$$
\mathcal B_{m,n}\times Z\times U\longleftrightarrow L_{m+n}.
$$

Take all graph vertices from Section 2 with additional data $(k,u,v)\in Z\times L_m\times L_n$. We apply the [Garsia–Milne involution principle](https://doi.org/10.1073/pnas.78.4.2026) using two partial matchings on this common set.

1. The first matching uses the chosen graph edges on $(\alpha,S)$ and keeps all additional data fixed. Its unmatched objects are exactly the left side of the displayed bijection, with empty tag set.
2. For the second matching, change coordinates by setting

$$
h=Gk+v_g,\qquad x_i=w_i\alpha_i+v_{j_i}\quad(1\le i\le p).
$$

Here $h\in I_H$, and each $x_i$ is a nonnegative integer. Euclidean division by $G$ and the $w_i$ inverts these formulas. In the new coordinates the weight is

$$
\sum_{j=1}^m u_j+h+\sum_{i=1}^p x_i+\sum_{i\in S}e_i.
$$

Use the smallest $i$ for which $i\in S$ or $x_i\ge e_i$. If tagged, remove its tag and add $e_i$ to $x_i$. If untagged, subtract $e_i$ and insert the tag. The same index is selected in reverse. This operation preserves the weight and changes the sign. It leaves unmatched exactly the objects with empty $S$ and all $x_i<e_i$. Reading $(u_1,\ldots,u_m,x_1,\ldots,x_p,h)$ identifies them with $L_{m+n}$.

Starting at an object unmatched by the first matching, follow the second edge, then the first, and alternate until no edge is available. An object unmatched by both maps to itself in the two coordinate systems. For a nontrivial walk the component is a finite path because weight is fixed and there is at most one edge of each kind at a vertex. A path starting at an endpoint cannot enter an alternating cycle. Both kinds of unmatched objects have positive sign, so the path has even length and ends at an object unmatched by the second matching. Reversing the walk gives the inverse. This proves the bijection.

**An alternating walk.** Return to $(m,n)=(4,3)$, with $w=(1,2)$ and $e=(5,8)$. At weight $8$ the tagged vectors in order are $(0,0)$ with tag $2$, then $(1,1)$ and $(3,0)$ with tag $1$. Their respective partners are $(8,0),(6,1),(4,2)$. Indeed each indicated edge is the last available for its tagged vertex after the earlier choices, and these choices cover all three. With all extra digits zero, start at the unmatched vector $(0,4)$. Writing a dash for no tag, the walk is

$$
(0,4,-)\ \to\ (0,0,2)\ \to\ (8,0,-)\ \to\ (3,0,1)\ \to\ (4,2,-).
$$

The first step uses $x_2=8$, the third uses $x_1=8$, and the end has $x_1=x_2=4$. Thus the output in $L_7$ is $(0,0,0,0,4,4,0)$.

## 5. Reading a rectangle one strip at a time

Use the original orientation of the rectangle in this section, with width $a$ and height $b$. A tiling consists of a north–east lattice path from $(0,0)$ to $(a,b)$ with unit steps, squares and horizontal dominoes above the path, and squares and vertical dominoes below it. Each cell immediately below an east step, when present, must belong to a vertical domino ending at that step. Call that domino special. A square contributes zero to the exponent. A domino whose top right corner is $(i,j)$ contributes $F_i F_j$ if ordinary and $F_{i+1}F_j$ if special. Their sum is $w(T)$. This is the weight convention of [Bergeron, Ceballos and Küstner, Section 2](https://sigma-journal.com/2020/076/sigma20-076.pdf#page=3).

First encode a strip of length $\ell$ tiled by squares and dominoes by the sum of $F_r$ over dominoes ending at position $r$, numbered from the left or from the bottom. The result runs bijectively over $I_{F_{\ell+1}}$. For lengths $0,1$ the sole code is zero. For larger lengths the last tile is a square for codes in $I_{F_\ell}$, or a domino for codes in $F_\ell+I_{F_{\ell-1}}$. These consecutive intervals exhaust the required range and determine the inverse recursively.

We now encode

$$
\mathcal T_{a,b}\times L_a\times L_b
\longleftrightarrow L_{a+b}.
$$

Call the auxiliary lists $u,v$. If one side is zero, the unique boundary path has no tiles and we copy the other list. Otherwise read the last step of the path to produce the **last** output digit $z$.

* **North.** The top row is an ordinary strip of length $a$ with code $c$. Its contribution is $F_b c$. Set $z=F_b c+v_b$, remove the row and the digit $v_b$, and recurse on $(a,b-1)$.
* **East.** The rightmost column has a forced special domino at its top, so this case requires $b\ge2$. Its remaining bottom strip of length $b-2$ has code $c$. Set $z=F_{a+1}F_b+F_a c+u_a$, remove the column and $u_a$, and recurse on $(a-1,b)$.

The north case yields $0\le z<F_{a+1}F_b$. The east case yields

$$
F_{a+1}F_b\le z<F_{a+1}F_b+F_aF_{b-1}=F_{a+b}.
$$

The second interval is empty for $b=1$. Inverting the respective digit formula by division and remainder recovers the code and the consumed auxiliary digit. Decode the preceding digits recursively and append the recovered strip and step. Coordinates in the smaller rectangle are unchanged. In either case the last digit accounts exactly for the lost strip weight and consumed digit, proving weight preservation.

## 6. Removing the auxiliary lists

Compose the encoding of Section 5 with the inverse walk of Section 4. If the width is smaller than the height, swap the two auxiliary lists on the partition side to agree with their order on the tiling side. Thus for either orientation we have an explicit weight-preserving bijection

$$
\Phi:X\times U\longrightarrow Y\times U,\qquad
X=\mathcal T_{m,n},\quad Y=\mathcal B_{m,n}\times Z.
$$

There is only one zero-weight element $0_U$ of $U$. We construct the desired bijection $\psi:X\to Y$ in order of increasing weight, with its inverse. For weight $D$, suppose it is available in all smaller weights.

* Begin with $(T,0_U)$ and apply $\Phi$, obtaining $(y,u)$.
* If $u=0_U$, return $y$.
* Otherwise $y$ has weight $D-w(u)<D$, where $w(u)$ denotes the sum of the digits of $u$. Replace $(y,u)$ by $(\psi^{-1}(y),u)$ using the smaller-weight inverse, apply $\Phi$ and repeat the test.

At fixed weight $D$ these instructions follow alternating edges between two finite sets. The $\Phi$ edges form a perfect matching. The edges supplied by smaller weights form a second matching covering precisely the vertices with nonzero auxiliary lists on both sides. A start with zero list is therefore an endpoint, and the walk must end with a zero list on the opposite side. The reverse traversal starts with $\Phi^{-1}$ and uses $\psi$ on smaller weights. This proves termination and invertibility at weight $D$, including $D=0$ where the second matching is empty.

We have obtained $\psi(T)=(\alpha,k)$ with the asserted weight. To recover an entire block, hold $\alpha$ fixed and apply $\psi^{-1}$ to all $k$ in order. Replacing $k$ by $k+1$ modulo $H/G$ defines a free cyclic action on the rectangle's tilings, and the selected subset consists of its minimum-weight representatives. The total weight enumerator of each block is

$$
q^{|\alpha|_F}[H/G]_{q^G}
=q^{|\alpha|_F}\frac{[H]_q}{[G]_q}.
$$

Together with Section 2 this proves the theorem. All choices made to decode a single tiling concern finite graphs of weight at most its own weight. The rule never orders the rectangle's tilings by rank or takes coefficients of a quotient as input.

For example, $(m,n)=(3,3)$ has $G=2$ and $H=8$. The two parts of weight $1$ are distinguished, the tags have weights $3,5$, and the representatives have enumerator $[3]_q[5]_q$. There are fifteen blocks, each with four exponents $d,d+2,d+4,d+6$ for its own starting weight $d$.

### A small block

Take $(m,n)=(3,2)$. Here $G=1$, $H=5$, and the single part has weight $1$ with tag weight $3$. Each tagged vertex has one possible partner, so $\mathcal B_{3,2}$ consists of the integers $0,1,2$. The two matchings in Section 4 agree wherever they move, since the part digit is zero. Starting the inverse with $(\alpha,k)$ and zero auxiliary digits, the first list passed to the decoder is $(0,0,0,\alpha,k)$. For $k=0,1,2$ the last step is north, the top row has code $k$ and the bottom row has code $\alpha$. For $k=3,4$ one must account for the consumed digit in the east case.

For example the block $\alpha=0$ starts with three tilings having empty domino sets in the bottom row and top codes $0,1,2$. Its fourth tiling has a single special domino at $(3,2)$ and comes from an east step with zero consumed digit. To obtain its fifth tiling, start the inverse with $k=4$. The decoder first obtains that same special domino and an auxiliary $u_3=1$. The smaller-weight bijection sends this weight-three tiling to $(0,3)$. With $u_3=1$ restored on the partition side, Section 4 now gives the list $(0,0,1,0,3)$. Decoding it leaves a $2$ by $2$ rectangle with last digit $0$ and previous digit $1$, so its bottom row has one horizontal domino. All auxiliary digits are now zero. The resulting tiling has exponent $3+1=4$.
