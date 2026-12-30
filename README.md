<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# gon-kit
<p align="center"><strong>Bộ công cụ local-first kiểm tra dotenv với SDK, CLI và API.</strong></p>
<p align="center">[GitHub](https://github.com/duongdvh/gon-kit)</p>
<p align="center"><img src="docs/images/overview.svg" width="880" alt="gon-kit"></p>
<p align="center"><sub>Minh họa tính năng, không phải ảnh chụp ứng dụng.</sub></p>

| Điểm nổi bật | Mô tả |
|---|---|
| 01 | TypeScript SDK |
| 02 | Node.js CLI |
| 03 | FastAPI |

---


[English](README.en.md) · [Lộ trình / Projects](docs/PROJECTS_SETUP.md) · [Release v0.1.0](https://github.com/duongdvh/gon-kit/releases/tag/v0.1.0) · [Kết quả kiểm thử](docs/VERIFICATION.md)

[![CI](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/duongdvh/gon-kit/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![npm Package](https://img.shields.io/badge/GitHub%20Packages-npm-CB3837?logo=npm)](https://github.com/duongdvh/gon-kit/packages)
[![Docker Image](https://img.shields.io/badge/GHCR-gon--api-2496ED?logo=docker)](https://github.com/duongdvh/gon-kit/packages)

Bộ công cụ local-first kiểm tra cấu hình môi trường. So sánh tên biến giữa các file dotenv và phát hiện thiếu, thừa, rỗng mà không in giá trị. Dữ liệu CLI xử lý trên máy. API có thể tự host trên máy cá nhân hoặc mạng tin cậy.

## Kiến trúc

| Thành phần | Công nghệ | Đầu ra |
| --- | --- | --- |
| `packages/gon-env-core` | TypeScript | SDK @duongdvh/gon-env |
| `packages/gon-env-cli` | Node.js | lệnh gon-env, được đóng gói cùng SDK |
| `services/gon-api` | Python FastAPI | image ghcr.io/duongdvh/gon-api |

## 1. Chạy từ mã nguồn

Cần Git, Node.js 22.12+ LTS (22/24) và npm. Python 3.12 chỉ cần cho API; Docker là tùy chọn.

```bash
git clone https://github.com/duongdvh/gon-kit.git
cd gon-kit
npm ci
npm run check
```

Tạo `.env` cục bộ với nội dung thử nghiệm (không dùng khóa thật):

```dotenv
APP_ENV=development
PORT=8000
```

```bash
node packages/gon-env-cli/dist/bin.js check --strict --json
node packages/gon-env-cli/dist/bin.js diff --env .env --example .env.example
```

Ví dụ đầu ra JSON (với .env.example trong repo):

```json
{"missing":["API_KEY"],"extra":[],"empty":[]}
```

Cả `check` và `diff` dùng cùng phép so sánh. Với `--strict`, mã thoát là 1 nếu có `missing` hoặc `empty`, 0 nếu hợp lệ. Khi không có `--strict`, phát hiện khác biệt vẫn thoát 0. Lỗi cú pháp, đọc tệp hoặc tham số thoát 2. `--json` chỉ in JSON trên stdout khi thành công. Lỗi được ghi vào stderr.

## 2. SDK và npm package

Bản v0.1.0 đã được phát hành. Để cài đặt, cấu hình registry cho scope trong `.npmrc` cục bộ (đã ignore). GitHub Packages npm yêu cầu xác thực kể cả package public. Tạo PAT classic có quyền read:packages và đặt biến môi trường NODE_AUTH_TOKEN trong phiên shell của bạn, không ghi token vào file.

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

Parser hỗ trợ BOM, CRLF, export, comment `#`, dòng trống, dấu nháy đơn/kép (kể cả nhiều dòng), dấu `=` trong giá trị và escape n/r/dấu nháy/gạch chéo trong chuỗi kép. Key theo dạng `[A-Za-z_][A-Za-z0-9_]*`. Key trùng lấy giá trị cuối. `#` ngoài chuỗi đã quote là comment. Không nội suy biến, không thực thi shell. Dòng sai cú pháp bị từ chối. `missing`, `extra`, `empty` đều sắp xếp theo tên, `empty` của `diff` gồm tất cả key thực tế có giá trị chuỗi rỗng; `validate` chỉ xét `required_keys`. Khoảng trắng bên trong dấu nháy và giá trị 0 được coi là không rỗng.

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

[Mở tài liệu API tương tác](http://127.0.0.1:8000/docs) sau khi khởi động máy chủ.

```bash
curl http://127.0.0.1:8000/health
curl -X POST http://127.0.0.1:8000/v1/diff -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","example":"PORT=\nHOST="}'
curl -X POST http://127.0.0.1:8000/v1/validate -H 'Content-Type: application/json' -d '{"actual":"PORT=8000","required_keys":["PORT","HOST"]}'
```

Windows dùng curl.exe với quoting phù hợp hoặc PowerShell:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/v1/validate -Method Post -ContentType application/json -Body (@{actual='PORT=8000';required_keys=@('PORT','HOST')} | ConvertTo-Json)
```

Validate trả `{"valid":false,"missing":["HOST"],"empty":[]}`. Diff trả missing, extra, empty. Body sai hoặc dotenv sai cú pháp trả HTTP 422, không phản chiếu giá trị input. Nội dung mỗi trường tối đa 262144 ký tự và tối đa 4096 required keys.

## 4. Docker

```bash
docker build -t gon-api:local services/gon-api
docker run --rm -p 127.0.0.1:8000:8000 gon-api:local
# Sau khi package đã publish và được công khai:
docker run --rm -p 127.0.0.1:8000:8000 ghcr.io/duongdvh/gon-api:0.1.0
```

Image multi-stage, không chứa dependencies kiểm thử, chạy UID 10001. API không có xác thực, TLS hoặc rate limiting. Chỉ bind localhost; nếu triển khai qua mạng cần thêm lớp xác thực, TLS, giới hạn kích thước request và rate limit bằng reverse proxy. Không gửi .env thật đến dịch vụ bên thứ ba. Tên key cũng có thể nhạy cảm.

## 5. GitHub và release

Xem [Projects setup](docs/PROJECTS_SETUP.md) và [Release checklist](docs/RELEASE.md). Package v0.1.0 đã được publish trên GitHub Packages và đã qua kiểm thử cài đặt/pull độc lập. Xem [báo cáo kiểm thử](docs/VERIFICATION.md) để đối chiếu. Workflow CI kiểm tra cả SDK, CLI, API và container. Publish kích hoạt bằng tag v*, kiểm tra tag trùng phiên bản package và thực hiện hai job npm + GHCR. Cả [npm package](https://github.com/users/duongdvh/packages/npm/package/gon-env) và [Docker image](https://github.com/users/duongdvh/packages/container/package/gon-api) v0.1.0 đều đã công khai.

## Đóng góp

Quy tắc đặt tên và commit có trong [CONTRIBUTING.md](CONTRIBUTING.md). Không gửi file môi trường thật trong Issue/PR. Giấy phép [MIT](LICENSE).
