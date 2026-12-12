# Working notes IX–XLII · Evidence and scope

**13 December 2026** · English research drafts with a [Chinese overview](README.md)

The results below were developed and checked with AI assistance in Codex. Separate internal readings were used to look for gaps. They do not constitute external peer review. The literature checks are targeted and cannot establish priority.

## XLII · Stability at prescribed least eigenvalue

[Manuscript](papers/least-eigenvalue-stability.md) · [Frenzen and Fischer](https://doi.org/10.1137/0614006) · [Tabata](https://www.sciencedirect.com/science/article/pii/S0024379516303640)

The prescribed-eigenvalue problem extends the singular minimum question. The global stability estimate uses the strict envelope and local theorem from [XXXIX](papers/pierce-large.md), the singular equality characterization in [XL](papers/pierce.md), and the all-order exponential lower bound from [XLI](papers/lieb-marcus.md).

Independent checks covered the one-sided derivative at $t=1$, the projection of the Gram gradient, the summable diagonal errors in (9), and the concentration argument in (12). For the expansion, the checks included path endpoints, exclusion of returning paths, the absolute majorant at $1/8$, the symmetrized product derivative in (18), and both sharpness examples. For the simplex with one isolated coordinate the ratio $b/\epsilon$ is $n(n-2)/(n-1)^2$. The proof gives no explicit order or small-parameter threshold, and no optimal global stability constant.

## XLI · Quantitative Lieb and Marcus inequalities

[Manuscript](papers/lieb-marcus.md) · [AIRR v1, §7, pp. 13–14](https://airr.science/papers/ARR-2026-2QFNHA1BMR8MTBCX/versions/v1/ARR-2026-2QFNHA1BMR8MTBCX-v1.pdf#page=13) · [Grone and Pierce, 1988](https://doi.org/10.1137/0609016)

The manuscript uses the problem numbers printed in the source PDF. The source supplies the motivating questions and extremal examples. The real general-block proof uses a mixed logarithmic derivative. For complex blocks the new direction of the exponent comparison is an inequality uniform at fixed block sizes. It complements the roots-of-unity obstruction in the source. The source's Theorem 1.5 has a packing bound for the Marcus deficit. For the base cases in §7 we use the earlier $1+S/n$ bound of Grone and Pierce.

Checks included the opposite conjugation conventions in (2), the factorials of the two evaluation maps, phase normalization before the two-by-two calculation, the contraction estimate on the real interval $0<S\le1/10$, and the root substitution and singular-value norm in (10). Separate internal readings also verified the one-sided variation in (11), both components in (12), the exponential constant, and the two substitutions leading to the quartic polynomial in (14). Conjectures 7.2–7.4 are addressed in full. Conjecture 7.1 remains open in this draft beyond the indicated bounds.

The appendix raises the linear coefficient from $1/9$ to $1/8$. Independent readings checked the two deletion bounds, the row interpolation including the case $z\le r$, the expansion of $B(r)$, the affine reduction, and the sextic at its second endpoint. The exponential inequality and the sharp block exponents are unchanged.

## XL · Pierce in every order

[Manuscript](papers/pierce.md) · [Frenzen and Fischer, SIAM J. Matrix Anal. Appl. 14 (1993), 74–81](https://doi.org/10.1137/0614006)

The theorem addresses the complex singular correlation problem and the full equality orbit stated in the linked paper. That paper proves strict decrease of the simplex values. The appendix supplies both strict decrease and the stronger consecutive gap used in (16). No earlier note in this repository is a premise. Searches by the conjecture's name, singular correlation matrices and permanent minimization did not identify an all-order proof in the material checked. This search cannot rule out another proof.

The proof was developed and cross-checked in separate internal readings. The checks included the order of deleted indices in $B$, the multiplier of the normalized permanent, the imaginary part in $s^*TW$, the conjugate-linear cancellation (8)–(10), the zero cases $g=0$ and $V=0$, and the sign of the retained term in (6). In (15) all summands are nonnegative before any division by a bound on the smallest coordinate. In (18) the scaling uses $d=2\rho/n$ and the gap $d^2/4$. The argument with $F(p)$ in §6b covers every $n\ge5$. Orders three and four use (13) and (14) directly.

The expansion at $q=3/2$ in §6c was checked independently by polynomial expansion and by exact evaluation at seven distinct integer points for the two degree-six polynomials. The appendix's eight cross-multiplications were checked with integers using the displayed recurrence. The integral calculation and the ratio of successive error bounds were reviewed separately. These are supporting checks for the written argument. The draft has no external peer review or proof-assistant certification.

## XXXIX · Pierce in sufficiently large orders

[Manuscript](papers/pierce-large.md) · [Frenzen and Fischer, 1993](https://doi.org/10.1137/0614006) · [Tabata, 2016](https://www.sciencedirect.com/science/article/pii/S0024379516303640)

The external input on the simplex sequence is its strict decrease. The integral for its limit and the two further asymptotic terms are derived in §5. A search for the conjecture, singular correlation matrices, large orders and the value $e/2$ did not identify a prior proof of the large-order statement in the results checked. The result in [Note XXXVIII](papers/pierce-five.md) for order five is logically independent of the proof here.

Independent internal readings checked the complex inner product convention in (1), the factor $2m-1$ in (3), the Rayleigh constraint even at a multiple bottom eigenvalue, and differentiation of the minimum using a touching ray. For the upper bound on the largest squared kernel coordinate, positivity of $1-2\rho M$ precedes multiplication. The descent to smaller principal submatrices uses a strict bound in each fixed dimension, with compactness.

The stability proof was reviewed separately. Checks included the second variation in real and imaginary directions, the path and cycle factorials, the integrated remainder bound at $s=1/8$, and the three-index subtraction in the linear term. The cross term in §7b uses $Eu=0$ on both sides and gives the error in (7.3). Both extremal slopes have explicit sequences. The proof does not provide a numerical cutoff or a verification of every order between five and the asymptotic regime.

## XXXVIII · Pierce in order five

[Manuscript](papers/pierce-five.md) · [Frenzen and Fischer](https://doi.org/10.1137/0614006) · [Grone and Pierce](https://doi.org/10.1137/0609016)

Frenzen and Fischer state the problem and prove strict decrease of the simplex values. The general Frobenius inequality yields $5/4$ at order five. At order four one can use [Barrett, Hall and Loewy](https://doi.org/10.1112/S0024611599011909) and the [seven explicit vectors in Sra, Lemma C.5](https://hexagonmath.org/pdf/2610.00729v1#page=24). Searches for Pierce, singular correlation permanents, order five, the value $185/128$ and the simplex formulation did not locate an earlier order-five proof in the results examined. These searches cannot settle priority.

Separate internal checks covered the odd cycle expansion, all spectral coefficients through degree four, the complementary-minor identity, and the projection onto the edge space with zero row sums. The row estimate used in (8) is $2\mathcal E/3$. It follows by minimizing on the other six edges. The estimate allows complex phases. The outer range includes all cases with extra kernel vectors. In the intermediate range the lower bounds in (4) at $x=.16$ and $x=1.1$ exceed $.725$ and $.765$ respectively. In the small range the last quadratic in §6 exceeds $.06$ throughout. The gain $x/50$ follows in all ranges. The arithmetic uses rational comparisons throughout and requires no floating-point optimization. The extension to a prescribed least eigenvalue uses cumulative coefficients. After bounding the cubic moment the factor is at least $1/2+t/3-t^2/96$ in the inner sum of §8. The general conjecture above order five is outside this result.

## XXXVII · Rank and immanants

[Manuscript](papers/rank-immanants.md) · [Pate, Corollary 1](https://doi.org/10.1112/jlms/s2-46.1.65) · [Capelli scalar in the opposite order](https://sites.math.rutgers.edu/~sahi/Reprints/13Capelli-ERT.pdf#page=2)

The rank-free immanant comparison follows by inducing the sign characters of the column groups. The new comparison studied here factors in the ambient dimension, before summing over block partitions. In the intermediate range the quantitative estimates give a further positive increment. Sharpness is claimed for the identified regimes over all loopless multigraphs, and separately for the universal overlap constant in (7).

Independent readings covered the Capelli eigenvalue shift, Pieri dominance, Haar normalization and the exchange arguments in both graph regimes. In the sparse test the first nonmatching complement on a basis-exchange path is still colorable. In the dense test the spanning color may depend on the partition and the component. The overlap bounds were checked with complex adjoints, changing frames at each step, and the complementary diagram reversed. The improved stretch in §8 uses the geometric mean of the successive scalar ratios.

[Grone and Pierce](https://doi.org/10.1137/0609016) give the Frobenius comparison used for context in §8. For (16) we checked the derangement count by ordered slots, the contributions with two, three and four distinct indices in the second moment, and the endpoint arithmetic after rounding the group count down. The use of [Lieb's inequality](https://doi.org/10.1512/iumj.1967.16.16008) permits singular correlation matrices. None of these estimates identifies the minimum for general singular correlation matrices.

## XXXVI · Kirchhoff symmetric functions

[Manuscript](papers/kirchhoff.md) · [Siegl, Definition 5.6](https://arxiv.org/pdf/2610.25036v1#page=26) · [Problem 6.5](https://arxiv.org/pdf/2610.25036v1#page=27)

The question asks for a combinatorial interpretation. The two cancellations and the bipartite coloring give a finite membership rule over all loopless multigraphs, independent of the answer. The complexity requirement in [Pak and Robichaux](https://www.math.ucla.edu/~pak/papers/ConGap18.pdf#page=2) is stronger. We establish it for the class in §10. A targeted search for the function name, author and arXiv identifier found no later general interpretation in the results examined.

We checked the normalization against v1 equations (2.28), (2.30), (2.31) and (5.6). The squarefree Frobenius extraction avoids dependence on the discrepant factor. The unrefined numerical lower bound follows already from [Pate, Corollary 1](https://doi.org/10.1112/jlms/s2-46.1.65). Its proof here yields the graph equality test. The support and the upper equality case use [Gamas](https://arxiv.org/pdf/0906.4769#page=1) and [Dias da Silva's rank partition theorem](https://ems.press/content/serial-article-files/44686?nt=1#page=5).

Independent internal readings checked the half matching on cyclic columns and repeated vertices, transport of the row bijections, the hook multiplicity, alternating paths of length zero, and recoloring with parallel edges. We also checked the Jacobi–Trudi correction, the cycle trace and the Vandermonde sign. Auxiliary shapes in (9) can be larger than the input shape. For $d=(2,2)$, $\tau=(1^4)$, $i=3$ the shape is $(2,2,1)$. The enumeration bound in §10 includes all such shapes. The elementary-positivity characterization in §7 concerns the vertex-refined function on simple graphs only.

## XXXV · Binary subsequence triples

[Manuscript](papers/binary-triples.md) · [Nilforoushan and Parvaresh, Lemma 7.1](https://arxiv.org/pdf/2609.23106#page=14) · [Theorem 7.12](https://arxiv.org/pdf/2609.23106#page=19)

The order $n^9$ and the four data determining the 3-deck are earlier results. The Cartan-group attainable set is described by [Ardentov, Le Donne and Sachkov](https://arxiv.org/pdf/1810.03869#page=9). The lower envelope for the half-mean of the minimum follows also from [Cornilly, Rüschendorf and Vanduffel](https://doi.org/10.1016/j.insmatheco.2018.07.002). We give direct moment calculations with the translation by $r/2$ in both word coordinates. The counting results in this manuscript have an independent proof from the general group estimates in Note XXX.

Separate internal readings checked the two integer switches, the central reserve, the continuous choice of fixed-area paths and the area-preserving deformation. The exact filling argument applies after the two exceptional cases in Section 5. In an exchange loop both differences from the root ideal are used. This permits the downward steps to stay in the same band. Only elementary triangle and four-cycle images are needed to control the winding number.

For sharpness we checked the conditional moment inequality and both possible limiting extremizers at the symmetry point. Columns close to either coarse probability grid are discarded. The negative local error is relative to the actual integer contents and pair count, with the normalized parameters in the stated compact ranges. The proof determines the order of the loss without a second asymptotic coefficient. [Baker's theorem](https://doi.org/10.1112/S0025579300003843) gives transcendence of the two optimal pair ratios. The arithmetic nature of the maximum section value itself remains undetermined.

## XXXIV · Scattered pairs and the growth series of A140348

[Manuscript](papers/word-comparisons.md) · [OEIS A140348](https://oeis.org/A140348) · [Lejeune, Rigo and Rosenfeld, Theorem 11](https://arxiv.org/pdf/2001.11732#page=8) · [Vuksanovic and Hildebrand, Theorem 1](https://arxiv.org/pdf/2012.05198#page=3)

The OEIS comments raise rationality as a possibility. The identification with ternary 2-binomial equivalence is published work. The volume of the triangle body is also a published input. The argument uses that value to find the leading coefficient, proves a negative correction of sharp order and applies the [Pólya–Carlson theorem](https://arxiv.org/pdf/2312.00428#page=1). No value for a limiting coefficient of the correction is asserted.

The graph count has a separate proof from Note XXX. Internal checks covered deletion of vertices with no free edges, the cancellation of first-order changes in the inserted masses, the number of groups to round, and the independent correction of each ordered pair. The contraction factor in Lemma 3 depends only on the graph size and the contents. This ensures a common set of fixed counts when rounding a whole section.

For the sharp lower bound on missing grid points, Section 5 uses a small box near a limiting cycle, two independent thresholds and an affine tangent bound. We checked the shortest cycle choice, the case of a triangle, and that the last estimate never divides by the last extrapolated value. Extending to additional vertices uses one large atom at each old neighbor. The final grid discrepancy uses bounded one-dimensional complexity. The cancellation in the content sum requires positive degrees, which explains the qualification on isolated vertices. Different transcendental volume factors are not assumed algebraically independent.

## XXXIII · Ranked tournaments with a prescribed gap

[Manuscript](papers/weighted-dice.md) · [Schaefer, Questions 4.4–4.5](https://arxiv.org/pdf/1706.08986#page=8) · [Alon, Section 4](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=7) · [Companion covering argument](papers/pairwise-probabilities.md)

The weighted question leaves the dependence on weights open. Here equal weights give equal winning probabilities, higher weights require strict increases, and the first gap is measured from one half. At zero required gap all inequalities remain strict. The upper bound covers simple oriented graphs with fair omitted pairs. We make no assertion that arbitrary numerical probabilities are feasible. Alon's order conversion already supplies a qualitative method for monotone weights. The bounds here quantify the joint dependence on the number of vertices, ranks and the gap.

Independent internal checks of the construction covered the unchanged order of guests in the reflected blocks, cancellation of comparisons between hosts, padding to an even common face count and the smallest nonzero gap. For the fair lower bound we conditioned on the ranks before applying the fixed-subset argument of Note XXXII. The typical model is uniform over rank surjections with independent orientations. In the support bound the nearest-level classification may use unknown thresholds. Its possible weak segmentations are counted in Section 4.1. At small gaps we compare all directed probabilities and their complements, using two perturbations per difference so that the sign count includes exact ties between winning probabilities on different edges. The polynomial argument in Section 4.2 is self-contained.

## XXXII · Pairwise comparison volumes and tournament advantages

[Manuscript](papers/pairwise-probabilities.md) · [Vuksanovic and Hildebrand, equation (6.1)](https://arxiv.org/pdf/2012.05198#page=20) · [Alon, Section 4](https://web.math.princeton.edu/~nalon/PDFS/voting.pdf#page=7)

The sample space has one uniform coordinate per unordered pair. The two log-volume asymptotics allow errors of order $\binom n2$. Theorem 2 uses an additive advantage above one half. Its typical upper bound allows arbitrary independent real laws. Its construction uses fair dice at the endpoints in Section 3 and general weights for intermediate targets.

The qualitative realization of small skew-symmetric deviations has a precedent in [Akin, Theorem 4.14 and Corollary 4.15](https://arxiv.org/pdf/1901.09477#page=28). [Angel and Davis](https://arxiv.org/pdf/1610.08595#page=7) give equal advantages of order $1/n^2$ with linearly many faces. The questions of strict wins, a uniform lower bound on all winning probabilities, and equal winning probabilities have different requirements. The dependent volume bound uses known weighted ordering and discrepancy estimates, with proofs included. Targeted searches did not establish priority for the quantitative statements.

Two independent internal readings checked the finite-support reduction, triangular determinant, mirror construction and column sums in the quantile cover. Further checks covered the support count with block boundaries, the rounding of the box parameter, the packing after duplication of the receiving variables and the symmetrization of the convex ordering polytope. For the restriction at the end of Section 5 the orientation is sampled only after fixing the set of edges. The count of centers is unchanged when passing to those coordinates.

## XXXI · Cyclic comparisons

[Manuscript](papers/cyclic-probabilities.md) · [Vuksanovic and Hildebrand, Theorem 2](https://arxiv.org/pdf/2012.05198#page=4) · [Their question on the decay rate](https://arxiv.org/pdf/2012.05198#page=20)

The sampled objects are uniform target lists. Theorem 1 determines the exponential rate and the leading coefficient of the failure probability. The two-sided estimate of the positive correction uses a tilted symmetric walk. The rate and first term require only Section 5 following the feasibility argument. The nontransitive volume in (2) is unconditional.

Separate internal checks covered the endpoint optimization, common cut and three-atom construction, singular matrices for targets on the boundary, the four-variable integral, and the Jacobian for conditioning on one failed cut. For (19) the two pieces on opposite sides of the jump must survive and their endpoint difference is bounded in magnitude by the jump size. Only the suffix pays the exponential factor. At the last cut the length-one jump test controls the penultimate position. In Section 7 each regular image point has exactly one preimage with $R>S$. This gives a single Jacobian integral on that side.

[Csikvári and Nagy](https://arxiv.org/pdf/1407.7873#page=16) and [He et al.](https://arxiv.org/pdf/1709.05143#page=20) give related one-sided results. [Bogdanov, pp. 248–253](https://www.mathnet.ru/eng/mp346) treats a common threshold and refers to a more general construction in [Trybuła 1965](https://doi.org/10.4064/am-8-2-143-156). The full texts of that earlier article and [Suck 2002](https://doi.org/10.1016/S0165-4896(02)00020-3) have not been audited here. We give the feasibility criterion as a self-contained route to the volume results. The dependence calculation in Section 8 is an elementary comparison for the cycle.

## XXX · Directed products and cancellative growth

[Manuscript](papers/directed-growth.md) · [Grigorchuk, Problem 4](https://arxiv.org/pdf/2611.16279#page=7) · [Earlier Problem 2](https://arxiv.org/pdf/1111.0512#page=20) · [Biswas, Section 9](https://arxiv.org/pdf/2605.10691#page=15) · [Nilforoushan and Parvaresh, Conjecture 8.1](https://arxiv.org/pdf/2609.23106#page=20)

The growth function in Theorem 1 counts products of length at most $n$. Grigorchuk's [1988 structure theorem](https://www.mathnet.ru/eng/mzm4364) supplies the virtually nilpotent group of left quotients. The manuscript proves a positive normalized limit and a power saving. The earlier display (8.3) also puts the letter $d$ on the left of the proposed limit. We answer the existence question and give an example distinguishing this limit from the growth degree. Section 8 includes a separate translation proof of the lower bound.

The other two theorems concern exact lengths. Separate checks addressed the finite-state period, the distinction between the ordinary and kernel lattices, equal-cost positive pairs, the first-layer discrepancy of cycle erasure and the loss from reconnecting compressed cycles. In the maximum-fiber estimate all compatible states above one fixed quotient state must use the same group element downstairs. Equation (11) and the preceding rounding argument enforce this. The interior criterion applies to group points in the indicated length slices. For sets containing the identity the ambient group for the shape is the subgroup generated by the steps.

The converse covering implication is earlier work. The numerical exponents for symmetric balls have a separate history, including the results collected by [Bodart, Section 2.3](https://arxiv.org/pdf/2306.10381#page=10). The manuscript uses a two-step compression related to Stoll's lemma and makes no claim of a record for symmetric balls. The [Omega Institute](https://the-omega-institute.github.io/trureturing-mdbook/Library/Words/nilforoushanparvaresh2026kdecks.html) already records the conjectured order of the deck count and a construction using positive pairs. We checked that description, without auditing the formal proof files. The further statements here include the leading volume, a power saving and the largest section for a shorter deck.

## XXIX · A sharp constant for bounded coefficients

[Manuscript](papers/multiplicity.md) · [Borwein, Erdélyi and Kós](https://kosgeza.web.elte.hu/publications/387-396.pdf#page=2) · [Foster and Krasikov, Theorems 1.1–1.5](https://intlpress.com/site/pub/files/_fulltext/journals/maa/2000/0007/0004/MAA-2000-0007-0004-a001.pdf#page=2) · [Erdélyi, Sections 1–2](https://arxiv.org/pdf/1406.2560#page=2)

The extremal order at one divided by the square root of the degree tends to $\pi/2$ for the full real or complex coefficient box with constant term one. The previous $2\sqrt{\log 2}$ benchmark is sharp within the interval-nonnegative auxiliary class of Foster and Krasikov. The shifted Chebyshev test here pays the absolute value at each grid point and can change sign. The estimate in (9) is one-sided. We do not claim a sharp lower-order expansion or an explicit threshold for sufficiently large degrees.

Independent readings checked the grouping of residues before passing to the limit, the coefficient in the low-frequency excess, the cotangent identity and folding of the integral, the sign of the midpoint correction at a cusp, and the regular second derivative estimate at both ends. The positive jump sum needs a lower bound only on compact windows of the scaled index. The finite contour proof was checked separately, including the grid interpolation estimate and the incomplete residue blocks. Further checks covered the ranges in (18), reality and factorization of all critical limits, and the Laurent truncation and diagonal construction for fixed exponents and thresholds. The proof uses no numerical optimization.

The applications to distinct sets, one-letter subsequence statistics and signed shuffles use the upper bound. The matching lower bound permits arbitrary real coefficients in the box. No matching lower bound for ternary coefficients or word reconstruction is claimed.

## XXVIII · Weak subsequence data

[Manuscript](papers/weak-decks.md) · [Dudík and Schulman, §5.3, Question 1](https://users.cms.caltech.edu/~schulman/Papers/reconstruction_subsequences.pdf#page=11) · [Angal et al., §1 and Lemma 2.1](https://arxiv.org/pdf/2610.41110v1#page=3)

Theorem 1 concerns the implication uniformly over lengths. The original tests use exactly $r$ specified positions and lengths from $r$ through $h$. We checked their conversion for common length at least $r$, including the distinction from a single exact-length deck. In Theorem 2 the commutator has a prescribed leading coefficient and avoids **all** the tested higher degrees. Theorem 1 retains the unit difference on an ordinary pattern after the smaller truncation in Section 4. Independent checks covered the right-fraction identity, the trailing wildcard recurrence, the polynomial growth bound and the intersection argument. The length bound concerns a prescribed separation and does not settle Question 2 on shortest collisions.

Theorem 4 treats sources closed under contiguous factors. Independent readings checked the target closure by applying inclusion-exclusion to common contexts, the Lie algebra projections, removal of rational denominators along the lower central series and the bit lengths in the rank test. The polynomial decoder can be represented by a circuit. Theorem 5 concerns signed alphabets of equal length at a single permutation size, with a separate check for size one. The all-size identification result of [Gnedin and Olshanski, Corollary 35](https://arxiv.org/pdf/math/0508131v2#page=28) is earlier work.

## XXVII · Exchanging exact permutation statistics

[Manuscript](papers/factor-swaps.md) · [Siegl, Problems 6.12 and 6.13](https://arxiv.org/pdf/2610.25036v1#page=29) · [Fulman and Petersen, Proposition 3.4](https://arxiv.org/pdf/2004.01659#page=14) · [Petersen, §§3–5](https://arxiv.org/pdf/math/0508041#page=12)

Theorem 1 constructs the two requested maps. The decorated product and the commutation identities are classical. The proof passes from decorated factorizations to exact statistics using reversible codes, finite subtraction and division by two. Independent checks covered the inverse sort, the two endpoint conditions in (4), the base level for even alphabets, the reverse traversal of a two-edge cycle and the nonexact step in the worked example. No complexity bound or Schur positivity claim for Conjectures 6.9 and 6.11 is made.

Theorem 3 keeps alphabet parity matched and uses the first sign rule (3). Right peaks and interior peaks cannot in general be exchanged unchanged. A witness for opposite even first signs at every $n\ge3$ has its only descent at $n-1$. The separate mixed descent and left-peak calculation was checked in both orders, including the division by four.

Theorem 4 handles any nonidentity reordering at a fixed product. The two possible equal-bit counts in (7) were checked separately. The derivation of (8) was checked by contracting and reinserting two consecutive equal-letter values. The fixed-entry support argument includes the exceptional case of size three. Sufficiency uses the nonnegative integer and binary arrays with fixed margins and the same subtraction procedure as before. The supplementary two-factor construction uses [Robinson–Schensted and evacuation](https://arxiv.org/pdf/1806.07429#page=4).

## XXVI · Inverted roots and Toeplitz minors

[Manuscript](papers/compatible.md) · [Siegl, Problems 6.1–6.3](https://arxiv.org/pdf/2610.25036v1#page=26) · [Leake and Ryder, Theorem 3.5](https://www.numdam.org/item/ALCO_2019__2_5_781_0.pdf#page=11) · [Ferudun, weighted root deletions](https://eulersolve.org/papers/aim-linear-algebra-0012/)

Theorem 1 answers Problem 6.1 for all claw-free graphs, with the convention in Definition 2.14. The sign-averaging proof and the rectangular Schur limit both allow zero weights. The common interlacing argument was checked with unequal input degrees, repeated inverted roots and vanishing constant terms. A separate reading checked that every projected tensor entry has at most one monomial, that the skew determinant uses the conjugate shape, and that the degree bound in (8) permits clearing the common denominator.

The normal form in (8) recovers Ferudun's earlier weighted deletion result by reversal. The passage from an arbitrary compatible family to that form uses Lemma 2. The clique conclusion supplies examples for Problem 6.2. We make no claim of a characterization in 6.2 or 6.3 or of joint coefficientwise Schur positivity in all vertex weights.

For Theorem 5 we checked the geometric exception and common annulus against [Dyachenko, Theorem 1 and Lemma 13](https://arxiv.org/pdf/1608.04440#page=7) and the summable factorization against [Kwaśnicki and Wszoła, (2.14)](https://link.springer.com/article/10.1007/s00209-025-03829-0#Equ14). Independent readings checked the zero-free limit at every pole, both factorial operations in the symmetric truncation and the limiting Cauchy–Binet argument for the bilateral convolution.

## XXV · Generalized spiders and line graphs

[Manuscript](papers/line-graphs.md) · [Shelburne and van Willigenburg, §5](https://arxiv.org/pdf/2409.00943v2#page=23) · [Pawlowski, Theorem 2.31](https://www.numdam.org/item/ALCO_2022__5_1_1_0.pdf#page=10) · [Siegl, Theorem 5.1](https://arxiv.org/pdf/2610.25036#page=24)

Theorem 1 gives Schur positivity for all generalized spiders via the line graphs of trees. The three coefficients in Proposition 2 refer to the shapes in the last paragraph of the cited preprint. Independent readings checked the local permutation signs, the common words on the two sides of (2), the division by parallel-edge factorials and the changes between $n$ and $n+1$ variables in (3). The set-coloring corollary uses ordinary Schur coefficients, with the expansion in [Marberg, Remark 1.7](https://arxiv.org/pdf/2312.16474#page=2).

The cycle replacement uses ordered first and last colors and divides by the factorial of the number of new pendant edges. In Theorem 3 both directions of the characterization were checked, including the case of three paths with one direct edge. This characterization is for representation (5). The positive sum in (6) includes every feasible multiplicity vector on the prescribed support. The [known negative line graph](https://arxiv.org/pdf/2607.26364v2#page=2) in Section 5 explains why this sum cannot be replaced in general by an individual graph.

Theorem 4 applies to [Angarone, Kim, Oh and Soskin, Conjecture 5.1](https://arxiv.org/pdf/2511.08969v1#page=27) for $k=2,r=1$ under the stated restrictions on individual target exponents. The orders of the minors and the skew shapes are unrestricted. Only the second case needs grouping over all multiplicities compatible with the fixed leaf assignments.

## XXIV · Distinct powers in arbitrary groups

[Manuscript](papers/distinct-powers.md) · [Sun, Conjecture 4.1](https://arxiv.org/pdf/1811.10503v6#page=14) · [Kourovka 20.100](https://arxiv.org/pdf/1401.0300#page=173) · [Ma, §9](https://arxiv.org/pdf/2611.13582v1#page=16)

Theorem 1 treats all sufficiently large sizes and all sizes with at most nine chosen generators per nontrivial finite cyclic subgroup. Its threshold uses [Müyesser and Pokrovskiy, Theorem 1.4](https://doi.org/10.1007/s00222-025-01328-x), which quantifies over the size of prescribed subsets. The bound on a smallest failure is finite but does not supply a practical search. Theorem 2 on more general exponent sets has different size restrictions. The trureturing records for [seven elements](https://www.trureturing.org/research/ma-2026-distinct-powers-seven/) and [the class bound four](https://www.trureturing.org/research/ma-2026-distinct-powers-four/) were consulted for scope. Their Lean developments were not used as proof inputs or rerun.

Small array arguments rely on the external computer-assisted classification by [Best et al., pp. 93–94](https://users.monash.edu.au/~davidwo/papers/LatinTransversals.pdf#page=10). The classifications and their hypotheses were checked against Table I, the identification of the unique six-row eight-symbol example and Theorem 5. Proposition 4 specifies the side for each translation in the nonabelian problem. Independent readings checked the four-row exchange, the boundary count, the common-coset obstruction and the reductions involving infinite-order elements.

For Sections 6–9, the eight- and nine-row permanents and replacement residues were checked by exact arithmetic. The three strings modulo twelve were checked for distinct sums and coverage of all 220 omitted triples up to translation. The tail-interval calculations for sizes 17 through 31 were checked using both subset expansion and inclusion-exclusion. Separate readings checked the two-color path count, the probability bound, the local neighbor counts, the exceptional ratio modulo 121 and the induction for classes of size nine. No full solution of the all-size conjecture is claimed.

## XXIII · Odd convolution powers at the type B endpoint

[Manuscript](papers/odd-narayana.md) · [Zeng, §4.1, pp. 10–11](https://arxiv.org/pdf/2610.19548v3#page=11) · [Krattenthaler, Theorem 1 and applications](https://arxiv.org/abs/2101.04225)

The question after Proposition 4.3 concerns explicit evaluations for odd powers $m\ge3$. Theorem 1 gives a bounded-size formula for every positive determinant size, including arbitrary nonnegative shifts. Theorem 4 specifies the minimal constant-coefficient recurrence for the normalized sequence from size one, with a separate rule for every specialization where exponential bases coincide. At zero we use polynomial continuation. The paper does not address general continuous interpolation parameters.

Independent checks covered the Laurent functional, both row reversal signs, the empty minor, and the monic limit in Lemma 3. For the recurrence, the divisibility in two independent variables and the divided rows at small sizes were checked before specialization. In the confluent Vandermonde calculation the signs of the cross differences and the negative group combine to give the argument $-t$ in (6). The leading coefficient, the relative next coefficient, the tie rule and the even and odd shifts at $t=1$ were rederived separately. The cubic example recovers the two by two value in Proposition 4.3. At zero the polynomial $W$ was checked by its consecutive ratio and its first $2r$ zeros.

## XXII · Three graphs at girth at least seven

[Manuscript](papers/three-graphs.md) · [Büyükçolak and Kuenzel, Table 1](https://arxiv.org/pdf/2612.08962v1#page=3) · [Note XXI, structural input](papers/girth-seven.md)

This is a further classification motivated by the girth bounds. The hypotheses are connectedness, minimum degree at least two and girth at least seven. With these hypotheses the classes well-ve-covered and well-ve-dominated coincide. Besides the two cycles, there is one subdivision of the complete graph on four vertices. The resulting upper bound of six for proper well-ve-covered graphs is not asserted to be sharp.

The necessity proof depends on Theorem 2 and Corollary 8 of Note XXI. Independent readings checked the five-center replacement, the two incompatible injections in Section 3, the coloring and matching counts, and the four tests for outside edges. The latter rely only on relabeling the induced subdivision. For sufficiency, the sixteen edge neighborhoods were checked against the six defining paths, and each reduction of a candidate set uses vertices of that same set. This step permits adjacent selections.

## XXI · Minimum degree three and girth seven

[Manuscript](papers/girth-seven.md) · [Büyükçolak and Kuenzel, Conjecture 5.6](https://arxiv.org/pdf/2612.08962v1#page=20) · [Earlier note on Conjecture 5.5](papers/girth-eight.md)

Theorem 1 gives an upper bound of six, with no claim of sharpness. Theorem 2 permits leaves and identifies the precise exception to efficient domination for a minimal independent ve-dominating set maximizing vertex coverage. Only components that are seven-cycles can have uncovered vertices. Section 10 extends BK Corollary 3.6 and Lemma 3.8 to this setting with the stated hypotheses.

The paper uses the maximization and private-neighbor method of BK Proposition 3.4. The argument at girth seven retains the cycles excluded in the original proof and analyzes their rotations. It does not assume the girth-eight domination result. The second part uses BK's block structure and develops a joint replacement of four centers.

Internal readers checked the exchanges in both directions. In particular, the three shared neighbors in Section 4 come from the same original set. The minimization in Section 5 allows the outside set to change. The two blocked centers in Section 8 must be different, and deleting both leaves a smaller independent ve-dominating set, without any assumption that the joint replacement was minimal.

## XX · Spectra of linear RSK

[Manuscript](papers/rsk-prefixes.md) · [Stelzer and Yong, Conjectures 5.5 and 5.8](https://link.springer.com/article/10.1007/s00029-026-01191-5) · [Zhang, 2026 report](https://zenodo.org/records/23655610)

Theorem 1 proves the two-row part of Conjecture 5.8 and gives an integer-spectrum test even before reduction. Theorem 2 covers specified families of longer compositions. The case of unequal two-part sums with the longer sum on the side having a weakly smaller first part is outside the proof. Non-integer and nonreal eigenvalues are distinguished throughout.

We checked the published margin convention and reduction theorem, the voting case and Zhang’s symmetric-square model, including his change of basis. The argument in Section 3 extends that construction to arbitrary symmetric powers with all column margins at least the exponent. The results already in Zhang’s report are not claimed as new.

Independent internal readings checked the insertion formulas, both three-column quotients, the count of reciprocal pairs, the endpoint tables and the inverse-square trace. In particular $a=q>p$ belongs to the real-spectrum quotient in Section 4.2. At that boundary the polynomial space in Section 4.1 would have one basis element too many. The longer-margin proof uses only simultaneous transposition of the table and margins, truncation and valid single-variable reductions. It never rearranges parts within one margin.

## XIX · Log-concavity of big descents

[Manuscript](papers/big-descents.md) · [Elizalde, Rivera Jr. and Zhuang, Conjecture 4.6](https://arxiv.org/pdf/2408.15111v2#page=28) · [SymCat status](https://www.symmetricfunctions.com/realRootedOpenProblems.htm) · [Lee's scope statement](https://github.com/kpcpark/big-descents-real-rooted)

The new argument treats one distribution shared by three pattern pairs. At weight one, formula (1) follows both from ERZ Theorem 3.5 and from the run decomposition of the binary words in their Lemma 3.6. The application to the full conjecture also uses earlier results on ten other distributions. Section 6 identifies those inputs, including the exact recurrence used to pass from ERZ Theorem 2.8 to Alexandersson's result on the 321 case. The external Lean statements and recurrence definitions were consulted. We did not rebuild those projects or formalize this manuscript.

Independent readings checked both derivations of the row, zero binomial entries at the boundaries, the two interval decompositions, the parity correction and all three cases of the sharp bound. The necessity argument takes a limit with $k=1$ fixed. The proof of the original unweighted inequality needs only Sections 2–4, followed by the distribution identifications in Section 6. Real-rootedness is not asserted for the exceptional distribution.

## XVIII · Girth eight in well-ve-covered graphs

[Manuscript](papers/girth-eight.md) · [Büyükçolak and Kuenzel, Conjecture 5.5](https://arxiv.org/pdf/2612.08962v1#page=19)

The source supplies [the distance-layer obstruction](https://arxiv.org/pdf/2612.08962v1#page=5), [efficient domination](https://arxiv.org/pdf/2612.08962v1#page=9), the three-center exchange and the [girth-nine argument](https://arxiv.org/pdf/2612.08962v1#page=15). The note isolates the two points at which an eight-cycle could interrupt that argument. Simultaneous deletion counts the blocked centers without excluding eight-cycles. The extra blocking pair creates another triangle of blocks and is handled first when two centers have degree two.

Two independent readings checked the graph hypotheses, the four private edges, why simultaneous deletion preserves coverage and minimality, the two possible pairs, the degree equality in the simultaneous replacement, and both relabelings of the cycle. The argument permits extra neighbors away from the displayed cycle. The girth-seven question with minimum degree three is treated separately in [Note XXI](papers/girth-seven.md).

## XVII · Exactly $p^3-1$ elements of order $p$

[Manuscript](papers/prime-cube.md) · [Asboei, §4](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5) · [Hall–Kulakoff congruence](https://arxiv.org/pdf/2611.12790v1#page=2) · [Knapp and Schmid, Theorem A](https://doi.org/10.1515/jgth-2025-0052)

The boundary $k=p+1$ admits noncyclic Sylow subgroups. The proof uses the reduced Sylow-number classification only for groups already known to have $p$-part $p$. The direct product case instead comes from the incidence of elementary abelian planes and two transfer maps. For comparison, [Blackburn's local structure results](https://hrcak.srce.hr/file/68582#page=2) and the [rank-two classification](https://arxiv.org/pdf/math/0407324#page=25) already cover related families of $p$-groups.

Two separate readings checked the plane argument, the transfers on generators and kernel elements, the complements to inner automorphisms, both directions of the prescribed-action test, and the exceptional sign at three. The elementary abelian calculations were checked independently, including the collection formula, the rank-four exclusion at three, the two matrix examples and the family with $3^{2m-2}+4$ lines in the quotient.

The rank bound applies to all odd primes. The stronger injection on all elements killed by $p$ in one Sylow subgroup of the quotient requires $p\ge5$. Section 9 adds the smaller boundary $p^2-1$ elements. Together with XVI the resulting structural statements cover $1\le k\le p+1$, with no classification claimed for larger $k$.

## XVI · Counting subgroups of prime order

[Manuscript](papers/prime-subgroups.md) · [Asboei, §4(1) and (3)](https://nyjm.albany.edu/j/2026/32-54v.pdf#page=5) · [Chinyere and Bainson, Theorems A and B](https://arxiv.org/pdf/2610.35643v1#page=2) · [Knapp and Schmid, Theorem A](https://doi.org/10.1515/jgth-2025-0052)

The question concerns **order-$p$** subgroups. The main input classifies reduced groups by **Sylow** counts. For odd $p$ and $2\le k<p$, the [Hall–Kulakoff congruence](https://arxiv.org/pdf/2611.12790v1#page=2) gives the equality of counts immediately. At $k=p$ the proof first passes to the faithful action, then uses the regular action on the remaining $p^2$ points and Burnside's normal complement theorem. The cyclic group of order $p^2$ is excluded only after this step.

At $k=2$, existence and the simple-group exclusion are known. The note gives the ambient groups, including an isomorphism test for arbitrary actions. For larger $k$ the proof includes the central extensions of the reduced groups. The affine branch overlaps the [classical Schmidt group classification](https://doi.org/10.1090/S0002-9939-05-07996-7). We give an explicit trace multiplication, a norm criterion for identifying the central quotients and a single extension construction for the whole list.

Separate internal checks covered the reduction, the invariant alternating forms and squares in characteristic two, the correction term in (6), the complements to the inner automorphisms and both directions of (8)–(9). The tests at $p=5,k=3$ give three distinct orders with the same reduced group. The theorem does not require an assumption of solvability. Its scope ends at $k=p$, with $p$ odd throughout.

## XV · Stanley and Sokal in width three

[Manuscript](papers/elementary.md) · [Stanley's question](https://mathoverflow.net/questions/475478/an-m-positivity-conjecture-related-to-bivariate-jacobi-trudi-matrices) · [Angarone, Kim, Oh and Soskin, pp. 2 and 27](https://arxiv.org/pdf/2511.08969v1#page=2) · [Conjectures 5.1–5.3](https://arxiv.org/pdf/2511.08969v1#page=27)

The positive theorem covers unbounded degree with largest part at most three and any number of alphabets. The consequence for common-shape minors applies up to size three. We found no proof of this entire range in the targeted search. The [earlier Kim–Oh paper](https://arxiv.org/abs/2504.12583v2) was withdrawn. The later theorem for restricted indexing shapes gives stronger Schur positivity in its domain.

Two independent readings checked the dual Cauchy coefficient extraction, the two-by-two trace formula including its equal-index term, shifts and factorials in the constant term, the normalization of [Laguerre polynomials](https://dlmf.nist.gov/18.5#E12), the Laurent limit and the transposition of tableau shapes. The proof does not deduce coefficientwise positivity just from numerical specialization.

The different-shape question has a separate answer. Section 7 uses the usual Jacobi–Trudi shift for its positive immanant statements. The negative result concerns independently selected shapes in Conjectures 1.2 and 5.3 as printed. For the squarefree example, the original factorial matrix was checked with exact integers and the four normalized fractions verified independently. Both computations give a negative sign. The argument also produces infinitely many equal-size examples. None of these examples concerns the common-shape determinant of Conjecture 1.1. These proofs have not been formalized.

## XIV · Forbidden induced graphs after a hexagon condition

[Manuscript](papers/hexagon.md) · [Original Conjecture 5.2](https://arxiv.org/pdf/2406.10745v1#page=37) · [Earlier refutation and its scope](https://the-omega-institute.github.io/trureturing-mdbook/Problems/luczak-polcyn-reiher-conjecture-5-2.html)

The original conjecture fails even for unrestricted forbidden families. We checked the earlier example against the graph description and the alternating triples in the six-cycle. We did not run the external Lean development. The new question asks where a finite characterization becomes possible. The minimum level in the sequence of neighborhood conditions is two. The bounds of 13 vertices under the hexagon condition and 12 under level three are sufficient. We have no matching lower bounds on the obstruction sizes.

The internal reviews covered the embedding of the eleven-vertex graph, the table of traces in both orientations, retaining an arbitrarily chosen cap, exclusion of the cube, the change of center when three restrictions conflict and reconstruction of the outer edges by maximality. The second theorem was checked separately against LPR Figures 4.6, 4.14 and 4.16, including the distinction between five independent positions and five positions with a common neighbor. Its use of [XIII](papers/vega.md) avoids Lemma 4.14 by shortening a word and Lemma 4.9 by reading the two-top traces directly. The arguments are mathematical and have not been formalized.

## XIII · The local Brandt–Thomassé theorem

[Manuscript](papers/vega.md) · [Primary source, Conjectures 5.6 and 5.7](https://arxiv.org/pdf/2406.10745v1#page=39) · [Journal version](https://doi.org/10.1002/jgt.70117) · [Regular blow-ups, Fact 4.2](https://arxiv.org/pdf/2002.01498v2#page=14)

This completes the remaining branch of XI in the form of a proposed proof. We located the conjectures in the source and found no prior resolution in the targeted search. The theorem is for nonempty maximal triangle-free graphs of arbitrary cardinality. The size function is a worst-case minimum over envelopes of a specified set, with matching examples for every size. It does not assert that an infinite graph is a blow-up of one finite template.

The proof uses LPR's local configuration lemmas. In their section 4 the ambient graph is finite by convention. Their proof of Theorem 5.9 identifies the choice of a largest template as the use of finiteness. We checked separately that the proof of the reliability assertion for index at least three is independent of that choice. Section 4 of the manuscript gives the witnesses, including the last green position when the index is three. In the unbounded case only the presence of the second cap is maximized.

Separate internal reviews checked the two-color cube, the orientation of all three colors, the placement of witnesses inside gaps and beyond the ends, and transfer of outer types in both directions under replacement. The size proof received a second review after strengthening it to equality at every size. This included both short-word cases, the eight-vertex Andrásfai graph in the exceptional four-point case, all three residues modulo three, and the forced bottom vertices in the lower bounds. In particular the bounds at sizes 3, 4, 5, 6 and 12 are 11, 12, 14, 17 and 29. The proof is mathematical. There is no proof-assistant verification of XIII.

## IX · Four q-Narayana arrays

[Manuscript](papers/paired-minors.md) · [Original question](https://arxiv.org/pdf/2610.28691v2#page=38) · [Definitions and examples](https://arxiv.org/pdf/2610.28691v2#page=34)

Zeng's Theorem 12.12 proves coefficientwise nonnegativity of orders one and two. The new target is the entire third order, for all row and column triples. Our earlier [Note II](papers/paths.tex) establishes a different positivity assertion for a diagonally normalized matrix. Its normalization does not settle Conjecture 12.8.

The proof for B uses a polynomial identity with three ordered two-by-two minors. The proof for A uses a paired-minor construction over a planar network and a finite cone calculation. The review checked the expansion, the copying of common endpoints, the factorial multiplicity of lane assignments and the two alphabet shifts. The group algebra method is related to [Rhoades–Skandera, §2](https://mathweb.ucsd.edu/~bprhoades/klimm.ps.pdf#page=4). We do not infer coefficientwise positivity from positivity at real inputs.

Run these commands from the repository root.

```sh
python formal/paired_minors.py
node --test checks/endpoints.test.mjs
```

- [Integer certificate](formal/paired_minors.py), Python 3.13.9. The script uses the standard library with assertions enabled. It verifies the full spanning cone and functional sign in sizes 2, 4 and 6. There were 2, 72 and 3,600 right actions respectively. In size 6 only six basis vectors give a nonzero functional value, each equal to one. This finite lemma is part of the general proof for A. It is a computer-assisted certificate without a proof-assistant formalization.
- [Sample computation](checks/endpoints.mjs), Node 24.19.0. The six tests passed on the first attempt. They include all 12,544 order-three minors in the four leading eight-by-eight blocks, the triangular zero pattern, hand examples and checks at q = 1. OpenCode Go generated this separate helper and its tests using DeepSeek V4.1 Flash via the DeepSeek Harness connection. Codex inspected the diff, BigInt polynomial arithmetic, division with remainder, grid and TAP output before acceptance. The sample computation is independent of the cone proof.

## X · Path–domino tilings

[Manuscript](papers/fibonacci.md) · [Bergeron, Ceballos and Küstner, Problems 4.3 and 5.4](https://arxiv.org/pdf/1911.12785#page=12) · [Connelly et al., Problems 5.7 and 5.8](https://arxiv.org/html/2605.12822v1#S5.SS3)

The [Evidence Press release](https://www.evidencepress.org/releases/rational-fibonacci-catalan-positivity/) gives positivity and a complete intersection. It explicitly distinguishes this from a model using the original tilings. Our construction uses the support of the weighted Koszul differentials, two matchings and an auxiliary-digit bijection. The [symmetry work of Schubr](https://research.luminaryoddities.org/all-research?edition=1&paper=two-bijections-for-the-symmetries-of-q-fibonomial-path-domino-tilings) is relevant prior work on strips and digits.

We checked the semigroup estimate when the gcd index is deleted, the inductive argument for exactness, the selection of independent columns and the termination of both alternating walks. The examples at (4,3), (3,2) and (3,3) were traced separately. This is a finite global matching rule for individual tilings. Algebra proves existence of the matchings. We do not claim an efficient implementation or a local move on tiles. For gcd greater than two a normalization factor is essential.

## XI · Finite envelopes in infinite graphs

[Manuscript](papers/andrasfai.md) · [Łuczak, Polcyn and Reiher, Conjectures 5.6 and 5.7](https://arxiv.org/pdf/2406.10745v1#page=39)

This treats the branch with no Mycielski–Grötzsch graph under the indicated neighborhood conditions. The proof starts from the local constructions of [§3](https://arxiv.org/pdf/2406.10745v1#page=7). The finite maximal-copy argument is replaced with growth measured by the number of prescribed vertices retained. A second argument compresses an envelope by deleting consecutive empty positions in the short-edge Hamilton order. A forced common neighbor at each omitted position supplies matching lower bounds for every size. The review included the exceptional indices 1 and 2, the change of representatives, the projection of an induced six-cycle and sharpness in infinite examples. The branch involving Vega graphs is treated separately in [XIII](papers/vega.md).

## XII · Integral mean element orders

[Manuscript](papers/hereditary.md) · [Tărnăuceanu, §3, condition (2)](https://arxiv.org/pdf/2608.10036v1#page=4)

The [author's bibliography](https://www.math.uaic.ro/~martar/articles.html) lists a 2026 work by X. Chen on hereditary divisibility involving the sum of element orders. We verified the title but did not locate its full text. We cannot assess overlap. Read this as an independent derivation with a local test and sharpness examples. We make no claim that the classification is new. The condition on a single ambient group in (3) is a different problem.

The arithmetic check included both orders of a repeated prime, the descent in the pair parameter and the strict bounds on the hypothetical integer for three primes. The structural argument uses the [Schmidt group theorem](https://arxiv.org/pdf/1207.1638#page=1). The review corrected the reduction of qz(zM−1) modulo qzM−1 to z−qz in §5. The last family is realized with an alternating trace form. The conditional three-prime item in the obstruction list does not presume existence of a triple.
