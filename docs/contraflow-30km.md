# Contraflow readings, Old North and Neve Tzedek (20.12.2026)

Rows 400-497 (round 1), 500-852 (rounds 2-5, Old North and Neve Tzedek), 900-994 (Florentin pilot) of `pipeline/data/ortho2023_sample.csv`: one point per block on the longest unmeasured quiet
one-way blocks, read on the 2023 municipal orthophoto (same method as rows 100-137 and 300-325).

How the data was rebuilt (sections 22-24 run on stored baselines, so section 20 cannot be rerun on top):

1. At commit 2a0ace6 (last section-20 output), `python3 pipeline/streets_v20.py` reproduces its lens.json and
   int.json byte for byte. Run it again there with the new CSV.
2. `python3 pipeline/carry_v20.py OLD_LENS NEW_LENS NEW_INT .` writes the changed section-20 bike values into the
   v22_* baselines (it asserts the baseline equals the old section-20 value on every edge it touches, and that no
   touched edge is a renovated one), replaces the curb keys, and replaces nbike/nwalk/ncov in int.json.
3. `python3 pipeline/noise_v24.py --noise map --weight 0.3 --xweight 1 --calm 15` reruns section 24 with
   Ido's settings (map mode needs no scipy). On the data before this change
   this command reproduces lens.json byte for byte.

CI now checks the chain by rerunning section 24 (noise_v24.py, map mode) and comparing lens.json byte for byte.

Since 993af65 (21.12) `pipeline/streets_v20.py` on main differs from 2a0ace6 in the walking ranking only (residents
only, no bus routes). For step 1, copy main's `pipeline/streets_v20.py` and the CSV into the 2a0ace6 worktree; its
lens.json output is unchanged by that edit, only int.json's nwalk.
