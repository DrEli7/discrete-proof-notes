import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! The short lattice relations used in Note V. The two rows have positive
entries, small row sums, zero weight mod q and absolute determinant q. -/
namespace Separation

def ShortPair (q k : ℕ) : Prop :=
  ∃ a b c d : ℕ, 0 < a ∧ 0 < b ∧ 0 < c ∧ 0 < d ∧
    2*(a+b) ≤ q+3 ∧ 2*(c+d) ≤ q+3 ∧
    (∃ i, a+k*b = i*q) ∧ (∃ j, c+k*d = j*q) ∧
    (a*d = c*b+q ∨ c*b = a*d+q)

private theorem divrem {q h : ℕ} (hq : q.Prime) (hh : 2 ≤ h) (hs : 2*h ≤ q) :
    ∃ t u : ℕ, q = h*t+u ∧ 2 ≤ t ∧ 0 < u ∧ u < h := by
  have hp : h > 0 := by omega
  refine ⟨q/h, q%h, ?_, (Nat.le_div_iff_mul_le hp).mpr hs, ?_, Nat.mod_lt q hp⟩
  · have := Nat.mod_add_div q h
    omega
  · by_contra! he
    have := hq.eq_one_or_self_of_dvd h (Nat.dvd_of_mod_eq_zero (by omega))
    omega

private theorem large {q k h t u : ℕ} (hk : q = k+h) (hh : 2 ≤ h)
    (he : q = h*t+u) (ht : 2 ≤ t) (hu : 0 < u) (hl : u < h) :
    ShortPair q k := by
  obtain ⟨v,hv⟩ := Nat.exists_eq_add_of_le (show u+1 ≤ h by omega)
  have hn : 2*(h+t) ≤ q+3 := by
    obtain ⟨a,ha⟩ := Nat.exists_eq_add_of_le hh
    obtain ⟨b,hb⟩ := Nat.exists_eq_add_of_le ht
    rw [ha,hb] at he ⊢
    nlinarith
  refine ⟨h,1,1+v,t+1,by omega,by omega,by omega,by omega,by omega,by omega,
    ⟨1,by omega⟩,⟨t,?_⟩, Or.inl ?_⟩
  · nlinarith [congrArg (fun z => z*t) hk]
  · nlinarith

private theorem adjacent {q k t u : ℕ} (hk : 2 ≤ k)
    (he : q = k*t+u) (ht : 2 ≤ t) (hu : 0 < u) (hl : u < k)
    (hc : 3 ≤ t ∨ u = 1) : ShortPair q k := by
  have hn : 2*(u+k+t) ≤ q+5 := by
    rcases hc with hc | hc
    · obtain ⟨a,ha⟩ := Nat.exists_eq_add_of_le hk
      obtain ⟨b,hb⟩ := Nat.exists_eq_add_of_le hc
      rw [ha,hb] at he ⊢
      nlinarith
    · obtain ⟨a,ha⟩ := Nat.exists_eq_add_of_le hk
      obtain ⟨b,hb⟩ := Nat.exists_eq_add_of_le ht
      rw [ha,hb] at he ⊢
      nlinarith
  obtain ⟨b,hb⟩ := Nat.exists_eq_add_of_le (show 1 ≤ t by omega)
  subst t
  refine ⟨u,1+b,u+k,b,hu,by omega,by omega,by omega,by omega,by omega,
    ⟨1,?_⟩,⟨1,?_⟩,Or.inr ?_⟩ <;> nlinarith

private theorem lastCase {q k u : ℕ} (hq : q.Prime)
    (he : q = k*2+u) (hu : 2 ≤ u) (hl : u < k) : ShortPair q k := by
  have h3 : 3 ≤ u := by
    by_contra! hh
    have hd : 2 ∣ q := ⟨k+1, by omega⟩
    have := hq.eq_one_or_self_of_dvd 2 hd
    omega
  let m := k/u
  let r := k%u
  have hm : 1 ≤ m := (Nat.le_div_iff_mul_le (by omega : 0 < u)).mpr (by omega)
  have hr : r < u := Nat.mod_lt k (by omega)
  have hg : k = u*m+r := by
    unfold m r
    have := Nat.mod_add_div k u
    omega
  have hp : 0 < r := by
    by_contra! hn
    have hd : u ∣ q := ⟨m*2+1, by nlinarith⟩
    have := hq.eq_one_or_self_of_dvd u hd
    omega
  have hn : u+4*m ≤ 2*k-1 := by
    obtain ⟨a,ha⟩ := Nat.exists_eq_add_of_le h3
    obtain ⟨b,hb⟩ := Nat.exists_eq_add_of_le hm
    have hh : u+4*m+1 ≤ 2*k := by
      rw [ha,hb] at hg ⊢
      nlinarith
    omega
  obtain ⟨v,hv⟩ := Nat.exists_eq_add_of_le (show r+1 ≤ u by omega)
  refine ⟨u,2,1+v,2*m+3,by omega,by omega,by omega,by omega,by omega,by omega,
    ⟨1,?_⟩,⟨m+1,?_⟩,Or.inl ?_⟩
  · omega
  · nlinarith [congrArg (fun z => z*m) he]
  · nlinarith

theorem short_relations {q k : ℕ} (hq : q.Prime) (hk : 2 ≤ k) (hl : k+2 ≤ q) :
    ShortPair q k := by
  by_cases hs : 2*k ≤ q
  · obtain ⟨t,u,he,ht,hu,hr⟩ := divrem hq hk hs
    by_cases hc : 3 ≤ t ∨ u = 1
    · exact adjacent hk he ht hu hr hc
    have ht2 : t = 2 := by omega
    exact lastCase (k := k) (u := u) hq (by rw [← ht2]; exact he) (by omega) hr
  · obtain ⟨h,hh⟩ := Nat.exists_eq_add_of_le (show k ≤ q by omega)
    have hp : 2 ≤ h := by omega
    obtain ⟨t,u,he,ht,hu,hr⟩ := divrem hq hp (by omega)
    exact large hh hp he ht hu hr

end Separation
#print axioms Separation.short_relations
