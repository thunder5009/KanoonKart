from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_solutions():
    response = client.get('/api/solutions')
    assert response.status_code == 200
    assert len(response.json()) == 3
