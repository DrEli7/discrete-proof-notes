# Finite Andrásfai blow-ups inside infinite triangle-free graphs

*AI-assisted research draft. No claim of priority is made.*

## The question and the result

Łuczak, Polcyn and Reiher ask in [Conjecture 5.6](https://arxiv.org/pdf/2406.10745v1#page=39)
whether every finite vertex set of a maximal triangle-free graph satisfying
$\mathcal D_4$ lies in a finite induced blow-up of an Andrásfai or a Vega
graph. Their Conjecture 5.7 asks whether some fixed $\mathcal D_\ell$
implies all $\mathcal D_j$ for maximal triangle-free graphs. Here $\mathcal D_j$ means that
for each $1\le m\le j$ and each sequence of $3m$ vertices, some vertex is
adjacent to at least $m+1$ terms, counting repetitions.

We prove the Andrásfai case with a sharp bound for every set size. The key is to increase
the number of prescribed vertices in a copy of an Andrásfai graph.
The sizes of all such copies in the ambient graph can be unbounded.

**Theorem.** Let $G$ be a simple, possibly infinite, maximal triangle-free
graph on at least two vertices, with no induced six-cycle. For every finite
$W\subseteq V(G)$ of size $s\ge1$ put $K=\lfloor(2s+1)/3\rfloor$. There are a set $U$ and an integer $k$
such that

$$
W\subseteq U\subseteq V(G),\qquad |U|\le s+\left\lfloor\frac{3K-1}{2}\right\rfloor,\qquad 1\le k\le K,
$$

and $G[U]$ is a blow-up of the Andrásfai graph $\Gamma_k$. Both bounds are attained simultaneously for each $s$. For $s=2$
an edge or a three-vertex path suffices by maximality. For $s\le1$
one may take an edge containing $W$. Moreover $G$ satisfies every
$\mathcal D_j$.

**Scope.** In a maximal triangle-free graph satisfying $\mathcal D_3$,
an induced six-cycle forces a Mycielski–Grötzsch graph, as recalled below.
Thus the theorem gives Conjecture 5.6 for graphs omitting that graph, and
the implication in Conjecture 5.7 with $\ell=3$ under the same exclusion.
The case containing a Mycielski–Grötzsch graph is treated separately in [Note XIII](vega.md).

We use the local constructions of [Section 3, pp. 7–10](https://arxiv.org/pdf/2406.10745v1#page=7)
of the cited paper, spelling them out because the maximal choice in
its finite Proposition 3.7 need not exist here.

## The finite patterns

Maximality means that adding any missing edge creates a triangle.
Equivalently, every pair of distinct nonadjacent vertices has a common
neighbor. In particular $G$ has no isolated vertices and every pair is
at distance at most two.

Label $\Gamma_k$ by the residues modulo $3k-1$. Join two labels if their
difference belongs to $[k,2k-1]$, with intervals of integers understood.
A blow-up replaces each label by a nonempty independent set. Between
two sets it puts all edges for adjacent labels and no edges otherwise.

The neighborhood of $0$ is an independent interval of $k$ labels.
Translations give triangle-freeness. Each label at distance $d$ clockwise
from $0$ with $1\le d<k$ shares the neighbor $k+d$ with $0$. Reflection
handles the other nonneighbors. Hence $\Gamma_k$ is maximal triangle-free,
so any copy in a triangle-free graph is induced. Distinct labels have
different neighborhoods, since the initial point of each cyclic interval
is unique.

Fix a copy $H$ of $\Gamma_k$. A vertex $p$ has **type** $i$ on $H$ if
$N_G(p)\cap V(H)=N_H(i)$. This is the paper's notion of an $H$-twin.
Each vertex of $H$ has its own type. A vertex outside $H$ of type $i$
can replace $i$ in the copy, and the displaced vertex then has type $i$
on the new copy. Two vertices of equal or nonadjacent types cannot be
adjacent, since they share a neighbor in $H$.

In the following arguments, a six-cycle must have a chord. Triangle-freeness
leaves only the three opposite pairs as candidates.

## Two ways to enlarge the copy

**1. A missing edge between adjacent types.** Suppose $p,t$ have adjacent
types, labeled $0,j$ after rotation, and $pt$ is absent. Both lie outside $H$, since either
representative in $H$ would see the other vertex. Choose a common neighbor
$r$ of $p,t$. It lies outside $H$ because $0,j$ have disjoint
neighborhoods there.

First suppose $k<j<2k-1$. Consider the cycles

$$
\begin{aligned}
&p,\ r,\ t,\ j+k,\ k-1,\ 2k-1,\ p,\\
&p,\ r,\ t,\ j-k,\ 2k,\ k,\ p.
\end{aligned}
$$

In the first cycle $p$ misses $j+k$ and $t$ misses $2k-1$.
In the second $p$ misses $j-k$ and $t$ misses $k$. Thus $r$ sees
both $k-1$ and $2k$, which are adjacent. This rules out a missing edge
between twins of the endpoints of a long edge, as in Lemma 3.2.

For a short edge, reflection lets us take $j=k$. For every $1\le d<k$,
the cycle

$$
p,\ r,\ t,\ d+2k-1,\ d,\ d+k,\ p
$$

forces $rd$, since $p$ misses $d+2k-1$ and $t$ misses $d+k$. We obtain
a copy of $\Gamma_{k+1}$ in the cyclic order

$$
0,\ p,\ 1,\ldots,k-1,\ t,\ k,\ldots,2k-1,\ r,\ 2k,\ldots,3k-2.
$$

Indeed, for $k\ge2$ the three insertions occur after old labels
$0,k-1,2k-1$. The gaps between these insertion sites in the old order
are $k-1,k,k$. Each arc of at least $k$ old steps gains at least one
step, and each arc of at most $k-1$ gains at most one. This verifies
the old adjacencies in the new order. The required neighbors of $p,t$
are their respective old traces together with $r$, and those of $r$
are $p,1,\ldots,k-1,t$. All required edges are present, so maximality
of $\Gamma_{k+1}$ excludes extras. For $k=1$ the five edges
of the cycle $0,t,r,p,1,0$ give $\Gamma_2$ directly.

This is the construction in Lemma 3.3. We need the fact that it retains
**every** vertex of $H$ and adds **both** endpoints of the missing edge.

**2. A vertex touching the copy without a type.** We first verify
Claim 3.5 of the paper. If $q$ sees both $i-k$ and $i+k$, it has type $i$.
For $k=1$ this follows from triangle-freeness. For $k\ge2$ translate to
$i=k$, so $q$ sees $0,2k$. If $q$ belongs to $H$, the only possible
label is $k$, by intersecting their neighborhoods. Otherwise for each
$2k+1\le m\le3k-2$ use the cycle

$$
q,\ 0,\ m-k,\ m,\ m+k,\ 2k,\ q
$$

with labels reduced modulo $3k-1$. The pairs $0,m+k$ and $m-k,2k$
are nonedges. Thus $q$ sees $m$. We have obtained the entire neighborhood
of $k$. Any other label except $k$ itself outside this neighborhood
shares a neighbor with $k$, and $q$ cannot see $k$ either, since both
see $0$. This proves the claim.

Now let $q$ have a neighbor on $H$ but no type. Necessarily $k\ge2$,
as a vertex touching an edge sees precisely one endpoint. The trace is
nonempty and proper, so rotate to make $q$ see $k$ and miss $k-1$.
It misses $h=2k-1$ by the claim with $i=0$. Choose $z$ adjacent to
both $q$ and $k-1$. In

$$
z,\ q,\ k,\ 0,\ h,\ k-1,\ z
$$

the vertices are distinct. Indeed $z\ne h$ since $q$ misses $h$,
$z\ne k$ since $k$ misses $k-1$, and $z\ne0$ since $q$ sees $k$.
The opposite pairs $q,h$ and $k,k-1$ are absent, forcing $z0$.
The claim with $i=h$ now gives $z$ type $h$, in particular $z\notin H$.

Replace $h$ by $z$ to get $H'$. On $H'$, the claim gives $q$ type $0$,
since it sees $k,z$. The displaced $h$ has type $h$ there, yet $qh$
is absent. Step 1 produces $\Gamma_{k+1}$ containing $H'$ and $q,h$,
hence all of $H$ and $q$. This uses the construction behind Claim 3.6
without assuming that $G$ omits $\Gamma_{k+1}$.

## A first bound using connected sets

First take a finite set $S$ with $G[S]$ connected and $n=|S|\ge2$.
Start with an edge of $G[S]$ as $H=\Gamma_1$. At each stage let
$b=|V(H)\cap S|$. We either finish or increase $k$ by one and $b$ by
at least one.

* If some $q\in S$ touches $H$ but has no type, apply Step 2.
* Otherwise, suppose a vertex of $S$ has no neighbor in $H$.
  Since $S$ meets $H$ and induces a connected graph, there is an edge
  $pq$ in $S$ with $p$ touching $H$ and $q$ missing all of $H$.
  Then $p$ has some type $i$, and $p\notin H$ because $pq$ is an edge.
  Replace $i$ by $p$. This preserves or increases $b$ and gives $q$
  a neighbor in the new copy. If $q$ has no type there, Step 2 adds $q$.
  Otherwise its type is adjacent to $i$ because it sees $p$. The
  displaced vertex has type $i$ but misses $q$, so Step 1 adds $q$
  and restores the displaced vertex. Either way the new intersection
  is strictly larger than the original one.
* Now all of $S$ has types on $H$. If any two vertices of $S$ with
  adjacent types miss each other, Step 1 adds both to $H$. Otherwise
  the type classes on $S\cup V(H)$ give the desired blow-up. Edges
  involving representatives of $H$ already agree with the types.

Initially $b=2$. Thus $b\ge k+1$ throughout, and the procedure terminates
with $k\le n-1$. The resulting set $U=S\cup V(H)$ satisfies

$$
|U|=n+3k-1-b\le n+2k-2\le3n-4.
$$

In particular **every finite set lies in some finite induced blow-up**.
Indeed, join a fixed member to each of the others by a path of length
at most two, and use the union as $S$. A single edge handles sets of
size at most one. We next remove the cost of adding the paths.

## Compressing the envelope

We now optimize the size, including the small cases. For $s=|W|\ge1$, choose an induced blow-up containing $W$ with $k$ as small as possible. Its existence follows from the preceding construction. Call a class occupied if it meets $W$. Keep exactly the vertices in $W$ in occupied classes and one representative in every empty class. Here “empty” refers only to the intersection with $W$.

For $k\ge2$ the short edges, adding $k$ modulo $3k-1$, form a Hamilton cycle since $\gcd(k,3k-1)=1$. There cannot be two consecutive empty classes in this order. Indeed, by translation assume that classes $k,2k$ are empty. Delete both. Classes $0,1$ can now be merged, since their original neighborhoods differed only in the two deleted positions and they were not adjacent.

The resulting graph is a blow-up of $\Gamma_{k-1}$. To see this, keep the label $1$ for the merged class and look at the old cyclic order with $0,k,2k$ omitted. The gaps between the three omitted labels are $k,k,k-1$. Any arc of at least $k$ steps between retained labels has at least $k-1$ retained steps after deletion. Indeed, if it crosses two or more omitted labels its original length is at least $k+1$ for two and $2k+1$ for three. Conversely an arc of at most $k-1$ steps has at most $k-2$ steps afterwards, since no $k$ consecutive labels are all retained. Applying this in both directions gives exactly adjacency in $\Gamma_{k-1}$. This contradicts minimality. For $k=2$ one can also check directly that the two remaining labels after merging are adjacent.

Thus at most half the classes are empty. For $k=1$ this holds as well because $W$ is nonempty. Hence

$$
3k-1\le2s,\qquad k\le K=\left\lfloor\frac{2s+1}{3}\right\rfloor,\qquad
|U|\le s+\left\lfloor\frac{3K-1}{2}\right\rfloor.
$$

## Why both bounds are sharp for every size

For $s=1,2$ take $s$ leaves of a star with $s$ leaves. A blow-up requires at least one edge and so must include the center. Now suppose $s\ge3$, so $K\ge2$, and put $N=3K-1$. In the Hamilton order of short edges of $\Gamma_K$, mark $\lfloor N/2\rfloor$ pairwise nonconsecutive positions. Leave these classes empty of prescribed vertices and put just one vertex of the ambient graph in each. Put at least one prescribed vertex in every unmarked class, for $s$ prescribed vertices in total, possible since $\lceil N/2\rceil\le s$. The ambient graph is the resulting blow-up, with no other vertices.

This graph is maximal triangle-free, since the base graph is, and two vertices of one class also have a common neighbor. It has no induced six-cycle. Indeed an independent triple of distinct labels lies in an interval of $K$ consecutive positions in the ordinary cyclic order. Translate one label to zero and write all three in $[-(K-1),K-1]$. The extreme labels differ by at most $2K-2$, hence by at most $K-1$ by independence. For three labels $a<b<c$ in such an interval, every common neighbor of $a,c$ is also adjacent to $b$, by intersecting the two length-$K$ neighborhood intervals. This rules out the alternating triple of an induced six-cycle, which would require a common neighbor of the extremes missing the middle. An induced six-cycle in a blow-up would also project to one in the base, since no two vertices of a six-cycle have equal open neighborhoods in that cycle.

For each marked class $y$, the two classes $y-K,y+K$ are occupied. Their labels differ by $K-1$ up to direction and they are nonadjacent. Their unique common neighbor label is $y$, by the interval formula. Any induced blow-up containing $W$ is itself maximal triangle-free. Therefore it must contain the vertex at $y$. This holds for every marked class, forcing the whole graph, of order $s+\lfloor N/2\rfloor$. Its $N$ classes are precisely its distinct open-neighborhood classes since $\Gamma_K$ has no twins. Thus a smaller index cannot represent it either.

The sharp examples may be made infinite. Enlarge an occupied class to infinite size without changing $W$. Each marked vertex is still forced, and all $N$ labels are still represented in any admissible envelope, so their neighborhoods remain distinct. For $s=1,2$ take an infinite star and prescribe $s$ leaves.

## All neighborhood conditions

Finally take $W$ to be the support of any sequence of length $3m$.
Choose one representative from each class of the resulting blow-up.
Each term is seen by exactly $k$ representatives. The mean number of
terms seen is $3mk/(3k-1)>m$, proving every $\mathcal D_j$.

## Why the exclusion of the Mycielski–Grötzsch graph suffices

For completeness we verify [Lemma 3.1](https://arxiv.org/pdf/2406.10745v1#page=7)
in the infinite setting. Only finitely many witnesses are needed.
Let an induced six-cycle have parts $\{a_1,a_2,a_3\}$ and
$\{b_1,b_2,b_3\}$, with $a_i b_j$ present exactly when $i\ne j$.
By $\mathcal D_2$ one independent triple, say the $b_i$, has a common
neighbor $x$. For each $i$ choose a common neighbor $c_i$ of $a_i,b_i$.
These four vertices lie outside the cycle and are distinct by
triangle-freeness and the cycle adjacencies.

By $\mathcal D_3$, four of the nine vertices $a_i,b_i,c_i$ have a
common neighbor. They form an independent set and must include an $a_i$
and a $b_j$, by the matchings $b_i c_i$ and $a_i c_i$. Thus $i=j$,
and after relabeling the four are $a_1,b_1,c_2,c_3$. Replace $c_1$ by
their common neighbor. Now $c_2 c_3$ is absent, so
$a_2,c_2,b_2,a_3,c_3,b_3$ form an induced six-cycle. By $\mathcal D_2$
and interchanging indices $2,3$ if necessary, there is a common neighbor
$q$ of $a_2,b_2,c_3$. It lies outside this cycle and differs from
$a_1,b_1,c_1,x$, each of which misses $a_2$ or $b_2$.

The five-cycle $b_1,a_2,b_3,c_3,c_1$ has respective shadow vertices
$c_2,x,q,a_1,a_3$, each joined to both cycle neighbors of its original.
Vertex $b_2$ sees all five shadows. This is the Mycielski construction
on a five-cycle, giving the required subgraph. The argument works at
any cardinality.

**Source.** T. Łuczak, J. Polcyn and C. Reiher,
[*Strong Brandt–Thomassé Theorems*](https://arxiv.org/abs/2406.10745v1),
[journal version](https://doi.org/10.1002/jgt.70117).
All numbering here follows arXiv v1.
