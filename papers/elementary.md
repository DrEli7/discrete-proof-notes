# Elementary positivity under coefficientwise multiplication in three variables

*Research note XV. AI-assisted working draft. No claim of priority or external peer review.*

## 1. Results and scope

Let $\Lambda$ be the ring of symmetric functions over the integers. For independent alphabets $X_1,\dots,X_k$, define the ring homomorphism

$$
\Phi_k(e_j)=\prod_{a=1}^k e_j(X_a)
$$

on the elementary generators. Set $e_0=1$ and $e_j=0$ for $j<0$. A series symmetric separately in the alphabets is **monomial-positive** if all its ordinary monomial coefficients are nonnegative, or equivalently if it has nonnegative coefficients in the product monomial symmetric basis.

[Stanley, MathOverflow 475478](https://mathoverflow.net/questions/475478/an-m-positivity-conjecture-related-to-bivariate-jacobi-trudi-matrices) asks whether $\Phi_2(m_\lambda)$ is monomial-positive for every partition. His conjecture strengthens Sokal's positivity question for the minors of the Toeplitz matrix of $e_j(X_1)e_j(X_2)$. See Angarone, Kim, Oh and Soskin (AKOS), [Conjecture 1.1](https://arxiv.org/pdf/2511.08969v1#page=2) and [Conjecture 5.2](https://arxiv.org/pdf/2511.08969v1#page=27).

**Theorem 1.** For arbitrary $k\ge1$ and every partition $\lambda$ with largest part at most three, $\Phi_k(m_\lambda)$ is monomial-positive. The number of parts is unrestricted.

**Corollary 2.** Every minor of size at most three of the lower triangular Toeplitz matrix

$$
\left[\prod_{a=1}^k e_{i-j}(X_a)\right]_{i,j\ge0}
$$

is monomial-positive, for any number of factors and arbitrary row and column sets.

This covers the full third order of Sokal's problem, including a $3\times2$ block in the indexing shape in the convention of [AKOS Remark 2.1](https://arxiv.org/pdf/2511.08969v1#page=4). For diagrams avoiding such blocks [AKOS Theorem 1.3](https://arxiv.org/pdf/2511.08969v1#page=2) obtains the stronger conclusion of Schur positivity for Temperley–Lieb immanants, even with different shapes. Corollary 2 uses the same indices in all factors. We leave nonzero factorial weights and the general Stanley conjecture in larger width open. An [earlier preprint of Kim and Oh](https://arxiv.org/abs/2504.12583v2) claiming a general result was withdrawn.

**Theorem 5 (§7).** For three-by-three matrices the distinction between common and different shapes is essential. The four nonidentity Temperley–Lieb immanants and all nonsign ordinary and monomial immanants are Schur-positive for products of dual Jacobi–Trudi matrices even when the shapes differ. The determinant can have negative monomial coefficients for two different shapes, already on squarefree monomials. This disproves [AKOS Conjecture 1.2](https://arxiv.org/pdf/2511.08969v1#page=2) and both parts of [Conjecture 5.3](https://arxiv.org/pdf/2511.08969v1#page=27) as written with independently chosen shapes. It leaves the common-shape conjecture intact.

## 2. An equivalent multiplication problem

Write $Z=(z_1,\ldots,z_n)$ and $E_j=e_j(Z)$. For polynomials in these variables use the coefficientwise product

$$
F\odot G=\sum_{\nu}[Z^\nu]F\, [Z^\nu]G\, Z^\nu .
$$

A symmetric polynomial is **elementary-positive** if it has nonnegative coefficients as a polynomial in $E_1,\ldots,E_n$. These generators are algebraically independent.

For a list $\alpha$ of positive integers set $E_\alpha=\prod_i E_{\alpha_i}$. We claim that for prescribed monomials in the independent alphabets with exponent lists $\alpha^{(1)},\ldots,\alpha^{(k)}$,

$$
E_{\alpha^{(1)}}\odot\cdots\odot E_{\alpha^{(k)}}
=
\sum_{\lambda_1\le n} E_\lambda
\left[\prod_{a=1}^k X_a^{\alpha^{(a)}}\right]\Phi_k(m_\lambda). \tag{1}
$$

The sum includes the empty partition, with the natural convention. Indeed expand

$$
\prod_{i=1}^n\prod_j(1+z_i x_j)
=\sum_{\lambda_1\le n} E_\lambda m_\lambda(X)
$$

by collecting powers of the $x_j$. Apply $\Phi_k$ coefficient by coefficient in $Z$ in the full symmetric-function ring. Only afterwards may each target alphabet be restricted to the variables in its prescribed monomial. The left side becomes

$$
\prod_{i=1}^n\left(\sum_{d\ge0} z_i^d\prod_{a=1}^k e_d(X_a)\right).
$$

For fixed $\nu$, the coefficient at $Z^\nu$ is a product over the alphabets. In each alphabet the coefficient of its prescribed monomial is $[Z^\nu] E_{\alpha^{(a)}}$ by the same expansion. This proves (1).

**Theorem 3.** In any $n\ge2$ variables, $E_\alpha\odot E_\beta$ is elementary-positive whenever all parts of both lists belong to $\{1,n-1,n\}$.

For $n=3$ this includes every product of elementary generators. By bilinearity all elementary-positive symmetric polynomials in three variables are therefore closed under $\odot$. Iterating and applying (1) proves Theorem 1. In any number $n$ of variables, Theorem 3 also proves nonnegativity for the individual coefficients of $\Phi_2(m_\lambda)$ with $\lambda_1\le n$ when all exponents on the two sides belong to $\{0,1,n-1,n\}$.

## 3. A quadratic factor with a positive expansion

We work first in the Laurent ring with generators $E_1,\ldots,E_{n-1},E_n^{\pm1}$. Positivity in this ring refers to the coefficients in these generators, including coefficients of any auxiliary indeterminates.

**Lemma 4.** Let $a,b,c,d$ be indeterminates and $\rho\ge0$. Then

$$
\prod_{i=1}^n\big(1+\rho(a+d/z_i)(b+c z_i)\big)
$$

is elementary-positive in the Laurent sense.

**Proof.** Put

$$
A=1+\rho(ab+cd),\qquad B=\rho ac,\qquad C=\rho bd,\qquad
T=\begin{pmatrix}1+\rho ab&1\\ \rho cd&\rho cd\end{pmatrix}.
$$

Thus $\operatorname{tr} T=A$ and $\det T=BC$. Set $\tau_0=1$ and $\tau_j=\operatorname{tr}(T^j)$ for $j>0$. Each $\tau_j$ has nonnegative coefficients, even keeping $\rho$ as an indeterminate. The useful identity is

$$
\prod_{i=1}^n(C+A z_i+B z_i^2)
=\sum_{0\le l\le j\le n}
B^l C^{n-j} E_l E_j\,\tau_{j-l}. \tag{2}
$$

Indeed, for the two roots $u,v$ of $t^2-At+BC$, the factor on the left is $C(1+u z_i/C)(1+v z_i/C)$. Expand both products and combine the terms with exchanged indices $l,j$. When $l<j$, the remaining factor is $u^{j-l}+v^{j-l}=\operatorname{tr}(T^{j-l})$. Equal indices occur once. This calculation in the generic splitting field proves a polynomial identity, so the specialization $C=0$ is allowed. Divide (2) by $E_n$ to conclude. $\square$

## 4. The series for the coefficientwise product

Let $P(Z)=\sum_i z_i$ and $Q(Z)=\sum_i z_i^{-1}$. The crucial feature of the allowed parts is that $E_{n-1}=E_n Q$. Hence the two inputs are monomials in $P,Q,E_n$, say

$$
E_\alpha=E_n^h P^p Q^q,\qquad
E_\beta=E_n^{h'} P^r Q^s,
\qquad h\ge q,\quad h'\ge s.
$$

For $n=2$ we can assign all parts of size one to $P$. By symmetry suppose $h\ge h'$, and set $m=h-h'$.

Use the same definition of $\odot$ on Laurent polynomials, extending it coefficient by coefficient in the four parameters. Consider

$$
\mathcal H=(E_n^h\exp(aP+bQ))\odot (E_n^{h'}\exp(cP+dQ)).
$$

Here $\odot$ matches only powers of $Z$. The desired polynomial is $p!q!r!s!$ times the coefficient of $a^p b^q c^r d^s$.

For an auxiliary alphabet $Y=(y_i)$, matching exponents in $F,G$ is taking the constant term of $F(Y)G(Z/Y)$, with division coordinatewise. This gives

$$
\mathcal H
= E_n^{h'}\prod_{i=1}^n
\operatorname{CT}_{y_i}\,
y_i^m \exp\left((a+d/z_i)y_i+(b+c z_i)/y_i\right).
$$

Let

$$
F_m(t)=\sum_{j\ge0}\frac{t^j}{j!(j+m)!}.
$$

Expanding the two exponentials in each factor gives

$$
\mathcal H
= E_n^{h'}
\left(\sum_{l=0}^n b^{n-l}c^l E_l\right)^m
\prod_{i=1}^n F_m\big((a+d/z_i)(b+c z_i)\big). \tag{3}
$$

The prefactor is elementary-positive. To handle the product we need only a coefficientwise polynomial approximation.

## 5. A positive approximation and the end of the proof

For each $N\ge1$ put

$$
P_{N,m}(t)=\frac{N!}{(N+m)!}L_N^{(m)}(-t/N)
=\sum_{j=0}^N
\frac{N(N-1)\cdots(N-j+1)}{N^j}\,
\frac{t^j}{j!(m+j)!},
$$

where the empty product is one. This is the [Laguerre expansion, DLMF 18.5.12](https://dlmf.nist.gov/18.5#E12). Its coefficients tend separately to those of $F_m$.

For clarity, the factorization we need follows directly from the formula

$$
L_N^{(m)}(x)=
\frac{x^{-m}e^x}{N!}\frac{d^N}{dx^N}\left(e^{-x}x^{N+m}\right),
$$

which gives the displayed coefficients by Leibniz's rule. Integrating by parts $N$ times shows that $L_N^{(m)}$ is orthogonal on $(0,\infty)$ to polynomials of degree less than $N$ with weight $x^m e^{-x}$. All boundary terms vanish. If it changed sign at fewer than $N$ points in this interval, multiplying by the product of the corresponding linear factors would give a nonzero constant-sign integrand with integral zero. Thus its $N$ roots are positive and simple. Consequently

$$
P_{N,m}(t)=\frac{1}{m!}\prod_{j=1}^N(1+\rho_j t),\qquad \rho_j>0 .
$$

Replace $F_m$ by $P_{N,m}$ in (3). For each $j$, group the factors with parameter $\rho_j$ across all $n$ variables. Lemma 4 makes each such group elementary-positive in the Laurent ring. This proves positivity for every approximant.

For any fixed parameter monomial, only finitely many indices of the series can contribute, since each argument $(a+d/z_i)(b+c z_i)$ has parameter degree two. In particular the possible exponents of each $z_i$ are bounded independently of $N$. Multiplying by a fixed power of $E_n$ clears all negative powers, and the remaining symmetric polynomials lie in a fixed finite-dimensional space. Changing to the elementary basis there preserves convergence of coefficients. Passing to the limit and undoing the common power of $E_n$ proves Laurent elementary positivity of (3).

Finally extract $a^p b^q c^r d^s$ and multiply by the four factorials. The result is an ordinary symmetric polynomial with integer coefficients because the two input polynomials have that property. By the fundamental theorem on symmetric polynomials over $\mathbb Z$ it has an integral expansion in the $E_j$ with no negative powers. This expansion is unique even in the Laurent ring, so all its coefficients are nonnegative integers. This proves Theorem 3 and hence Theorem 1. $\square$

## 6. From symmetric functions to arbitrary minors

Take increasing row and column indices. If any row index is smaller than its corresponding column index, the minor vanishes by triangularity. Otherwise reverse both lists, writing the resulting indices as $r_i,c_i$ for $1\le i\le l\le3$. Reversing both lists preserves the determinant. Put $\lambda_i=r_i+i$ and $\mu_i=c_i+i$, so $\mu\subseteq\lambda$ are partitions. By dual Jacobi–Trudi,

$$
\det\big[e_{r_i-c_j}\big]_{i,j=1}^l
=s_{\lambda'/\mu'} .
$$

The diagram $\lambda'/\mu'$ has at most $l$ columns. In a semistandard tableau of that shape any fixed entry occurs at most once per column. Its monomial expansion therefore uses only $m_\eta$ with $\eta_1\le l$, with nonnegative coefficients. Applying $\Phi_k$ proves Corollary 2. This gives the $r=0$, matrix-size-at-most-three case of [AKOS Conjecture 5.1](https://arxiv.org/pdf/2511.08969v1#page=27) for every $k$.

**Example.** For rows $2,3,4$ and columns $0,1,2$ the matrix is indexed by $(2,2,2)$ in AKOS notation, and the conjugate tableau diagram is a two-row, three-column rectangle up to translation. Write $u_j=\prod_a e_j(X_a)$. The result gives the monomial positivity of

$$
u_2^3-2u_1u_2u_3+u_3^2+u_1^2 u_4-u_2u_4.
$$

The auxiliary multiplication in (1) can be seen already in three variables at degree three, where

$$
(E_1E_2)\odot(E_1E_2)=E_1E_2+6E_3 .
$$

Indeed $E_1E_2=m_{(2,1)}+3m_{(1,1,1)}$, so matching its coefficients squares 3 to 9. The general proof controls this change of basis for unbounded degree.

## 7. Three-by-three immanants and the role of the shape

For the positive part, let $M$ be the entrywise product of any number of three-by-three dual Jacobi–Trudi matrices, with possibly different skew shapes in independent alphabets. Write

$$
M=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix},
\qquad
(X,Y,Z,U,V,W)=(aei,bfg,cdh,bdi,afh,ceg).
$$

Each of the six quantities for the product matrix is the product of the corresponding quantities for its factors. By [AKOS §2.3 and Example 2.2](https://arxiv.org/pdf/2511.08969v1#page=7), the identity diagram gives the determinant, and the four remaining Temperley–Lieb immanants are

$$
Z-W,\qquad Y-W,\qquad U-Y-Z+W,\qquad V-Y-Z+W .
$$

In fact one obtains these by taking the coefficients of $t_1t_2,t_2t_1,t_1,t_2$ under the group algebra map sending the two adjacent transpositions to $t_i-1$.

For a single factor all four are Schur-positive by the Rhoades–Skandera and Haiman results recalled on [AKOS p. 6](https://arxiv.org/pdf/2511.08969v1#page=6). The ordinary-to-dual change applies the involution exchanging complete and elementary functions and transposing Schur functions. Also $W$ is Schur-positive by multiplication.

For a general number of factors the first two differences stay Schur-positive by expanding each $Y$ as $(Y-W)+W$ and similarly for $Z$. To prove the third, expand each factor's $U$ as the sum of

$$
U-Y-Z+W,\qquad Y-W,\qquad Z-W,\qquad W .
$$

Subtracting the products for $Y$ and $Z$ and adding back the product for $W$ leaves precisely the terms that use the first summand at least once or use both the second and third summands. This proves Schur positivity, and the argument for $V$ is identical.

For the usual Jacobi–Trudi shift $-i+j$, the same argument treats the nonsign cases of the two immanant families in AKOS Conjecture 5.3 in order three. It applies to either elementary or complete entries. All positive immanant statements here use that shift. The trivial character gives the permanent. The remaining ordinary irreducible character gives $2X-Y-Z$, which is Schur-positive since

$$
2X-Y-Z=(X-U)+(X-V)+(U-Y)+(V-Z).
$$

Each difference on the right for one factor is an entry times an ordered two-by-two minor, hence Schur-positive by dual Jacobi–Trudi. For a product of factors use the telescoping formula for a difference of products. For the monomial virtual characters the two labels other than $(1,1,1)$ are $(3)$ and $(2,1)$. Since $m_{(3)}=p_3$ and $m_{(2,1)}=p_2p_1-p_3$, taking the Hall inner products with the power sums of the three cycle types gives the respective immanants

$$
3(Y+Z),\qquad 2(U+V+W)-3(Y+Z).
$$

The second is the sum of twice each of the last two Temperley–Lieb expressions and once each of the first two. Thus both are Schur-positive.

### Two different shapes

For $N\ge3$ take the shapes

$$
(N+1,N,N)/(1,1,0)
\qquad\text{and}\qquad
(N+1,N+1,N)/(1,0,0).
$$

Take the squarefree monomial of degree $3N-1$ in the first alphabet and that of degree $3N+1$ in the second, using the first variables in each. In a product of three elementary functions with indices $d_1,d_2,d_3$ summing to $D$, its squarefree degree-$D$ coefficient is $D!/(d_1!d_2!d_3!)$ by assigning the variables to three sets. The same count applies to complete symmetric functions.

Reverse both rows and columns, which leaves the determinant unchanged. The two arrays of indices $\lambda_i-\mu_j-i+j$ now have the form $N+A_i-B_j$ and $N+B_i-A_j$ for $A=(0,1,3)$ and $B=(0,2,3)$, indexed from zero. Thus the required coefficient divided by $(3N-1)!(3N+1)!$ is $\det H$, where

$$
H_{ij}=\frac{1}{(N+A_i-B_j)!\,(N+B_i-A_j)!}.
$$

Normalize by positive row and column scalars, setting $R_{ij}=H_{ij}H_{00}/(H_{i0}H_{0j})$. The first row and column become ones. Subtracting the first row from the last two gives

$$
\det R=\det[R_{ij}-1]_{1\le i,j\le2}.
$$

For $N=20$ this is exactly

$$
\begin{vmatrix}
41/190 & 197/342\\
2019/3800 & 1836841/1299600
\end{vmatrix}
=-\frac{260689}{246924000}<0 .
$$

The sign persists for all sufficiently large $N$. In fact

$$
R_{ij}=
\prod_{s=1}^{A_i}\frac{N+s}{N-B_j+s}
\prod_{s=1}^{B_i}\frac{N+s}{N-A_j+s}
=1+\frac{A_iB_j+B_iA_j}{N}+O(N^{-2}).
$$

Consequently the leading coefficient of $N^{-2}$ in $\det R$ is the determinant of $\left(\begin{smallmatrix}4&9\\9&18\end{smallmatrix}\right)$, which is $-9$. More generally this coefficient for any such pair of exchanged arrays starting with $A_0=B_0=0$ is $-(A_1 B_2-A_2 B_1)^2$.

The two shapes may even be required to have equal size. Take $A=(0,1,5)$ and $B=(0,4,5)$, replacing the two base indices $N,N$ by $N+1,N-1$. These arrays come from $(N+4,N+1,N+1)/(3,3,0)$ and $(N+2,N+2,N-1)/(3,0,0)$, both of size $3N$. Fixed shifts of the base indices leave the first-order terms of the ratios unchanged, so the leading coefficient is now $-225$.

### Which conjectures does this settle?

The identity diagram is included in AKOS Conjecture 1.2. In both parts of Conjecture 5.3 take $\eta=(1,1,1)$. The ordinary character is the sign character, and so is the monomial virtual character, since $m_{(1,1,1)}=e_3=s_{(1,1,1)}$. Thus the same determinant refutes both assertions as printed with independently chosen shapes. The paper already gives a failure of monomial positivity for complete entries on p. 24. Our squarefree calculation works for either elementary or complete entries with the usual index $\lambda_i-\mu_j-i+j$. If using the opposite shift $+i-j$ in the display for $H$ on [AKOS p. 24](https://arxiv.org/pdf/2511.08969v1#page=24), take $(25,22,20)/(5,3,0)$ and $(25,23,20)/(5,2,0)$ for the $N=20$ example, giving the same two arrays.

The specialization to Sokal's Conjecture 1.1 requires equal shapes. In that case all five Temperley–Lieb immanants in order three are monomial-positive by Corollary 2 and the beginning of this section.
