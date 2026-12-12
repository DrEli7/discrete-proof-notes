# XXIX. The sharp constant for a high-order zero with bounded coefficients

**13 December 2026** · [Chinese overview](../README.md) · [Scope and checks](../REVIEW-III.md)

How many derivatives, starting with the value, can vanish at $1$ if the constant coefficient is $1$ and every other coefficient has modulus at most $1$? There is a sharp transition at $\pi\sqrt N/2$ for degree at most $N$. Near this transition each fixed coefficient converges to a sign. The limiting signs change precisely at the positive squares.

## 1. Results and comparison

Let $M_N$ be the maximum order of vanishing at $1$ of

$$
A(z)=1+\sum_{j=1}^N a_jz^j,\qquad |a_j|\le1 .
$$

Let $d_N$ be the least degree of a polynomial $P$ satisfying

$$
P(0)=1,\qquad \sum_{j=1}^N |P(j)|<1 .
\tag{1}
$$

We call such a $P$ a certificate. The variables in $A$ and $P$ play different roles. The argument of $P$ is an **index** of a coefficient of $A$.

**Theorem 1.** For real or complex coefficients, $M_N=d_N$. For all sufficiently large $N$,

$$
\frac{\pi}{2}\sqrt N-O\!\left(N^{1/6}(\log N)^{2/3}\right)
\ \le\ M_N\ \le\
\left\lceil\frac{\pi\sqrt N}{2}\right\rceil-2 .
\tag{2}
$$

Section 3 gives a further negative correction of order $N^{-1/4}$ to the real upper bound $\pi\sqrt N/2-1$. In particular $M_N/\sqrt N\to\pi/2$. The same maximum holds at any prescribed point of the unit circle for complex coefficients, by rotation.

**Theorem 2.** Suppose $A_N$ as above has order of vanishing $m_N$ with $m_N/\sqrt N\to\pi/2$. For every fixed index $j$,

$$
a_{j,N}\longrightarrow \epsilon_j:=(-1)^{\lfloor\sqrt j\rfloor},\qquad a_{0,N}=1 .
\tag{3}
$$

Certificates have many possible limits. Section 6 classifies all of them at this scale by choosing one zero independently in each of a sequence of disjoint intervals. Section 7 gives a limiting extremal problem for every fixed coefficient norm and threshold. Section 8 applies (2) to moment matching, subsequences and signed shuffles.

