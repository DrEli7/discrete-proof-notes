# A finite induced obstruction test after one hexagon condition

*Research note XIV. AI-assisted working draft. No claim of priority or external peer review.*

## 1. A relative version of the induced-basis question

Let $G$ be a simple maximal triangle-free graph on at least two vertices, of any cardinality. In particular every two distinct nonadjacent vertices have a common neighbor. Write $\mathcal D_j$ for the requirement that, for $1\le m\le j$, every sequence of $3m$ vertices has at least $m+1$ positions whose entries have a common neighbor. Repetition is allowed.

In [Conjecture 5.2](https://arxiv.org/pdf/2406.10745v1#page=37), Łuczak, Polcyn and Reiher (LPR) asked whether a finite family of forbidden induced subgraphs characterizes $\mathcal D_4$ among finite maximal triangle-free graphs. A [public refutation by trureturing](https://the-omega-institute.github.io/trureturing-mdbook/Problems/luczak-polcyn-reiher-conjecture-5-2.html) rules out even an infinite family. In the Vega graph $\Upsilon_2^{00}$, deleting the two caps $x,y$ leaves a maximal triangle-free induced subgraph in which neither alternating triple of the outer hexagon has a common neighbor. The original graph satisfies every $\mathcal D_j$.

Consider the following single additional condition.

**(H)** Every induced six-cycle has an alternating triple with a common neighbor in $G$.

Condition $\mathcal D_2$ implies (H), since three positions on a six-cycle seen by one vertex must alternate. We prove a positive result with this additional hypothesis.

**Theorem 1.** For maximal triangle-free graphs as above, the following are equivalent.

1. $G$ satisfies $\mathcal D_4$.
2. $G$ satisfies (H) and the two tests in §2 on copies of the eleven-vertex Mycielski–Grötzsch graph. The tests use at most 13 vertices.
3. $G$ satisfies $\mathcal D_2$ and every induced subgraph on at most 13 vertices embeds as an induced subgraph of a finite Andrásfai or Vega blow-up.

Consequently **2 is the least positive integer $j$ for which $\mathcal D_4$ has a finite induced forbidden family relative to $\mathcal D_j$**. Indeed $\mathcal D_1$ holds automatically here. Among any three distinct vertices two are nonadjacent, and repetitions are handled by a neighbor of the repeated vertex. Thus the deletion example above rules out $j=1$.

**Theorem 2.** If $G$ satisfies $\mathcal D_3$, then $G$ satisfies $\mathcal D_4$ if and only if each of its induced subgraphs on at most 12 vertices embeds as an induced subgraph of a finite Andrásfai or Vega blow-up. More precisely, it suffices to check the single-vertex test of §2 and require that among every 12 positions, including possible repetitions, five have independent entries.

The numbers 12 and 13 here are upper bounds. Theorem 1 uses the local theorem in [Note XIII](vega.md) in the necessary direction for infinite graphs. Its sufficient direction supplies a direct construction. Theorem 2 also uses local arguments of [LPR](https://arxiv.org/pdf/2406.10745v1#page=14). All references below to numbered LPR lemmas use arXiv v1.

## 2. Two explicit tests

Write $M$ for the Mycielski–Grötzsch graph and say that a vertex sees another if they are adjacent. Its center $m$ sees the five $a_i$, and its other edges are $a_i b_{i\pm2}$ and $b_i b_{i\pm2}$, with subscripts modulo five. Work with every induced copy of $M$ in $G$. The trace of $p$ is $T(p)=N_G(p)\cap V(M)$. The table assigns a set $F(T)$ of possible indices to each trace. In the table $\epsilon\in\{1,-1\}$.

| Trace $T$ | $F(T)$ |
| --- | --- |
| $N_M(v)$ for any $v\in V(M)$ | all five indices |
| $\{m,b_i\}$ | $\{i\}$ |
| $\{b_i,a_{i+\epsilon},b_{i+\epsilon}\}$ | $\{i+2\epsilon\}$ |
| $\{b_i,a_{i+\epsilon},a_i\}$ | $\{i+2\epsilon\}$ |
| $E_i=\{a_{i-1},a_i,a_{i+1},b_i\}$ | $\{i,i-2,i+2\}$ |
| any other set | $\varnothing$ |

* **Single-vertex test.** Every trace has a nonempty index set.
* **Pair test.** Two traces on the same copy have intersecting index sets.

The pair test need only be made when one index set is a singleton. The tests specify a finite forbidden family without any search through larger graphs. Attach one vertex with a rejected trace, or two vertices with incompatible traces, to $M$. In the latter case include either choice of the edge between them consistent with triangle-freeness. There are no other forbidden graphs needed under (H).

## 3. Why the tests are necessary

Recall the pattern from [Note XIII, §2](vega.md). A Vega graph has a hexagon on top vertices $A,B,C$ with bottom partners $U,V,Z$, each top joined to the other two bottoms. A cap $x$ sees all tops and the optional cap $y$ sees the bottoms and $x$. Inner letters of colors $R,S,T$ see respectively the pairs $A,U$, $B,V$, $C,Z$. The inner word follows the cycle $R,S,T,R$ and has length $3i-2$ or $3i-1$ for $i\ge2$. An earlier letter sees a later one exactly when its color is the cyclic predecessor of the later color. Cyclic relabeling is allowed. A blow-up makes nonempty independent copies of vertices, with all edges between parts corresponding to edges of the pattern.

Every copy of $M$ in such a blow-up projects injectively to its template, since $M$ has distinct open neighborhoods. It cannot occur in an Andrásfai graph, which is three-colorable by its three consecutive color blocks. Indeed $M$ is four-chromatic. In a three-coloring the $a_i$ would avoid the center's color. Recolor each $b_i$ of that color with the color of $a_i$. This would two-color the pentagon on the $b_i$.

**Recovering the frame.** In a Vega template the copy must use a cap and all three inner colors. Without caps we could use the three inner colors and give both partners of each color the next color cyclically. If one inner color is absent, color the remaining inner vertices with colors 1 and 2 according to their classes, the tops and $y$ with 3, each bottom with a color in $\{1,2\}$ avoiding its inner class, and $x$ with 1.

Take a present cap to be $x$, exchanging rows if needed. The graph $M=\Upsilon_2^{11}$ is maximal triangle-free by its adjacencies. It satisfies $\mathcal D_2$ by the regular blow-ups in [Note XIII, §9](vega.md). Thus $x$ and a point of each color force the corresponding top as their unique common neighbor. All three bottoms are present too. For if $U$ were missing, choose a red point $r$. Inside $M$ take a common neighbor $p$ of $B,r$ and a common neighbor $d$ of $C,r$. In the absence of $U$ these must have inner colors $S,T$ respectively. The cycle

$$
B,x,C,d,r,p,B
$$

has no common neighbor for $x,d,p$, since each top sees only one color and $y$ sees none. The other alternating triple $B,C,r$ needs $U$, a contradiction.

Both caps together would leave just one inner vertex of each color, giving maximum degree at most four in $M$. Thus there is exactly one cap, and one inner color occurs twice. Its top is the degree-five center $m$. Consequently $x$ is some $a_j$. Rotate subscripts to take $j=2$. The other tops are the two remaining neighbors of $x$, and each bottom is the common neighbor, other than $x$, of a pair of tops. We obtain

$$
\begin{aligned}
(A,B,C)&=(m,b_0,b_4), & (U,V,Z)&=(b_2,a_1,a_3),\\
x&=a_2, & (r,s,t,r')&=(a_0,b_3,b_1,a_4).
\end{aligned}
$$

The inner points are ordered $r,s,t,r'$ of colors $R,S,T,R$ by their three path edges. If the two other colors are interchanged, read the word backwards and reverse its color cycle.

**Reading the table.** For this choice $j=2$, another outer vertex has a representative's trace or the trace $E_2$ of the other cap. An extra red point either has a representative's trace or, when between $s$ and $t$, has trace $\{m,b_2\}$. A point of color $S$ sees $b_0,a_1$, sees exactly those red points preceding it, and sees $t$ precisely when it precedes $t$. Apart from a representative's trace this gives

$$
\{b_0,a_1,b_1\},\quad \{b_0,a_1,a_0\},\quad E_0.
$$

Reflection gives the other two triples with $i=4,\epsilon=-1$ and $E_4$. Rotating indices gives exactly the indicated possibilities. In particular all traces arising in any one embedding allow its common choice $j$. Hence every induced embedding of $M$ and up to two extra points in one template blow-up passes the corresponding tests.

By [Note XIII](vega.md), condition 1 implies condition 3. The preceding argument and $\mathcal D_2$ give the implication from 3 to 2.

## 4. Extending a hexagon while retaining a chosen cap

We now assume (H) and the single-vertex test. We first strengthen the hexagon construction in [LPR Lemma 3.1](https://arxiv.org/pdf/2406.10745v1#page=7). The construction itself needs only (H) and maximal triangle-freeness.

Given an induced hexagon, label its two sides $A_i,U_i$, $i=1,2,3$, with $A_iU_j$ present for $i\ne j$. Let $x$ be **any** common neighbor of the three tops $A_i$, naming the sides so that such a vertex exists. Set

$$
I_i=N(A_i)\cap N(U_i).
$$

These are disjoint nonempty independent sets avoiding the six poles and $x$. Each member sees exactly its indicated pair among these seven vertices. If $r\in I_i$ and $s\in I_j$ with $i\ne j$ are nonadjacent, then

$$
A_i,r,U_i,A_j,s,U_j,A_i
$$

is an induced hexagon. Condition (H) gives either a neighbor of $s$ in $I_i$ or a neighbor of $r$ in $I_j$.

Thus every pair of classes has an edge. Choose points in $I_1,I_2$ each seeing some point of $I_3$. If they are adjacent, the first sees points of both other colors. If they are nonadjacent, the preceding argument gives the same property for one of them. We have a three-vertex path meeting the three colors, and its endpoints are nonadjacent. Apply the same argument to the endpoints. It supplies a further neighbor of one endpoint in the other endpoint's color. This gives an induced four-vertex path with colors of the form $R,S,T,R$. Indeed the new point differs from the old point of its color, misses that point and cannot see the middle vertex of the old path by triangle-freeness. Together with the poles and our chosen $x$ we obtain $M$ with exactly the labeling of §3 after naming the colors.

**Consequence.** There is no induced cube, that is, $K_{4,4}$ minus a perfect matching. Otherwise delete an opposite pair $x,y$ from a cube. The remaining hexagon admits the construction with that $x$. Since $y$ sees all bottoms, it misses all four inner points. It misses $x$ and the tops in the cube, so its trace is $\{b_2,a_1,a_3\}$, rejected by the table.

If there is no induced hexagon, [Note XI](andrasfai.md) already gives every $\mathcal D_j$. From now on fix a copy of $M$.

## 5. From pairwise consistency to a common frame

Assume both tests. We prove that **all** traces on the fixed copy admit one common index. If any index set is a singleton, the pair test gives this immediately. Otherwise the only restrictions are from $E_i$. Such a trace excludes the two indices $i-1,i+1$. These excluded pairs are the edges of the pentagon with step two. To cover all five indices they must include the pairs corresponding to three consecutive values of $i$. Indeed an inclusion-minimal edge cover of a pentagon consists of a two-edge path and an isolated edge, since each edge must have an endpoint of degree one. The corresponding three middle indices are consecutive modulo five.

We exclude this last possibility by changing the copy on which we test traces. Rotate so that $p_1,p_2,p_3$ have traces $E_1,E_2,E_3$. Replace $a_2$ by $p_2$. This gives another copy $M'$ with the rows exchanged, namely

$$
\begin{aligned}
m'&=b_2,\\
(a'_0,a'_1,a'_2,a'_3,a'_4)&=(a_0,b_0,p_2,b_4,a_4),\\
(b'_0,b'_1,b'_2,b'_3,b'_4)&=(a_1,b_1,m,b_3,a_3).
\end{aligned}
$$

Both $p_1,p_3$ miss $p_2$ since they share the neighbor $a_2$ with it. Their new traces are $\{a'_0,b'_0,b'_1\}$ and $\{a'_4,b'_3,b'_4\}$. The first allows only 4 and the second only 0. This contradicts the pair test on $M'$. At this step the pair test uses just $M'$ together with $p_1,p_3$, a set of 13 vertices.

## 6. Reconstructing the graph

Take the common index to be 2 by rotation. Use the poles and $x$ from §3. Restricting the allowed traces to these seven vertices assigns each point to one of eleven types. Here are all possibilities, with the analogous simultaneous permutations of colors and partners understood.

| Type | Neighbors among the seven |
| --- | --- |
| top $A$ | $x,V,Z$ |
| bottom $U$ | $B,C$ |
| cap $x$ | $A,B,C$ |
| optional cap $y$ | $x,U,V,Z$ |
| inner red | $A,U$ |

In particular each outer type other than $y$ has the trace of its representative on all of $M$, and type $y$ has trace $E_2$. Every inner color is represented in $M$.

**Edges involving outer types.** The seven frame types and the optional cap must relate to each other and to all inner points exactly as in a Vega graph. First, any pair of types expected to be nonadjacent with at least one outer type shares a neighbor in $M$. For opposite poles $A,U$ use a red point of $M$. For a wrong-color pole and an inner point use one of that point's two poles. For all remaining cases one of the seven frame vertices works. The same-color inner sets are independent as well.

Now take a required edge with at least one outer endpoint and suppose it is absent. A common neighbor exists by maximality. If both endpoints are outer, no permitted type can see both. If one is inner, the other is a pole of its color. No outer type can see both, and any inner neighbor of that pole would have to be of the same color as the inner endpoint. This too is impossible. Thus all required edges are present.

**The inner order.** Between two inner colors there is no induced pair of disjoint edges with no other edges on the four points. Such a pair together with its four poles gives an induced cube as in [Note XIII, §3](vega.md). Also, nonadjacent inner points of different colors have a common neighbor in the third color. This follows just from maximality, since their outer neighborhoods are disjoint and their own colors are independent.

We recall the order construction briefly. There is no independent triple of distinct colors. Otherwise for independent $r,s,t$ take a red common neighbor of $s,t$ and a second-color common neighbor of $r,t$. They miss one another by triangle-freeness, giving the forbidden pair of disjoint edges with $r,s$. Direct the complete tripartite graph from each color to its cyclic successor on edges, and the other way on nonedges. A directed triangle is excluded by triangle-freeness and the independent-triple observation. A shortest longer cycle would be chordless, hence an alternating four-cycle, again giving the forbidden pair of edges. After identifying same-color points with identical inner neighborhoods, reachability orders the resulting classes linearly. Indeed two different classes of one color are distinguished by a point of another color giving a directed path of length two between them.

Select any finite set of inner classes including those of the four inner points of $M$, which are distinct. Separate consecutive classes of the same color by a distinguishing point. Fill each reverse-color gap by a common neighbor of the third color. All inserted points lie in the indicated intervals by the directions. The word now follows the color cycle. If its length is divisible by three, call the first color red and the last the third color. For representatives $r,d$ of these two extremes the cycle

$$
r,U,C,d,Z,A,r
$$

is induced. Its three opposite pairs are nonedges by the order and the frame. By (H) there is a third-color point before the first class or a red point after the last. Add it at that end. This gives a Vega word of length $3i-2$ or $3i-1$, $i\ge2$.

Restoring all selected copies, the frame, the second cap if present, and any prescribed outer points gives a finite induced Vega blow-up containing any requested finite set. Such blow-ups satisfy all $\mathcal D_j$ by [the regular blow-up count](vega.md#9-the-uniform-threshold). Applying this to the support of a sequence proves condition 1 and finishes Theorem 1.

## 7. The twelve-vertex test under $\mathcal D_3$

We prove Theorem 2. Assume $\mathcal D_3$, the single-vertex test, and the following independence condition.

**(I)** In every list of twelve vertices there are five positions with independent entries.

This is itself avoidance of finitely many induced graphs of order at most twelve. Test each graph on at most twelve vertices by assigning positive integer multiplicities summing to twelve and checking whether some independent set has total multiplicity at least five. This formulation allows repeated entries. Both (I) and the single-vertex test hold if each induced subgraph of order at most twelve occurs in an Andrásfai or Vega blow-up, by §3 and the regular blow-up count.

### Local inputs under the weaker assumptions

We record which arguments from [LPR §§4.2–4.3](https://arxiv.org/pdf/2406.10745v1#page=15) survive. We cannot use an arbitrary application of $\mathcal D_4$ to obtain a common neighbor of five terms.

1. Condition (H) follows from $\mathcal D_2$, so §4 supplies the cube exclusion. LPR Lemma 4.3 also holds. In the proof of that lemma all choices of a common neighbor use maximality or $\mathcal D_3$. Its only use of $\mathcal D_4$ is the contradiction in Figure 4.6d, where the twelve listed positions have no independent five. Condition (I) gives just this contradiction. Thus, for **any induced hexagon** with its three opposite-pair classes, every nonadjacent pair in different classes has a common neighbor in the third class. Apply the lemma to the poles with a point of each class, allowing extra edges.
2. On a copy $M$ call $a_i$ unreliable if some point sees $a_{i-1},a_{i+1},b_i$. By the single-vertex table such a point must have trace $E_i$. A point seeing both stipulated $a$-vertices, with no requirement on $b_i$, either has trace $E_i$ or has the center's trace. These are the conclusions of LPR Lemmas 4.4 and 4.10. Consequently Lemma 4.5 on edges of center type also holds by its one-replacement argument.
3. Suppose $q$ sees $a_0,b_1$ and misses $a_1$. Its trace is $\{a_0,b_0,b_1\}$ by the table. Take a common neighbor $z$ of $q,a_1$. Use Lemma 4.3 with opposite pairs $(q,a_1),(b_4,a_0),(m,b_1)$ and respective common neighbors $z,b_2,a_3$. Since $b_2,a_3$ are nonadjacent, there is a point seeing $q,a_1,b_2,a_3$. In particular $a_2$ is unreliable. This proves the required part of LPR Lemma 4.11, with rotations and reflections allowed.
4. LPR Lemma 4.13 holds. Three consecutive $a$-vertices cannot all be unreliable. In the notation of Figure 4.16, witnesses $p_1,p_2,p_3$ have traces $E_1,E_2,E_3$. Apply Lemma 4.3 with the three opposite pairs $(a_0,p_3),(a_4,p_1),(a_2,b_2)$ and their respective common neighbors $b_3,b_1,p_2$. Since $b_1,p_2$ share $a_3$, this gives a point $q$ seeing $a_0,p_3,b_1,p_2$. The nine positions of $M-\{a_3,b_0\}$ together with $q,p_2,p_3$ have independence number at most four by [Figure 4.16c](https://arxiv.org/pdf/2406.10745v1#page=21), contradicting (I). As in item 1 the contradiction needs only the required edges on the positions.

### A restricted trace forces a larger template

If there is no hexagon, use Note XI. If on a copy of $M$ no singleton index set occurs, then the only restrictions come from traces $E_i$. By item 4 and the pentagon argument of §5 the intersection is nonempty. Section 6 gives the conclusion, using §4 for cube exclusion.

It remains to treat a copy with a singleton index set. Rotate its labels so the singleton is $\{2\}$. In the labeling of §3, its witness sees a pair of opposite poles and has a trace different from that of any of the four inner representatives. Take **all** opposite-pair classes on this frame. The order argument of §6 works before any classification of outer points, since item 1 supplies both the cube exclusion and the required third-color witnesses.

Complete the four original inner points and this fifth point in that order construction, retaining all five distinct classes. The original four appear in the order $R,S,T,R$. A completed word of length five would have to keep them in consecutive positions, since every gap between them has positive length congruent to one modulo three. The fifth point would then be at the start or at the end, of trace $E_4$ or $E_0$, contrary to its singleton index set. Thus there exists a Vega copy of index at least three.

### Completing the attachment argument

We apply [Note XIII, §§3–6](vega.md#3-ordering-the-inside-of-a-frame) to an eligible copy, meaning that we keep both caps if any copy of index at least three has both. Here are the required changes and the dependency check.

* Finite completion on the fixed frame uses only item 1 and (H). The two rules for the auxiliary graph in XIII §4 follow from items 2 and 3.
* For reliability, the argument using consecutive green points $G_j,G_{j+1}$ with $0\le j\le i-3$ uses only items 2 and 4. To cover a point seeing $x$ and the exceptional last green vertex $G_{i-1}$, note that it cannot see a red vertex. Delete the first red vertex of the inner word and cyclically rename the old green, blue and red colors as new red, green and blue. The word now has length $3i-2$ at the same index. All old blue points are ordinary green points in this word. The preceding consecutive-pair argument excludes a neighbor among them. This avoids Lemma 4.14.
* The three tests in XIII §4 and the replacement arguments in XIII §5 now apply by items 1–3 and the reliability just proved. In the two-tops step of XIII §6 one can dispense with LPR Corollary 4.9. For two given tops name the remaining one $A$ and take the auxiliary graph centered at $A$. A point seeing $B,C$ sees $b_0,b_4$. If it also sees $A$, it has cap type $x$ by the cube exclusion when the second cap exists, and directly otherwise. If it misses $A$, the table permits only $N_M(b_2)$, $\{b_0,b_4,a_0\}$ or $\{b_0,b_4,a_4\}$. Each includes $a_0$ or $a_4$. Thus it sees an inner point and test 2 of XIII §4 gives bottom type $U$.
* The other walks in XIII §6 use only maximality and $\mathcal D_2$, available here. Hence all vertices are classified. The resulting finite envelopes prove every $\mathcal D_j$ as in §6 above.

This completes Theorem 2. The hexagon condition in Theorem 1 and the $\mathcal D_3$ assumption in Theorem 2 concern the ambient graph. Dropping all such hypotheses would return to the refuted conjecture.
