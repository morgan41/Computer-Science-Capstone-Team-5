"""Sequential in-process API benchmark; not a network or load test."""
import json, statistics, time, platform
from fastapi.testclient import TestClient
from app.main import app

with TestClient(app) as client:
    payload = {'available_staff': 9, 'hours_per_staff': 8}
    start = time.perf_counter()
    first = client.post('/api/forecast', json=payload)
    cold = (time.perf_counter()-start)*1000
    assert first.status_code == 200
    times = []
    for _ in range(100):
        start = time.perf_counter()
        response = client.post('/api/forecast', json=payload)
        times.append((time.perf_counter()-start)*1000)
        assert response.status_code == 200 and len(response.json()['forecast']) == 7
    print(json.dumps({'python':platform.python_version(),'platform':platform.platform(),'warm_requests':100,'successful_warm_requests':100,'first_request_ms':round(cold,2),'median_ms':round(statistics.median(times),2),'p95_ms':round(sorted(times)[94],2),'max_ms':round(max(times),2)},indent=2))
