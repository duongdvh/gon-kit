# gon-kit Roadmap

T�i li?u thi?t l?p GitHub Projects V2. C�c m?c d�?i ��y l� k? ho?ch t?o tr�n GitHub; file n�y kh�ng t? t?o project/issue.

## 1. T?o project

1. M? [Projects c?a t�i kho?n](https://github.com/duongdvh?tab=projects) ? New project.
2. �?t t�n gon-kit Roadmap, ch?n Board (Kanban) r?i Save view. �?t Public n?u kh�ng c� d? li?u nh?y c?m.
3. M? Project settings ? Status, t?o v� s?p x?p Backlog ? In Progress ? In Review ? Done. Backlog l� m?c �?nh.
4. T?o view m?i t�n Roadmap, ch?n Roadmap layout. Group by Milestone n?u c�; t?o custom Date fields Start date v� Target date, thi?t l?p date fields c?a Roadmap. �?t ng�y khi l?ch ��?c duy?t (kh�ng b?a ng�y ho�n th�nh).
5. Trong repo gon-kit ? Projects ? Link a project ? ch?n gon-kit Roadmap. Th�m 10 issue b�n d�?i v�o board, k�o c?t khi c� b?ng ch?ng t��ng ?ng.
6. T?o labels trong Issues ? Labels: feat (2da44e), bug (d73a4a), ci/cd (0969da), docs (8250df), docker (fb8500), sdk/cli (d4a72c).

## 2. Milestones & Issues

Trong Issues ? Milestones ? New milestone, t?o v0.1.0 MVP v� v1.0.0 Public Release. �?t ng�y d?a tr�n l?ch th?c t?.

| # | Issue | Milestone | Labels | Ti�u ch� ��ng |
| --- | --- | --- | --- | --- |
| 01 | [Setup] Kh?i t?o monorepo | v0.1.0 MVP | ci/cd | npm workspaces, ignore, templates |
| 02 | [SDK] Parser, diff v� validate | v0.1.0 MVP | feat, sdk/cli | Vitest xanh, c�c k?t qu? ch? g?m key |
| 03 | [CLI] check/diff, strict, json | v0.1.0 MVP | feat, sdk/cli | Ki?m th? exit codes 0/1/2 |
| 04 | [API] Health, validate, diff | v0.1.0 MVP | feat | pytest xanh, kh�ng echo secrets |
| 05 | [Docker] Multi-stage non-root | v0.1.0 MVP | docker, ci/cd | Image build, health v� UID 10001 |
| 06 | [CI] Lint v� test tr�n PR | v1.0.0 Public Release | ci/cd | Actions xanh tr�n main |
| 07 | [Package] npm publish | v1.0.0 Public Release | ci/cd, sdk/cli | Package c�i ��?c v?i read:packages |
| 08 | [Package] GHCR publish | v1.0.0 Public Release | ci/cd, docker | Pull v� smoke test image |
| 09 | [Docs] README song ng? | v1.0.0 Public Release | docs | Ng�?i m?i ch?y ��?c theo docs |
| 10 | [Release] B?n public 1.0.0 | v1.0.0 Public Release | ci/cd, docs | Tag h?p l?, hai package hi?n th? v� version kh?p |

## 3. C�ch theo d?i

Backlog: c� ti�u ch� nghi?m thu. In Progress: �? b?t �?u. In Review: c� PR ho?c b?ng ch?ng test. Done: c� ki?m tra �?t. G?n milestone, label, assignee v� li�n k?t PR th?t khi c�. Kh�ng ghi kh�a API ho?c n?i dung .env trong project c�ng khai. Kh�ng ��nh d?u Done ch? v? �? t?o code.

Ngu?n: [GitHub Projects documentation](https://docs.github.com/en/issues/planning-and-tracking-with-projects).

