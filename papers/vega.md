# A local Brandt–Thomassé theorem with the exact envelope size

*Research note XIII. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Result

A graph is simple and nonempty. It is **maximal triangle-free** if it has no triangle and any two distinct nonneighbors have a common neighbor. Write $\mathcal D_j$ for the following condition. For each $1\le m\le j$, given a sequence of $3m$ vertices, some vertex is adjacent to at least $m+1$ terms, counting repetitions. A blow-up replaces each vertex by a nonempty independent set, with complete or empty bipartite graphs between parts according to adjacency.

**Theorem.** Let $G$ be a maximal triangle-free graph of any cardinality satisfying $\mathcal D_4$. For every finite set $W$ of $s$ vertices there is a finite set $E$ with

$$
W\subseteq E\subseteq V(G),\qquad |E|\le f(s),\qquad
f(s)=
\begin{cases}
2 & s=0,1,\\
3 & s=2,\\
2s+5 & s\ge3,\quad 3\mid s,\\
2s+4 & s\ge3,\quad 3\nmid s
\end{cases}
$$

such that $G[E]$ is a blow-up of an Andrásfai graph or a Vega graph. For each $s$ there are finite and infinite examples attaining $f(s)$. In particular 12 specified vertices can require 29 vertices in the envelope.

**Corollary.** Such a graph satisfies every $\mathcal D_j$. The least uniform threshold is 4.

