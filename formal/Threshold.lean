import Mathlib.Data.Nat.Sqrt
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! The integer optimization in the connected annihilation problem.
The input inequalities are proved by graph arguments in Note IV.
No graph-theoretic conclusion is assumed or encoded as a Lean axiom. -/
namespace Gap

def cutoff (m : ℕ) : ℕ := Nat.sqrt (6 * m - 4)

private theorem mod_three (n : ℕ) : n ^ 2 % 3 ≠ 2 := by
  rw [pow_two, Nat.mul_mod]
  have : n % 3 = 0 ∨ n % 3 = 1 ∨ n % 3 = 2 := by omega
  rcases this with h | h | h <;> rw [h] <;> decide

theorem bracket (m : ℕ) (hm : 1 ≤ m) :
    cutoff m ^ 2 + 5 ≤ 6*m ∧ 6*m ≤ (cutoff m + 1)^2 + 3 := by
  have h₁ : cutoff m ^ 2 ≤ 6*m - 4 := Nat.sqrt_le' _
  have h₂ : 6*m - 4 < (cutoff m + 1)^2 := Nat.lt_succ_sqrt' _
  have h₃ := mod_three (cutoff m)
  omega

theorem upper (m c x : ℕ) (hm : 1 ≤ m) (hc : 1 ≤ c)
    (hcover : x + c + 1 ≤ 2*m)
    (hedge : 2*x + c/2 ≤ m + c*(c-1)/2) :
    x + cutoff m + 1 ≤ 2*m := by
  by_cases h : cutoff m ≤ c
  · omega
  have hsq := (bracket m hm).1
  have h₁ : c*(c-1) + c = c*c := by
    rw [← Nat.mul_succ, Nat.succ_eq_add_one, Nat.sub_add_cancel hc]
  have h₂ : 4*x + 2*c ≤ 2*m + c*c + 1 := by omega
  have h₃ : c*c + 4*cutoff m ≤ cutoff m ^ 2 + 2*c + 3 := by
    obtain ⟨u, hu⟩ := Nat.exists_eq_add_of_le (show c+1 ≤ cutoff m by omega)
    rw [hu]
    nlinarith [Nat.mul_le_mul_right u hc]
  omega

theorem clique (m : ℕ) (hm : 1 ≤ m) : m - 1 + cutoff m + 1 ≤ 2*m := by
  have hs := (bracket m hm).1
  have : cutoff m ≤ m := by
    by_contra! h
    have hh := Nat.mul_self_le_mul_self (show m+1 ≤ cutoff m by omega)
    by_cases h₂ : m < 2
    · have : m = 1 := by omega
      nlinarith
    obtain ⟨j,hj⟩ := Nat.exists_eq_add_of_le (show 2 ≤ m by omega)
    rw [hj] at hh hs
    nlinarith
  omega

/-- Let p = b/2, s = m-1-p. The auxiliary clique left in A
has order 2 - b%2, hence has 1 - b%2 edges. -/
theorem attainable (m : ℕ) (hm : 1 ≤ m) :
    let b := cutoff m
    let p := b/2
    let s := m-1-p
    1 ≤ b ∧ p + 1 + s = m ∧
      3*s + (1 - b%2) ≤ b*(b-1)/2 := by
  intro b p s
  have hb : 1 ≤ b := Nat.sqrt_pos.mpr (by omega)
  have hs : 6*m ≤ (b+1)^2 + 3 := (bracket m hm).2
  have hlow := clique m hm
  change m - 1 + b + 1 ≤ 2*m at hlow
  have hcnt : p + 1 + s = m := by unfold s p; omega
  refine ⟨hb, hcnt, ?_⟩
  have hprod : b*(b-1) + b = b*b := by
    rw [← Nat.mul_succ, Nat.succ_eq_add_one, Nat.sub_add_cancel hb]
  have h₁ : 6*m ≤ b*b + 2*b + 4 := by nlinarith
  have h₂ : b = 2*p ∨ b = 2*p+1 := by unfold p; omega
  rcases h₂ with h | h
  · have he : b*b = 4*(p*p) := by rw [h]; ring
    omega
  · have ho : b*b = 4*(p*p) + 4*p + 1 := by rw [h]; ring
    omega

end Gap
#print axioms Gap.bracket
#print axioms Gap.upper
#print axioms Gap.clique
#print axioms Gap.attainable
