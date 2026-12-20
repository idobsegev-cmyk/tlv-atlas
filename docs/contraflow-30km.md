# Contraflow readings, Old North and Neve Tzedek (20.12.2026)

Rows 400-497 of `pipeline/data/ortho2023_sample.csv`: one point per block on the longest unmeasured quiet
one-way blocks, read on the 2023 municipal orthophoto (same method as rows 100-137 and 300-325).

How the data was rebuilt (sections 22-24 run on stored baselines, so section 20 cannot be rerun on top):

1. At commit 2a0ace6 (last section-20 output), `python3 pipeline/streets_v20.py` reproduces its lens.json and
   int.json byte for byte. Run it again there with the new CSV.
2. `python3 pipeline/carry_v20.py OLD_LENS NEW_LENS NEW_INT .` writes the changed section-20 bike values into the
   v22_* baselines (it asserts the baseline equals the old section-20 value on every edge it touches, and that no
   touched edge is a renovated one), replaces the curb keys, and replaces nbike/nwalk/ncov in int.json.
3. `python3 tools/run_v24_noscipy.py . --noise map --weight 0.3 --xweight 1 --calm 15` reruns section 24 with
   Ido's settings (map mode never calls scipy; the stub only satisfies the import). On the data before this change
   this command reproduces lens.json byte for byte.

Note: the CI step that reruns streets_v20.py on the current lens.json fails on main since sections 22-24
(they keep their own baselines); it needs a chain-aware check.
