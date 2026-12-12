# Finite groups with $1+kp$ subgroups of order $p$ for $2\le k\le p$

*Research note XVI. AI-assisted working draft. No claim of priority or external peer review.*

## 1. The classification

Let $p$ be an odd prime and let $G$ be finite. Write $s_p(G)$ for the number of subgroups of order $p$, and $n_p(G)$ for the number of Sylow $p$-subgroups. Put

$$
L=L_p(G)=\langle x\in G\mid |x|=p\rangle .
$$

[Asboei, §4(1), p. 1348](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5) asks for a classification when the number of elements of order $p$ is $2p^2-p-1$, and more generally $(p-1)(1+kp)$ for $k\ge2$. Dividing by $p-1$ gives $s_p(G)=1+kp$. We treat the first case in full and the general question through $k=p$, under the odd-prime convention in [§2](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=2).

**Theorem 1.** Fix $2\le k\le p$ and $n=1+kp$. Then $s_p(G)=n$ if and only if $G$ contains a normal subgroup from the list below with index prime to $p$. This subgroup is necessarily $L_p(G)$, hence characteristic. In every case the $p$-part of $|G|$ is exactly $p$. Section 5 gives explicit extension data and a criterion for two sets of data to give isomorphic groups.

**Affine quotients.** If $n=r^d$ for a prime $r$, take the additive group $V$ of $\mathbb F_n$ and the subgroup $P$ of order $p$ in its multiplicative group.

* For odd $d$ the only group on this branch is $V\rtimes P$ with the multiplication action.
* For even $d$ we necessarily have $r=2$, $d=2e$, $q=2^e=p-1$, $k=p-2$. Take $L_U=W_U\rtimes P$ for **every** binary subspace $U\le\mathbb F_q$. Here $W_U$ has underlying set $\mathbb F_{q^2}\times(\mathbb F_q/U)$. Choose $\theta\in\mathbb F_{q^2}$ with $\theta+\theta^q=1$ and write $[z]=z+U$. With $\operatorname{Tr}$ the trace to $\mathbb F_q$, put

$$
(v,[z])(w,[t])=(v+w,[z+t+\operatorname{Tr}(\theta vw^q)]).
\tag{1}
$$

The group $P$ multiplies the first coordinate and fixes the second. The choice $U=\mathbb F_q$ gives $V\rtimes P$. The precise identifications are

