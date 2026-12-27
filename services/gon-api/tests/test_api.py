from fastapi.testclient import TestClient

from app.main import app
from app.parser import parse_env

client = TestClient(app)


def test_health():
    assert client.get("/health").json() == {"status": "ok"}


def test_diff():
    response = client.post("/v1/diff", json={"actual": "SECRET=top-secret\nB=\nEXTRA=", "example": "SECRET=\nA=\nB="})
    assert response.status_code == 200
    assert response.json() == {"missing": ["A"], "extra": ["EXTRA"], "empty": ["B", "EXTRA"]}
    assert "top-secret" not in response.text


def test_validate():
    response = client.post("/v1/validate", json={"actual": "B=\nC=0\nEXTRA=", "required_keys": ["B", "A", "A", "C"]})
    assert response.json() == {"valid": False, "missing": ["A"], "empty": ["B"]}
    response = client.post("/v1/validate", json={"actual": "C=0", "required_keys": ["C"]})
    assert response.json() == {"valid": True, "missing": [], "empty": []}


def test_parser():
    assert parse_env('\ufeff# comment\r\nexport A = x=y # hi\r\nB=" a # b = c "\r\nC=\'literal\\n\'\r\nD=\r\n') == {
        "A": "x=y", "B": " a # b = c ", "C": "literal\\n", "D": "",
    }
    assert parse_env('A="one\\ntwo"\nB="line\nnext"\nA=last\n__proto__=safe\nC="a\\"b"') == {
        "A": "last", "B": "line\nnext", "__proto__": "safe", "C": 'a"b',
    }


def test_invalid_request_is_redacted():
    for actual in ["secret-without-equals", 'A="secret-not-closed']:
        response = client.post("/v1/diff", json={"actual": actual, "example": ""})
        assert response.status_code == 422
        assert "secret" not in response.text
    response = client.post("/v1/validate", json={"actual": "A=" + "x" * 262_144, "required_keys": ["A"]})
    assert response.status_code == 422
    assert response.json() == {"detail": "Invalid request"}
    response = client.post("/v1/validate", json={"actual": "SECRET=redact", "required_keys": ["bad-key!"]})
    assert response.status_code == 422
    assert "redact" not in response.text



def test_multiline_trailing_spaces():
    assert parse_env('A="one  \ntwo"')["A"] == "one  \ntwo"
