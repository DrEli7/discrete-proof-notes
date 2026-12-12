# Girth at most six for well-ve-covered graphs of minimum degree three or more

*Research note XXI. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Statement and plan

All graphs here are finite and simple. A set $D$ **ve-dominates** a graph if every edge has at least one endpoint in the closed neighborhood $N[D]$. Equivalently, the vertices outside $N[D]$ form an independent set. A graph is **well-ve-covered** if all inclusion-minimal independent ve-dominating sets have the same size.

**Theorem 1.** Every nonempty well-ve-covered graph of minimum degree at least three contains a cycle of length at most six.

This proves [Büyükçolak and Kuenzel (BK), Conjecture 5.6](https://arxiv.org/pdf/2612.08962v1#page=20). In particular the same bound holds for well-ve-dominated graphs, where the cardinality condition applies even without independence. We do not assert sharpness at six.

An **efficient dominating set** is a set whose closed neighborhoods partition the vertex set. The first part of the proof establishes a structural statement allowing even vertices of degree one.

**Theorem 2.** Let $G$ be well-ve-covered, without isolated vertices, and of girth at least seven. Choose a minimal independent ve-dominating set $D$ maximizing $|N[D]|$. Every vertex outside $N[D]$ belongs to a component isomorphic to $C_7$. On all other components $D$ is an efficient dominating set.

The exception is necessary. On $C_7$, a pair at cyclic distance three leaves just one vertex uncovered. A singleton cannot ve-dominate. Two independent vertices at distance two leave two consecutive vertices uncovered, and any independent triple includes a pair at distance three, by the cyclic gaps $2,2,3$. Thus the minimal sets are precisely the pairs at distance three.

[BK, Proposition 3.4 and Lemma 3.5](https://arxiv.org/pdf/2612.08962v1#page=6) treat girth at least eight. We use their choice of $D$, private neighbors and exchanges. A seven-cycle that would contradict their girth assumption now plays a central role. Sections 2–6 show that the seven-cycles arising in the exchanges must be whole components. Sections 7–9 show that at minimum degree three an efficient dominating set also leads to a contradiction. This second part builds on [BK, Lemmas 3.7–3.8](https://arxiv.org/pdf/2612.08962v1#page=9) and the exchange in [Note XVIII](girth-eight.md). We give all the arguments here.

## 2. Private neighbors and two exchanges

Throughout Sections 2–6 assume the hypotheses of Theorem 2. Call a maximizing set as in that theorem **optimal**. Such sets exist since a maximal independent set dominates the vertices and can be shrunk to a minimal independent ve-dominating set. Write $m$ for the common minimal size. Every independent ve-dominating set has size at least $m$, and any such set of size $m$ is minimal.

Call the members of $D$ centers and the vertices in $Z=V(G)\setminus N[D]$ holes. For $v\in D$ put

$$
 E_v=\{x\notin D:N(x)\cap D=\{v\}\},\qquad
 A_v=\{x\in E_v:N(x)\cap Z\ne\varnothing\},\qquad
 B_v=E_v\setminus A_v .
$$

The vertices of $E_v$ are the private neighbors of $v$. We call one **active** if it is in $A_v$. An independent ve-dominating set is minimal exactly when every center has a private neighbor. Indeed $vx$ for $x\in E_v$ is ve-dominated only by $v$. If $E_v$ is empty, removing $v$ uncovers at most $v$, and all its neighbors remain covered.

We will often use the following consequences of girth. Two distinct simple paths with the same ends and total length at most six would give a cycle of length at most six. Thus vertices joined by a three- or four-edge path have no common neighbor. Also, an outside vertex has at most one neighbor on a fixed seven-cycle, by taking the shorter arc.

**A singleton exchange.** For any minimal independent ve-dominating set, if $E_d=\{t\}$, replace $d$ by $t$. Independence holds and no covered vertex is lost. The result has size $m$, hence is minimal. For an optimal starting set it is again optimal with the same holes. In particular $t$ had no neighbor in $Z$. In this case the new center $t$ has only $d$ as a private neighbor, since each other neighbor of $t$ was covered and cannot be adjacent to $d$ by triangle-freeness.

If $t$ is adjacent to $q\in E_v$ for a different center $v$, the replacement changes $E_v$ to exactly $E_v\setminus\{q\}$. A second loss gives a four-cycle through $v,t$, and any gain requires a common neighbor of $v,d$, excluded by the path $v,q,t,d$. In particular, **the unique private neighbors of two centers cannot be adjacent** when both centers have just one private neighbor. This last observation needs only minimality, not optimality.

**Two larger exchanges.** Now take $D$ optimal. List $A_v=\{p_1,\ldots,p_k\}$, choosing a hole $z_i$ adjacent to each $p_i$. The holes are distinct, and $z_i$ touches no other member of $E_v$, by the four-cycle exclusion. Replace $v$ by either of the following sets $X$.

$$
\begin{array}{ll}
\mathrm{I} & \{p_1,z_2,\ldots,z_k\}\quad(k\ge1),\\
\mathrm{II} & \{q,z_1,\ldots,z_k\}\quad(q\in B_v).
\end{array}
$$

In each case the set is independent. The center $v$ and all active private neighbors are covered. New holes can arise only in $B_v$, an independent set with no neighbor among the old holes. Thus the set ve-dominates. The chosen member of $E_v$ now has $v$ as a private neighbor, and each chosen $z_i$ has $p_i$ as a private neighbor.

Shrink to a minimal subset. All new vertices must stay, so exactly $|X|-1$ old centers besides $v$ are deleted. For any such deleted center $d$ every member of the old $E_d$ must have a neighbor in $X$. Indeed $d$ itself becomes a hole by independence, so all its neighbors must stay covered. Each vertex of $X$ can meet at most one member of $E_d$, by girth. We use this necessary condition only for centers actually deleted.

**Every $B_v$ is nonempty.** Otherwise $k\ge1$ by minimality. Apply I and shrink. The only old covered vertices that can be lost are the $k-1$ deleted centers themselves, since all their neighbors remain covered and $v$ and $E_v$ are covered. At least $k$ holes have been covered, including $z_1$ by $p_1$. This contradicts optimality.

It follows that every old center $d$ deleted during shrinking has **exactly one** member of $B_d$, adjacent to the chosen member of $E_v$. Indeed no old hole can touch $B_d$. The remaining private neighbors of $d$ must be active and matched to distinct chosen holes.

## 3. Seven rotations

Suppose $B_v=\{q\}$ and $A_v=\{p\}$, and choose a hole $z$ adjacent to $p$. Exchange II with $q,z$ deletes one other center $w$. Its unique inactive private neighbor $t$ is adjacent to $q$. If $E_w=\{t\}$, the singleton exchange at $w$ empties $B_v$ while preserving the holes, impossible. Thus $w$ has exactly one other private neighbor $p'$, adjacent to $z$. We have the seven-cycle

$$
 (0,1,2,3,4,5,6)=(z,p,v,q,t,w,p').
 \tag{1}
$$

In this configuration the selected pair is $2,5$, the hole is 0 and each of the two centers has exactly its two cycle neighbors as private neighbors. We call a cycle with this configuration, in some cyclic labeling, a **rotating cycle**. The next observation justifies the name.

**Rotation.** Write $C$ for the cycle and $D_0=D\setminus\{2,5\}$. No member of $D_0$ lies on or is adjacent to $C$. Every outside neighbor of 2 or 5 is covered by $D_0$. Indeed it cannot be private and cannot be shared by 2 and 5, which are joined by a path of length three. Thus $D_0$ already covers all previously covered vertices outside $C$.

For $i$ modulo seven, choosing the centers $i-2,i+2$ leaves precisely $i$ uncovered on $C$. This replacement is legal whenever all outside neighbors of $i$ are covered by $D_0$. The pair is independent, all old outside coverage is retained, and no outside hole can meet the new cycle hole. The resulting set has size $m$. By optimality it cannot cover any additional outside vertex, so all outside neighbors of both new centers were already covered by $D_0$.

For $i=0$ the outside neighbors of the hole are covered because holes are independent and 0 has no adjacent center. Starting there and iterating $i\mapsto i\pm2$ proves that all seven choices are optimal and every outside neighbor of $C$ is covered by $D_0$. The outside holes never change. Each pair in its rotation has exactly the two prescribed private neighbors per center. Only the one next to the cycle hole is active, and it meets no other hole.

**Uniqueness for a fixed hole and a fixed optimal set.** Suppose two rotating cycles have the same hole. If their center pairs are disjoint, rotate the first to select the hole and one of the two vertices at distance three from it. Each center of the second pair loses its private neighbor next to the hole. Neither can gain a private neighbor, since each has a path of length four through the hole to each removed center. The paths are simple because private neighbors of distinct centers are distinct. The two centers must therefore retain just their other private neighbors, which are adjacent. This contradicts the singleton exchange.

If the pairs share just one center, its active and inactive private neighbors are the same in both cycles. Rotate the first to select the hole and the shared center's inactive private neighbor. The unshared center of the second pair loses both private neighbors and again cannot gain one. Finally, if both centers agree, their private neighbors determine the entire cycle.

**Outside centers.** For $h\in D_0$ put

$$
 E_h^*=\{x\notin D_0\cup V(C):N(x)\cap D_0=\{h\}\}.
$$

Let $I_h$ consist of the cycle vertices reached from $h$ in two steps through $E_h^*$. Put $B_h^*=\{x\in E_h^*:N(x)\cap V(C)=\varnothing\}$ and $b_h=|B_h^*|$. Here $B_h^*$ records absence of contact with $C$, irrespective of holes elsewhere.

Each point of $I_h$ has a unique intermediate vertex, and different points have different intermediates. Two points must have cyclic distance three, since a shorter arc together with the path through $h$ gives a cycle of length at most six. Thus $|I_h|\le2$. When the selected cycle pair is $J$, the private neighbors of $h$ are exactly $B_h^*$ and the intermediates for $I_h\setminus J$. There is a rotation selecting all of $I_h$ at once, whence $b_h\ge1$ by minimality. In particular the sole private neighbor of a center with just one private neighbor cannot be adjacent to a rotating cycle.

## 4. Controlling the active private neighbors

**Lemma 3.** In every optimal set, $|B_v|=1$ implies $|A_v|\le1$.

**Proof.** Otherwise minimize $k=|A_v|\ge2$ over all optimal sets and centers with $B_v=\{q\}$ and at least two active private neighbors. Use the notation $p_i,z_i$ of Section 2.

**Step 1.** Apply II and shrink. Each of the $k$ deleted old centers $w$ has just one inactive private neighbor $s$, adjacent to $q$, and at most $k$ active ones. It cannot have zero active ones since a singleton exchange would empty $B_v$.

If $w$ has one active private neighbor, that neighbor meets some selected $z_j$. Section 3 places $w$ on a rotating cycle with hole $z_j$. Its inactive private neighbor $s$ is at distance three along this cycle from $z_j$. The center $v$ is outside this cycle since it has at least three private neighbors. Rotate to select $z_j,s$. The center $v$ loses $p_j,q$ and gains no private neighbor, since it has a path of length four through $z_j$ to each removed center. All other $p_i$ that remain private still see their holes $z_i$, which are outside the cycle. This empties $B_v$.

By minimality of $k$, each deleted $w$ therefore has exactly $k$ active private neighbors $u_i$, with $u_i$ adjacent to $z_i$ after indexing. **None of the $z_i$ is the hole of a rotating cycle in the original set.** Otherwise the two cycle centers are different from $v$ and all these $w$, by their private-neighbor counts. Both cycle centers survive the exchange and shrinking. Neither gains any private neighbor, since each removed center has a length-four path to each of them through $z_i$. Both lose their private neighbors next to $z_i$. This leaves at most the two adjacent private neighbors, impossible by minimality and the singleton exchange. The shrunk set need not be optimal here.

**Step 2.** Start again from the original set and apply I. Each of the $k-1$ deleted old centers has just one inactive private neighbor and at most $k-1$ active ones. Exactly one active neighbor would put it on a rotating cycle with hole one of $z_2,\ldots,z_k$, just excluded. Two or more contradict minimality of $k$. Choose one deleted center $d$. Its sole private neighbor $t$ is adjacent to $p_1$.

In the original set exchange only $d$ for $t$. This leaves $B_v=\{q\}$ and reduces the active count by one. Thus $k=2$, and $v$ is now on a rotating cycle with hole $z_2$ and cycle neighbors $p_2,q$. By starting I with $p_2$ instead, the **same original set** has a center $e$ with a sole private neighbor $t'$ adjacent to $p_2$. We have $e\ne d$, since a common sole private neighbor would give a four-cycle through $v$.

**Step 3.** Keep the optimal set just after replacing $d$ by $t$. The vertex $t'$ is still private to $e$, since the edge $tt'$ would close the five-cycle through $t,p_1,v,p_2,t'$. It is outside the new rotating cycle, since the only cycle neighbors of $p_2$ are $v,z_2$ and there is no chord. As $t'$ touches the cycle, Section 3 implies $e$ has gained a private neighbor. This neighbor was covered in the original set by precisely $d,e$.

Fix any one of the centers $w$ deleted by II in Step 1. In the original set its private neighbors were $s,u_1,u_2$, adjacent respectively to $q,z_1,z_2$. All three remain private after the single replacement of $d$ by $t$. An edge from $t$ to any of them would respectively close one of the following short cycles, listed without the closing edge.

$$
 (t,p_1,v,q,s),\qquad (t,p_1,z_1,u_1),\qquad
 (t,p_1,v,p_2,z_2,u_2).
$$

Thus $w$ is outside the new rotating cycle. Suppose $w$ gained no private neighbor. Rotate that cycle to select $q,z_2$. The center $w$ loses $s,u_2$. It can gain no private neighbor since the path through $u_2,z_2$ to either removed cycle center has length four. Here $u_2$ differs from the two cycle neighbors of $z_2$, which are private to the cycle centers. Its only possible remaining private neighbor $u_1$ still sees the outside hole $z_1$. This contradicts nonemptiness of $B_w$.

Hence the replacement of $d$ by $t$ made a neighbor originally covered by precisely $d,w$ private to $w$. The symmetric argument replacing $e$ by $t'$ in the original set, using the same $w$, gives a neighbor originally covered by precisely $e,w$. Together with the neighbor for $d,e$, these are three different vertices, since the covering pairs in the original set are different. They give a six-cycle through $d,e,w$, the final contradiction. $\square$

**Lemma 4.** In every optimal set, each center has at most one active private neighbor, and that neighbor meets just one hole.

**Proof.** First suppose $k=|A_v|\ge2$, minimizing $|B_v|$ over all such choices of optimal set and center. Lemma 3 gives $|B_v|\ge2$. Fix the $z_i$ and apply II separately for each $q\in B_v$. Any deleted center either has a sole private neighbor or belongs to a rotating cycle with hole among the $z_i$, by Lemma 3 and Section 3. The former case would allow a singleton exchange losing only $q$ from $E_v$, contradicting minimality of $|B_v|$.

The $k$ deleted centers therefore belong to rotating cycles. Both centers of a given cycle cannot be deleted, since their adjacent inactive private neighbors would both meet $q$, forming a triangle. By uniqueness at a hole, each $z_i$ must be the hole of such a cycle. In particular for **every** $q\in B_v$ the path from $v$ through $q$ reaches a point of the same cycle with hole $z_1$, namely the inactive private neighbor of its deleted center. But $v$ already reaches $z_1$ through $p_1$, and Section 3 allows at most two contacts in all, with unique intermediates. This contradicts $|B_v|\ge2$.

Next suppose a single active private neighbor meets two or more holes. Minimize $|B_v|$ among these cases. Section 3 shows $|B_v|\ge2$ since a rotating center's active private neighbor meets just one hole. Fix one of the holes and apply II for every $q\in B_v$. As above the deleted center cannot have a sole private neighbor. It must be on the unique rotating cycle for the fixed hole. Once again $p_1$ and all the $q$ would give at least three intermediates, impossible. $\square$

## 5. No outside contacts through a single center

We show that for every rotating cycle $C$, **each outside neighbor of the cycle has at least two neighbors in $D_0$**. By Section 3 it has at least one. It suffices to rule out $I_h\ne\varnothing$ for $h\in D_0$.

**First suppose $b_h=1$.** If there is just one contact, rotate to make it the hole. The center $h$ has two private neighbors and at least one is active. By Section 2 one must be inactive, so $h$ would be a center of a second rotating cycle at this hole by Section 3. This contradicts uniqueness.

If there are two contacts, label the cycle so $I_h=\{2,5\}$. Write $p_2,p_5$ for their intermediate vertices and $B_h^*=\{t\}$. Rotate to make 2 the hole. The pair selected on the cycle is $0,4$. The private neighbors of $h$ are $p_2,p_5,t$, of which only $p_2$ is active by Lemma 4.

Exchange II at $h$ with $t,2$ deletes one other center $e$. Its inactive private neighbor $u_e$ meets $t$. If $e$ had an active private neighbor it would be on the unique rotating cycle at 2, so $u_e$ would be on $C$, impossible as $t$ misses $C$. Thus $u_e$ is its sole private neighbor, giving $b_e=1$ and $I_e\subseteq\{0,4\}$. An empty $I_e$ is impossible. Indeed in the rotation with hole 0, the centers $h,e$ would have the adjacent sole private neighbors $t,u_e$. The one-contact case was excluded above, so $I_e=\{0,4\}$.

The symmetric argument with hole 5 gives $f\in D_0$ with $b_f=1$, $I_f=\{0,3\}$ and sole member $u_f$ of $B_f^*$ adjacent to $t$. In particular $e\ne f$.

Return to hole 0, with cycle centers 2 and 5. Now $h$ has sole private neighbor $t$. Exchange $h$ for $t$. Each of $e,f$ loses just $u_e,u_f$, respectively, by the singleton calculation in Section 2. Each has two remaining private neighbors, one next to hole 0 and the other next to 4 or 3 respectively. Both centers therefore belong to a rotating cycle at 0 in this new set. By uniqueness in the new set they are partners. We need not assume that the original cycle is still rotating after the exchange. Their inactive private neighbors must be adjacent, forming a four-cycle with the edge between 4 and 3. This excludes $b_h=1$ whenever $I_h$ is nonempty.

**Now minimize $b_h$.** Fix the cycle and minimize over all optimal sets in which it is a rotating cycle and all outside centers $h$ with a contact. Thus the outside set $D_0$ may vary. Make a contact $i\in I_h$ the hole. For any $q\in B_h^*$, apply II at $h$ with $q,i$. The intermediate for $i$ is active, so by Lemma 4 it is the only active private neighbor and $q$ is inactive. Again the deleted center $d$ must have a sole private neighbor $u$ meeting $q$, because $q$ misses $C$. It has $b_d=1$ and hence $I_d=\varnothing$.

Exchange only $d$ for $u$. This preserves the rotating cycle. Indeed $u$ misses $C$, and losing the last outside center covering a neighbor of $C$ would require a contact through $E_d^*$. The holes remain unchanged. Relative to the new outside set, $E_h^*$ loses exactly $q$. The path $h,q,u,d$ precludes a common neighbor of $h,d$, and $u$ cannot meet a second member of $E_h^*$ by the four-cycle exclusion. Thus $I_h$ stays the same while $b_h$ decreases, a contradiction. This proves the asserted double coverage.

## 6. Isolating the seven-cycles

**All centers with an active private neighbor lie on rotating cycles.** Suppose otherwise and minimize $|B_v|$ among counterexamples over all optimal sets. Let $p$ be the active neighbor and $z$ its hole, both unique by Lemma 4. No rotating cycle can have hole $z$. Indeed $p$ cannot be a vertex of that cycle, since it is private to the outside center $v$. It would be an outside neighbor of the cycle covered by just $v$, contrary to Section 5.

For $q\in B_v$, exchange II with $q,z$ must therefore delete a center $d$ with a sole private neighbor $u$ adjacent to $q$. Exchange just $d$ for $u$. The center $v$ loses exactly $q$ from $E_v$ and keeps its active neighbor. By minimality of $|B_v|$ it must now be a center of a rotating cycle. But $q$ has exactly the two covering centers $v,u$. It is outside this cycle since cycle vertices are never doubly covered. The new center $u$ cannot be the other cycle center because its only private neighbor is $d$. Hence $q$ has only one covering center outside the cycle, contradicting Section 5.

**Different rotating cycles are disjoint and have no edges between them.** A common center would determine a common hole by Lemma 4 and hence the same cycle by Section 3. The other cycle vertices are private neighbors and holes, so cannot be shared either. No cycle vertex has two covering centers, excluding edges between the cycles by Section 5. Rotating one preserves the others. Indeed all outside neighbors of the rotated cycle have at least two covering centers outside it, so moving its pair cannot give another cycle center any new private neighbor, and no cycle vertex changes coverage on the other cycles.

We use the following last exchange, related to [BK, Proposition 3.4, Step 3 and Lemma 3.5](https://arxiv.org/pdf/2612.08962v1#page=8). Suppose $U=N(x)\cap D$ has at least two elements, none with an active private neighbor. Replace $U$ by $x$. This is independent and all removed centers are covered. Two centers in $U$ have no common neighbor other than $x$, so new holes can occur only in $\bigcup_{v\in U} E_v$. No two of these vertices are adjacent, by triangle-freeness within each $E_v$ and the five-cycle through $x$ that an edge between two such sets would give. They have no neighbors among old holes. This produces an independent ve-dominating set smaller than $m$, a contradiction.

If a point of a rotating cycle has an outside neighbor $x$, make that point the hole. Among optimal sets with this cycle and this hole minimize $|N(x)\cap D|$, which is at least two by Section 5. No center adjacent to $x$ can lie on another rotating cycle, since we could rotate it away, preserving the first cycle and decreasing the count. Here $x$ is outside the other cycle and has at most one neighbor on it. Consequently none of the centers adjacent to $x$ has an active private neighbor. The last exchange gives a contradiction. Each rotating cycle is therefore a whole component.

If any hole remains outside these components, it has a neighbor $x$ because there are no isolated vertices. This $x$ must have a center neighbor since holes are independent. A single such center would have an active private neighbor and lie on a rotating cycle, which is impossible. Two or more give the last exchange again. Finally, outside the seven-cycle components, no vertex can have multiple center neighbors by that same exchange. Together with independence of $D$, this proves Theorem 2. $\square$

## 7. Efficient domination and a forced deletion

We now prove Theorem 1. Suppose to the contrary that $G$ is nonempty and well-ve-covered, has minimum degree at least three and has no cycle shorter than seven. There are no seven-cycle components, so Theorem 2 gives an efficient dominating set $D$ of size $m$. Put $C_d=N(d)$ for $d\in D$, calling this open neighborhood the block of $d$. The closed neighborhoods $\{d\}\cup C_d$ partition the graph.

Each block is independent and two different blocks have at most one edge between them, as in BK, Lemma 3.7. Indeed two such edges could be joined at either end by paths of length zero or two through the corresponding stars, giving a cycle of length at most six. Write $d\sim e$ when $C_d,C_e$ have an edge between them, and call its endpoint in $C_d$ the contact at $d$ for this adjacency.

This defines an auxiliary graph on $D$. In one of its triangles say there is a **repetition** at a center if its two contacts coincide. At most one center of a triangle can have a repetition. Following the three edges between blocks and joining distinct contacts through their centers gives a simple cycle of length $3+2j$, where $j$ centers have distinct contacts. Thus $j\ge2$.

Take three different centers $d,e,f$ and edges

$$
 ax,\ by,\qquad a,b\in C_d,\quad a\ne b,\quad x\in C_e,\quad y\in C_f .
$$

Take $z\in C_e\setminus\{x\}$ and $w\in C_f\setminus\{y\}$ under the following two conditions.

1. None of $zw,xw,zy$ is an edge.
2. If $e\sim f$, the edge between their blocks is ve-dominated by $T=\{a,b,z,w\}$.

**Lemma 5.** Under these conditions exactly one center $h\in D\setminus\{d,e,f\}$ has every vertex of $C_h$ adjacent to a member of $T$. This block has size three. Its vertices are touched separately by one of $a,b$, by $z$ and by $w$.

**Proof.** Replace $d,e,f$ by $T$. The result is independent by uniqueness of edges between blocks, the absence of $zw$ and the removal of the only center adjacent to each new vertex. A retained center covers every edge with an endpoint in its closed neighborhood. Each removed center has a selected neighbor, covering its star. The only edges left to check are between removed blocks, covered by $a,b$ and condition 2.

The edges $ax,by,ez,fw$ are private for $a,b,z,w$ respectively, meaning ve-dominated by just that selected vertex. For $ax$, no retained center touches either endpoint. Also $b$ misses $x$ by uniqueness, $z$ misses $x$ by independence within $C_e$, and $w$ misses $x$ by condition 1. The check at $by$ uses the absence of $zy$ in the same way. For $ez,fw$, each removed center in the edge has a unique selected neighbor, and the selected vertices are independent.

Call a retained center **blocked** if every vertex of its block has a neighbor in $T$. Every unblocked center $h$ has a private edge $hp$ with $p$ untouched in $C_h$. All blocked centers can be deleted simultaneously. Every edge they ve-dominate has an endpoint in one of their open blocks, even for an edge incident with the center itself. That endpoint remains covered by $T$. All surviving private edges stay private. The resulting set is therefore minimal. Before deletion its size was $m+1$, forcing exactly one deletion.

The pair $a,b$ together touches at most one vertex of $C_h$, and $z,w$ each touch at most one, by uniqueness of edges between blocks. Now $|C_h|\ge3$ forces equality and three distinct contacts. $\square$

## 8. Two replacements at once

Keep $d,e,f,a,b,x,y$ as in Section 7, and fix $w\in C_f\setminus\{y\}$. Suppose either $e\not\sim f$ or their edge is $xt$ for some $t\in C_f\setminus\{y,w\}$. Then Lemma 5 applies for every $z\in C_e\setminus\{x\}$. In the second case $a$ ve-dominates $xt$ via $x$. In both cases $w$ has no neighbor in $C_e$.

**Lemma 6.** In this situation the contact of the blocked center with $C_d$ is through $b$.

**Proof.** Suppose for some $z$ it is through $a$. Denote the blocked center by $h$ and write

$$
 C_h=\{u,v,r\},\qquad au,\ zv,\ wr\in E(G).
$$

Choose $z'\in C_e\setminus\{x,z\}$, possible by minimum degree. Apply Lemma 5 in two ways.

* Remove $d,e,f$ and insert $a,b,z',w$. Its blocked center $g_1$ is not $h$, since the only edge from $C_e$ to $C_h$ uses $z$.
* Remove $d,h,f$ and insert $a,b,v,w$, using $au,by$ in place of $ax,by$. The unique edge between $C_h,C_f$ is $rw$, so it is covered and none of $vw,uw,vy$ is an edge. Its blocked center $g_2$ is not $e$ because $w$ misses $C_e$.

Thus both blocked centers are outside $\{d,e,f,h\}$. They are distinct. Otherwise their common block would have the same two distinct contacts from $\{a,b\}$ and from $w$ in both applications. Its third vertex $p$ would have to meet both $z'$ and $v$, closing the five-cycle $p,z',e,z,v,p$.

Now make the joint replacement

$$
 (D\setminus\{d,e,f,h\})\cup\{a,b,z',w,v\}.
$$

Independence follows from the two individual checks and the absence of $z'v$, since $zv$ is the only edge between those blocks. The retained closed neighborhoods and the four removed stars are covered. The edges between the removed blocks are $ax,by,au,zv,wr$, and possibly $xt$. These are all ve-dominated, in particular $zv$ by $v$ and $xt$ by $a$.

The new set includes the new vertices of both individual replacements. Hence every vertex in $C_{g_1}\cup C_{g_2}$ still has a new neighbor selected. Delete $g_1,g_2$ simultaneously as in Lemma 5. We obtain an independent ve-dominating set of size $m-4+5-2=m-1$, impossible even without checking minimality. $\square$

## 9. Excluding all repetitions

**First, different contacts at a center lead to adjacent centers.** If $d\sim e$ and $d\sim f$ with distinct contacts $a,b$ at $d$, then $e\sim f$. Otherwise choose arbitrary $z\ne x$ and $w\ne y$ in their respective blocks. Lemma 6 forces the blocked center to be touched through $b$. Reverse the roles of $e,f$, simultaneously interchanging $a,b$, $x,y$ and $z,w$. This gives the very same set of new vertices, and now Lemma 6 forces the same blocked center to be touched through $a$. This violates uniqueness of edges between blocks.

**Second, no triangle can have a repetition.** Suppose a triangle repeats at $e$. Its other two centers $d,f$ have distinct contacts by Section 7. The three edges can thus be written $ax,by,xt$ with $x$ the repeated contact in $C_e$ and $t\in C_f\setminus\{y\}$. Fix $w\in C_f\setminus\{y,t\}$. Choose two distinct $z_1,z_2\in C_e\setminus\{x\}$. By Lemmas 5 and 6 their blocked centers $h_1,h_2$ satisfy

$$
 C_{h_i}=\{u_i,v_i,r_i\},\qquad
 bu_i,\ z_i v_i,\ wr_i\in E(G)\qquad(i=1,2).
$$

They are different since the contacts at $e$ are different. By the first assertion, $h_1\sim h_2$. The triangle $d,h_1,h_2$ repeats at $d$ through $b$, so the edge between $C_{h_1}$ and $C_{h_2}$ can use neither $u_1$ nor $u_2$. Likewise the triangle $f,h_1,h_2$ repeats at $f$ through $w$, excluding $r_1,r_2$. The only possibility is $v_1v_2$. But then $e,h_1,h_2$ repeats at both $h_1$ and $h_2$, contradicting Section 7.

**Conclusion.** Take any $d\in D$ and distinct $a,b\in C_d$. By minimum degree each has a neighbor outside $N[d]$. These neighbors $x,y$ are noncenters by efficiency, in distinct blocks $C_e,C_f$ by uniqueness between blocks. The first assertion gives $e\sim f$, and the second shows that the third edge has the form $zt$ with $z\in C_e\setminus\{x\}$ and $t\in C_f\setminus\{y\}$. Choose $w\in C_f\setminus\{y,t\}$.

Lemma 5 applies since $zt$ is covered by $z$, and uniqueness excludes $zw,xw,zy$. Its blocked center $h$ is touched from one of $a,b$ and from both $z,w$. If touched by $a$, the triangle $d,e,h$ repeats at $d$. If touched by $b$, the triangle $d,f,h$ repeats at $d$. Both alternatives are impossible. This proves Theorem 1. $\square$

## 10. Two consequences at girth seven

Let $\gamma(G)$ be the minimum size of a set dominating the vertices, and let $\rho_2(G)$ be the maximum number of vertices with pairwise disjoint closed neighborhoods. Let $c_7(G)$ count **components** isomorphic to $C_7$.

**Corollary 7.** Under the assumptions of Theorem 2 the common size of minimal independent ve-dominating sets is

$$
 m=\rho_2(G)=\gamma(G)-c_7(G).
$$

Indeed on the union of nonexceptional components the optimal set is both a packing and a dominating set. Any dominating set must meet each packed closed neighborhood, so the two bounds agree there. On $C_7$ the three numbers $m,\rho_2,\gamma$ are respectively $2,2,3$, by Section 1 and the fact that each closed neighborhood comprises three consecutive vertices. All three parameters add across components. This extends [BK, Corollary 3.6](https://arxiv.org/pdf/2612.08962v1#page=9).

**Corollary 8.** If a nonempty well-ve-covered graph has minimum degree at least two and girth at least seven, then every efficient dominating set contains a vertex of degree two.

In fact any efficient dominating set is independent and minimal for ve-domination because each center has a private neighbor. If all its centers had degree at least three, Sections 7–9 would apply verbatim. The size-three lower bound is used only for the blocks of the centers. In the last paragraph of Section 9, degree two suffices for each of $a,b$ to have a neighbor outside the closed neighborhood of $d$. This extends [BK, Lemma 3.8](https://arxiv.org/pdf/2612.08962v1#page=9).