$$
 L_U\simeq L_{U'}\quad\Longleftrightarrow\quad
 U'=aU^{2^j}\quad(a\in\mathbb F_q^\times,\ 0\le j<e),
\tag{2}
$$

where the power is applied to each element of the subspace.

**Simple quotients.** The other possibilities for $L$ are as follows.

| Condition | $k$ | $L$ |
| --- | --- | --- |
| $p\ge7$ Mersenne | $(p+3)/2$ | $\mathrm{PSL}_2(p+1)$ |
| $p>5$ Fermat | $(p-3)/2$ | $\mathrm{PSL}_2(p-1)$ |
| $p=13$ | $11$ | $\mathrm{PSL}_3(3)$ |
| $p=3$ | $3$ | $A_5$ or $\mathrm{SL}_2(5)$ |

**Two small values.** When $k=2$, put $n=2p+1$. There are groups precisely when $n$ is a prime power. In this case all of them have the form

$$
 (\mathbb F_n^+\rtimes P)\rtimes D,
 \qquad p\nmid |D|,
\tag{3}
$$

where $D$ acts through any homomorphism to the subgroup of $\Gamma\mathrm L_1(n)$ consisting of $v\mapsto \pm v^{r^j}$. On $P$ such a map acts by raising to $r^j$. Thus, for example, at $p=13$ the allowed acting group for the maps is $C_2\times C_3$ on the field of size $27$.

When $k=3$, the entire list is $A_5,\mathrm{SL}_2(5)$ at $p=3$ and three groups of orders $80,160,320$ at $p=5$, each allowing arbitrary extensions of index prime to $p$. Indeed, none of the other simple rows has $k=3$. For $p\ge5$, the even prime power $3p+1$ must be $2^{2e}$ by reduction modulo three. Then $(2^e-1)(2^e+1)=3p$ forces the factors to be $3,5$. In $\mathbb F_4$ the three dimensions of $U$ give exactly three orbits.

**Relation to previous results.** [Chinyere and Bainson, Theorems A and B and §5](https://arxiv.org/pdf/2610.35643v1#page=2) establish existence and the simple-group exclusion at $k=2$. They prove that $2p+1$ must be prime or a power of three with odd prime exponent, and obtain the normal subgroup $O_{p'}(G)P$ for odd $p$. [Gao, Lima and Shen, Theorem 3.1](https://arxiv.org/pdf/2406.15437#page=3) classify the simple cases with $n_p<p^2$. Our main input is the **reduced** Sylow-number classification of [Knapp and Schmid, Theorem A](https://doi.org/10.1515/jgth-2025-0052), which goes up to $n_p=1+p+p^2$. Their notation $s_p$ counts Sylow subgroups.

The groups $L$ on the affine branch are Schmidt groups, i.e. minimal non-nilpotent groups. The existence of a maximal such group and the description by quotients have classical precedents in Gol'fand's theorem, proved in [Ballester-Bolinches, Esteban-Romero and Robinson, Theorems 3 and 5](https://doi.org/10.1090/S0002-9939-05-07996-7). Below we pass from the order-$p$ count to the reduced Sylow problem even at $p^2+1$, determine the actual characteristic subgroup including its center, give the orbit rule (2), and recover arbitrary ambient groups up to isomorphism. No assertion about the general range $k>p$ is needed.

## 2. Passing from order $p$ to Sylow subgroups

Assume $s_p(G)=n$. By the Hall–Kulakoff congruence in [Sambale, Proposition 2.1(b)](https://arxiv.org/pdf/2611.12790v1#page=2), if $p^2$ divides $|G|$ then modulo $p^2$ the count is $1$ for cyclic Sylow subgroups and $1+p$ otherwise. Thus the sole possibility with $|G|_p>p$ in our range is $k=p$ with cyclic Sylow subgroups.

In all cases the Sylow $p$-subgroups are cyclic. The order-$p$ subgroups form a single conjugacy class $\Omega$. Each $Q\in\Omega$ fixes just itself on $\Omega$ by conjugation. Indeed, normalizing a different member would generate with it a noncyclic $p$-group. Hence the action kernel $H$ is a $p'$-group. Write $Y=G/H$. The order-$p$ subgroups correspond bijectively under this quotient. Surjectivity follows by taking a Sylow subgroup in the inverse image of each subgroup of order $p$. Two lifts of the same subgroup are conjugate by an element of $H$ by Sylow conjugacy in the inverse image, and $H$ fixes all the lifts. We may therefore work with the faithful action of $Y$.

Suppose $|G|_p>p$. A Sylow subgroup $P$ of $Y$ acts freely outside its unique point $Q$, since each nontrivial subgroup of $P$ contains $Q$. There are exactly $p^2$ other points, so $|P|=p^2$ and $P$ acts regularly there.

Put $C=C_Y(Q)$. In $C$, the quotient $N_C(P)/C_C(P)$ has order prime to $p$ and acts on $P$ fixing $Q$ pointwise. The kernel of restriction from $\operatorname{Aut}(C_{p^2})$ to $\operatorname{Aut}(C_p)$ is a $p$-group. Thus $P\le Z(N_C(P))$. Burnside's normal $p$-complement theorem gives a normal $p'$-complement in $C$. Its orbits on the other $p^2$ points have the same size by transitivity of $C$. This size divides both $p^2$ and the order of the complement, so the complement is trivial by faithfulness. Consequently $C=P$.

Every Sylow subgroup containing $Q$ centralizes it. This proves that the map from Sylow subgroups to their order-$p$ subgroups is bijective in $Y$. It is also bijective in the case $|G|_p=p$.

Now put $X=\langle P^Y\rangle$. It contains all the Sylow $p$-subgroups of $Y$, is generated by them and acts faithfully on them. Thus $X$ is $p$-reduced in the sense of Knapp and Schmid. By [their Theorem A](https://www.degruyterbrill.com/document/doi/10.1515/jgth-2025-0052/html), for odd $p$ the case $|P|=p^2$ would give $\mathrm{PSL}_2(p^2)$, whose upper unitriangular subgroup is elementary abelian of order $p^2$. This contradicts cyclicity.

We have proved $|G|_p=p$. In particular $L=L_p(G)$ has index prime to $p$. Its image in $Y$ is $X$, and

$$
 H\cap L=Z(L)=:Z,\qquad X\simeq L/Z.
$$

Indeed $H$ and each order-$p$ subgroup normalize one another and have trivial intersection, so they commute. Conversely, $Z$ fixes every member of $\Omega$.

The order-$p$ case of the same Theorem A gives exactly the simple quotients from our table, with $\mathrm{PSL}_2(4)=A_5$ at $p=3$, or a Frobenius subgroup of $\mathrm{AGL}_1(n)$ for a prime power $n=r^d$. In the latter case $X$ has order divisible by $n$ by transitivity, so it contains the full translation group $V$. Its image in the cyclic scalar group is generated by subgroups of order dividing $p$, hence has order $p$. This gives $X=V\rtimes P$.

## 3. Recovering the center

The abelianization of $L$ is generated by elements of order dividing $p$, so $Z$ maps trivially to it. In the simple cases $L$ is therefore perfect and is a quotient of the universal central extension of $X$. The multiplier is trivial for [the even-field $\mathrm{PSL}_2$ groups of field size at least eight](https://arxiv.org/pdf/2102.11177#page=42) and for [the group $\mathrm{PSL}_3(3)$](https://brauer.maths.qmul.ac.uk/Atlas/v3/lin/L33/). For [$A_5$ the multiplier has order two](https://brauer.maths.qmul.ac.uk/Atlas/v3/alt/A5/), with double cover $\mathrm{SL}_2(5)$. This proves the simple-quotient list.

Now suppose $X=V\rtimes P$. The inverse image $W$ of $V$ has order prime to $p$, and $L=W\rtimes P$ upon identifying $P$ with a Sylow lift. Moreover $W=L'$ since $L/W$ is cyclic and $W$ maps trivially to the abelianization. In particular $W'\le Z$ and

$$
 W/W'=[W/W',P].
$$

On the abelian group $W/W'$ the difference of a generator of $P$ and the identity is surjective, hence injective. It kills $Z/W'$, proving $Z=W'$. Thus $W$ has class at most two. Since $w^r\in Z$ for $w\in W$, every commutator has order dividing $r$, by $[w,u]^r=[w^r,u]$. The commutators induce a $P$-invariant surjection of $\mathbb F_r$-spaces

$$
 \bigwedge^2 V\longrightarrow Z.
\tag{4}
$$

Here $d=\operatorname{ord}_p(r)$. In fact the order divides $d$, and a proper divisor $f$ would satisfy $r^f\le\sqrt n<p+1$ while $r^f\equiv1\pmod p$. Thus multiplication by a generator $\zeta$ of $P$ is irreducible on $V$. Over a splitting field its eigenvalues are $\zeta^{r^i}$ for $0\le i<d$. Invariant alternating forms have one free coefficient for each unordered pair of reciprocal eigenvalues, by taking an eigenbasis. Scalar extension preserves the dimension of this solution space.

For odd $d$ there are no such pairs, so $Z=1$. For $d=2e$, the unique element of order two modulo $p$ gives $r^e\equiv-1\pmod p$. As $r^e<p+1$, it equals $p-1$. This forces $r=2$, $q=2^e=p-1$ and $k=p-2$. There are $e$ reciprocal pairs. The alternating map

$$
 B(v,w)=vw^q+v^qw\in\mathbb F_q
$$

is invariant since $\zeta^{q+1}=1$. It is onto already for $v=1$, by surjectivity of the field trace. Its $e$ binary coordinate forms are independent and exhaust the invariant forms. Thus (4) is $B$ followed by a linear quotient $\mathbb F_q\to\mathbb F_q/U\simeq Z$.

The square of a lift of $v$ is independent of the lift since $Z$ is elementary abelian of exponent dividing two. The resulting function on $V$ is invariant and has polarization $[B(v,w)]$. So does $v\mapsto[v^{q+1}]$. Their difference is an invariant linear map to a trivial module, hence zero since $[V,P]=V$. This determines both squares and commutators.

Formula (1) realizes precisely these data. Bilinearity of the trace term gives associativity, its diagonal gives the norm, and symmetrization gives $B$. Multiplication by $\zeta$ preserves the trace term. Conversely, choose ordered lifts of a binary basis of $V$. Every element has a unique expression as their ordered product with exponents zero or one, followed by a central element of $Z$. Squares and commutators therefore determine multiplication. This identifies $W$ with the stated model over $V$ and $Z$.

The two actions of $P$ now agree on $V$ and $Z$. Automorphisms acting trivially on both form the $2$-group $\operatorname{Hom}(V,Z)$, acting by modifying the lifts. In the inverse image of the specified cyclic group of actions on $V$ and $Z$, the two lifts of $P$ are Sylow $p$-subgroups. Sylow conjugacy identifies the semidirect products. This also gives independence from the choice of $\theta$.

For comparison with Schmidt groups, $\Phi(W)=Z$ in both affine cases since $W'=Z$ and $W/Z$ is elementary abelian. A subgroup containing $P$ meets $W$ in a subgroup whose image in $V$ is either zero or all of $V$ by irreducibility. In the second case the Frattini property forces the subgroup to be $L$. In the first it lies in $Z\times P$. All proper subgroups are therefore nilpotent, whereas $L$ is not.

## 4. Isomorphisms and outer actions

Suppose first that $L$ is affine modulo its center. In comparing two such groups for fixed $p,n$, compose with an inner automorphism to match $P$ by Sylow conjugacy. The induced map on $V=W/Z$ normalizes the multiplication group $P$. Consequently it has the form

$$
 v\longmapsto c\,\sigma(v),\qquad c\in\mathbb F_n^\times,\quad
 \sigma(v)=v^{r^j}.
\tag{5}
$$

Indeed, conjugation by this linear map normalizes the entire algebra $\mathbb F_r[\zeta]=\mathbb F_n$ and acts on it by a field automorphism. The value at $1$ supplies the scalar. The induced map on $P$ is $\zeta\mapsto\sigma(\zeta)$.

For even $d$, write $a=c^{q+1}$. A lift must send $[v^{q+1}]$ to $[a\sigma(v^{q+1})]$ in the new quotient by preservation of squares. The norm is onto, so $U'=a\sigma(U)$ is necessary. Conversely, when this equality holds use the same $\theta$ and put $\gamma=\theta+\sigma(\theta)\in\mathbb F_q$. A lift of (5) is

$$
 (v,[z]_U)\longmapsto
 \left(c\sigma(v),[a\sigma(z)+a\gamma\sigma(v^{q+1})]_{U'}\right).
\tag{6}
$$

Indeed, the two trace terms in the multiplication laws differ after transport by $a\gamma\sigma(B(v,w))$, which is exactly the polarization of the added term. This map intertwines the indicated actions of $P$. Every $a\ne0$ is a norm, so (2) follows.

Let $A=\operatorname{Aut}(L)$ and $B_0=N_A(P)$. The action of $B_0$ on $V$ is faithful. An automorphism trivial on $V$ fixes $P$ pointwise by faithfulness of the multiplication action and fixes $Z$ by (4). Its remaining discrepancy on $W$ is a $P$-invariant homomorphism $V\to Z$, necessarily zero. Thus $B_0$ consists of all maps (5) for odd $d$ and exactly those preserving $U$ by the norm rule for even $d$. Also

$$
 A=\operatorname{Inn}(L)B_0,\qquad
 B_0\cap\operatorname{Inn}(L)=\operatorname{Inn}_L(P),
$$

where the right side means the inner automorphisms induced by elements of $P$. This follows by Sylow conjugacy and $N_L(P)=Z\times P$, the latter obtained first modulo $Z$ from the fixed-point-free action on $V$.

In the affine cases $k<p$, since $p^2+1\equiv2\pmod4$ cannot be a prime power. In $\mathbb F_n^\times$ of order $kp$, the order-$k$ subgroup is a complement to $P$. The maps (5) in $B_0$ satisfying $c^k=1$ form a subgroup $K$, and every map in $B_0$ becomes one of these after multiplication by a unique element of $P$. We obtain

$$
 A=\operatorname{Inn}(L)\rtimes K .
\tag{7}
$$

For the simple-quotient list (7) holds as well. For the even-field groups $\mathrm{PSL}_2(2^b)$ take the field automorphisms, by the [standard description of $\operatorname{Aut}(\mathrm{PSL}_2)$](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf#page=43). For $\mathrm{PSL}_3(3)$ take inverse transpose, which interchanges point and hyperplane stabilizers and accounts for the [outer group of order two](https://brauer.maths.qmul.ac.uk/Atlas/v3/lin/L33/). For $A_5$ take a transposition in $S_5$. For $\mathrm{SL}_2(5)$, automorphisms inject into $\operatorname{Aut}(A_5)$ since an automorphism inducing the identity modulo the center differs from the identity by a homomorphism from a perfect group to its center. Conjugation by the matrix with rows $(0,2)$ and $(1,0)$ supplies an outer involution since its square is scalar and its determinant is nonsquare modulo five.

## 5. All ambient groups, up to isomorphism

Fix one representative $L$ from Section 1 and $K$ as in (7). Each listed $L$ is generated by its subgroups of order $p$ and has exactly $n$ of them. In the affine cases $N_L(P)=Z\times P$ gives the count. The normal closure of $P$ maps onto $V\rtimes P$ because $[V,P]=V$, and contains $Z=W'$ since it surjects modulo the center. For the simple groups the indices of the Sylow normalizers are

$$
 \frac{(p+1)(p+2)}2,\quad \frac{(p-1)(p-2)}2,\quad
 \frac{5616}{39}=144,\quad \frac{60}{6}=10
$$

in table order. For the first row the split torus fixes two projective points and its normalizer is the setwise stabilizer of this pair, of order $2p$. For the second row use multiplication on $\mathbb F_{(p-1)^2}$ as a two-dimensional space. The order-$p$ group generates the field algebra, so its linear normalizer is the semilinear group in dimension one over the larger field, as in (5). Modulo scalars its order is $2p$. The same argument for the order-$13$ subgroup acting on $\mathbb F_{27}$ gives normalizer order $26\cdot3/2=39$ in $\mathrm{PSL}_3(3)=\mathrm{PGL}_3(3)$. In both calculations the preimage of the projective subgroup is the product of the order-$p$ group and the scalars, so projective normalizers lift to linear normalizers. The last index counts the subgroups generated by three-cycles in $A_5$.

For the double cover of $A_5$ the inverse image of each order-three subgroup has a unique subgroup of order three. Their normal closure surjects modulo the center and hence equals the perfect group. Any extension of these groups by a $p'$-group has the same order-$p$ subgroups, proving the converse of Theorem 1.

For a direct construction, take the following data.

* A finite $p'$-group $T$ and an embedding $\iota:Z\hookrightarrow T$.
* A homomorphism $\rho:T\to K$ trivial on $\iota(Z)$, with
  $t\iota(z)t^{-1}=\iota(\rho(t)(z))$ for $t\in T$, $z\in Z$.

Set

$$
 G(T,\iota,\rho)=(L\rtimes_\rho T)/
 \{(z,\iota(z)^{-1})\mid z\in Z\}.
\tag{8}
$$

The two conditions make the displayed diagonal subgroup normal. Both factors embed, their intersection is the identified $Z$, and the quotient by $L$ is $T/\iota(Z)$. In this construction $T$ is exactly the inverse image of $K$ under conjugation on $L$, since $T$ acts through $K$, $\operatorname{Inn}(L)\cap K=1$ and $Z\le T$.

Conversely, given $G$, identify its characteristic subgroup with $L$ and let $\alpha:G\to A$ be conjugation on it. Then $T=\alpha^{-1}(K)$ satisfies $G=LT$ and $T\cap L=Z$ by (7). In particular $T$ has order prime to $p$. Inclusion of $Z$ and restriction of $\alpha$ give exactly (8), via the multiplication map. When $Z=1$ the result is simply $L\rtimes_\rho T$. Applying (5) with $k=2$ proves (3).

For fixed $L,K$, two data sets give isomorphic groups precisely when there exist $\beta\in K$ and an isomorphism $\psi:T\to T'$ such that

$$
 \psi\iota=\iota'\beta|_Z,\qquad
 \rho'(\psi(t))=\beta\rho(t)\beta^{-1}\quad(t\in T).
\tag{9}
$$

For necessity an isomorphism carries $L$ to $L$. After an inner automorphism from the target $L$, its restriction is some $\beta\in K$ by (7). It then maps the full inverse image of $K$ onto the corresponding inverse image, giving $\psi$ and (9). Conversely, the pair $(\beta,\psi)$ gives an isomorphism of the semidirect products carrying one diagonal to the other. Different representatives $L$ cannot coincide inside isomorphic groups since $L$ is characteristic and defined by element orders.

## 6. Almost simple groups

For the related [question in §4(3)](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5), let $G$ be almost simple with socle $S$. For $2\le k\le p$, the answer consists of exactly the centerless simple rows of the table with

$$
 S\le G\le\operatorname{Aut}(S).
$$

Indeed every nontrivial normal subgroup of $G$ contains $S$ and has trivial center, since $C_G(S)=1$. Hence $L$ must be simple and equal to $S$. Conversely the outer groups just described have order prime to $p$ in these rows.

For completeness the smaller positive counts also follow. A unique order-$p$ subgroup is impossible. For $s_p(G)=p+1$, noncyclic Sylow subgroups would already contain at least $p+1$ such subgroups each by Hall–Kulakoff, so $L$ would be a normal $p$-group. Cyclic Sylow subgroups must have order $p$ by the same congruence. The reduction in Section 2 applies and $Z(L)=1$. Knapp and Schmid's $k=1$ case leaves only $S=\mathrm{PSL}_2(p)$ for $p\ge5$, since the alternatives are solvable. Both $\mathrm{PSL}_2(p)$ and $\mathrm{PGL}_2(p)$ work, by the action on the projective line and the index two extension.
