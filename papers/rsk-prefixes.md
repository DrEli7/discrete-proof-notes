# Integer spectra of two-row RSK and nonreal eigenvalues from equal prefix sums

*Research note XX. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Which margin pairs force a non-integer eigenvalue?

Consider the linear RSK operator of [Stelzer and Yong, *Selecta Mathematica* **32**, 88 (2026)](https://link.springer.com/article/10.1007/s00029-026-01191-5), abbreviated SY. Write $T_{\sigma,\pi}$ for its block on tables with ordered positive row margins $\sigma$ and column margins $\pi$, both of total $d$. These are compositions. We never sort their parts.

SY call the pair **reduced** if $\max_i\sigma_i+\max_j\pi_j\le d$. After transposition if necessary, a reduced pair is **triangular** if it has two rows and $\sigma_1=\pi_1$. [SY, Conjecture 5.8](https://arxiv.org/pdf/2410.23009#page=25) predicts a non-integer eigenvalue for every nonzero reduced pair outside the triangular family. Conjecture 5.5 asks for a nonreal eigenvalue whenever both lengths are at least three.

**Theorem 1 (two rows).** Let $\sigma=(a,b)$ and $\pi=(p,q,\ldots)$ with at least three parts. The spectrum of $T_{\sigma,\pi}$ consists entirely of integers if and only if $a\le p$. In that case all eigenvalues belong to $\{1,-1\}$. If $a>\max(p,q)$ there is a nonreal eigenvalue.

This settles the entire two-row case of Conjecture 5.8, including its transpose. Indeed, for two rows reduction says $\pi_j\le\min(a,b)$ for every $j$, so $a\le p$ means $a=p$. With exactly two rows and two columns a positive reduced pair has all four margins equal.

The distinction between non-integer and nonreal matters. For each $k\ge2$ the reduced pair

$$
 ((k,k),(k-1,k,1))
$$

has **only real** eigenvalues, including $-1/(2\cos(\pi/(2k+1)))$ strictly between $-1$ and $0$.

**Theorem 2 (longer margins).** Suppose both lengths are at least three. Set $a=\sigma_1$, $b=\sigma_2$, $p=\pi_1$, $q=\pi_2$ and, by transposing if necessary, assume $a+b\ge p+q$.

* If $a+b=p+q$, there is a nonreal eigenvalue.
* If $a+b>p+q$ and $a>p$, there is a non-integer eigenvalue. It can be taken nonreal when $a>q$ also.

No reduction assumption is needed. This gives partial results on both conjectures. In particular, the equal-sum assertion allows arbitrarily different first parts and completely unrestricted tails. We leave open here the general case $a+b>p+q$ with $a\le p$, and the nonreal assertion for $p<a\le q$ in that unequal-sum regime.

The proof uses invariant subspaces from truncating both margins, followed by small quotients. A polynomial model yields a conjugate pair for one quotient and an explicit real spectrum for another. In the equal-sum case with unequal first parts we compute a **negative trace of an inverse square** without finding individual eigenvalues.

## 2. Truncations and changes of margins

We recall the convention of [SY, Sections 1–2](https://link.springer.com/article/10.1007/s00029-026-01191-5). For every nonnegative integer table $M$ of the prescribed margins, take the monomial $z^M=\prod z_{ij}^{M_{ij}}$ as a basis vector. Read the pairs $(i,j)$ in order of increasing $j$, breaking ties by increasing $i$, with multiplicity $M_{ij}$. Insert $i$ into the first row of $P$, bumping the first strictly larger letter into the next row, recursively. If none is larger, append a cell and record $j$ in its position in $Q$. The image of $z^M$ is the product of the minors of $Z=(z_{ij})$ indexed by corresponding columns of $P,Q$, using the entries of $P$ as row indices. All terms have the prescribed margins. We work over $\mathbb C$ except when discussing integral bases.

For $1\le L\le d$, write $\sigma|_L$ for the multiplicities in the first $L$ letters of the sorted list $1^{\sigma_1}2^{\sigma_2}\cdots$, dropping unused labels. Define $\pi|_L$ similarly.

SY, Remark 3.15 discusses commuting injections. The following one needs only appending letters.

**Prefix lemma.** $T_{\sigma|_L,\pi|_L}$ is isomorphic to the restriction of $T_{\sigma,\pi}$ to an invariant subspace. The embedding is a monomial injection over $\mathbb Z$.

**Proof.** Pair the unused row and column lists in their given weakly increasing orders. Multiply each old monomial by the fixed monomial for these pairs. All added pairs are read last, including when the cut splits a column label, since every new row label is at least every old row label. Every insertion now appends to the first row. The resulting height-one columns multiply the output by exactly the same monomial. $\square$

Consequently any eigenvalue of a prefix block, or of a quotient of such a block by an invariant subspace, occurs in the original block. We will in particular use the prefix of length $d-1$. Its image is the span of the monomials divisible by the bottom-right variable.

We use two more facts from SY. Transposition exchanges the two margins without changing the spectrum (Lemma 3.1). If the current row and column parts obey $\sigma_i+\pi_j>d$, one can decrease both by one without changing the spectrum (Proposition 3.17(I), or Theorem 1.5 applied in reverse). Indeed the decreased sum is at least the decreased total. We call this operation a reduction step.

## 3. A cyclic permutation in an integral basis

A useful family has $\sigma=(d-r,r)$, $r\ge1$, with $n\ge2$ column parts all at least $r$. For $r=1$ and all column parts one, this is the voting case of SY, Proposition 4.3 and Lemma 5.2. For $r=2$ and $\pi=(2,\ldots,2)$, [Bohao Zhang, Theorem 1.1 and Propositions 2.3 and 3.1](https://ayong.web.illinois.edu/ICLUE2026-Bohao-Zhang-report.pdf) already gives the symmetric-square description and complex spectrum. See also the [archived report](https://zenodo.org/records/23655610). We use the basis change from Zhang’s Lemma 2.2, up to cyclic indexing and a common sign, and derive the integral rotation description for all $r$ and all these column margins.

**Proposition 3.** In this family the operator is integrally similar to cyclic rotation on weak compositions of $r$ into $n$ parts.

**Proof.** Set $z_{1j}=1$, $z_{2j}=u_j$. The second row $m=(m_1,\ldots,m_n)$ determines the table, and every weak composition is feasible. This identifies the monomial lattice with homogeneous polynomials of degree $r$ over $\mathbb Z$.

Set $m_0=0$. At column $j$ the $\pi_j-m_j\ge m_{j-1}$ ones displace all $m_{j-1}$ twos from the top row. The next $m_j$ twos append. Thus the second row of $Q$ contains $m_{j-1}$ copies of $j$. Its first row begins with $\pi_1\ge r$ ones and ends in $\pi_n-m_{n-1}\ge m_n$ copies of $n$. There are $r-m_n$ double columns, and the final $m_n$ top-row twos in $P$ are singletons. Hence

$$
 T u^m=u_n^{m_n}\prod_{j<n}(u_{j+1}-u_1)^{m_j}.
$$

Writing $x_i=u_{n+1-i}$ gives the substitution $x_1\mapsto x_1$, $x_i\mapsto x_{i-1}-x_n$ for $i\ge2$. The integral change of variables

$$
 y_1=-x_n,\qquad y_i=x_i-x_{i-1}\quad(2\le i\le n)
$$

has integral inverse by back substitution. It converts the substitution into $y_i\mapsto y_{i-1}$ cyclically. Taking degree-$r$ monomials gives the required basis. $\square$

In particular the orbit of $y_1^r$ has length $n$. All $n$th roots of unity occur. More precisely, for $e\mid n$ put

$$
 F_e=\begin{cases}
 \binom{re/n+e-1}{e-1} & n/e\mid r,\\
 0 & n/e\nmid r .
 \end{cases}
 \qquad
 a_e=\frac1e\sum_{f\mid e}\mu(e/f)F_f.
$$

A composition fixed by rotation through $e$ places repeats a block of length $e$ exactly $n/e$ times. Thus $F_e$ counts fixed points, and Möbius inversion gives $a_e$ orbits of length $e$. The characteristic polynomial is $\prod_{e\mid n}(t^e-1)^{a_e}$. The integral basis also works in positive characteristic $\ell$. Each orbit of length $e=\ell^h m$ with $\ell\nmid m$ gives the cyclic module with polynomial $(t^m-1)^{\ell^h}$, hence one Jordan block of size $\ell^h$ per $m$th root of unity over the algebraic closure.

## 4. Two quotients with three column labels

Let $\pi=(p,q,1)$ and let the second row sum be $k$, so the first is $p+q+1-k$. Quotient out the invariant subspace where the entry in position $(2,3)$ is one. In the quotient, the second row is $(i,k-i,0)$. Set

$$
 Z=\begin{pmatrix}1&1&1\\ x&1&0\end{pmatrix}.
$$

This identifies each surviving monomial uniquely with $x^i$. Let $S$ denote the induced operator.

### 4.1. A nonreal pair when $k\le\min(p,q)$

The quotient basis runs from $i=0$ to $k$. The $q-k+i$ ones from the second column displace all $i$ twos. If $i<k$, the last letter 1 displaces another 2. The first row of $Q$ has $p\ge i+1$ initial ones, so the first $i$ double columns give $1-x$ each and the last gives $-x$. The remaining $k-i-1$ top-row twos in $P$ are matched with twos in $Q$ since $q-i\ge k-i-1$. If $i=k$, the last insertion appends. Therefore

$$
 Sx^i=-x(1-x)^i\quad(i<k),\qquad Sx^k=(1-x)^k .
 \tag{1}
$$

**Lemma 4.** For $k\ge1$ the operator (1) has simple spectrum with exactly one conjugate pair of nonreal eigenvalues.

**Proof.** For $k=1,2$ the characteristic polynomials are $t^2+t+1$ and $t^3+t+1$. The latter is strictly increasing on the real line and has no multiple root. Take $k\ge3$. Consider

$$
 H(t)=1+2t^2-(2+t^2)t^{2k+1}.
$$

The roots are closed under inversion since $t^{2k+3}H(1/t)=-H(t)$. On the unit circle $t=e^{i\theta}$ the root condition becomes

$$
 e^{i(2k+1)\theta}=
 \frac{3\cos\theta+i\sin\theta}{3\cos\theta-i\sin\theta}.
$$

The continuous argument on the right starting at zero increases by $4\pi$ in one turn, since the numerator traverses an ellipse once counterclockwise. Its derivative is $6/(9\cos^2\theta+\sin^2\theta)\le6$. The argument on the left increases at rate $2k+1>6$. Their difference has positive derivative and increases by $2\pi(2k-1)$ over one turn. Thus there are exactly $2k-1$ simple unit-circle roots, one of which is 1. Neither $i$ nor $-i$ is a root.

There are no other real roots. Indeed $H(t)>0$ for $t\le0$, and for $0<t<1$ we have

$$
 H(t)>1+2t^2-(2+t^2)t=(1-t)(1-t+t^2)>0 .
$$

Inversion handles $t>1$. The four remaining roots must form a single orbit under inversion and conjugation, as each nonreal root off the circle has four distinct images including itself.

Omit the root 1. For each remaining reciprocal pair set

$$
 \lambda=\frac{t}{1+t^2},\qquad z=\frac{t^2}{1+t^2}.
$$

Then $z,1-z$ are distinct roots of $\lambda^2-x(1-x)$. The equation $H(t)=0$ says

$$
 \lambda(1+z)(1-z)^k=(2-z)z^{k+1}.
$$

The same identity with $z$ replaced by $1-z$ follows from $H(1/t)=0$. Hence

$$
 f(x)=\frac{\lambda(1+x)(1-x)^k-(2-x)x^{k+1}}{\lambda^2-x(1-x)}
$$

is a monic polynomial of degree $k$. Substitution gives

$$
 Sf=-x f(1-x)+(1+x)(1-x)^k=\lambda f,
$$

where the first equality uses (1) and monicity. Two parameters give the same $\lambda$ precisely when they are equal or reciprocal. We obtain $k-1$ distinct real eigenvalues from the unit circle and two more from the four remaining roots. The latter are nonreal since $\Im\lambda=(1-|t|^2)\Im t/|1+t^2|^2$. These account for the full dimension. $\square$

### 4.2. A real spectrum when $(p,q)=(k-1,k)$

Now take $k\ge2$. Only $0\le i<k$ occur. For $i<k-1$ the calculation in (1) still applies. At $i=k-1$ the last double column of $Q$ has labels $(2,3)$ instead of $(1,3)$, giving $-1$ in place of $-x$. Thus

$$
 Sf=-xf(1-x)-([x^{k-1}]f)(1-x)^k .
 \tag{2}
$$

For $t^{2k+1}=1$, $t\ne1$, set $\lambda=t/(1+t^2)$ as before. Then

$$
 f(x)=\frac{x^{k+1}-\lambda(1-x)^k}{\lambda^2-x(1-x)}
$$

is monic of degree $k-1$. Indeed the numerator vanishes at $z=t^2/(1+t^2)$ by $t^{2k+1}=1$ and at $1-z$ by inversion. Substituting in (2) yields $Sf=\lambda f$. Pairing reciprocal parameters gives $k$ distinct real eigenvalues

$$
 \frac{1}{2\cos(2\pi j/(2k+1))},\qquad 1\le j\le k .
$$

At $j=k$ this is strictly between $-1$ and $0$. The subspace we divided out has margins $(k,k-1),(k-1,k)$ by the prefix lemma. One reduction step at $(1,2)$ gives four equal margins $k-1$, with eigenvalues in $\{1,-1\}$ by SY, Proposition 5.6. This proves the assertion about the full block in the example following Theorem 1.

## 5. The two-row criterion and the unequal-sum case

**Proof of Theorem 1.** First suppose $a\le p$. Reduce at $(2,1)$ exactly $p-a$ times. At each step the second row sum plus the first column sum exceeds the total by the current difference of the first column and first row sums. The resulting margins are $(a,c)$ and $(a,\pi_2,\ldots,\pi_n)$, where $c=\sum_{j\ge2}\pi_j$.

If $a>c$, reduce at $(1,1)$ to make both first parts $c$. If $a\le c$, reduce each column $j\ge2$ with $\pi_j>a$ down to $a$ using row 2. The current excess for such a step is $\pi_j-a$. The remaining tail sum is at least $a$, since a shortened column alone contributes $a$ or else the sum stayed $c$. In both cases the resulting pair is reduced with equal first parts, and [SY, Proposition 5.6](https://arxiv.org/pdf/2410.23009#page=25) applies.

Now let $a>p$. If $a\ge p+q$, take the prefix of length $a+1$. It has second row sum 1 and at least three columns. Proposition 3 gives a nonreal root of unity.

If $p<a<p+q$, take the prefix of length $p+q+1$, with second row sum $k=p+q+1-a$. There are two cases.

* If $a>q$, then $k\le\min(p,q)$, so Lemma 4 applies.
* If $a\le q$, reduce at $(2,2)$ exactly $q-a$ times, giving $(a,p+1),(p,a,1)$. Next reduce at $(1,2)$ exactly $a-p-1$ times. The initial excesses in these two stages are $q-a$ and $a-p-1$, respectively, and each drops by one per step. We obtain $(p+1,p+1),(p,p+1,1)$, so Section 4.2 gives a non-integer eigenvalue.

This includes $a=q$ in the second case, where $k=p+1$ and Lemma 4 would be inapplicable. $\square$

**Proof of Theorem 2 for unequal sums.** Let $a+b>p+q$ and $a>p$. The prefix of length $\max(a,p+q)+1$ has two positive row parts, the first equal to $a$, and at least three positive column parts beginning with $p,q$. Apply Theorem 1 and the prefix lemma. $\square$

## 6. Equal sums and equal first parts

For the rest of Theorem 2 suppose $a+b=p+q$. Truncate at this common sum plus one to get $(a,b,1),(p,q,1)$. Quotient out the invariant subspace spanned by monomials divisible by $z_{33}$ and specialize to

$$
 Z=\begin{pmatrix}
 1&1&u\\ x&1&v\\ w&h&0
 \end{pmatrix},
 \qquad A=uw,\quad B=uh,\quad C=vw,\quad D=vh.
$$

A surviving monomial is determined by the position of the 1 in each of the last row and last column, together with the exponent of $x$. The other three entries are forced by the margins, so the specialized monomials are a basis of the quotient. Continue to write $S$ for the quotient operator.

If $a=p$ and $b=q$, the four monomials $A,xB,C,D$ exist for all $p,q\ge1$ and satisfy

$$
 SA=-A+xB+C-D,\qquad S(xB)=D-xB,\qquad SC=D-C,\qquad SD=-A .
$$

Indeed for $A$ the inserted word is $1^{p-1}3\,2^q\,1$. The first 2 bumps 3, then the final 1 bumps 2 and this 2 bumps 3. The resulting triple column gives $\det Z$. For $xB$ the word is $1^{p-1}2\,2^{q-1}3\,1$, so the last 1 bumps 2, leaving the singleton $h$ and giving $h(v-xu)$. For $C$ the word is $1^{p-1}3\,1\,2^{q-1}2$, with image $v(h-w)$. For $D$ it is $1^p\,2^{q-1}3\,2$, with image $-uw$.

On the invariant span of $A,xB+C,D$ the characteristic polynomial is

$$
 t^3+2t^2+1 .
$$

Both critical values are positive, so two roots are nonreal.

## 7. Equal sums and unequal first parts

Transpose if needed so $a>p$. In the truncated block of Section 6 the excess at $(1,2)$ is $a-p-1$. Reducing there until the excess is zero leaves

$$
 \sigma=(p+1,b,1),\qquad \pi=(p,b+1,1).
$$

Use the same quotient and variables as in Section 6 for these new margins. Put $s=\min(p,b)\ge1$. We will prove

$$
 \operatorname{tr}(S^{-2})=-3s-\mathbf 1_{\{p<b\}}.
 \tag{3}
$$

### 7.1. Four types of input

The basis consists of $Ex^i$ for $E=A,B,C,D$ and $i$ from zero to the respective maxima

$$
 \min(p-1,b),\qquad s,\qquad s-1,\qquad \min(p,b-1).
$$

For clarity, the three columns, with entries giving multiplicities of the row letters $1,2,3$, are as follows.

| Type | First column | Second column | Last letter |
| --- | --- | --- | --- |
| $A$ | $(p-i-1,i,1)$ | $(i+1,b-i,0)$ | $1$ |
| $B$ | $(p-i,i,0)$ | $(i,b-i,1)$ | $1$ |
| $C$ | $(p-i-1,i,1)$ | $(i+2,b-i-1,0)$ | $2$ |
| $D$ | $(p-i,i,0)$ | $(i+1,b-i-1,1)$ | $2$ |

For $0\le i<s$ inserting the second column bumps all $i$ twos before any 3. In types $A,C$ it also bumps the 3. In type $A$ the final 1 then bumps a 2 which bumps 3, producing a triple column. In type $B$ the final 1 bumps a 2 and leaves a singleton $h$. Type $C$ ends by appending 2, and in type $D$ the last 2 bumps 3. After taking out $i$ factors $1-x$, the resulting special factors are $\det Z$, $h(v-xu)$, $v(h-w)$ and $-uw$, respectively. Thus

$$
 \big(S(Ax^i),S(Bx^i),S(Cx^i),S(Dx^i)\big)
 =(1-x)^i\big(-A+xB+C-D,\ D-xB,\ D-C,\ -A\big).
 \tag{4}
$$

At $i=s$ the table lists **all** available inputs. The entries refer to $S(Ex^s)/(1-x)^s$.

| Condition | $A$ | $B$ | $D$ |
| --- | --- | --- | --- |
| $p=b$ | absent | $-B$ | absent |
| $p<b$ | absent | $D-B$ | $-B$ |
| $p>b$ | $B-A$ | $-A$ | absent |

For $p=b$ the final 1 bumps 3, and the last double column uses row labels $(1,3)$ and column labels $(2,3)$, giving $-uh$. For $p<b$ the last double column still has column labels $(2,3)$. In type $B$ the final 1 bumps 2, leaving $h(v-u)$ after the other factors are removed. In type $D$ the final 2 bumps 3 and gives $-uh$. For $p>b$, type $A$ has no top-row 2 left to bump, so the last 1 appends and gives $u(h-w)$. In type $B$ the final 1 bumps 3 and there are enough initial ones in $Q$ to give $-uw$.

### 7.2. Inverting the quotient

Let $V_j$ denote polynomials of degree at most $j$. Set $Jg(x)=g(1-x)$, and let $g_{<}$ retain degrees strictly less than $s$. On $V_s$ use

$$
 Pg=g(0)x^s,\quad Rg=(Jg)_{<},\quad Lg=Jg-Rg,\quad
 Ug=\frac{g(1-x)-g(0)x^s}{1-x}.
$$

The numerator defining $U$ vanishes at 1, so $U$ has image in $V_{s-1}$. We use the natural inclusions between polynomial spaces. In $A,B,C,D$ order the inverse is

$$
\begin{aligned}
p=b:\quad S^{-1}&=
\begin{pmatrix}
0&U&J&J\\
0&-P&J&J\\
0&U&0&J\\
-J&-U&-J&-J
\end{pmatrix},\\[4pt]
p<b:\quad S^{-1}&=
\begin{pmatrix}
0&U&J&R\\
0&0&J&J\\
0&U&0&R\\
-J&-U-P&-J&-J
\end{pmatrix},\\[4pt]
p>b:\quad S^{-1}&=
\begin{pmatrix}
0&U+P&J&J\\
-L&-P&J&J\\
0&U&0&J\\
-R&-U&-J&-J
\end{pmatrix}.
\end{aligned}
\tag{5}
$$

Here is a derivation. Write the input coefficients as $(F,G,H,K)+x^s(f,g,0,k)$ with $F,G,H,K$ in $V_{s-1}$ and nonexistent top coefficients set to zero. Write the output as $(\alpha,\beta,\gamma,\delta)$. By (4) the part from the lower degrees is

$$
 (-J(F+K),\ xJ(F-G),\ J(F-H),\ J(-F+G+H)).
$$

The additional term is $(1-x)^s$ times the following vector, in the three cases in (5) respectively,

$$
 (0,-g,0,0),\qquad(0,-g-k,0,g),\qquad(-f-g,f,0,0).
$$

Thus $G=R(\delta+\gamma)$, $F=G+U\beta$, $H=F-J\gamma$ and $K=-R\alpha-F$. In the first case $g=-\beta(0)$. In the second, $gx^s=L\delta$ and $k=-\beta(0)-g$. In the third, $f=\beta(0)$ and $gx^s=-L\alpha-fx^s$. These formulas give (5).

### 7.3. Taking the trace

For a block matrix $M=S^{-1}$, each unordered pair of distinct indices $E,F$ contributes $2\operatorname{tr}(M_{EF}M_{FE})$ to $\operatorname{tr}(M^2)$ by cyclicity, even for rectangular blocks.

* The diagonal blocks contribute only $s+\mathbf 1_{\{p<b\}}$ from $D$, since $J^2=I$ and $P^2=0$ for $s\ge1$.
* The pairs $AD$ and $CD$ each give $-2s$. When a truncation is present, take the trace on the smaller space and use $RJ=I$ on $V_{s-1}$.
* The pair $AB$ occurs only for $p>b$. The product $(U+P)L$ has zero trace because $L$ has image in the line spanned by $x^s$ and $(U+P)x^s$ has degree less than $s$. The pair $AC$ gives zero.
* For $BC$ and $BD$ take the traces on the $B$ space $V_s$. The terms $JU$ and $-JU$ cancel since $U$ lands in $V_{s-1}$. When $p<b$ one additional term contributes $-2\operatorname{tr}(JP)=-2$, as $JP$ sends $g$ to $g(0)(1-x)^s$.

Their sum is (3). If all eigenvalues of $S$ were real, the trace of its inverse square would be a sum of positive real numbers with algebraic multiplicities. Hence there is a nonreal eigenvalue, which passes to the original block by Section 2. This finishes Theorem 2. $\square$