These are proposed affirmative solutions to [Conjectures 5.6 and 5.7](https://arxiv.org/pdf/2406.10745v1#page=39) of Łuczak, Polcyn and Reiher, *Strong Brandt–Thomassé theorems* ([journal version](https://doi.org/10.1002/jgt.70117)). References to LPR below use the [arXiv v1 numbering](https://arxiv.org/pdf/2406.10745v1). The finite theorem, the examples motivating the local formulation, and the local lemmas we use are theirs.

The obstacle is that there may be no largest Vega subgraph in $G$. We fix a hexagon and order **all** vertices seeing opposite pairs of its vertices. This yields finite Vega subgraphs containing any prescribed finite selection of these vertices up to duplication. We then adapt the outer part of LPR's attachment argument to this order. No maximal choice of the size of the inner graph occurs in the unbounded case.

## 2. Notation and reductions

Label $\Gamma_i$ by the residues modulo $3i-1$, adjacent for differences in $[i,2i-1]$. For $i\ge2$ and $\mu,\nu\in\{0,1\}$ the [Vega graph](https://arxiv.org/pdf/2406.10745v1#page=11) $\Upsilon_i^{\mu\nu}$ has the following description.

* Its **frame** has top vertices $a,b,c$ with respective bottom partners $u,v,w$. Each top is joined to the two bottoms other than its partner. There is also $x$ joined to the tops. If $\mu=0$, include $y$ joined to $x$ and the bottoms.
* The inner graph is $\Gamma_i$ with $2i-1$ deleted if $\nu=1$. Color $R_j=j$ red and $G_j=i+j$ green for $0\le j<i$, and $B_j=2i+j$ blue for $0\le j<i-1$, omitting any deleted vertex. Join these colors respectively to the pairs $(a,u),(b,v),(c,w)$. These are all edges.

The inner vertices have the linear order

$$
R_0,G_0,B_0,\ R_1,G_1,B_1,\ \ldots,\ R_{i-2},G_{i-2},B_{i-2},\ R_{i-1},\ (G_{i-1}).
$$

The final parenthesis is present for $\nu=0$. An earlier vertex and a later one are adjacent exactly when their colors follow one step of the cycle red, green, blue, red. This follows by subtracting the labels. Conversely, a word of length $3i-2$ or $3i-1$ following this cycle with these adjacency rules gives the corresponding Vega graph after a cyclic renaming of colors and their pairs.

All such copies are induced in a triangle-free graph. Indeed, every missing pair in the pattern has a common neighbor. For different inner colors in reverse order one can use an intervening vertex, for equal colors a frame vertex. For frame pairs and mixed pairs this follows directly from the description. Distinct vertices have different neighborhoods. In particular consecutive occurrences of a single color are distinguished by the next letter after the first occurrence.

Here and below we use **local** arguments from LPR. They adopt a finiteness convention before Theorem 1.2. The following explains precisely how we use their results.

1. In the absence of the Mycielski–Grötzsch graph, [LPR Lemma 3.1](https://arxiv.org/pdf/2406.10745v1#page=7) rules out induced six-cycles by a finite construction using $\mathcal D_3$. [Note XI](andrasfai.md) proves the theorem in this case, with a sharp bound at most $2s$ for $s\ge1$. Its infinite examples require $2s-O(1)$ vertices, since every Vega graph contains an induced hexagon. For $s=0$ take an edge, which exists by $\mathcal D_1$.
2. Otherwise a copy of $\Upsilon_2^{11}$ exists. If there is no Vega graph with $i\ge3$, choose a Vega copy of largest order, at most 13. The proofs of [LPR Lemmas 4.28 and 4.29](https://arxiv.org/pdf/2406.10745v1#page=30) apply. Their hypothesis $\mathcal D_4(\Upsilon_i^{\mu\nu})$ excludes a Vega graph of larger order. After that choice, the twin and attachment proofs and their auxiliary lemmas use only finite configurations, common neighbors, $\mathcal D_4$ and this exclusion. In particular the choices of consecutive vertices and the case splits take place in the fixed finite copy. Every vertex has the same trace on the copy as some representative, and adjacent types are completely joined. Nonadjacent or equal types share a neighbor. This use of finiteness is also identified explicitly by [LPR in the proof of Theorem 5.9](https://arxiv.org/pdf/2406.10745v1#page=40). The count is completed in §7.
3. In the remaining case we use the configuration lemmas of [LPR §§4.2–4.3](https://arxiv.org/pdf/2406.10745v1#page=14). Their proofs start with a fixed finite pattern and only add finitely many witnesses by maximal triangle-freeness or $\mathcal D_j$ for $j\le4$. They work verbatim at arbitrary cardinality. We give details of the additional steps below, including the part of Lemma 4.23 needed without its maximal-order hypothesis.

Choose $\mu$ as small as possible among Vega copies of index $i\ge3$. Call every such copy with this $\mu$ **eligible**, with either value of $\nu$. Let $H$ be any eligible copy. No bound on its index is assumed.

One convention will be useful. On a closed walk of length six, $\mathcal D_2$ supplies a common neighbor of the three even positions or the three odd positions. Indeed a neighborhood cannot contain consecutive positions, and at least three positions must be covered. This works even for walks with repetitions.

## 3. Ordering the inside of a frame

In all of $G$, define the red, green and blue sets by

$$
I_R=N(a)\cap N(u),\qquad I_G=N(b)\cap N(v),\qquad I_B=N(c)\cap N(w).
$$

Put $I=I_R\cup I_G\cup I_B$. These independent sets are disjoint and avoid the frame. Every member has exactly its indicated pair of frame neighbors, by triangle-freeness. All three sets are nonempty.

**Two local facts.** Between any two colors there is no induced $2K_2$. For example, if $r_1g_1,r_2g_2$ are the only edges on two red and two green vertices, then

$$
(r_1,r_2,b,v)\quad\text{and}\quad(g_1,g_2,a,u)
$$

induce a cube, $K_{4,4}$ minus a perfect matching, contrary to LPR Lemma 4.2. Also, two nonadjacent vertices of different colors have a common neighbor in the third color. Apply [LPR Lemma 4.3](https://arxiv.org/pdf/2406.10745v1#page=15) to the six frame poles and one point of each color, using the two given points. Its nine-vertex configuration is required only as a subgraph, so extra edges among the three points are allowed.

Consequently there is no independent triple $r,g,b_*$ of the three colors. Otherwise choose $r'$ red adjacent to $g,b_*$ and $g'$ green adjacent to $r,b_*$. The edge $r'g'$ is forbidden by $b_*$, leaving an induced $2K_2$.

**The order.** Orient the complete tripartite graph on $I$. For colors consecutive in the cyclic order, direct from the first color to the second on an edge of $G$, and backwards on a nonedge. There is no directed triangle, since this would give a triangle or an independent triple of three colors. A shortest directed cycle has no chord. The only other possibility is an alternating four-cycle on two colors, which would give an induced $2K_2$.

Identify points of the same color with identical neighborhoods in $I$. All directions to other colors agree within a class, so the quotient is still acyclic. Two distinct classes of the same color have a distinguishing point of another color, giving a directed path of length two between them in one direction. Thus reachability is a strict linear order on the classes. This construction uses only finite paths. Between any two classes of the same color lies a class of another color. Between two classes in reverse cyclic order lies a class of the third color, by the common-neighbor fact and the directions of the two edges.

**Finite completion with the frame fixed.** Select finitely many classes, including those of all inner vertices of $H$. They include at least seven distinct classes because the inner word distinguishes its own equal-color positions. Between consecutive selected classes of one color insert a distinguishing class. Now between any consecutive classes in reverse cyclic order insert a common neighbor of the third color. The resulting word follows the color cycle.

If the length is divisible by three, cyclically rename colors so that the first is red and the last blue, with representatives $r,d$ respectively. Use the closed walk

$$
r,u,c,d,w,a,r.
$$

A common neighbor of $r,c,w$ is blue adjacent to $r$, hence comes before the first class. A common neighbor of $d,u,a$ is red adjacent to $d$, hence comes after the last. One of these alternatives holds. Insert that class at the corresponding end.

The word now has length $3j-2$ or $3j-1$ with $j\ge3$. Taking one representative per class and the original frame gives an eligible copy. Representatives can be prescribed independently, and further selected points of those classes simply duplicate them. In particular, any one point of $I$ can be made a representative while retaining all but at most one of the old inner vertices. Every color still has at least one old representative, since each had at least two.

## 4. Local tests at the frame

For any permutation $A,B,C$ of the three tops, let $U,V,Z$ be their respective bottom partners. Write $J_A,J_B,J_C$ here for the corresponding color sets, indexed by **tops**. Say that $q$ sees a vertex when they are adjacent. Say that $q$ has **outer type** $p$ on $H$ if $p$ is in the frame and $N(q)\cap V(H)=N_H(p)$. We first derive tests on a single eligible copy, following [LPR Claims 4.30–4.32 and 4.37](https://arxiv.org/pdf/2406.10745v1#page=31).

### The auxiliary graph

Four successive letters with colors $A,B,C,A$, in either reading direction, give an induced path $r,s,t,r'$ in the inner word. Any two consecutive occurrences of color $A$ are endpoints of such a path. Each inner point can be an endpoint, and either order of the other two colors can be arranged by reversing a path.

The path, the six poles and $x$ induce the Mycielski–Grötzsch graph $M$ with the following [LPR §4.3 labels](https://arxiv.org/pdf/2406.10745v1#page=16), with subscripts modulo five.

$$
\begin{aligned}
\text{center}&=A,\\
(a_0,a_1,a_2,a_3,a_4)&=(r,V,x,Z,r'),\\
(b_0,b_1,b_2,b_3,b_4)&=(B,t,U,s,C).
\end{aligned}
$$

The center sees all $a_j$, and the other edges are $a_j b_{j\pm2}$ and $b_j b_{j\pm2}$. Write $\operatorname{Ext}(a_j)$ for the common neighbors in $G$ of $a_{j-1},a_{j+1},b_j$, and call $a_j$ reliable when this set is empty. An $M$-twin of a vertex agrees with it on the vertices of $M$ only. We will use two of LPR's rules repeatedly.

* By Lemma 4.10, a point seeing $a_{j-1},a_{j+1}$ is an $M$-twin of the center or belongs to $\operatorname{Ext}(a_j)$.
* By Lemma 4.11, a point seeing $a_j,b_{j+1}$ and missing $a_{j+1}$ has a neighbor in $\operatorname{Ext}(a_{j+2})$. One may reverse the subscripts.

### Reliability without the largest-copy hypothesis

We detail the $i\ge3$ argument of [LPR Lemma 4.23 and Corollary 4.24](https://arxiv.org/pdf/2406.10745v1#page=27) because the stated lemmas assume exclusion of larger copies. We claim that a point seeing $x$ cannot see inner points of two colors on $H$. By reversing the inner word and relabeling its colors, we can assume one color is green. The reversal exchanges red and green for $\nu=0$, and blue and green for $\nu=1$.

If the point sees one of $G_0,\ldots,G_{i-2}$, take a consecutive pair $G_j,G_{j+1}$ in this list meeting its neighborhood. Use the path $G_j,B_j,R_{j+1},G_{j+1}$, with $A=b,B=c,C=a$. The two endpoints $a_0,a_4$ are unreliable, witnessed respectively by $B_{j+1}$ and $R_j$. By LPR Lemma 4.13 every three consecutive $a$-vertices include a reliable one. Thus $a_1,a_3$ are reliable. Lemma 4.10 with $x$ and the endpoint seen forces the point to see both $u,w$, ruling out red and blue neighbors.

The remaining green point is $G_{i-1}$, when present. It sees every red point. Use the path $G_0,B_0,R_1,G_{i-1}$, which is induced with the same pattern even if the letters are not successive. In this copy $a_3=u$ is reliable by LPR Lemma 4.14. To verify the application, start the five indices at the old $a_3$. The next vertex $G_{i-1}$ has $M$-twin $G_1$. After this replacement $B_1$ belongs to the extension set at $G_0$ since it sees $G_1,w,c$. The three vertices $G_{i-1},a,B_1$ have common neighbor $R_2$. All these labels exist even when $i=3$. Lemma 4.10 now forces a point seeing $x,G_{i-1}$ to see $w$, excluding blue as well.

In the displayed general labeling, an extension at $V$ would see $r,x,t$, and one at $Z$ would see $x,r',s$. Both are impossible by the preceding argument. Thus **$V$ and $Z$ are reliable** for every auxiliary path used here.

### Three tests

1. **Two bottoms.** A point seeing $V,Z$ either has type $A$ or, if it also sees $U$, has type $y$. Indeed Lemma 4.10 at $x$ forces an $M$-twin of $A$ when $U$ is missed. Varying the path gives all inner points of color $A$. Seeing all three bottoms forces adjacency to $x$ by the cube lemma, since otherwise these eight vertices induce a cube. This realizes $y$ and is impossible for $\mu=1$ by minimality of $\mu$. When $\mu=0$, exchanging tops with bottoms and $x$ with $y$ gives the dual test.
2. **Two tops and an inner vertex.** A point seeing $B,C$ and any inner point of $H$ has type $U$. The dual test suffices if $\mu=0$. Otherwise the inner point has color $A$. If two consecutive occurrences of that color differ in adjacency to our point, use their auxiliary path. Seeing $r,C$ and missing $r'$ invokes Lemma 4.11 at $a_0,b_4$ in reverse order, contradicting reliability of $Z$. Seeing $r',B$ and missing $r$ similarly contradicts reliability of $V$. Hence all occurrences are seen, giving type $U$.
3. **The cap and an inner vertex.** A point seeing $x$ and an inner point of color $A$ on $H$ has type $A$. Take that inner point as $r$, interchanging $B,C$ if necessary. Apply Lemma 4.10 at the reliable $V$ to get adjacency to $V,Z$, then use test 1. The point misses $U$ by triangle-freeness.

In these tests, once all neighbors of a type are forced, its other incidences follow from triangle-freeness and the common neighbors of nonedges in $H$.

## 5. Independence of representatives

**Outer types see the entire inside correctly.** Each type $A$ or $U$ on $H$ sees every point of $J_A$. To prove this for a specified point, take the eligible completion of §3 with that point a representative and with an old representative of each color retained. Test 1 still gives type $A$ on this copy for an old type $A$, since $V,Z$ are seen and $U$ is missed. Test 2 still gives type $U$ for an old type $U$, using the retained old point of color $A$. The tests depend only on the named pairs, so cyclic relabeling of the word causes no change. All unwanted edges to $I$ are forbidden by a shared frame neighbor. This also shows that $x$- and $y$-types miss all of $I$.

Tests 2 and 3 now hold for **any** point of $I$ in place of the stipulated inner vertex. First put it into a completion as above. For test 2 the resulting type sees an old point of the correct color, so test 2 applies back on $H$. For test 3 the resulting type sees the same two bottoms and misses the third, so test 1 applies back on $H$.

**Edges and replacements.** Two points of outer types have exactly the adjacency of their types. Equal or nonadjacent types have a common neighbor in $H$. For an edge from $A$ to $x,V$ or $Z$, restrict to the auxiliary graph centered at $A$. The two points are $M$-twins of the endpoints of a center edge, so [LPR Lemma 4.5](https://arxiv.org/pdf/2406.10745v1#page=17) gives the edge. The exchange of tops and bottoms handles the edges at $y$ to bottoms. A missing edge between types $x,y$ would give an induced cube with the six poles.

Thus replacing any frame representative by a point of its outer type gives another eligible copy and preserves all previously recognized outer types. Conversely the displaced vertex has its old type in the new copy, so the same argument works backwards. Also the sets $J_A,J_B,J_C$ do not change. For example, when $A$ is replaced, the new representative sees every old point of $J_A$ by the first paragraph of this section, and the reverse inclusion follows using the displaced representative. We may consequently use any outer representative in the following tests and transfer the conclusion back.

## 6. Exhausting the vertices

We show that $I$ and the outer types cover $G$. This part adapts [LPR Claims 4.38–4.43](https://arxiv.org/pdf/2406.10745v1#page=35). The point of the order construction is that membership in $I$ suffices throughout. There is no need for a point of $I$ to be a twin of a point of the original inner word.

**Neighbors of $x$.** Suppose $q$ sees $x$. If it sees every bottom it has type $y$ by test 1. Otherwise say it misses $U$, and choose a common neighbor $z$ of $q,U$. The pair $q,U$ is distinct since $U$ misses $x$. Take an inner point $r$ of color $A$ and use the walk

$$
q,x,A,r,U,z,q.
$$

A point seeing $q,A,U$ belongs to $J_A$, so test 3 gives type $A$ for $q$. A point seeing $x,r,z$ has type $A$ by test 3. Use it as representative for $A$. Then $z$ belongs to $J_A$ and test 3 again gives type $A$ for $q$. If $y$ is present, the dual statement holds for its neighbors. These conclusions also hold for neighbors of other representatives of the caps.

**Two tops.** Suppose $q$ sees $A,B$. It has type $Z$ or $x$. For $\mu=0$ this is test 1 in dual form. For $\mu=1$ use the auxiliary path with colors $A,B,C,A$. By [LPR Corollary 4.9](https://arxiv.org/pdf/2406.10745v1#page=19), applied to the center and $b_0$, the point $q$ is an $M$-twin of $a_2=x$ or $a_3=Z$, or it sees $M$-twins of both $b_1=t$ and $b_4=C$. In the first case it sees $C$, giving type $x$ since all tops are seen and $y$ is absent. In the second case it sees $t$. In the third it sees a point seeing $C,Z$, since $t$ sees both in $M$. In the last two cases test 2 on $J_C$ gives type $Z$.

**One top.** Suppose $q$ sees $A$. If it sees $U$ then it is in $J_A$. Otherwise take a common neighbor $z$ of $q,U$ and use

$$
A,q,z,U,B,Z,A.
$$

If some point sees $q,U,Z$, it is of type $B$ or $y$ by test 1. Thus $q$ sees representatives of two tops or a representative of $y$, as already treated. In the other case a point sees $A,B,z$ and hence has type $Z$ or $x$. Use it as that representative. Now $z$ sees $U,Z$ or $U,x$, so by test 1 or the cap argument it has type $B,C$ or $y$ (type $A$ misses $U$). Again $q$ sees a second top representative or a representative of $y$.

Finally, if $q\ne x$ misses $x$, a common neighbor of $q,x$ has a top type or type $y$. The preceding results apply. The point $x$ itself has its own type. This proves the covering assertion. By §§3 and 5 the outer classes are independent sets of actual twins, with their prescribed relations to every other class. In particular, any prescribed finite set lies in a finite induced Vega blow-up, by completing its inner points together with those of $H$ and adding its outer points to the frame.

## 7. How many vertices are needed?

We may discard repeated members of a single class of vertices having identical open neighborhoods in $G$. Restoring each omitted vertex merely enlarges the independent part containing its retained representative. This reduction is valid since $f(s+1)\ge f(s)+1$ for $s\ge1$. In the following count $s$ denotes the reduced size.

**Up to three vertices.** An edge or a path of length two suffices for at most two points. Three points containing an edge give a path of length two or an edge and an isolated point. In the latter case complete a five-cycle by taking common neighbors of the isolated point with each endpoint of the edge. An independent triple with a common neighbor gives a star. Otherwise choose common neighbors for the three pairs. They are distinct and give an induced six-cycle with the triple. The construction in [LPR Lemma 3.1, also detailed in Note XI](andrasfai.md) retains the six original vertices and adds five to give $\Upsilon_2^{11}$. This costs 11 vertices in total.

We may now assume $s\ge4$. In the bounded case of §2 the entire graph is a blow-up of a template on at most 13 vertices, so one representative per class suffices, retaining the reduced $W$. Only $s=4$ with the 13-vertex $\Upsilon_2^{00}$ needs attention. If either cap is unprescribed, delete it. If either end of the inner word is unprescribed, delete that end, leaving an inner word of length four. In the remaining case the caps and the two ends $R_0,G_1$ are prescribed. The cycle in the order $x,a,R_0,u,y,v,G_1,b$ together with its four opposite pairs is the induced graph on those eight vertices, a $\Gamma_3$ (take steps of three in its residue labeling). The case without a Mycielski–Grötzsch graph has already been settled.

**Only inner points.** Use §3. If the resulting word has length $3j-1$, its inner graph is already a blow-up of $\Gamma_j$. If it has length $3j-2$, add the top belonging to its first color. Within the word it sees exactly that color, so it realizes the missing final green point after cyclic renaming. Either way, [Note XI](andrasfai.md) inside this finite Andrásfai blow-up supplies an envelope of size at most $2s$. Indeed these blow-ups are maximal triangle-free and have no induced hexagon. For the latter fact, neighborhoods on a three-element independent set of $\Gamma_j$ are intervals in the linear order of a containing arc of $j$ labels. To see this, translate one member to 0 and lift the others to $[-j+1,j-1]$. Independence forces the extreme difference to be less than $j$. A neighborhood is itself a cyclic interval of $j$ labels and its intersection with that arc is an interval. An induced hexagon would realize all three pairs on the independent triple. Its six vertices necessarily project to distinct labels because a six-cycle is twin-free.

**At least one outer point.** Write $h\ge1$ for the number of prescribed outer points, $t=s-h$ for the inner ones and $\delta=1$ when both caps are prescribed, $\delta=0$ otherwise. All $h$ outer types are distinct. Use their prescribed representatives. Keep six poles and one cap, keeping both caps only when $\delta=1$. If only $y$ is required we can exchange the two rows. This adds $7+\delta-h$ vertices. The following count uses the original inner order.

Order the $t$ points by their classes, breaking ties arbitrarily. Treat each maximal consecutive run of a single color as one part. Let $r$ be the number of runs. For each reverse-color gap use a common neighbor between the last point of one run and the first of the next, as in §3. This leaves each run intact. Before any end correction the length is

$$
L=1+\sum_{j=1}^{t-1}d(c_j,c_{j+1})
$$

for $t>0$, where $c_j$ are the ordered colors and $d$ counts forward steps on the color cycle, with values $0,1,2$. Set $L=0$ for the empty list.

If $L\ge3$, perform the end correction of §3 when necessary, using the extreme **points**. This gives a valid word of length at least four, hence index at least two. Its length is at most $2r$, since at most $r-1$ gaps and one end require insertions. At most $r\le t$ inner points are added. The total is at most

$$
s+7+\delta-h+t=2s+7+\delta-2h\le 2s+5,
$$

since $\delta=1$ requires $h\ge2$. Equality requires $h=1$, $r=t=s-1$ and final length $2t$. Thus $L=2t-1$ must be divisible by three to require an end correction. This implies $3\mid s$, as needed.

**Short words.** If $L=0$ use any four consecutive inner points of $H$ and the chosen frame, at most 12 vertices in total. If $L=1$ all prescribed inner points have the same color. With just one point, put it in an eligible completion and take a four-letter interval containing it. With at least two points their first and last classes are distinct, since the classes of §3 now consist of global twins. Insert a distinguishing point between these extremes. This splits the original run in two. Fill the one reverse gap at the actual boundary of the adjacent runs, giving length four. At most three new inner points suffice in either case.

If $L=2$, there are two completely joined runs. Add inner points of $H$ to the selected list one at a time, recomputing $L$ before filling gaps. The full original word guarantees that $L$ eventually reaches or exceeds 3. Inserting a color between two others increases the sum by 0 or 3, by reduction modulo three. Insertion at an end costs at most two. At the first crossing $3\le L\le5$. An end correction if $L=3$ leaves a word of length at most five. At least two parts still contain prescribed points. Again at most three new inner points suffice, choosing just one representative in each other part.

For $L=1,2$ the resulting bound $s+10+\delta-h$ is at most $2s+4$ unless $h=1$ or $h=2,\delta=1$. Here are direct constructions for both exceptions. Letters standing for runs include all their prescribed points.

* With one run $R$ in the first color, one outer point either sees the whole run or shares a pole neighbor with it, giving a star. With both caps take the blown-up pentagon $x,a,R,u,y$.
* With two runs $R,G$ in the first two colors, a single outer point seeing one run gives a complete bipartite graph. Otherwise use the pentagon $x,a,R,G,b$ or $c,u,R,G,v$, exchanging the two rows if necessary. With both caps use the same blown-up $\Gamma_3$ as in the 13-vertex case, with $R,G$ in place of $R_0,G_1$.

This proves the upper bound.

## 8. Sharpness at every size

All templates used here satisfy every $\mathcal D_j$ by §9. A star with at least two leaves settles $s\le2$, taking leaves as the prescribed points. For $s=3$, take $u,v,w$ in $\Upsilon_2^{11}$. This independent triple lacks a common neighbor. Every independent triple in an Andrásfai blow-up has one, since its labels fit in an arc of $j$ consecutive labels in $\Gamma_j$ and that arc is a neighborhood. The smallest Vega graph has 11 vertices.

For $s\ge4$ take $i=\lfloor 2s/3\rfloor$ and $G=\Upsilon_i^{1\nu}$, with $\nu=0$ for $s\equiv1\pmod3$ and $\nu=1$ otherwise. Its inner word has length $2s-2$ for $3\mid s$ and $2s-3$ otherwise. Prescribe $x$ and the $s-1$ odd positions $1,3,\ldots,2s-3$ of this word, numbering from one.

Any admissible envelope is maximal triangle-free and satisfies $\mathcal D_2$. Two odd positions distance two apart have a unique common neighbor in the whole graph, the intervening point. Indeed the colors are in reverse order, so a common neighbor must lie strictly between them and have the third color. Hence the entire prefix through $2s-3$ is forced. All three colors occur. The cap $x$ and a point of each color force the corresponding top, again as unique common neighbor.

We claim all three bottoms are forced as well. Use the notation $A,B,C,U,V,Z$ of §4 and suppose $U$ is absent. Choose an included inner point $r$ of color $A$. The envelope must supply common neighbors of $B,r$ and of $C,r$. In the absence of $U$ these must be inner points $p,d$ of colors $B,C$ respectively. Consider the walk

$$
B,x,C,d,r,p,B.
$$

The triple $x,d,p$ has no common neighbor because no top sees two inner colors. The only possible common neighbor of $B,C,r$ is $U$. This contradicts $\mathcal D_2$ in the envelope.

When $3\mid s$, the forced prefix begins in red and ends in blue. The walk of §3 at its extremes forces a blue point before the first or a red point after the last. Only the final red point is available. Thus in every case the entire graph, of size $f(s)$, is forced.

To obtain infinite examples, duplicate a vertex infinitely often. An envelope projects to an envelope on the base graph after deleting repeated copies, since they have identical open neighborhoods and every template is twin-free. Thus the same lower bounds hold.

## 9. The uniform threshold

For $\Gamma_i$ take $k=i$. For $\Upsilon_i^{\mu\nu}$ take $k=9i-(6+\mu+\nu)$. Each template has a $k$-regular blow-up on $3k-1$ vertices, trivially in the first case and by [Łuczak, Polcyn and Reiher, *Andrásfai and Vega graphs in Ramsey–Turán theory*, Fact 4.2](https://arxiv.org/pdf/2002.01498v2#page=14) in the second. Projecting a sequence to the template and lifting it to this regular blow-up, the average number of terms seen by a vertex is

$$
\frac{3mk}{3k-1}>m.
$$

A witnessing vertex projects back to a witnessing type in any blow-up of that template. Applying the theorem to the support of a sequence proves every $\mathcal D_j$ in $G$. [LPR Theorem 5.8](https://arxiv.org/pdf/2406.10745v1#page=39) gives a maximal triangle-free graph satisfying $\mathcal D_3$ but failing $\mathcal D_4$, proving minimality.

In particular, on maximal triangle-free graphs of arbitrary cardinality, $\mathcal D_4$ is equivalent to the following bounded extension condition. Every set of at most 12 vertices lies in an induced Andrásfai or Vega blow-up on at most 29 vertices. For the reverse implication simply take the support of each sequence tested by $\mathcal D_4$.
