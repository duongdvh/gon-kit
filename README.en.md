<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# gon-kit
<p align="center"><strong>Local-first dotenv validator with TypeScript SDK, Node CLI and API.</strong></p>
<p align="center">[GitHub](https://github.com/duongdvh/gon-kit)</p>
<p align="center"><img src="docs/images/overview.svg" width="880" alt="gon-kit"></p>
<p align="center"><sub>Concept illustration; not a screenshot.</sub></p>

| Features | Description |
|---|---|
| 01 | TypeScript SDK |
| 02 | Node.js CLI |
| 03 | FastAPI |

---


[Tiếng Việt](README.md) · [Project roadmap](docs/PROJECTS_SETUP.md) · [Release v0.1.0](https://github.com/duongdvh/gon-kit/releases/tag/v0.1.0) · [Verification](docs/VERIFICATION.md)

[![CI](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![npm Package](https://img.shields.io/badge/GitHub%20Packages-npm-CB3837?logo=npm)](https://github.com/duongdvh/gon-kit/packages)
[![Docker Image](https://img.shields.io/badge/GHCR-gon--api-2496ED?logo=docker)](https://github.com/duongdvh/gon-kit/packages)

A local-first toolkit for checking dotenv configuration. Compare variable names and detect missing, extra and empty values without printing secret values. The CLI works locally and the API can be self-hosted.

| Component | Output |
| --- | --- |
| packages/gon-env-core | TypeScript SDK @duongdvh/gon-env |
| packages/gon-env-cli | Node CLI gon-env, bundled with the SDK |
| services/gon-api | FastAPI container ghcr.io/duongdvh/gon-api |

## Quick start

Requires Git, Node.js 22.12+ LTS (22/24) and npm. Python 3.12 is needed for the API; Docker is optional.

```bash
git clone https://github.com/duongdvh/gon-kit.git
cd gon-kit
npm ci
npm run check
```

Create a local .env containing APP_ENV=development and PORT=8000 on separate lines. Use synthetic values only.

```bash
node packages/gon-env-cli/dist/bin.js check --strict --json
node packages/gon-env-cli/dist/bin.js diff --env .env --example .env.example
```

Expected JSON for those inputs: `{"missing":["API_KEY"],"extra":[],"empty":[]}`.

Both commands compare the same files. Exit codes: 0 for success or findings without strict mode, 1 for missing or empty keys in strict mode, 2 for invalid arguments, invalid dotenv syntax or file errors. JSON mode writes only JSON on stdout on success; errors go to stderr.

## npm package and SDK

Version 0.1.0 is published. Configure a local ignored `.npmrc` to install it:

```ini
@duongdvh:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set NODE_AUTH_TOKEN in your own shell using a classic PAT with read:packages. GitHub Packages requires npm authentication even for public packages. Never commit the token.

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

The parser supports BOM, CRLF, export, comments, blank lines, single/double quotes, multiline quoted values, equals in values and common double-quoted escapes. Keys match `[A-Za-z_][A-Za-z0-9_]*`, duplicate keys use the last assignment, and unquoted # begins a comment. Invalid syntax is rejected. No interpolation or shell execution. Results are sorted. Diff includes every actual empty value; validation checks only required keys. Quoted whitespace and 0 are nonempty.

## API and Docker

```bash
cd services/gon-api
python -m venv .venv
```

Activate with `.\.venv\Scripts\Activate.ps1` (Windows) or `source .venv/bin/activate` (Linux/macOS).

```bash
python -m pip install -r requirements-dev.txt
ruff check .
pytest -q
uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log
```

```bash
curl http://127.0.0.1:8000/health
curl -X POST http://127.0.0.1:8000/v1/diff -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","example":"PORT=\nHOST="}'
curl -X POST http://127.0.0.1:8000/v1/validate -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","required_keys":["PORT","HOST"]}'
```

Open http://127.0.0.1:8000/docs for interactive API examples. Validation returns `{"valid":false,"missing":["HOST"],"empty":[]}`. Invalid requests return HTTP 422 without echoing input values. Each content field is capped at 262144 characters and the key list at 4096 entries.

From the repository root:

```bash
docker build -t gon-api:local services/gon-api
docker run --rm -p 127.0.0.1:8000:8000 gon-api:local
# After a successful public release:
docker run --rm -p 127.0.0.1:8000:8000 ghcr.io/duongdvh/gon-api:0.1.0
```

The multi-stage image runs as UID 10001. This API has no authentication, TLS or rate limiting. Keep it on localhost. Add authentication, TLS, request-size limits and rate limiting at a reverse proxy before any network deployment. Do not transmit real dotenv data to third parties. Key names can also be sensitive.

## GitHub and contributing

See [Projects setup](docs/PROJECTS_SETUP.md), [Release checklist](docs/RELEASE.md) and [Contribution rules](CONTRIBUTING.md). CI runs SDK, CLI, API and container checks. A matching version tag triggers npm and GHCR publishing. Version 0.1.0 was published to GitHub Packages and passed independent install/pull smoke tests. See the verification report. The [npm package](https://github.com/users/duongdvh/packages/npm/package/gon-env) and [container image](https://github.com/users/duongdvh/packages/container/package/gon-api) are public. [MIT](LICENSE).
