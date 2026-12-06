"""Check a running integrated staging server using real HTTP."""
import json
from urllib.request import urlopen, Request
base = 'http://127.0.0.1:8000'
with urlopen(base + '/', timeout=10) as r:
    assert r.status == 200 and 'id="root"' in r.read().decode()
with urlopen(base + '/api/health', timeout=10) as r:
    assert json.load(r)['status'] == 'ok'
req = Request(base + '/api/forecast', data=b'{"available_staff":9,"hours_per_staff":8}', headers={'Content-Type':'application/json'})
with urlopen(req, timeout=10) as r:
    assert len(json.load(r)['forecast']) == 7
print('Staging smoke test passed: HTML, health and forecast over HTTP.')
