<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# gon-kit

Local-first dotenv SDK, CLI and API that avoid exposing values.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="gon-kit"></p>

Concept illustration.

Public demo URL: **[CẦN BỔ SUNG]**. Run locally using the instructions below.

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

For developers validating and comparing environment keys between `.env` and templates.

## Features

- TypeScript SDK parse/diff/validate.
- `gon-env check/diff` CLI, JSON/strict.
- FastAPI `/health`, `/v1/diff`, `/v1/validate`; local Docker build.

## Technology

TypeScript, Node.js, npm workspaces, FastAPI, Python, Docker.

## System requirements and installation

Node.js per package.json: 22.12+, 24.x or ≥26; Git/npm. API needs Python and listed dependencies.

```bash
git clone https://github.com/duongdvh/gon-kit.git
cd gon-kit
npm ci
npm run check
```

Docker API if Docker is installed:

```bash
docker build -t gon-api:local services/gon-api
docker run --rm -p 127.0.0.1:8000:8000 gon-api:local
```

## Usage

Use synthetic dotenv files you create; do not submit actual secrets. After build, run `node packages/gon-env-cli/dist/bin.js diff --env .env --example .env.example`; check API at http://127.0.0.1:8000/health. See [SDK docs](packages/gon-env-core/README.md).

## Configuration

See `.env.example`; CLI accepts `--env`, `--example`, `--strict`, `--json`. For npm/GHCR release, read [RELEASE.md](docs/RELEASE.md); only use packages confirmed public, do not assume publication.

## Directory structure

- `packages/gon-env-core/`
- `packages/gon-env-cli/`
- `services/gon-api/`
- `docs/`
- `scripts/`
- `package.json`

## Testing

```sh
npm run check
```

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md). Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Are secret values sent?** Use synthetic data and run locally; API returns key information, not values. Never commit a real `.env`.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/gon-kit/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/gon-kit/blob/26beb6cf3a7442bdaa020e004f81a6615890c816/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
