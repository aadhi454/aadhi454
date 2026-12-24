"""Run alongside simulation.py from aadhi454/quant-risk-analysis.
Python 3.12.16 / NumPy 2.3.5 used for portfolio results.
"""
import time
import statistics
import platform
import numpy as np
from simulation import run_monte_carlo

times = []
for i in range(21):
    np.random.seed(42)
    start = time.perf_counter()
    result = run_monte_carlo(100, 0.0005, 0.02, 252, 1000)
    elapsed_ms = (time.perf_counter() - start) * 1000
    assert len(result["chart_paths"]) == 50
    assert all(len(p) == 252 for p in result["chart_paths"])
    assert np.isfinite(result["expected_final_price"])
    if i:
        times.append(elapsed_ms)
print("Python", platform.python_version(), "NumPy", np.__version__)
print("Median ms", statistics.median(times))
print("p95 ms", float(np.percentile(times, 95)))
