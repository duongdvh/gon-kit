# Contributing / ��ng g�p

- Packages, repository and folder names use kebab-case (gon-env-core).
- TypeScript functions/variables use camelCase; types use PascalCase; test names use *.test.ts.
- Python functions, modules and variables use snake_case; classes use PascalCase; tests use test_*.py.
- Environment keys use UPPER_SNAKE_CASE.
- Branches use feat/short-name, fix/short-name, docs/short-name; open PRs with verification evidence.
- Commits follow Conventional Commits: feat(core): add dotenv parser; fix(api): redact validation errors; docs: update quick start; ci: add publish workflow; test: cover malformed input.
- Run npm ci and npm run check; run ruff check . and pytest -q in services/gon-api. Use synthetic values only.
- Update docs and tests with behavior changes. Keep commits focused and avoid unrelated formatting.

