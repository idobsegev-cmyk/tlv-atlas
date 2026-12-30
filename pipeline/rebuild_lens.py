"""The whole chain that the repo can run, from the stored data/lens.json to data/lens.json again (section 59).

  noise_v27 (with the lanes of pipeline/data/lanes.json) -> frontage_v30 -> sidewalk_v31 -> crossing_v39 -> crosswalks_v40 -> parkline_v44
  -> links_v55 -> noise_v57 -> urban_v58

The steps before noise_v27 need raw/ and are not rerun: what they produced is read from the v17_*, v22_* and w_* keys of the file.
The file holds the results of the later steps too, so those are taken out first: each step is undone, or what it kept is put back,
so that it captures its own starting point again. On its own output the chain gives the same bytes (CI: cmp).

  python3 pipeline/rebuild_lens.py [--lens data/lens.json] [--out data/lens.json]
"""
import argparse, json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)


def main():
    f = os.path.join(ROOT, 'data', 'lens.json'); ap = argparse.ArgumentParser(); ap.add_argument('--lens', default=f); ap.add_argument('--out', default=f); a = ap.parse_args()
    with tempfile.TemporaryDirectory() as w:
        cur = [os.path.abspath(a.lens)]

        def run(script, *args, keep=()):
            nxt = os.path.join(w, '%d_%s.json' % (len(os.listdir(w)), script[:-3]))
            subprocess.run([sys.executable, os.path.join(HERE, script), '--lens', cur[0], '--out', nxt, *args], check=True, stdout=subprocess.DEVNULL)
            cur[0] = nxt

        def edit(change):
            with open(cur[0], encoding='utf-8') as q: Z = json.load(q)
            change(Z); cur[0] = os.path.join(w, '%d_edit.json' % len(os.listdir(w)))
            with open(cur[0], 'w', encoding='utf-8') as q: json.dump(Z, q, ensure_ascii=False, separators=(',', ':'))

        for script in ('urban_v58.py', 'noise_v57.py', 'links_v55.py', 'parkline_v44.py'):
            run(script, '--undo')

        def reset(Z):
            # crosswalks_v40 changed the spacing of crossings, which the steps before it read
            if 'v39_w_cross' in Z: Z['w_cross'], Z['block_m'] = Z['v39_w_cross'], Z['v39_block_m']
            for k in [k for k in Z if k.startswith(('v30_', 'v38_', 'v39_'))]: del Z[k]
        edit(reset)
        for script in ('noise_v27.py', 'frontage_v30.py', 'sidewalk_v31.py', 'crossing_v39.py', 'crosswalks_v40.py', 'parkline_v44.py', 'links_v55.py',
                       'noise_v57.py', 'urban_v58.py'):
            run(script)
        shutil.copy(cur[0], os.path.abspath(a.out))


if __name__ == '__main__':
    main()
