# Three graphs of girth at least seven with uniform minimal independent ve-domination

*Research note XXII. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Classification

For a finite simple graph, a set $S$ **ve-dominates** if every edge has an endpoint in $N[S]$. Call a vertex **covered** when it belongs to $N[S]$. A graph is **well-ve-covered** if all inclusion-minimal independent ve-dominating sets have the same size. If the same holds for all inclusion-minimal ve-dominating sets, the graph is **well-ve-dominated**. A well-ve-covered graph failing the latter property is called **proper**.

**Theorem.** Let $G$ be connected with minimum degree at least two and girth at least seven. The following are equivalent.

1. $G$ is well-ve-covered.
2. $G$ is well-ve-dominated.
3. $G$ is $C_7$, $C_9$ or the following subdivision $J$ of $K_4$.

The branch vertices of $J$ are $x,y,f,h$. Its six internally disjoint paths are

$$
\begin{array}{lll}
 x-a-b-c-d-y, & x-p-f, & y-q-f,\\
 f-u-v-h,     & x-r-h, & y-s-h .
\end{array}
$$

| Graph | Vertices | Girth | Size of every minimal ve-dominating set |
| --- | --- | --- | --- |
| $C_7$ | 7 | 7 | 2 |
| $C_9$ | 9 | 9 | 3 |
| $J$ | 14 | 7 | 4 |

In particular, **a connected proper well-ve-covered graph of minimum degree at least two has girth at most six**. We do not claim that six is attainable in this subclass.

