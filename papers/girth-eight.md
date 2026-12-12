# Well-ve-covered graphs of girth at least eight

*Research note XVIII. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Statement and source

A vertex **ve-dominates** an edge if it is an endpoint or is adjacent to an endpoint. A set is ve-dominating if it ve-dominates every edge. Equivalently, the vertices outside its closed neighborhood form an independent set. Such a set is minimal under inclusion exactly when each selected vertex has a **private edge**, one that it alone ve-dominates among the selected vertices. A finite simple graph is **well-ve-covered** if all its minimal independent ve-dominating sets have the same size.

**Theorem.** A connected well-ve-covered graph of minimum degree at least two and girth at least eight is the nine-cycle.

This gives an affirmative answer to [Büyükçolak and Kuenzel, Conjecture 5.5](https://arxiv.org/pdf/2612.08962v1#page=19). Their [Theorem 4.4](https://arxiv.org/pdf/2612.08962v1#page=17) already treats girth nine and their Theorem 3.2 excludes larger girth. The new case is girth eight. Their separate [Conjecture 5.6](https://arxiv.org/pdf/2612.08962v1#page=20) concerns girth seven under minimum degree at least three. See [Note XXI](girth-seven.md) for that case.

We build on the three-center exchange in their Lemma 3.8 and the simultaneous exchange in their [Lemma 4.3](https://arxiv.org/pdf/2612.08962v1#page=15). At girth eight an additional pair can block a center, and two blocked centers need not give a forbidden short cycle. The proof below counts all blocked centers by deleting them together. It handles the additional pair by applying the exchange first to configurations with two degree-two centers.

## 2. Triangles of blocks

Write $N(v)$ and $N[v]$ for the open and closed neighborhoods. An efficient dominating set $D$ partitions the vertices into the sets $N[d]$ for $d\in D$. Call $d$ a center, and call $C_d=N(d)$ its block. We use three results from the paper cited above, under the present hypotheses.

1. By [Corollary 3.6](https://arxiv.org/pdf/2612.08962v1#page=9) such a $D$ exists and its size is the common size of the minimal independent ve-dominating sets.
2. By [Lemma 3.5](https://arxiv.org/pdf/2612.08962v1#page=9), every independent **vertex** dominating set of size $|D|$ is efficient.
3. For any root, writing $L_i$ for its distance-$i$ layer, [Lemma 3.1](https://arxiv.org/pdf/2612.08962v1#page=5) says that no independent subset of $L_4$ dominates $L_3$.

Fix $D$. Each block is independent. Two distinct blocks have at most one edge between them, since two such edges together with paths inside the two closed neighborhoods give a cycle of length at most six. Say that centers $d,e,f$ form a triangle of blocks when each two of their blocks have an edge between them. In each block the two contacts must be distinct. Indeed the three edges and the paths joining their ends within blocks give a cycle of length $3+2j$, where $j$ is the number of blocks with distinct contacts. Girth at least eight forces $j=3$.

**Every center lies in a triangle of blocks.** Root at $d\in D$. The ball of radius three is a tree since an extra edge would give a cycle of length at most seven. No center lies in $L_1$ or $L_2$. Every noncenter in $L_3$ has its unique center in $L_4$, while each center in $L_3$ has a child in $L_4$ by minimum degree. All these children are noncenters and have no neighbor in $D\cap L_4$ by efficiency. If the children of the third-layer centers formed an independent set, adjoining them to $D\cap L_4$ would contradict item 3.

Thus two such children are adjacent. Their tree paths to $d$ use different first edges, since otherwise the resulting cycle has length at most seven. Their parents $e,f$ are centers. The second-layer vertices on the paths are in $C_e,C_f$ respectively, giving the desired triangle. Label its nine-cycle in order as

$$
 d\;a\;x\;e\;z\;q\;f\;y\;b\;d .
\tag{1}
$$

Here $a,b\in C_d$, $x,z\in C_e$, $q,y\in C_f$ and the edges between blocks are $ax,zq,yb$. We may rotate or reverse this notation.

## 3. An exchange with exactly one blocked center

Suppose $\deg f\ge3$ and fix any $w\in C_f\setminus\{q,y\}$. Set

$$
 T=\{a,b,z,w\},\qquad S=(D\setminus\{d,e,f\})\cup T .
$$

This is independent by efficiency and uniqueness of the edges between blocks. It is ve-dominating. All edges with an endpoint in a retained closed neighborhood are covered by its center. Edges incident to $d,e,f$ are covered by the new vertices, and the three edges between the removed blocks are covered by $a,z,b$ respectively in the order $ax,zq,yb$.

The edges $ax,by,ez,fw$ are private for $a,b,z,w$ respectively. For example, among the new vertices only $a$ can cover $ax$ because $x$ has no neighbor in $\{b,z,w\}$ by the block incidences. Its only center neighbor was $e$, which is absent. The other three checks use the same incidences and independence.

Call a retained center $h$ blocked if each vertex of $C_h$ has a neighbor in $T$. Any unblocked $h$ has private edge $hu$ by choosing an untouched $u\in C_h$. **Delete all blocked centers at once.** Each vertex of a deleted block still has a neighbor in $T$, so all edges meeting that block, including those incident with its center, remain ve-dominated. The other private edges persist. This leaves a minimal independent ve-dominating set. Since $|S|=|D|+1$, there is exactly one blocked center.

We can locate it precisely. Each of $z,w$ can touch just one vertex of $C_h$ at most, and $a,b$ together can touch at most one. None of the pairs

$$
 \{a,z\},\qquad\{b,w\},\qquad\{z,w\}
$$

can both touch $C_h$. Indeed they have respective paths $axez$, $byfw$, $zqfw$ of length three. Contacts in $C_h$ provide a disjoint return path of length two or four, giving a forbidden cycle. Thus at most two block vertices are touched. Minimum degree forces the blocked center to have degree two, with its two neighbors touched separately by exactly one of the following pairs,

$$
 \{b,z\}\quad\text{or}\quad\{a,w\}.
\tag{2}
$$

In the first case $d,e,h$ form a triangle of blocks, in the second $d,f,h$ do. The first case cannot simply be discarded by girth, since the path $byfqz$ has length four.

## 4. Two degree-two centers

We prove that a triangle of blocks with $\deg d=\deg e=2$ implies $G=C_9$ up to isomorphism.

First suppose $\deg f=2$ too. Replacing $d,e,f$ by $\{a,z,y\}$ or by $\{x,q,b\}$ gives independent dominating sets of the same size as $D$. Each triple dominates the whole cycle, which is the union of the three removed closed neighborhoods. Both sets are efficient by Section 2. For any two efficient dominating sets of equal size, the total degrees removed and inserted are equal since their closed neighborhoods partition the same vertex set. Each new triple therefore has degree sum six. All six noncenters on the cycle have degree two. Connectedness now gives $G=C_9$.

Suppose henceforth that $G$ is not the nine-cycle and that $k=\deg f\ge3$. For every $w\in C_f\setminus\{q,y\}$ use Section 3. The pair $\{b,z\}$ would give a triangle with all three centers of degree two, already ruled out. Thus for each $w$ we have a center $h_w$ of degree two with neighbors $u_w,v_w$ and edges $au_w,wv_w$. Complete the notation by putting

$$
 h_q=e,\qquad u_q=x,\qquad v_q=z .
$$

The $h_t$ for $t\in C_f\setminus\{y\}$ are distinct because each corresponding block has just one edge to $C_f$.

Perform the simultaneous replacement

$$
 \{d,f\}\cup\{h_t:t\in C_f\setminus\{y\}\}
 \quad\longrightarrow\quad
 \{a,y\}\cup\{v_t:t\in C_f\setminus\{y\}\}.
\tag{3}
$$

The result is independent. In particular, an edge $v_s v_t$ for $s\ne t$ would close the path $v_s h_s u_s a u_t h_t v_t$ to a seven-cycle. The edges $by$, $au_t$ and $tv_t$ exclude contacts among the other selected vertices by uniqueness between blocks. The result also dominates every removed closed neighborhood. The vertex $b$ is covered by $y$, all $u_t$ by $a$, and every $t\ne y$ in $C_f$ by $v_t$. Hence this equal-size replacement gives an efficient dominating set.

The removed degree sum is $2+k+2(k-1)=3k$. The new vertex $a$ has at least $k$ neighbors, namely $d$ and the distinct $u_t$. The remaining $k$ new vertices each have degree at least two. Equality therefore gives

$$
 \deg a=k,\qquad \deg y=2,\qquad \deg v_t=2\quad(t\ne y).
\tag{4}
$$

In particular the conclusion about $y$ holds whenever a cycle is labeled as in (1) with the first two centers of degree two and the third of degree $k$. Apply it to the cycles

$$
 h_t\;u_t\;a\;d\;b\;y\;f\;t\;v_t\;h_t .
$$

Here $t$ plays the role of $y$, so every $t\in C_f\setminus\{y\}$ has degree two as well.

Finally reverse the original labeling to

$$
 e\;x\;a\;d\;b\;y\;f\;q\;z\;e .
$$

Choose $w\in C_f\setminus\{q,y\}$. The conclusion preceding (3), with $x$ in place of $a$, gives a degree-two center whose neighbors touch $x$ and $w$, respectively. Since $N(w)=\{f,v_w\}$, the contact at $w$ must be $v_w$. This vertex has just one center neighbor, $h_w$. Its other block vertex is $u_w$, so $xu_w$ is an edge. This gives the triangle $xau_wx$, a contradiction.

## 5. Conclusion

Suppose $G$ is not the nine-cycle. Some center must have degree two. Indeed, if every center had higher degree, Section 2 would give a triangle of blocks and Section 3 would give a blocked center of degree two.

Take a degree-two center $d$ and a triangle of blocks through it. By Section 4 the other two centers have degree at least three. Apply Section 3 to this labeling. Either alternative in (2) gives a new triangle of blocks containing both $d$ and the degree-two blocked center. Section 4 again gives a contradiction.

Conversely the nine-cycle is well-ve-covered. Each vertex covers four edges, so at least three vertices are needed. An independent set of four vertices has cyclic gaps $2,2,2,3$. Deleting the vertex between two consecutive gaps of size two leaves every gap at most four, which suffices for ve-domination on the cycle. Thus every minimal independent ve-dominating set has size three. In particular no graph under the hypotheses has girth eight. $\square$
