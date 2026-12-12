# Volume II · Sources and verification

**12 December 2026** · [English manuscript](output/pdf/discrete-proof-notes-ii.pdf) · Working draft 1.0

These four notes were prepared with AI assistance. Codex performed the mathematical analysis, proof review and Lean work. Separate readings checked the modular reconstruction, the two combinatorial maps, the pole argument and the probabilistic construction. They are internal checks. No external peer review or publication priority is claimed. Page references below use the printed numbers after the cover.

## V · Separating orbits, pp. 1–6

- [Kohls and Kraft, *Degree bounds for separating invariants*, p. 10](https://arxiv.org/pdf/1001.5216#page=10) asks which groups attain the order bound and which have only cyclic nonmodular sections. Theorem V.1 addresses Question 1. Theorem V.2 gives a local criterion for Question 2. The two classes differ already on the symmetric group of degree three in characteristic two.
- [Elmer and Kohls, *Zero-separating invariants for finite groups*, p. 15](https://arxiv.org/pdf/1308.0991#page=15) states Conjecture 4.9. Page 1 of our manuscript gives a direct argument using an orbit polynomial. The sufficient direction was already known from their Theorem 4.3.
- The section inequalities use [Kohls–Kraft, Theorem 2](https://arxiv.org/pdf/1001.5216#page=7) and [Elmer–Kohls, Propositions 3.8 and 3.9](https://arxiv.org/pdf/1308.0991). The noncyclic nonmodular bounds use Kohls–Kraft, Proposition 11 and the Cziszter–Domokos result quoted in Elmer–Kohls, Proposition 1.2. For the nonabelian section of order pq we use Elmer–Kohls, Proposition 4.5 for separation from zero and [Kohls–Sezer, preprint Theorem 6](https://arxiv.org/pdf/1010.2761#page=4) in characteristic two.
- The modular argument on pp. 4–6 uses eigen-coordinates for the normal subgroup of prime order. The short relations have determinant of absolute value q. Opposite weights and single active blocks need separate traces. We checked that the traces recover the zero-weight block after a change of representative. The odd-order refinement uses degrees 13 and 31 for sections of orders 21 and 55. The constants 3/4 and 2/3 have matching examples in the settings stated. We do not assert sharpness of 5/8.
- [Domokos and Schefler, *Separating versus ordinary Noether numbers*](https://arxiv.org/abs/2511.17719) assumes a field element of order equal to the group order. That hypothesis excludes the case of positive characteristic dividing the order.

### What Lean checks

[ShortRelations.lean](formal/ShortRelations.lean) states and proves Lemma V.3 for every prime q and every integer k from 2 to q−2. It checks positivity, both row sums, both divisibilities and the signed determinant alternative. It does not formalize the invariant-theoretic arguments. The proof was checked with Lean 4.34.1 using cached dependencies with local Lake package overrides at the pinned [mathlib revision](https://github.com/leanprover-community/mathlib4/commit/d13f23b723b8a846827a245b89c10fc7d3f11612). The axiom report for `Separation.short_relations` listed only `propext`, `Classical.choice` and `Quot.sound`. A clean dependency download was not tested. To reproduce from the repository with elan installed, use

```sh
cd formal
lake exe cache get Mathlib.Data.Nat.Prime.Basic Mathlib.Tactic.Linarith Mathlib.Tactic.Ring
lake env lean ShortRelations.lean
```

## VI · Two combinatorial proofs, pp. 7–10

[Kim and Stanton, *Three families of q-Lommel polynomials*, published version, p. 24](https://www.mat.univie.ac.at/~slc/wpapers/lattpath/KimStanton/KimStanton.pdf#page=24) asks for combinatorial proofs in Problems 8.5 and 8.6. Both underlying identities are established in that paper. We use the numbering and normalization of Theorems 5.12 and 6.9 and the boundary encoding of Section 6.

The first transformation works in independent letter weights before the signed specialization. The check included the degree-zero objects, the shifts in the two alphabets and the inverse cuts. The second proof cancels a closed walk paired with a disjoint cycle set. The review checked the first-repeat rule, loops of different colours, the empty walk, the case m = 0 and the shifted numerator interval. The diagrams on pp. 9–10 give a seven-cell example and one step of the involution.

## VII · Exact denominators, pp. 11–13

[Kim and Stanton, Conjectures 8.3 and 8.4](https://www.mat.univie.ac.at/~slc/wpapers/lattpath/KimStanton/KimStanton.pdf#page=24) prescribe a common denominator for two normalized quotients. Prior public proofs of integrality for [the two-upper shift](https://www.trureturing.org/research/ks2105-2phi1denom/) and [the single-upper shift](https://www.trureturing.org/research/ks2105-single-2phi1denom/) are reported by trureturing. We read those reports without independently rebuilding their Lean developments.

Theorem VII.1 addresses reduced multiplicities, multiple lower parameters and arbitrary simultaneous forward shifts. At least one shift must be positive. If all vanish, the quotient is 1. The proof uses independent parameters over the integers. For a lower parameter with shift zero and no upper shifts, the argument retains a second, shifted lower parameter to prevent cancellation. The formula does not predict the exact denominator after arbitrary specialization.

### Exact finite examples

Run from the repository root with Node.js, without installing dependencies.

```sh
node --test checks/contiguous.test.mjs
```

[The checker](checks/contiguous.mjs) divides the two series over the rational function field in c over the field of 1009 elements. It computes the two polynomial valuations at each candidate pole by synthetic division. [The tests](checks/contiguous.test.mjs) compare the resulting differences with the formula for n from 0 through 6, taking five triples of shifts and a deterministic parameter grid. The chosen q has order greater than 20. Each observed order lies below or at the predicted value, and the grid maximum attains it for each tested triple, degree and pole. Only the single-lower-parameter case is tested. The checker targets small degrees and small field representatives, and performs no reduction of intermediate rational functions.

OpenCode Go generated the helper and tests in an isolated workspace using DeepSeek V4.1 Flash through the DeepSeek Harness connection. All three initial tests passed, but review found that the example at a = 1 terminated both series and did not exercise cancellation between nonzero terms. One revision retained that test and added the identity at a = b = 2/(1+q) with shifts (1,1,0) and n = 1. The corrected run on Node 24.19.0 passed all four tests with no skips. Codex reviewed the implementation, amendment and test log before acceptance. The finite examples do not establish the theorem.

## VIII · Forbidden cliques, pp. 14–19

[Kadrawi and Levit, Problem 5.4](https://arxiv.org/pdf/2308.01685v1#page=15) asks for a tight bound in triangle-free graphs without specifying a parameter in that sentence. We fix the matching number and allow the number of vertices to vary, following the surrounding results and [their later matching bounds](https://arxiv.org/pdf/2607.01438v1#page=40). The cube-root constants bound the liminf and limsup separately. The existence and value of a single limiting coefficient in the triangle-free case remain unresolved here.

The lower bound combines the [Tutte–Berge formula](https://extremalcombinatorics.com/optimization/notes/sec_matchingGeneral.html), Mantel's theorem and [Shearer's average-degree estimate](https://doi.org/10.1016/0012-365X(83)90273-X). The construction uses the [asymmetric local lemma](https://fanchung.ucsd.edu/teach/261/2012/NotesMATH261.pdf) and a second sampling step preserving a perfect matching. The review checked the dependence through edge variables, the exponents in the union bound, the cost of adding bridges and both optimizations.

For each larger forbidden clique the limiting constant is expressed as a supremum over finite graphs. Its numerical evaluation is left open. The upper construction counts an extra vertex and the reserved matching edge, giving the additive term 3 on p. 18. The finite witness reduction on p. 19 is for graphs without a connectivity restriction. Its search can be very large.

## Typesetting and search limits

The manuscript body builds with pdfLaTeX, Latin Modern, amsmath, mathtools, microtype, TikZ, booktabs, fancyhdr and hyperref. From the repository root run

```sh
cd papers
pdflatex -halt-on-error second.tex
pdflatex -halt-on-error second.tex
```

The distributed PDF adds a linked cover, bookmarks and printed page labels. Targeted searches covered the motivating papers, related preprints and public proof records. Equivalent results under different terminology, unindexed papers or later revisions may have been missed.
