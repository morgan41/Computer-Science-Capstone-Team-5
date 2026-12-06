from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_capacity_and_risk_consistency():
    for staff in (0, 1, 9, 12, 1000):
        response = client.post('/api/forecast', json={'available_staff': staff, 'hours_per_staff': 8})
        assert response.status_code == 200
        for row in response.json()['forecast']:
            assert row['capacity_hours'] == staff * 8
            if staff == 0:
                assert row['utilization_pct'] is None and row['risk'] == 'High'
            else:
                utilization = round(row['required_hours'] / (staff * 8) * 100, 1)
                assert row['utilization_pct'] == utilization
                assert row['risk'] == ('High' if utilization >= 100 else 'Moderate' if utilization >= 85 else 'Low')

def test_untrusted_origin_not_allowed():
    response = client.options('/api/forecast', headers={'Origin':'https://untrusted.example','Access-Control-Request-Method':'POST'})
    assert response.status_code == 400
    assert 'access-control-allow-origin' not in response.headers