[Büyükçolak and Kuenzel (BK), Table 1 and Section 5](https://arxiv.org/pdf/2612.08962v1#page=18) give the upper bound eight in the proper case and explain that their Conjecture 5.5 would lower it to seven. [Note XVIII](girth-eight.md) treats that conjecture. [Note XXI](girth-seven.md) rules out girth seven at minimum degree three or more and gives the structural input used below. The present classification also treats graphs with degree-two vertices. In the necessity proof we use only Theorem 2 and Corollary 8 of Note XXI as prior results. The block exchanges are developed explicitly.

## 2. Centers, blocks and forced contacts

Suppose $G$ is well-ve-covered. Let $m$ be the common size of its minimal independent ve-dominating sets. Every independent ve-dominating set has size at least $m$, and any such set of size $m$ is minimal. In an independent set $S$, a **private neighbor** of $s\in S$ is a vertex adjacent to $s$ and to no other member of $S$. Minimality for independent ve-domination is equivalent to every selected vertex having a private neighbor. Indeed a private neighbor $p$ makes $sp$ private to $s$. With no such neighbor, deleting $s$ uncovers at most $s$ and leaves all its neighbors covered.

Assume $G\ne C_7$. By [Note XXI, Theorem 2 and Corollary 8](girth-seven.md), $G$ has an efficient dominating set $D$ and $D$ contains a vertex of degree two. The closed neighborhoods of the **centers** $i\in D$ partition the graph. Thus $D$ is independent, every center has a private neighbor and $|D|=m$. Put $C_i=N(i)$, called the block of $i$. We call centers of degree two **thin** and the others **thick**.

Each block is independent and two distinct blocks have at most one edge between them, since two would give a cycle of length at most six via the stars. This is [BK, Lemma 3.7](https://arxiv.org/pdf/2612.08962v1#page=9). Each vertex in a block meets some other block by minimum degree and efficiency. Write $i\sim j$ if their blocks have an edge, and call its endpoints the contacts. In a triangle of this auxiliary graph at most one center can use the same contact twice. Indeed the cycle in $G$ obtained by joining distinct contacts through their centers has length $3+2r$, where $r$ counts the centers using different contacts.

**Lemma 1.** Let $i$ be thin with $C_i=\{a,b\}$, and take edges $ax,by$ with $x\in C_e$, $y\in C_f$. Then $e\sim f$, and the edge between their blocks uses neither $x$ nor $y$.

**Proof.** The centers $e,f$ are distinct by uniqueness of edges between blocks, and $xy$ would give a five-cycle. Remove $i,e,f$ and select $x,y$. The new set is independent. Both vertices in $C_i$ are covered, the stars at $e,f$ have their centers covered and all retained closed neighborhoods are covered. The only possible obstruction to ve-domination is an edge between $C_e,C_f$ disjoint from $x,y$. Without it the set would have size $m-1$, impossible. $\square$

Consequently, **between any two blocks neighboring a thin center $i$, an edge can use neither block's contact with $i$**. For neighbors on opposite sides this is Lemma 1. For neighbors on the same side the triangle already has a repeated contact at $i$.

If three thin centers form a triangle, all contacts are distinct within their blocks by Lemma 1. Their three stars form a nine-cycle, taking three successive vertices per star. Shift all three centers one step along the cycle in either direction. Each resulting set of size $m$ is independent and dominates all vertices. It is therefore optimal in the sense of Note XXI, Theorem 2, and hence efficient. Summing closed-neighborhood sizes in these partitions shows that each shifted triple has degree sum six, just as the original one did. By minimum degree all nine vertices have degree two, so connectedness gives $G=C_9$. We henceforth exclude this case.

We will repeatedly use a counting observation. Replace several centers with independent vertices in the removed blocks, preserving ve-domination and giving every new vertex a private neighbor. Say a retained center is **blocked** if every vertex of its block has a new selected neighbor. All blocked centers can be deleted together, since every edge they ve-dominate has an endpoint in their open blocks, which stay covered. Every unblocked center has a private neighbor in its block. Thus after deletion the set is minimal. In particular, **if the replacement increases the size by one, exactly one center is blocked.**

Here is the specific replacement used below. In the notation of Lemma 1 let the third edge be $zw$ with $z\in C_e$, $w\in C_f$. If $t\in C_f\setminus\{y,w\}$, make the replacement

$$
 \{i,e,f\}\ \longrightarrow\ \{a,b,z,t\}.
 \tag{1}
$$

It is independent by block uniqueness, and covers the three removed centers and the edges $ax,by,zw$. The new vertices have private neighbors $x,y,e,f$, respectively. Hence there is exactly one blocked center.

## 3. Some two thin centers must be adjacent in the auxiliary graph

Suppose all thin centers are pairwise nonadjacent in the auxiliary graph. Fix one, $i$, with block $\{a,b\}$. Let $A,B$ be the sets of centers whose blocks meet $a,b$, respectively, by an edge. They are nonempty, disjoint and consist of thick centers. All pairs in $A\times B$ are adjacent by Lemma 1.

Fix $e\in A$, $f\in B$ and retain the letters $x,y,z,w,t$ of (1). The blocked center $k$ in (1) must be thick. A thin one cannot be adjacent to $i$, so would need contacts from $z,t$ on its two sides. But the edge $zw$ would violate Lemma 1 applied to that thin center. Thus $k$ has degree three, since $\{a,b\}$ together, $z$ and $t$ can each touch at most one vertex of its block. Each must touch a different vertex. In particular $k\in A\cup B$.

**Claim.** $k\in B$.

Assume instead $k\in A$. Write $C_k=\{r,s,v\}$ with edges

$$
 ar,\quad zs,\quad tv .
$$

Apply (1) to $i,f,k$, now using $t$ as the selected endpoint of the edge between $C_f,C_k$ and $s$ as the spare vertex in $C_k$. The new vertices are $a,b,t,s$. The same reasoning gives a blocked center $\ell$ of degree three, with block $\{\alpha,\beta,\gamma\}$ touching, respectively, one of $a,b$, then $s$, then $t$. This center is different from $e$ because the only edge between $C_e,C_f$ uses $w\ne t$ at $f$.

Starting from $D$, perform a single replacement

$$
 \{i,e,f,k,\ell\}\ \longrightarrow\ \{x,y,s,v,\gamma\}.
 \tag{2}
$$

The resulting set has size $m$. We check it carefully.

* Independence among $x,y,s,v$ follows from the three unique edges $zw,zs,tv$ between their blocks. The edges $\gamma t,\beta s$ exclude edges from $\gamma$ to $y,s,v$. An edge from $\gamma$ to $x$ would use the contact of $e$ with $i$ between two neighbors of $i$, forbidden after Lemma 1.
* The vertices $a,b$ are covered by $x,y$. The other four removed centers have selected neighbors. Between the first four removed blocks the six edges are $ax,by,ar,zw,zs,tv$. All have a covered endpoint, in particular $z$ is covered by $s$. In $C_\ell$, the vertices $\beta,\gamma$ are covered. The remaining vertex $\alpha$ has its edge to the covered block $C_i$ and cannot touch $C_e,C_f,C_k$ because it is the contact of $\ell$ with $i$. All retained closed neighborhoods are covered, so the set ve-dominates.
* Yet $v$ has no private neighbor. The center $k$ also meets $s$, and $t$ also meets $\gamma$. Uniqueness of edges between blocks rules out any other neighbor of $v$ in the removed stars. Every other neighbor lies in a retained block.

This contradicts minimality at size $m$ and proves the claim.

**Counting the two sides.** Since $e,f$ were arbitrary and both are thick, the claim gives a degree-three center in $B$, and by symmetry also in $A$. Fix a degree-three $f\in B$. For each $e\in A$ there is now just one spare $t$ in (1). The resulting degree-three center $k\in B\setminus\{f\}$ is different for every $e$. Indeed if two choices gave the same $k$, the edge between $C_f,C_k$ would fix one vertex in each of these three-element blocks. Their contacts with $i$ fix a second vertex in each. Both remaining vertices would have to meet $z$ for one choice of $e$ and $z'$ for the other, giving a four-cycle. Thus $|B|\ge|A|+1$. Interchanging the sides gives $|A|\ge|B|+1$, a contradiction.

## 4. A component of thin centers

Let $Q$ be a connected component with at least two vertices in the auxiliary graph induced by the thin centers. At each $i\in Q$ all its thin neighbors must meet the same vertex $a_i\in C_i$. Otherwise Lemma 1 gives a triangle of three thin centers, already excluded. Call the other vertex $b_i$. Thus $ij$ is an edge in $Q$ precisely when $a_i a_j$ is an edge in $G$, so $Q$ itself has girth at least seven.

All the $b_i$ meet the same nonempty set $F$ of thick blocks. Indeed, along $ij\in E(Q)$ any block meeting $b_i$ must meet $C_j$ by Lemma 1 and cannot use $a_j$ for this edge. Reverse $i,j$ and use connectedness.

Fix $f\in F$. Color $i\in Q$ by the unique vertex $y_i\in C_f$ adjacent to $b_i$. This is a proper coloring by Lemma 1. We call vertices of $C_f$ that do not occur as colors unused. An edge between two blocks in $F$ must use an unused vertex at each end. Indeed their triangle with every $i\in Q$ already has a repeated contact at $i$.

For $ij\in E(Q)$ and $w\in C_f\setminus\{y_i,y_j\}$ apply (1) in the form

$$
 \{i,j,f\}\ \longrightarrow\ \{a_i,b_i,b_j,w\}.
 \tag{3}
$$

Here the three edges are $a_i a_j,b_i y_i,b_j y_j$. There are two possibilities for the unique blocked center.

* **Thin.** It must meet $a_i$ and $w$ since neither $b_i$ nor $b_j$ meets a thin block. It is therefore a neighbor of $i$ in $Q$ with color $w$. Conversely every such neighbor is blocked.
* **Thick.** Its three contacts must be from the three removed blocks. Meeting $b_j$ puts it in $F$, so the contact from $C_i$ must be through $b_i$. Thus it is some $k\in F$ of degree three with its third vertex, besides the contacts with $i,j$, adjacent to $w$. Conversely any such center is blocked.

For a used color only the first alternative is possible, by the restriction on edges within $F$. For an unused color only the second is possible.

### 4.1. A block using all its colors is impossible

Suppose every vertex of $C_f$ is a color, and write $c=|C_f|\ge3$. Given $i$, fix a neighbor $j$. Every color other than $y_i,y_j$ occurs exactly once among the neighbors of $i$ by (3). Taking one of these other neighbors in place of $j$ proves uniqueness also for $y_j$. Hence $Q$ is $(c-1)$-regular.

Write $n=|V(Q)|$. Counting the vertices within distance two of one vertex gives

$$
 n\ge1+(c-1)+(c-1)(c-2)=1+(c-1)^2\ge2c-1 ,
$$

using girth at least seven and $c\ge3$. Let $I$ be a maximal independent set in $Q$. Then $|I|\le n/2$ by counting the edges from $I$ to its complement in this regular graph.

Remove the $n$ centers of $Q$ and the center $f$. Insert all $c$ vertices of $C_f$ and the $a_i$ with $i\in I$. This set is independent, since $C_f$ meets $C_i$ only through $b_i$. Every $b_i$ now has its color selected, and every $a_i$ is covered by maximality of $I$. Thus all removed open blocks are covered, which suffices for ve-domination. We inserted at most $c+\lfloor n/2\rfloor\le n$ vertices in place of $n+1$, impossible.

### 4.2. Two colors force a single edge

Take any unused vertex in $C_f$. By (3) it meets the block of a degree-three center $k\in F$. That block uses exactly two colors, since it has an unused vertex on the edge to $C_f$ and needs two different colors on $ij$. Apply (3) once more with this unused vertex in $C_k$. It gives another degree-three center $\ell\in F$ likewise using just two colors. We need not assume $\ell=f$.

As $Q$ is connected, the two proper two-colorings from $k,\ell$ induce the same bipartition. If $i,i'$ are distinct vertices in the same part, then $b_i,b_{i'}$ have the same neighbor in each of $C_k,C_\ell$, a four-cycle. Thus $Q$ is a single edge $ij$.

### 4.3. Exactly two thick blocks

Let $F_3$ consist of the degree-three centers of $F$. Each of these has one unused vertex, and (3) says that this vertex meets the unused vertex of exactly one other member of $F_3$. Hence $F_3$ induces a matching covering all its members. Write $|F_3|=2t$ with $t\ge1$.

Remove $i,j$ and all of $F_3$. Select $a_i,b_i,b_j$ and one endpoint of each edge joining the unused vertices of a matched pair. These $3+t$ vertices are independent by block uniqueness and the matching property. The blocks of $i,j$ are covered, including $a_j$ by $a_i$. In each removed thick block the two colors are covered by $b_i,b_j$ and the third vertex is selected or adjacent to the selected endpoint. This ve-dominating set cannot be smaller than $D$, so $3+t\ge2+2t$ and $t=1$.

Any remaining $f\in F\setminus F_3$ would have at least two unused vertices. By (3) they must meet the unused vertices of the unique matched pair, one each by block uniqueness. These two edges, the matching edge and the two-edge path through $f$ give a five-cycle. This is impossible, so $F$ consists of precisely two centers.

## 5. The fourteen vertices have no outside edges

The stars of $i,j$ and the two members $f,h$ of $F$ now induce exactly $J$. Indeed the long path is

$$
 (x,a,b,c,d,y)=(b_i,i,a_i,a_j,j,b_j),
$$

the contacts with $x,y$ are $p,q$ in $C_f$ and $r,s$ in $C_h$, and the unused vertices $u,v$ form the matching edge. All six pairs of blocks have their unique edge specified. There is no edge from $x,y$ to the outside by the description of $F$, and none from $a,d,f,h$ by the sizes of their stars.

Suppose a vertex $t$ of $J$ meets a vertex $z$ in an outside block $C_g$. We exhibit a four-element independent ve-dominating set $T$ of $J$ with these properties.

1. No member of $T$ meets $z$.
2. No vertex of $J$ outside $N[T]$ meets $C_g$.
3. Some $s_0\in T$ has $t$ as its only private neighbor inside $J$.

Then replace $a,d,f,h,g$ by $T\cup\{z\}$. The result is independent and ve-dominates. Indeed $g$ is covered, $C_g$ is independent and condition 2 handles edges from $C_g$ to $J$. Every other outside block retains its center. The size is $m$, but $s_0$ loses $t$ to $z$ and cannot gain an outside private neighbor. Such a neighbor would have to be in $C_g$, giving a common neighbor of $s_0,g$ despite the three-edge path $s_0,t,z,g$. This is a contradiction.

Here are the choices in order. The labeling of $J$ permits independent interchanges of $x,y$ and of $f,h$, with the corresponding relabeling of paths. This uses no symmetry of the ambient graph. Each row is used only after excluding the preceding rows and their symmetric images.

| $t$ | $T$ | $s_0$ | Vertices of $J$ outside $N[T]$ |
| --- | --- | --- | --- |
| $b$ | $\{x,y,c,u\}$ | $c$ | $h$ |
| $b$ if $z$ meets $u$ | $\{x,y,c,v\}$ | $c$ | $f$ |
| $p$ | $\{a,y,f,v\}$ | $f$ | $c,r$ |
| $u$ | $\{v,r,q,b\}$ | $v$ | $p,s,d$ |

For $b$, the vertex $z$ cannot meet both $u,v$, which are adjacent, and cannot meet $c$ either. The neighbor $d$ of $c$ is already covered by $y$. This rules out outside edges at $b,c$.

For $p$, the vertex $z$ misses $v$ since $p,f,u,v$ is a three-edge path. The vertex $r$ cannot meet $C_g$ since that would give a return path of length at most four from $p$ to $r$, in addition to $p,x,r$. The other hole $c$ has already been treated. The neighbors $q,u$ of $f$ are covered by $y,v$. This rules out outside edges at $p,q,r,s$.

Finally for $u$, the vertex $z$ cannot meet $v$ by triangle-freeness, and the other three selected vertices have no outside edges by the preceding steps. The same holds for the three holes listed, using also that $d$ is a center. The neighbor $h$ of $v$ is already covered by $r$. This excludes $u,v$. In each row the selected vertices and, separately, the listed holes are independent. Thus there are no outside edges and connectedness gives $G=J$. This completes necessity.

## 6. Sufficiency, allowing adjacent selected vertices

Every well-ve-dominated graph is well-ve-covered, since every subset of an independent set is independent. We prove the stronger property for the three graphs.

**Cycles.** On $C_n$ for $n=7,9$, take the cyclic gaps between successive selected vertices, measured in edges. For one selected vertex the single gap is $n$. A nonempty set ve-dominates precisely when every gap is at most four, since a longer gap leaves consecutive uncovered vertices. Minimality then requires each adjacent pair of gaps to sum to at least five, by deleting the selection between them. Thus a minimal set of size $k$ satisfies $5k\le2n$ and $n\le4k$. These force $k=2$ for $n=7$ and $k=3$ for $n=9$.

**The subdivision.** In $J$ the branch vertices have degree three and the others degree two. A cycle projects to a simple cycle of $K_4$. Its triangles have been stretched to lengths seven or nine, and each four-cycle has length at least eight. Thus $J$ meets the hypotheses. We show that every minimal ve-dominating set has size four.

For an edge $ij$ let $M(ij)=N[i]\cup N[j]$. A ve-dominating set $S$ must meet every $M(ij)$, and this suffices. Write

$$
\begin{aligned}
 X&=\{x,a,p,r\}, & Y&=\{y,d,q,s\},\\
 F&=\{f,u,p,q\}, & H&=\{h,v,r,s\},\\
 W&=\{f,u,v,h\}, & L&=\{a,b,c,d\},\\
 A&=\{x,a,b,c\}, & C&=\{b,c,d,y\}.
\end{aligned}
$$

The full list follows directly from the six paths.

| Edge | Required set | Edge | Required set |
| --- | --- | --- | --- |
| $xa$ | $X\cup\{b\}$ | $dy$ | $Y\cup\{c\}$ |
| $ab$ | $A$ | $cd$ | $C$ |
| $bc$ | $L$ | $uv$ | $W$ |
| $fu$ | $F\cup\{v\}$ | $vh$ | $H\cup\{u\}$ |
| $xp$ | $X\cup\{f\}$ | $xr$ | $X\cup\{h\}$ |
| $yq$ | $Y\cup\{f\}$ | $ys$ | $Y\cup\{h\}$ |
| $pf$ | $F\cup\{x\}$ | $qf$ | $F\cup\{y\}$ |
| $rh$ | $H\cup\{x\}$ | $sh$ | $H\cup\{y\}$ |

**Lower bound.** If $S$ contains both $f,h$, it still has to meet the disjoint sets $M(xa),M(dy)$, which avoid $f,h$. Otherwise the four edges $xp,xr,yq,ys$ force $S$ to meet both $X,Y$. Together with $W$ these are three pairwise disjoint sets. With only three selections there must be one in each, and meeting $L$ requires $a$ or $d$. By symmetry suppose $a$ is chosen. Meeting $C$ requires $d$ or $y$ in $Y$. These two selections meet neither $M(pf)$ nor $M(rh)$, while $M(pf)\cap W=\{f,u\}$ and $M(rh)\cap W=\{h,v\}$ are disjoint. Thus at least four vertices are necessary.

**Upper bound.** Let $S$ be minimal. We exhibit a ve-dominating subset of $S$ of size at most four, which must therefore be all of $S$.

*Case 1. Both $f,h$ belong to $S$.* These vertices meet all requirements except those on the long path from $x$ to $y$. If $b\in S$, it handles the first four edges, so add just one vertex from $S\cap M(dy)$. Use the reverse argument for $c$. If neither occurs, $S$ meets $L$ through $a$ or $d$, say $a$. This handles the first three edges, and meeting $C$ supplies $d$ or $y$ for the last two.

For the remaining cases $S$ meets both $X,Y$. It cannot contain both $f,u$, since deleting $f$ would leave $u$ to handle $pf,qf,fu,uv$ while $X,Y$ take care of $xp,yq$. Similarly it cannot contain both $h,v$. Thus it meets $W$ in one or two vertices. Whenever $X,Y$ remain hit, the six edges $xa,dy,xp,xr,yq,ys$ remain covered.

*Case 2. Two vertices in $W$.* One belongs to $\{f,u\}$ and one to $\{h,v\}$. Together they cover $fu,uv,vh,pf,qf,rh,sh$. The remaining requirements are $X,Y,A,L,C$.

If neither $b$ nor $c$ occurs, take one vertex of $S$ from each of $\{x,a\}$ and $\{d,y\}$, keeping at least one of $a,d$. These choices are possible by $A,C,L$ and meet all five requirements.

Otherwise take $t\in S\cap\{b,c\}$, $i\in S\cap X$ and $j\in S\cap Y$. These meet all five requirements. If $i$ or $j$ is $p$ or $q$, this already hits $F$, so only the vertex of $W$ from $\{h,v\}$ is needed. Likewise if $i$ or $j$ is $r$ or $s$, retain only the one from $\{f,u\}$. Now suppose $i\in\{x,a\}$ and $j\in\{d,y\}$. If $a$ or $d$ occurs in this pair, the pair alone meets the five requirements, so omit $t$. Otherwise the pair is $x,y$, which also covers $pf,qf,rh,sh$. One of the two choices in $W$ is $u$ or $v$ since Case 1 was excluded. Retain just this one for $fu,uv,vh$, together with $x,y,t$.

*Case 3. One vertex in $W$.* By symmetry let it belong to $\{f,u\}$. This covers $fu,uv,pf,qf$. If neither $r$ nor $s$ occurs, $S$ misses $H$, forcing $x,y$ for $rh,sh$ and $u$ for $vh$. Keep $x,y,u$ and any member of $S\cap L$.

Otherwise keep the vertex in $W$ and one of $r,s$ in $S$. The latter covers $vh,rh,sh$. If $b$ or $c$ occurs, take one of them and a vertex of $S$ from the opposite side, meaning $Y$ if we kept $r$ and $X$ if we kept $s$. If neither occurs, take one from each of $\{x,a\}$ and $\{d,y\}$ as in Case 2, keeping at least one of $a,d$. In all cases at most four members of $S$ suffice.

This proves sufficiency and the classification. $\square$
