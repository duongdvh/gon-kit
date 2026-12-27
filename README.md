# gon-kit

[English](README.en.md) � [L? tr?nh / Projects](docs/PROJECTS_SETUP.md)

[![CI](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![npm Package](https://img.shields.io/badge/GitHub%20Packages-npm-CB3837?logo=npm)](https://github.com/duongdvh/gon-kit/packages)
[![Docker Image](https://img.shields.io/badge/GHCR-gon--api-2496ED?logo=docker)](https://github.com/duongdvh/gon-kit/packages)

B? c�ng c? local-first ki?m tra c?u h?nh m�i tr�?ng. So s�nh t�n bi?n gi?a c�c file dotenv v� ph�t hi?n thi?u, th?a, r?ng m� kh�ng in gi� tr?. D? li?u CLI x? l? tr�n m�y. API c� th? t? host tr�n m�y c� nh�n ho?c m?ng tin c?y.

## Ki?n tr�c

| Th�nh ph?n | C�ng ngh? | �?u ra |
| --- | --- | --- |
| `packages/gon-env-core` | TypeScript | SDK @duongdvh/gon-env |
| `packages/gon-env-cli` | Node.js | l?nh gon-env, ��?c ��ng g�i c�ng SDK |
| `services/gon-api` | Python FastAPI | image ghcr.io/duongdvh/gon-api |

## 1. Ch?y t? m? ngu?n

C?n Git, Node.js 22.12+ LTS (22/24) v� npm. Python 3.12 ch? c?n cho API; Docker l� t�y ch?n.

```bash
git clone https://github.com/duongdvh/gon-kit.git
cd gon-kit
npm ci
npm run check
```

T?o `.env` c?c b? v?i n?i dung th? nghi?m (kh�ng d�ng kh�a th?t):

```dotenv
APP_ENV=development
PORT=8000
```

```bash
node packages/gon-env-cli/dist/bin.js check --strict --json
node packages/gon-env-cli/dist/bin.js diff --env .env --example .env.example
```

V� d? �?u ra JSON (v?i .env.example trong repo):

```json
{"missing":["API_KEY"],"extra":[],"empty":[]}
```

C? check v� diff d�ng c�ng ph�p so s�nh. V?i --strict, m? tho�t l� 1 n?u c� missing ho?c empty, 0 n?u h?p l?. N?u kh�ng c� --strict th? ph�t hi?n kh�c bi?t v?n tho�t 0. L?i c� ph�p, �?c t?p ho?c tham s? tho�t 2. --json ch? in JSON tr�n stdout khi th�nh c�ng; l?i �i qua stderr.

## 2. SDK v� npm package

Sau khi workflow Publish ch?y th�nh c�ng, c?u h?nh registry cho scope trong `.npmrc` c?c b? (�? ignore). GitHub Packages npm y�u c?u x�c th?c k? c? package public. T?o PAT classic c� quy?n read:packages v� �?t bi?n m�i tr�?ng NODE_AUTH_TOKEN trong phi�n shell c?a b?n, kh�ng ghi token v�o file.

```ini
@duongdvh:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```bash
npm install @duongdvh/gon-env
npx gon-env check --strict --json
```

```js
import { parseEnv, diffEnv, validateEnv } from '@duongdvh/gon-env';
const actual = parseEnv('PORT=8000\nTOKEN=');
console.log(diffEnv(actual, parseEnv('PORT=\nTOKEN=\nHOST=')));
console.log(validateEnv(actual, ['PORT', 'TOKEN']));
```

Parser h? tr? BOM, CRLF, export, comment #, d?ng tr?ng, d?u nh�y ��n/k�p (k? c? nhi?u d?ng), d?u = trong gi� tr? v� escape n/r/d?u nh�y/g?ch ch�o trong chu?i k�p. Key theo d?ng [A-Za-z_][A-Za-z0-9_]*; key tr�ng l?y gi� tr? cu?i. # ngo�i chu?i �? quote l� comment. Kh�ng n?i suy bi?n, kh�ng th?c thi shell. D?ng sai c� ph�p b? t? ch?i. missing/extra/empty �?u s?p x?p theo t�n, empty c?a diff g?m t?t c? key th?c t? c� gi� tr? chu?i r?ng; validate ch? x�t required_keys. Kho?ng tr?ng b�n trong d?u nh�y v� gi� tr? 0 ��?c coi l� kh�ng r?ng.

## 3. FastAPI

```bash
cd services/gon-api
python -m venv .venv
```

Windows PowerShell: `.\.venv\Scripts\Activate.ps1`. Linux/macOS: `source .venv/bin/activate`.

```bash
python -m pip install -r requirements-dev.txt
ruff check .
pytest -q
uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log
```

Docs t��ng t�c t?i http://127.0.0.1:8000/docs.

```bash
curl http://127.0.0.1:8000/health
curl -X POST http://127.0.0.1:8000/v1/diff -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","example":"PORT=\nHOST="}'
curl -X POST http://127.0.0.1:8000/v1/validate -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","required_keys":["PORT","HOST"]}'
```

Windows d�ng curl.exe v?i quoting ph� h?p ho?c PowerShell:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/v1/validate -Method Post -ContentType application/json -Body (@{actual='PORT=8000';required_keys=@('PORT','HOST')} | ConvertTo-Json)
```

Validate tr? `{"valid":false,"missing":["HOST"],"empty":[]}`. Diff tr? missing, extra, empty. Body sai ho?c dotenv sai c� ph�p tr? HTTP 422, kh�ng ph?n chi?u gi� tr? input. N?i dung m?i tr�?ng t?i �a 262144 k? t? v� t?i �a 4096 required keys.

## 4. Docker

```bash
docker build -t gon-api:local services/gon-api
docker run --rm -p 127.0.0.1:8000:8000 gon-api:local
# Sau khi package �? publish v� ��?c c�ng khai:
docker run --rm -p 127.0.0.1:8000:8000 ghcr.io/duongdvh/gon-api:0.1.0
```

Image multi-stage, kh�ng ch?a dependencies ki?m th?, ch?y UID 10001. API kh�ng c� x�c th?c, TLS ho?c rate limiting. Ch? bind localhost; n?u tri?n khai qua m?ng c?n th�m l?p x�c th?c, TLS, gi?i h?n k�ch th�?c request v� rate limit b?ng reverse proxy. Kh�ng g?i .env th?t �?n d?ch v? b�n th? ba. T�n key c?ng c� th? nh?y c?m.

## 5. GitHub v� release

Xem [Projects setup](docs/PROJECTS_SETUP.md) v� [Release checklist](docs/RELEASE.md). Package badges l� ��?ng d?n �?n GitHub Packages; kh�ng kh?ng �?nh �? ph�t h�nh. Workflow CI ki?m tra c? SDK, CLI, API v� container. Publish k�ch ho?t b?ng tag v*, ki?m tra tag tr�ng phi�n b?n package v� th?c hi?n hai job npm + GHCR. L?a ch?n Public t?ng package sau l?n publish �?u n?u ph� h?p.

## ��ng g�p

Quy t?c �?t t�n v� commit c� trong [CONTRIBUTING.md](CONTRIBUTING.md). Kh�ng g?i file m�i tr�?ng th?t trong Issue/PR. Gi?y ph�p [MIT](LICENSE).