**What was known.** The order $\sqrt N$ in the bounded-coefficient problem is classical. See [Borwein, Erdélyi and Kós, Theorem 2.1](https://kosgeza.web.elte.hu/publications/387-396.pdf#page=2) and [Erdélyi, Sections 1–2](https://arxiv.org/pdf/1406.2560#page=2). In the notation of the latter, the case here is $\kappa_\infty(N,1)$ and $\mu_1(N,1)$. [Foster and Krasikov, Theorems 1.1–1.5](https://intlpress.com/site/pub/files/_fulltext/journals/maa/2000/0007/0004/MAA-2000-0007-0004-a001.pdf#page=2) obtain the upper constant $2\sqrt{\log 2}=1.6651\ldots$ and show its sharpness for auxiliary polynomials nonnegative on the **whole interval** of sample points, after translating their grid by one. Here (1) allows changes of sign and charges the full absolute value at every sample. The constant drops to $1.5707\ldots$ and there is a matching lower bound for the coefficient box.

[The discussion after (14) in Krasikov](https://arxiv.org/pdf/math/0204317#page=6) concerns coefficients in $\{-1,0,1\}$. Only our **upper** bound carries over to that problem. In particular we do not obtain a matching lower bound on the length of subsequences needed to reconstruct binary words. This manuscript is a research draft. We make no claim of priority.

### Duality on a finite grid

Here is a useful general form. For conjugate exponents $p,q\in[1,\infty]$ and $L>0$, let $\kappa_p(N,L)$ be the maximum order for $A$ with $\|(a_j)_{j=1}^N\|_p\le1/L$. Write $\mu_q(N,L)$ for the least degree with $P(0)=1$ and $\|(P(j))_{j=1}^N\|_q<L$. We have

$$
\kappa_p(N,L)=\mu_q(N,L).
\tag{4}
$$

Indeed the minimum $d$ exists by interpolation and can be attained over the reals by taking real parts. Vanishing to order at least $s$ means

$$
P(0)+\sum_{j=1}^N a_jP(j)=0\qquad(\deg P<s),
\tag{5}
$$

since the falling factorials form a basis. Hölder's inequality with a minimizing $P$ excludes order $d+1$. If $d\ge1$, minimality gives $|P(0)|\le\|(P(j))_{j=1}^N\|_q/L$ for every real polynomial of degree below $d$. Thus the functional taking its sample vector to $-P(0)$ is well defined and has norm at most $1/L$. Extend it to all of real $\ell^q_N$ by Hahn–Banach. Its coordinates give admissible real coefficients satisfying (5) for $s=d$. For $d=0$ the reverse inequality is automatic. This proves (4), including the assertion about real and complex coefficients.

## 2. Alternation at the squares

Set $\epsilon_j=0$ for negative integers. For nonnegative integers,

$$
\epsilon_j=\sum_{k\in\mathbb Z,\ k^2\le j}(-1)^k .
$$

**Lemma 3.** Let $F$ be even and entire, with

$$
|F(z)|\le C(1+|z|)^{-\beta}e^{\pi|\operatorname{Im}z|},\qquad \beta>2 .
$$

Then

$$
\sum_{i=0}^\infty \epsilon_i F(\sqrt i)=0 .
\tag{6}
$$

**Proof.** For a fixed nonnegative integer $j$, integrate

$$
\frac{\pi F(\sqrt{j+z^2})}{\sin(\pi z)}
$$

around the square $|\operatorname{Re} z|,|\operatorname{Im} z|\le R$ with $R$ a half-integer tending to infinity. Evenness makes the numerator entire, independently of the choice of square root. We use

$$
|\operatorname{Im}\sqrt{j+z^2}|\le|\operatorname{Im}z|,
\qquad |j+z^2|\ge |z|^2-j .
\tag{7}
$$

The first inequality follows by squaring and using $|j+z^2|\le j+|z|^2$. On the boundary $|\sin(\pi z)|\ge c\,e^{\pi|\operatorname{Im}z|}$. Thus the integral tends to zero, giving $\sum_{k\in\mathbb Z}(-1)^kF(\sqrt{j+k^2})=0$ by residues.

Sum first over **finitely** many $j$, from $0$ to $J$. Grouping the terms with $i=j+k^2$ gives coefficient $\epsilon_i-\epsilon_{i-J-1}$. Its modulus is at most two, so dominated convergence gives (6). This order of summation avoids requiring absolute convergence of the double series. $\square$

Write $\operatorname{sinc} z=\sin(z)/z$, with removable values understood here and below. Consider

$$
F_*(z)=\frac{\operatorname{sinc}(\pi z)}{1-z^2}.
$$

It has $F_*(0)=1$, $F_*(1)=1/2$ and satisfies the hypothesis with $\beta=3$. The denominator reverses the sign of the sine beyond $1$. Thus $\epsilon_i F_*(\sqrt i)=-|F_*(\sqrt i)|$ for every $i\ge1$, including the zero samples. We obtain the exact equality

$$
\sum_{i=1}^\infty |F_*(\sqrt i)|=1 .
\tag{8}
$$

The upper bound will turn this equality into a strict inequality on a finite grid. The lower bound will use the same residue calculation on a finite contour.

## 3. A certificate and the gain from truncation

We will prove the stronger upper bound

$$
M_N\le \frac{\pi}{2}\sqrt N-1-\left(\frac{\pi I}{8}+o(1)\right)N^{-1/4},
\qquad I=\int_0^\infty\frac{\operatorname{dist}(u^4/3,\mathbb Z)^2}{u^4}\,du>0.
\tag{9}
$$

The integral is finite by comparison with $u^4$ at zero and $u^{-4}$ at infinity. There are two competing effects. Lowering the frequency from $\pi$ costs a small amount in the infinite absolute sum. Passing to the finite grid saves a computable amount. We calculate both before choosing the degree.

### 3.1. The infinite sum just below the critical frequency

Write $\omega=\pi-\Delta$, $0\le\Delta<\pi$, and

$$
f_\omega(x)=F_*\left(\frac{\omega}{\pi}\sqrt{x+1/2}\right).
$$

The half-unit shift keeps the critical zeros strictly between sample points. Lemma 3 applies to $f_\omega(z^2)$ by (7), which also holds for any real $j\ge0$. As $\Delta\downarrow0$ we claim

$$
\sum_{i\ge1}|f_\omega(i)|-f_\omega(0)
=\sum_{i\ge1}\big(|f_\omega(i)|+\epsilon_i f_\omega(i)\big)
=\frac{2\Delta}{\pi}+O(\Delta^{4/3}).
\tag{10}
$$

For $\Delta=0$ the excess is exactly zero by the signs. For small positive $\Delta$, group $i\ge1$ in blocks $k^2\le i<(k+1)^2$, and write $t=\sqrt{i+1/2}$, $h=t-k$. Thus $0<h<1$ and $\epsilon_i=(-1)^k$. The summand on the right is

$$
\frac{|\sin(\pi h-\Delta t)|-\sin(\pi h-\Delta t)}
{\omega t\big((\omega t/\pi)^2-1\big)}.
$$

The denominator is positive and comparable to $k^3$ uniformly. Set $K=\lceil\Delta^{-2/3}\rceil$. For $k<K$ a nonzero contribution requires $\pi h<\Delta t$, whence $i+1/2-k^2=O(\Delta k^2)$. This requires $\Delta k^2$ bounded below by a positive constant. There are $O(\Delta k^2)$ such indices in the block and each contributes $O(\Delta/k^2)$. The sum from these blocks is $O(K\Delta^2)$.

For $k\ge K$, the $2k+1$ values of $h$ differ from the midpoints of the equal partition of $[0,1]$ by $O(1/k)$, by rationalizing $t-k$. Replacing $\Delta t$ by $\Delta k$ costs $O(\Delta)$ in the numerator. The numerator is uniformly Lipschitz in $h$, with integral over $0\le h\le1$ after this replacement equal to $2(1-\cos(\Delta k))/\pi$. Since the denominator is $\pi k^3(1+O(\Delta+1/k))$, the block contributes

$$
\frac{4}{\pi^2 k^2}(1-\cos(\Delta k))
+O\!\left(\frac{\Delta+1/k}{k^2}\right).
$$

The total error over $k\ge K$ is $O(K^{-2}+\Delta/K)$. Adding the main terms for $k<K$ costs $O(K\Delta^2)$. For the sum of all the main terms use

$$
\sum_{k=1}^\infty\frac{1-\cos(k\Delta)}{k^2}
=\Delta\int_0^\infty\frac{1-\cos x}{x^2}\,dx+O(\Delta^2)
=\frac{\pi\Delta}{2}+O(\Delta^2).
$$

The first estimate is the mesh-$\Delta$ Riemann sum for a function of bounded variation, since the derivative is integrable. For the integral, write $x^{-2}=\int_0^\infty s e^{-sx}\,ds$ and use Tonelli to obtain $\int_0^\infty (1+s^2)^{-1}\,ds$. This proves (10).

### 3.2. The finite polynomial

Let $m$ be a positive integer and $\ell=2m+2$. We allow sequences with $\lambda\ge N+1$, $\lambda/N\to1$ and $\omega=\ell/\sqrt\lambda\to\pi$ from below or at equality. Put $h=\pi/\ell$, $a=\lambda\sin^2 h$, $a_0=\lambda h^2=(\pi/\omega)^2$. Thus $a=a_0+O(N^{-1})$. The polynomial

$$
D(x)=\frac{U_m(1-2x/\lambda)}{m+1}
=\frac{\sin(\ell\alpha)}{\ell\sin\alpha\cos\alpha},
\qquad \alpha=\arcsin\sqrt{x/\lambda}
$$

uses the Chebyshev polynomial of the second kind. Delete its first positive root and sample at the midpoints,

$$
P(x)=\frac{D(x+1/2)}{1-(x+1/2)/a}.
$$

Then $\deg P=m-1$. To compare with (10) define for $x\ge2$ in their respective intervals

$$
\begin{aligned}
g(x)&=A(x)|\sin\phi(x)|,\quad
A(x)=\frac{a}{\omega\sqrt x(x-a)\sqrt{1-x/\lambda}},\quad
\phi(x)=\ell\arcsin\sqrt{x/\lambda},\\
g_0(x)&=A_0(x)|\sin\phi_0(x)|,\quad
A_0(x)=\frac{a_0}{\omega\sqrt x(x-a_0)},\quad
\phi_0(x)=\omega\sqrt x.
\end{aligned}
$$

Thus $|P(i)|=g(i+1/2)$ and $|f_\omega(i)|=g_0(i+1/2)$ for $i\ge2$ on the relevant grids. At $i=0,1$ the two signed values differ by $O(1/N)$ by Taylor expansion. In particular $P(0)\to F_*(1/\sqrt2)>0$.

**Comparison of the integrals.** We claim

$$
\int_2^N g(x)\,dx\le\int_2^\infty g_0(x)\,dx+O(1/N).
\tag{11}
$$

Extend the first integral to $\lambda$ and put $x=\lambda\sin^2\alpha$. The measure becomes

$$
\frac{2\sqrt\lambda}{\omega}
\frac{|\sin(\ell\alpha)|}{\sin^2\alpha/\sin^2 h-1}\,d\alpha.
$$

We use the identity

$$
\frac{1}{\sin^2\alpha/\sin^2 h-1}
=\frac{\tan h}{h}\sum_{j\in\mathbb Z}
\frac{h^2}{(\alpha+j\pi)^2-h^2}.
$$

This follows by subtracting the partial fractions of $\cot(\alpha-h)$ and $\cot(\alpha+h)$, equivalently by logarithmically differentiating Euler's sine product. Every term is positive here. As $\alpha$ varies from $\arcsin\sqrt{2/\lambda}$ to $\pi/2$, the intervals swept out by $t=|\alpha+j\pi|$ have disjoint interiors and lie in $[\sqrt{2/\lambda},\infty)$. Also $|\sin(\ell\alpha)|=|\sin(\ell t)|$. Extending to this full half-line and substituting $x=\lambda t^2$ bounds the integral by $(\tan h/h)\int_2^\infty g_0$. This gives (11) since $\tan h/h=1+O(1/N)$ and the integral is bounded.

### 3.3. The midpoint correction

Put $w(x)=\operatorname{dist}(x,\mathbb Z)^2$. For either function $G=g,g_0$ and integer $b<c$ in its range, the exact midpoint error is

$$
\sum_{i=b}^{c-1}G(i+1/2)-\int_b^c G(x)\,dx
=-\frac12\int_b^c w(x)G''_{\rm reg}(x)\,dx
-\frac12\sum_{b<\xi<c}w(\xi)[G']_\xi .
\tag{12}
$$

Here the regular second derivative is taken on the smooth pieces and $[G']_\xi$ is the right derivative minus the left one. This is integration by parts twice on each unit interval, since $w/2$ has second derivative one off the midpoint, derivative jump $-1$ there, and zero value and derivative at the integer endpoints. All jumps of $G'$ at sine zeros are positive. We can let $c\to\infty$ for $g_0$ by the estimates below.

**Regular part.** We give the details of the cancellation needed at this scale,

$$
\int_2^N |g''_{\rm reg}-g_{0,\rm reg}''|\,dx+
\int_N^\infty |g_{0,\rm reg}''|\,dx=O((\log N)/N).
\tag{13}
$$

On $[2,\lambda/2]$, for $r=0,1,2$, the bounds on $A^{(r)}$ and $\phi^{(r)}$ are respectively $O(x^{-3/2-r})$ and $O(x^{1/2-r})$. The differences from $A_0^{(r)}$ and $\phi_0^{(r)}$ have the same bounds multiplied by $x/\lambda$. These follow by differentiating the displayed formulas, using that $\arcsin\sqrt t/\sqrt t$ and $(1-t)^{-1/2}$ are smooth on $[0,1/2]$ and equal one at zero.

The regular derivative of order two equals

$$
(A''-A(\phi')^2)|\sin\phi|+
(2A'\phi'+A\phi'')\operatorname{sgn}(\sin\phi)\cos\phi .
$$

The two coefficients are $O(x^{-5/2})$ and $O(x^{-3})$, with differences again smaller by a factor $x/\lambda$. Changing the phases in the continuous factors costs at most $O(x^{3/2}/\lambda)$ times the coefficient bounds, giving total error $O((\log N)/N)$. For a change of sign there must be a multiple $k\pi$ between the phases. This puts $x$ in

$$
[x_k,y_k]=[\lambda\sin^2(kh),a_0 k^2],\qquad kh\le\pi/4 .
$$

Here $x$ is comparable to $k^2$ and the width is $O(k^4/\lambda)$, so the sign changes cost at most $O(\lambda^{-1}\sum_{k\ge1} k^{-2})$.

On $[\lambda/2,N]$ put $v=\lambda-x\ge1$. Now $A^{(r)}=O(\lambda^{-1}v^{-1/2-r})$, $\phi'=O(v^{-1/2})$ and $\phi''=O(v^{-3/2})$. Thus the regular second derivative has integral in absolute value $O(1/N)$. The corresponding infinite tail from $\lambda/2$ is $O(N^{-3/2})$ since $g_{0,\rm reg}''=O(x^{-5/2})$. This proves (13).

**Jumps.** For the infinite function the derivative jumps at $y_k$ with $k\ge2$ are $2A_0(y_k)\phi_0'(y_k)=O(k^{-4})$. Since $a_0=1+O(\Delta)$, the total weighted jump is

$$
O\left(\sum_{k\ge2} k^{-4}\min(1,\Delta^2 k^4)\right)=O(\Delta^{3/2}).
$$

For the finite function write $J_N=\sum_{2<x_k<N}w(x_k)[g']_{x_k}$, counting the roots with $0<kh<\pi/2$. We have $J_N\ge0$. The remaining finite sample $g(N+1/2)$ is $O(1/N)$ by $\lambda\ge N+1$. Combining (10)–(13) yields

$$
\sum_{i=1}^N|P(i)|-P(0)
\le \frac{2\Delta}{\pi}-\frac{J_N}{2}
+O\!\left(\Delta^{4/3}+\frac{\log N}{N}\right).
\tag{14}
$$

When $\Delta=O(N^{-3/4})$, we claim $\liminf N^{3/4}J_N\ge I$. For $u=k/N^{1/4}$ in any fixed compact subinterval of $(0,\infty)$,

$$
x_k=a_0 k^2-\frac{a_0^2 k^4}{3\lambda}+O(k^6/\lambda^2)
=k^2-u^4/3+o(1),\qquad
[g']_{x_k}=\frac{a}{x_k(x_k-a)(1-x_k/\lambda)}=(1+o(1))k^{-4}.
$$

The errors are uniform there. Since $w$ is continuous, even and one-periodic, a Riemann sum on this compact interval gives its contribution to $I$. All omitted jumps are nonnegative, proving the claim by exhaustion.

### 3.4. Choosing the degree

If (9) fails, for some fixed $\eta>0$ there are arbitrarily large $N$ with

$$
M_N>\frac{\pi}{2}\sqrt N-1-\left(\frac{\pi I}{8}-\eta\right)N^{-1/4}.
$$

Take $m=\min(M_N,\lceil\pi\sqrt N/2\rceil)$, $\ell=2m+2$ and $\lambda=\max(N+1,(\ell/\pi)^2)$. Then $\lambda/N\to1$ and

$$
0\le\Delta=\max(0,\pi-\ell/\sqrt{N+1})
\le \max(0,\pi I/4-2\eta)N^{-3/4}+O(N^{-1}).
$$

The polynomial $P$ has degree $m-1<M_N$, so (5) forces its excess to be nonnegative. But (14) and the lower estimate for $J_N$ give a strictly negative excess for large $N$. This proves (9). In particular, for all sufficiently large $N$,

$$
M_N\le\left\lceil\frac{\pi\sqrt N}{2}\right\rceil-2.
\tag{15}
$$

## 4. A finite lower bound

We first record two estimates that also apply to other norms. Let $P$ have degree $d$ and $U=\max_{[0,N]}|P|$. For complex $w$,

$$
|P(N\sin^2 w)|\le U\exp(2d|\operatorname{Im}w|).
\tag{16}
$$

Indeed $u^dP(N(2-u-u^{-1})/4)$ is a polynomial bounded by $U$ on the unit circle. Use the maximum principle with $u=e^{2iw}$ or its reciprocal, whichever is inside. For $x=N\sin^2 w$ we have $(|x|+|N-x|)/N=\cosh(2\operatorname{Im} w)$, and every complex $x$ has such a representation.

**Grid bound.** For fixed $D$ and all sufficiently large $N$, if $d\le D\sqrt N$ and all the samples $P(0),\ldots,P(N)$ have modulus at most $V$, then $U\le C_D V$. To see this, take a fixed integer $r$ so large that $(e^{2D}/r)^r<1/2$, and suppose $N\ge r$. Within distance $r^2$ of the interval the displayed hyperbolic cosine is at most $1+2r^2/N$, so (16) gives a bound $Ue^{2Dr}$. Cauchy's estimate gives

$$
\max_{[0,N]}\frac{|P^{(r)}|}{r!}\le Ue^{2Dr}r^{-2r}.
$$

Interpolate at $r$ consecutive grid points within distance $r$ of a given point of the interval. The Lagrange sum is bounded by $C_r V$ since the nodes are separated by at least one. The remainder is at most $U(e^{2D}/r)^r$. For complex coefficients apply real interpolation to the real part after a rotation making the point value real and nonnegative. Taking the maximum proves the bound for all large $N$.

**A contour below the critical scale.** Put

$$
\delta=A N^{-1/3}(\log N)^{2/3}
$$

with a sufficiently large absolute constant $A$. Suppose $P(0)=1$, $\sum_{i=1}^N|P(i)|\le1$ and $2d/\sqrt N\le\pi-\delta$. The grid bound gives $U=O(1)$. Take $N$ sufficiently large that $0<\delta\le1$ and choose a half-integer $R$ between $\sqrt{N\delta}/200$ and $\sqrt{N\delta}/100$. Define

$$
J=\lfloor R^2/4\rfloor,\qquad b=\lfloor\delta R/32\rfloor,\qquad
\gamma=\delta/(4b),\qquad Q(x)=P(x)\operatorname{sinc}^{2b}(\gamma\sqrt x).
$$

Here $\delta R\ge A^{3/2}(\log N)/200$. In particular $b$ can be made at least $2\log N$ and $8\le\gamma R\le16$.

For $0\le j\le J$ integrate $\pi Q(j+z^2)/\sin(\pi z)$ on the square of half-side $R$ used in Lemma 3. On this contour $v=\sqrt{j+z^2}$ satisfies

$$
\sqrt3 R/2\le |v|\le 3R/2,\qquad |\operatorname{Im}v|\le|\operatorname{Im}z|.
$$

Apply (16) with $w=\arcsin(v/\sqrt N)$. Integrating the derivative of arcsine along a vertical segment from the real axis shows that

$$
2d|\operatorname{Im} w|
\le \frac{\pi-\delta}{\sqrt{1-9\delta/40000}}|\operatorname{Im} z|
\le (\pi-3\delta/4)|\operatorname{Im}z|.
$$

Here we used $|1-u^2|^{-1/2}\le(1-|u|^2)^{-1/2}$ on the small disk. Also $\gamma|v|>6$, so the damping factor has modulus at most $6^{-2b}\exp((\delta/2)|\operatorname{Im}z|)$. Dividing by the sine absorbs both exponentials. The sum $S$ of the $J+1$ contour integrals divided by $2\pi\mathrm i$ satisfies

$$
|S|=O(R^3 6^{-2b})=o(N^{-1}).
\tag{17}
$$

**Residues.** On grouping terms by $i=j+k^2$ the coefficient of $Q(i)$ is $\epsilon_i$ through $J$. For larger $i$ it has modulus at most two, since we sum $(-1)^k$ over the two signs of consecutive positive integers $|k|$ with $i-J\le k^2\le i$ and $|k|<R$. All indices are at most $J+R^2<N$.

For $i>J$ we have $\gamma\sqrt i>4$. At every $i\ge1$ the damping factor is at most $1-c\gamma^2$ for an absolute $c>0$, by $|\operatorname{sinc}t|\le1-c\min(t^2,1)$ on the real axis, which follows from Taylor expansion at zero and a strict gap away from zero. Since the term at zero is one,

$$
|S|\ge 1-(1-c\gamma^2)\sum_{i=1}^J|P(i)|-2\cdot4^{-2b}\sum_{J<i\le N}|P(i)|
\ge c\gamma^2-2\cdot4^{-2b}.
$$

This contradicts (17), as $\gamma^2\ge64/R^2\ge64/N$ and $b\ge2\log N$. Hence even the non-strict sample bound is impossible at these degrees. This finishes Theorem 1. $\square$

## 5. Stability of the coefficients

We prove a quantitative form of Theorem 2. Write $m=m_N$ for the order of $A_N$ and suppose $m/\sqrt N\to\pi/2$. Put

$$
\Delta=\pi-\frac{2m+2}{\sqrt{N+1}}.
$$

By (9), $\Delta\ge cN^{-3/4}$ for an absolute $c>0$ and all sufficiently large $N$. For some absolute $c_0>0$ we have

$$
\sum_{1\le i\le c_0\min(\Delta^{-1},\sqrt N)}
\frac{1-\epsilon_i\operatorname{Re}a_{i,N}}{i^2}=O(\Delta).
\tag{18}
$$

Indeed take $\lambda=N+1$ and form $P$ as in Section 3. Its degree is below $m$. By (5) and (14),

$$
\sum_{i=1}^N\big(|P(i)|+\operatorname{Re}(a_{i,N})P(i)\big)
=\sum_{i=1}^N|P(i)|-P(0)=O(\Delta)
$$

since $J_N\ge0$. Every summand on the left is nonnegative. For $1\le i\le c_0\min(\Delta^{-1},\sqrt N)$ and $x=i+1/2$,

$$
(\phi(x)/\pi)^2=x+O(\Delta x+x^2/N).
$$

Thus for $i\le c_0\min(\Delta^{-1},\sqrt N)$, with $c_0$ small enough, this lies between $i+1/4$ and $i+3/4$. The sign of $P(i)$ is $-\epsilon_i$, and $|P(i)|\ge c_2 i^{-2}$ since the distance of $\phi(x)/\pi$ to an integer is at least a constant times $i^{-1/2}$.

Restricting the nonnegative sum to these indices proves (18).

Consequently $|a_{i,N}-\epsilon_i|^2\le 2(1-\epsilon_i\operatorname{Re}a_{i,N})=O(i^2\Delta)$ throughout that range. This proves (3), even uniformly for $i=o(\Delta^{-1/2})$, since $\Delta^{-1/2}=O(N^{3/8})$. For coefficients in $\{-1,0,1\}$ this forces exact agreement through $c_3\Delta^{-1/2}$ for some absolute $c_3>0$. For a maximizing sequence in the full coefficient box, (2) gives uniform convergence at least through $i=o(N^{1/6}(\log N)^{-1/3})$. $\square$

## 6. All limiting certificates

The limits governing (1) admit independent choices of zeros.

**Theorem 4.** Consider certificates $P_N$ with $\deg P_N/\sqrt N\to\pi/2$. The functions $P_N(z^2)$ form a normal family. The full list of possible locally uniform limits is

$$
H(z)=\prod_{k=2}^\infty\left(1-\frac{z^2}{\lambda_k^2}\right),
\qquad \sqrt{k^2-1}\le\lambda_k\le k .
\tag{19}
$$

Every choice occurs along a sequence indexed by all sufficiently large $N$. Each limit has $\sum_{i\ge1}|H(\sqrt i)|=1$.

**Compactness.** More generally, if the grid values are uniformly bounded and $\deg P_N/\sqrt N\to b<\infty$, the grid bound and (16) with $w=\arcsin(z/\sqrt N)$ give local boundedness of $P_N(z^2)$ and hence normality. Since $\sqrt N\arcsin(z/\sqrt N)\to z$ locally uniformly, each limit satisfies $|F(z)|\le C e^{2b|\operatorname{Im}z|}$. For our certificates any such limit is even and entire, with

$$
F(0)=1,\qquad |F(z)|\le C e^{\pi|\operatorname{Im}z|},
\qquad \sum_{i\ge1}|F(\sqrt i)|\le1 .
\tag{20}
$$

The last bound follows by first taking finite partial sums.

**Equality and signs.** Identity (6) still holds for every even entire function satisfying (20). Apply Lemma 3 to

$$
F((1-\eta)z)\operatorname{sinc}^4(\eta z/2),\qquad 0<\eta<1/2.
$$

Its exponential rate is at most $\pi(1-\eta)+2\eta<\pi$. To justify passage to the limit, for real $t\ge2$ interpolate at $\sqrt j,\sqrt{j+1},\sqrt{j+2}$, where $j=\lfloor t^2\rfloor$. Their spacings are comparable to $1/t$, the interpolation coefficients are bounded, and the third derivative on the real axis is bounded by Cauchy's estimate. Therefore

$$
|F(t)|\le C'\sum_{r=0}^2 |F(\sqrt{j+r})|+C't^{-3}.
$$

For $t=(1-\eta)\sqrt i$ a given $j$ occurs at most four times and $j\ge i/4-1$. Thus the sampled tails are uniformly small. This proves (6) for $F$. Equality in the triangle inequality now forces $\epsilon_i F(\sqrt i)=-|F(\sqrt i)|$ for every $i\ge1$, with total absolute sum one over these indices.

In particular the samples are real. The entire function $V(z)=(F(z)-\overline{F(\bar z)})/(2\mathrm i)$ vanishes at every integer by evenness and the square samples. Hence $V(z)/\sin(\pi z)$ is entire. It is bounded outside disks of radius $1/4$ about the integers by (20), and bounded inside them by the maximum principle. It is odd and constant, hence zero. Thus $F$ is real on the real line.

**Factoring at the sign changes.** For each $k\ge2$ the sign rule gives at least one zero $\lambda_k\in[\sqrt{k^2-1},k]$. Choose one in each interval and form $H$ in (19). This product converges locally uniformly since $\sum \lambda_k^{-2}<\infty$. By Euler's sine product,

$$
\frac{H(z)}{F_*(z)}
=\prod_{k\ge2}\frac{k^2}{\lambda_k^2}
\prod_{k\ge2}\left(1+\frac{\lambda_k^2-k^2}{k^2-z^2}\right).
$$

The first product is finite and positive. Outside the disks of radius $1/4$ about the integers, the second product tends to one as $R=|z|\to\infty$. Indeed the sum of $|k^2-z^2|^{-1}$ is $O((\log R)/R)$. For $R/2\le k\le 2R$, one of $|k\pm z|$ is at least $R$ and the other at least $\max(1/4,|k-R|)$. The two outer ranges cost $O(1/R)$.

It follows that off the disks for large $R$, $|H(z)|$ is bounded above and below by positive constants times $R^{-3}e^{\pi|\operatorname{Im}z|}$. The quotient $F/H$ is entire, since all the chosen zeros are distinct and mirrored by evenness. It is $O(R^3)$ off the disks and the same bound holds globally at infinity by the maximum principle. It is therefore an even polynomial $1+bz^2$. If $b\ne0$, the samples $z=\sqrt{k^2+k}$ lie outside the disks for large $k$ and give $|F(z)|\ge c/k$, contradicting (20). This proves $F=H$.

Conversely, for any choices in (19) the upper bound on $H$ extends over the disks by the maximum principle with an adjusted constant. Lemma 3 applies. At each positive sample, counting the negative factors gives the required sign, with zeros allowed at either endpoint of each interval. Thus the sample norm is one. The approximation in Section 7 realizes every such $H$ by finite strict certificates, completing the proof.

## 7. A limit for every fixed norm and threshold

For $1\le q\le\infty$ and $L>0$ define $\sigma_q(L)$ as the infimum of the numbers $\sigma\ge0$ such that some even entire $F$ satisfies

$$
F(0)=1,\qquad |F(z)|\le C_F e^{\sigma|\operatorname{Im}z|},\qquad
\|(F(\sqrt i))_{i\ge1}\|_q\le L.
$$

This infimum is finite, using $\operatorname{sinc}^4(Az)$ for sufficiently large $A$.

**Theorem 5.** With $p,q$ conjugate and all parameters fixed,

$$
\lim_{N\to\infty}\frac{\kappa_p(N,L)}{\sqrt N}
=\lim_{N\to\infty}\frac{\mu_q(N,L)}{\sqrt N}
=\frac{\sigma_q(L)}{2}.
\tag{21}
$$

The infimum is attained. The limit is positive except when $q=\infty$ and $L\ge1$. In particular $\sigma_1(1)=\pi$.

**Proof.** By (4) it suffices to treat $\mu_q$. Along any subsequence with finite limiting degree ratio $b$, use minimizing certificates with grid bound $\max(1,L)$. The compactness argument of Section 6 gives an admissible $F$ with $\sigma=2b$ by taking finite sample norms first. This proves the lower estimate.

Conversely let $F$ be admissible for $\sigma$. Fix $\varepsilon>0$ and define $G(z)=F(z)\operatorname{sinc}^2(\varepsilon z)$. Its sample norm is strictly below $L$, since $\sup_{t\ge\varepsilon}|\operatorname{sinc}t|<1$. It has rate at most $\sigma+2\varepsilon$. We approximate $G(\sqrt x)$ on $[0,N]$ by polynomials of degree at most

$$
d=\left\lceil(\sigma/2+2\varepsilon)\sqrt N\right\rceil.
$$

Put $x=N(2-u-u^{-1})/4$. On either circle $|u|=e^{\pm s}$, $|\operatorname{Im}\sqrt x|\le\sqrt N\sinh(s/2)$. By Cauchy's formula the Laurent coefficients of $G(\sqrt x)$ in $u$ have bounds

$$
C_F\exp\big((\sigma+2\varepsilon)\sqrt N\sinh(s/2)-|k|s\big)
$$

at index $k$. Symmetry under inversion pairs the terms of indices $\pm k$ into polynomials in $x$ of degree at most $k$ for $k\ge0$. Truncate at $|k|\le d$. On $|u|=1$, the geometric tail is exponentially small in $\sqrt N$ on choosing $s>0$ small and fixed so that

$$
(\sigma+2\varepsilon)\sinh(s/2)<(\sigma/2+2\varepsilon)s.
$$

This convergence also holds locally uniformly in complex $x$ since a preimage $u=\exp(2\mathrm i\arcsin\sqrt{x/N})$ has $|\log |u||=O(N^{-1/2})$ on compact sets. Normalizing the polynomial at zero preserves convergence and the strict sample bound for all sufficiently large $N$, as even $N$ times the uniform interval error tends to zero. Letting $\varepsilon\downarrow0$ and infimizing gives (21).

Compactness along the minimizing sequence now proves attainment. A zero limit would require a bounded entire function equal to one at zero, hence the constant one, admissible exactly in the stated exceptional cases. The value for $q=L=1$ follows from (2).

Finally for each $H$ in (19) apply the construction with $\sigma=\pi$ and $\varepsilon=1/j$. Take increasing thresholds $N_j$ so the normalized approximant works for $N\ge N_j$ and differs from $H(z)\operatorname{sinc}^2(z/j)$ by at most $1/j$ on $|z|\le j$ after substituting $x=z^2$. Use the $j$th approximant for $N_j\le N<N_{j+1}$. It converges locally uniformly to $H$ and the degree ratio tends to $\pi/2$ by (2) and the construction. This proves the realization assertion of Theorem 4. $\square$

## 8. Consequences for discrete data

The following are upper bounds, in the direction of [Foster and Krasikov, Theorems 1.3–1.5](https://intlpress.com/site/pub/files/_fulltext/journals/maa/2000/0007/0004/MAA-2000-0007-0004-a001.pdf#page=2). The distinction between the continuous coefficient box and a discrete alphabet matters in every application.

**Distinct sets and equal sums of powers.** Two subsets of $\{0,\ldots,N\}$ agreeing in their power sums of degrees $0$ through $M_N$ are identical. Here degree zero means cardinality. Otherwise subtract their indicator polynomials and remove the common power of $z$ at the start. After a possible overall sign change this gives a polynomial from Section 1 with a zero of order at least $M_N+1$ at one. This is the distinct-set, bounded-range version of the Prouhet–Tarry–Escott obstruction.

**Reconstruction from one specified letter at a time.** Set $K(n)=M_{n-1}+1$ for $n\ge2$. For all sufficiently large $n$,

$$
K(n)\le\left\lceil\frac{\pi}{2}\sqrt{n-1}\right\rceil-1 .
\tag{22}
$$

A word of known length $n$ over any finite alphabet is determined by the counts, with multiplicity, of the scattered patterns $\ast^h c$ for $0\le h<K(n)$ and letters $c$. Here $\ast$ matches any letter. Indeed with positions starting at zero the count is

$$
\sum_{j=0}^{n-1}\binom jh\mathbf 1_{\{x_j=c\}}.
$$

Subtracting the counts for two words yields precisely the falling factorial moments of the difference of the two indicator vectors, up to $h!$. Use the preceding set result.

Even the data for **exactly** $K=K(n)$ positions with just one specified letter, in all possible positions, suffice. For a fixed $h,c$, sum the length-$K$ counts with letter $c$ at position $r$ (now numbered from one), weighted by $\binom{r-1}{h}$. Each occurrence of $\ast^h c$ is then counted $\binom{n-h-1}{K-h-1}$ times by choosing its other positions. This positive factor can be divided out. The ordinary $K$-deck gives the one-letter data by summation. For the distinction between fixed word length and implications uniform in length, see [XXVIII](weak-decks.md) and [Angal et al., Section 1](https://arxiv.org/pdf/2610.41110v1#page=2).

There is also a constraint on possible collisions close to this bound. Suppose two distinct binary words of length $n$ agree on all the one-letter counts through length $k$ with $k/\sqrt n\to\pi/2$. Remove their common prefix and take the difference of the remaining one-indicators, normalizing its leading sign to $+1$. The polynomial has order at least $k$ and may be padded with trailing zeros to degree at most $n-1$. By (2) and Theorem 2 its initial segment of any fixed length eventually agrees exactly with

$$
+1,\ -1,-1,-1,\ +1,+1,+1,+1,+1,\ -1,\ldots .
$$

Reversing the words gives the same statement starting at the last disagreement, with its own sign normalization. Reversal preserves the moments up to the given degree by the substitution $j\mapsto n-1-j$. This is conditional on existence of such pairs.

**A single position in a signed shuffle.** Use the model of [XXVIII, Section 6](weak-decks.md). There are $n$ ordered letters with unknown signs. Assign each of $K(n)+1$ distinct values independently and uniformly to a letter. List them in letter order and, within a letter, in increasing or decreasing order according to its sign. The distribution of the **position of the smallest value** determines the entire sign word.

Indeed, conditional on the smallest value receiving letter $i$ numbered from one, the number of values after it is binomial with $K(n)$ trials and success probability $(n-i+1)/n$ for a positive letter, $(n-i)/n$ for a negative one. Two sign words giving the same distribution therefore have, by the factorial moments of orders $1\le h\le K(n)$,

$$
\sum_{i=1}^n b_i\big((n-i+1)^h-(n-i)^h\big)=0,
$$

where $b_i$ is the difference of their positive-sign indicators. The polynomials $(t+1)^h-t^h$ form a basis through degree $K(n)-1$ by their distinct degrees and leading coefficients $h$. The set result applied at the indices $t=n-i$ gives $b_i=0$ for every $i$.

These arguments leave open the size of the error below the leading term in (2), how much smaller the maximum can be with ternary coefficients, and explicit evaluation of the general limit in (21) beyond special cases.
