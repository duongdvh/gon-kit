# Release checklist

1. T?o repository public tr?ng gon-kit t?i https://github.com/new n?u ch�a t?n t?i. �?ng t?o th�m README ho?c license v? �? c� s?n.
2. Ki?m tra npm ci, npm run check, Python pytest/Ruff v� Docker build. Git status ch? c� source v� fixtures gi?, kh�ng c� .env, .npmrc, .venv ho?c node_modules.
3. Kh?i t?o git n?u ch�a c�, commit v� push main:

```bash
git init -b main
git add .
git commit -m "feat: initialize gon-kit monorepo"
git remote add origin https://github.com/duongdvh/gon-kit.git
git push -u origin main
```

N?u �? c� origin ho?c repo kh�ng tr?ng, ki?m tra git remote -v v� git fetch origin tr�?c; t?o PR n?u main �? c� l?ch s?. Kh�ng force-push.

4. Ki?m tra Actions ? CI xanh. T?o tag tr�ng phi�n b?n 0.1.0:

```bash
git tag -a v0.1.0 -m "gon-kit MVP v0.1.0"
git push origin v0.1.0
```

5. Actions ? Publish ph?i xanh ? c? job npm v� docker. Workflow d�ng GITHUB_TOKEN v� quy?n packages: write. Kh�ng c?n th�m token c� nh�n v�o workflow. N?u publish b? t? ch?i, ki?m tra Actions permissions v� package �? t?n t?i; package c?n c?p quy?n ghi cho repo. npm version �? xu?t b?n kh�ng th? ghi ��: t�ng version n?u s?a l?i.
6. V�o profile ? Packages, ki?m tra @duongdvh/gon-env phi�n b?n 0.1.0, gon-api tags 0.1.0 v� latest. Trong Package settings, ki?m tra gi� tr? visibility t?ng package (repo public kh�ng t? b?o �?m package public); chuy?n Public n?u s?n s�ng. npm v?n �?i x�c th?c ngay c? public, GHCR public c� th? pull anonymous. Xem [GitHub package access](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility).
7. Ki?m tra c�i npm v?i PAT classic read:packages v� Docker pull/health nh� README. T?o GitHub Release ghi changelog t? tag; ghi r? gi?i h?n. T?o board theo PROJECTS_SETUP.md.
8. B?n ti?p theo: t�ng �?ng nh?t version trong package.json g?c, hai package.json con, lockfile v� FastAPI app version; ch?y test, commit/PR, tag phi�n b?n m?i sau khi CI xanh.

Kh�ng push tag khi CI ch�a xanh. Docker latest ��?c c?p nh?t m?i khi publish tag stable. D�ng tag c? th? khi tri?n khai.

