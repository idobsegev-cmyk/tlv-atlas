"""Run pipeline/noise_v24.py in map mode without scipy: noise_proxy imports scipy at module level,
but map mode never calls it. A stub module stands in for the import only."""
import sys, types, runpy
for name in ('scipy', 'scipy.sparse', 'scipy.sparse.csgraph'):
    m = types.ModuleType(name); sys.modules[name] = m
sys.modules['scipy'].sparse = sys.modules['scipy.sparse']
sys.modules['scipy.sparse'].csgraph = sys.modules['scipy.sparse.csgraph']
def _missing(*a, **k): raise RuntimeError('scipy stub: proxy mode needs real scipy')
for attr in ('csr_matrix', 'coo_matrix'): setattr(sys.modules['scipy.sparse'], attr, _missing)
for attr in ('dijkstra', 'shortest_path'): setattr(sys.modules['scipy.sparse.csgraph'], attr, _missing)
repo = sys.argv[1]; sys.argv = [repo + '/pipeline/noise_v24.py'] + sys.argv[2:]
sys.path.insert(0, repo + '/pipeline')
runpy.run_path(sys.argv[0], run_name='__main__')
