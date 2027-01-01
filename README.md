<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# gon-kit

Bộ SDK, CLI và API local-first kiểm tra dotenv mà không tiết lộ giá trị.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="gon-kit"></p>

Minh họa chức năng.

URL demo công khai: **[CẦN BỔ SUNG]**. Chạy cục bộ theo hướng dẫn bên dưới.

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Dành cho lập trình viên kiểm tra và so sánh các biến môi trường giữa `.env` và mẫu.

## Tính năng chính

- SDK TypeScript parse/diff/validate.
- CLI `gon-env check/diff`, JSON/strict.
- FastAPI `/health`, `/v1/diff`, `/v1/validate`; Docker build cục bộ.

## Công nghệ sử dụng

TypeScript, Node.js, npm workspaces, FastAPI, Python, Docker.

## Yêu cầu hệ thống và cài đặt

Node.js theo package.json: 22.12+, 24.x hoặc ≥26; Git/npm. API cần Python và thư viện trong requirements.

```bash
git clone https://github.com/duongdvh/gon-kit.git
cd gon-kit
npm ci
npm run check
```

API Docker (nếu đã cài Docker):

```bash
docker build -t gon-api:local services/gon-api
docker run --rm -p 127.0.0.1:8000:8000 gon-api:local
```

## Cách dùng

Dùng hai tệp dotenv mẫu do bạn tạo; không gửi khóa thật. Sau build, chạy `node packages/gon-env-cli/dist/bin.js diff --env .env --example .env.example`; kiểm tra API tại http://127.0.0.1:8000/health. Xem [tài liệu SDK](packages/gon-env-core/README.md).

## Cấu hình và biến môi trường

Mẫu `.env.example`; CLI nhận đường dẫn `--env`, `--example`, `--strict`, `--json`. Để phát hành npm/GHCR, đọc [RELEASE.md](docs/RELEASE.md); chỉ dùng gói đã được xác nhận công khai, không mặc định đã publish.

## Cấu trúc thư mục

- `packages/gon-env-core/`
- `packages/gon-env-cli/`
- `services/gon-api/`
- `docs/`
- `scripts/`
- `package.json`

## Kiểm thử

```sh
npm run check
```

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

[CONTRIBUTING.md](CONTRIBUTING.md). Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Có gửi giá trị secret không?** Dùng dữ liệu giả và chạy local; API trả về thông tin khóa, không trả giá trị. Không đưa `.env` thật vào repo.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/gon-kit/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/gon-kit/blob/26beb6cf3a7442bdaa020e004f81a6615890c816/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
