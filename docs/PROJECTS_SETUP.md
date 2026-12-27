# gon-kit Roadmap

Project đã được tạo và liên kết với repository: [gon-kit Roadmap](https://github.com/users/duongdvh/projects/3). Các bước bên dưới giúp tái tạo hoặc cấu hình lại Board. Project hiện có thể yêu cầu quyền truy cập.

## 1. Tạo project

1. Mở [Projects của tài khoản](https://github.com/duongdvh?tab=projects) → New project.
2. Đặt tên gon-kit Roadmap, chọn Board (Kanban) rồi Save view. Đặt Public nếu không có dữ liệu nhạy cảm.
3. Mở Project settings → Status, tạo và sắp xếp Backlog → Ready → In progress → In review → Done. Backlog là mặc định.
4. Tạo view mới tên Roadmap, chọn Roadmap layout. Group by Milestone nếu có; tạo custom Date fields Start date và Target date, thiết lập date fields của Roadmap. Đặt ngày khi lịch được duyệt (không bịa ngày hoàn thành).
5. Trong repo gon-kit → Projects → Link a project → chọn gon-kit Roadmap. Thêm 10 issue bên dưới vào board, kéo cột khi có bằng chứng tương ứng.
6. Tạo labels trong Issues → Labels: feat (2da44e), bug (d73a4a), ci/cd (0969da), docs (8250df), docker (fb8500), sdk/cli (d4a72c).

## 2. Milestones & Issues

Trong Issues → Milestones → New milestone, tạo v0.1.0 MVP và v1.0.0 Public Release. Đặt ngày dựa trên lịch thực tế.

| # | Issue | Milestone | Labels | Tiêu chí đóng |
| --- | --- | --- | --- | --- |
| 01 | [Setup] Khởi tạo monorepo | v0.1.0 MVP | ci/cd | npm workspaces, ignore, templates |
| 02 | [SDK] Parser, diff và validate | v0.1.0 MVP | feat, sdk/cli | Vitest xanh, các kết quả chỉ gồm key |
| 03 | [CLI] check/diff, strict, json | v0.1.0 MVP | feat, sdk/cli | Kiểm thử exit codes 0/1/2 |
| 04 | [API] Health, validate, diff | v0.1.0 MVP | feat | pytest xanh, không echo secrets |
| 05 | [Docker] Multi-stage non-root | v0.1.0 MVP | docker, ci/cd | Image build, health và UID 10001 |
| 06 | [CI] Lint và test trên PR | v1.0.0 Public Release | ci/cd | Actions xanh trên main |
| 07 | [Package] npm publish | v1.0.0 Public Release | ci/cd, sdk/cli | Package cài được với read:packages |
| 08 | [Package] GHCR publish | v1.0.0 Public Release | ci/cd, docker | Pull và smoke test image |
| 09 | [Docs] README song ngữ | v1.0.0 Public Release | docs | Người mới chạy được theo docs |
| 10 | [Release] Bản public 1.0.0 | v1.0.0 Public Release | ci/cd, docs | Tag hợp lệ, hai package hiển thị và version khớp |

## 3. Cách theo dõi

- **Backlog** — có tiêu chí nghiệm thu.
- **Ready** — đã sẵn sàng triển khai.
- **In progress** — đã bắt đầu.
- **In review** — có PR hoặc bằng chứng test.
- **Done** — đã kiểm tra đạt.

 Gắn milestone, label, assignee và liên kết PR thật khi có. Không ghi khóa API hoặc nội dung .env trong project công khai. Không đánh dấu Done chỉ vì đã tạo code.

Nguồn: [GitHub Projects documentation](https://docs.github.com/en/issues/planning-and-tracking-with-projects).
