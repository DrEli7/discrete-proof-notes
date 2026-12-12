# Scope and review record

**12 December 2026** · DrEli7 · Working draft 1.0

The [four notes](output/pdf/discrete-proof-notes.pdf) were prepared with AI assistance. Separate Codex reviews checked the character argument, network construction, inversion argument and graph enumeration. These reviews do not constitute external peer review. The date records this project’s review, without asserting priority.

## What each paper establishes

| Note | Primary question | Scope and checks |
| --- | --- | --- |
| I | [R. Davila, Graffiti³, Research Square v1](https://assets-eu.researchsquare.com/files/rs-8493329/v1_covered_f3b2ebd5-1eff-4ba6-aa7a-671608894aaf.pdf#page=37), printed p. 33 | Theorem I implies C23 and then C24. We checked the coefficient of the derived length in the original typeset statement, the small degree case in the character argument and both equality directions. The variable prime in the sharper theorem requires a prime-power group, except for the universal choice 2. |
| II | [J. Zeng, arXiv:2610.28691v2](https://arxiv.org/pdf/2610.28691v2#page=37), Remark 12.15 and §13(3) | The two-column steps and geometric steps give explicit weights. A separate elimination argument compresses each finite leading block. Formal coefficientwise positivity is stated for the Toeplitz matrix. The diagonal prefactors of the Narayana matrix obstruct an automatic transfer of that conclusion. |
| III | [P. H. Lundow and A. Rosengren, arXiv:1001.2903v1](https://arxiv.org/pdf/1001.2903v1#page=10), equations (30)–(32) and the paragraph above §IV | We checked the domain, reflected indices, low orders, diagonal, limiting open endpoint and the signs of both update maps. Comments on equation numbers and starts apply to this version. |
| IV | [O. Kadrawi and V. E. Levit, arXiv:2607.01438v1](https://arxiv.org/pdf/2607.01438v1#page=40), §§4 and 6, p. 40 | The connected extremum refines the unrestricted problem. The enumeration treats the connected bipartite real-equality question. The exact count is for graphs with the choice of core forgotten. It does not cover the separate unrestricted defect-class enumeration question. |

## Related work and limits of the search

- The low character-degree branch uses [I. M. Isaacs and D. S. Passman, Theorem C 4.8](https://msp.org/pjm/1965/15-3/pjm-v15-n3-p14-s.pdf#page=17). A [public computational search on C23](https://github.com/Kuberwastaken/c5-k4/blob/e2cee93231eefb91c41e35450f7eeb19fd9c8c75/results/expansion/live-search-2026-08-14/graffiti3-conjecture23-result.md) concerns finite data.
- The scalar basic hypergeometric relation is classical. See [J. S. Kim and D. Stanton, §5](https://www.mat.univie.ac.at/~slc/wpapers/lattpath/KimStanton/KimStanton.pdf#page=13). Our use of this relation concerns compatible path families for arbitrary minors.
- [X.-T. Su and Y. Wang](https://doi.org/10.1016/j.jmaa.2012.02.049) address modality, and [P. Åhag, R. Czyż and P.-H. Lundow](https://arxiv.org/abs/2607.08163) study coefficient ratio asymptotics. The inverse question here concerns two given adjacent probabilities at finite order.
- The graph paper already proves the unrestricted maximum and gives a structural template in the bipartite case. Our enumeration explicitly handles several possible cores for the same graph.

Targeted searches included the source titles and identifiers, Graffiti³ conjecture numbers and commuting probability bounds, Narayana networks and Jackson zeros, fixed-ratio parameter recovery and connected annihilation gaps. No matching earlier solution to the specific results above was located in the material reviewed. Preprints, unindexed material and differently worded equivalent results may have been missed.

## Verification

The mathematical arguments are in the manuscript. Only the integer optimization in Note IV has a Lean certificate. In `formal/Threshold.lean`, `m` is the matching number, denoted by μ in the paper. The four declarations verify the square bracket, the upper bound under the two graph inequalities, the clique comparison and the feasible construction parameters including the parity-dependent edge count.

The check used Lean 4.34.1 and the prebuilt mathlib checkout at [d13f23b7](https://github.com/leanprover-community/mathlib4/commit/d13f23b723b8a846827a245b89c10fc7d3f11612) through `LEAN_PATH`. A second integration check invoked `lake env lean Threshold.lean` with local package overrides pointing to matching cached dependency revisions. The fresh network install was not tested to completion. All four axiom reports listed only `propext`, `Classical.choice` and `Quot.sound`. To check with the same pinned dependencies in a fresh checkout with elan, use

```sh
cd formal
lake exe cache get Mathlib.Data.Nat.Sqrt Mathlib.Tactic.Linarith Mathlib.Tactic.Ring
lake env lean Threshold.lean
```

A finite consistency check used NetworkX 3.5's graph atlas. For each connected graph of order 2–7, we summed sorted degrees up to the edge count, computed the largest clique size in the complement and obtained a maximum-cardinality matching. All 995 graphs satisfied Theorem IV.1. At matching number 3, the atlas contained 2 connected bipartite real-equality types on 6 vertices and 3 on 7 vertices, agreeing with Theorem IV.2 at r = 1. These checks do not certify the general theorem.

### Exact finite checks for Note III

The two JavaScript files in [checks](checks) use BigInt fractions for the central position of even rows. For k from 1 to 8 the main grid tests three ratios and five values of u, including both endpoints. Other checks compare the reciprocal parameter, independent endpoint formulas, normalization and hand-computed values. A run on Node 24.19.0 passed all six tests. The helper accepts reciprocal values above 1 for the parameter-exchange check. The monotonicity assertion applies on the ordered branch from 0 to 1.

    node --test checks/ratios.test.mjs

The verification helper and its tests were generated by OpenCode Go (DeepSeek V4.1 Flash) in an isolated workspace, then reviewed in Codex. These finite checks are separate from the proof of Theorem III.

## Typesetting

Compile the English body from the `papers` directory with a standard TeX installation including amsmath, mathtools, TikZ, Latin Modern, microtype and hyperref.

```sh
pdflatex -halt-on-error notes.tex
pdflatex -halt-on-error notes.tex
```

The distributed edition adds a separate cover and contents page. Page references in the text use the printed numbering.
