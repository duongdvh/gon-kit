# Release checklist

Bản [v0.1.0](https://github.com/duongdvh/gon-kit/releases/tag/v0.1.0) đã được phát hành và kiểm thử. Các lệnh bên dưới mô tả quy trình khởi tạo và phát hành lần đầu. Khi phát hành bản tiếp theo, tăng phiên bản và tạo tag mới; không chạy lại tag `v0.1.0`.

1. Tạo repository public trống gon-kit tại https://github.com/new nếu chưa tồn tại. Đừng tạo thêm README hoặc license vì đã có sẵn.
2. Kiểm tra npm ci, npm run check, Python pytest/Ruff và Docker build. Git status chỉ có source và fixtures giả, không có .env, .npmrc, .venv hoặc node_modules.
3. Khởi tạo git nếu chưa có, commit và push main:

   ```bash
   git init -b main
   git add .
   git commit -m "feat: initialize gon-kit monorepo"
   git remote add origin https://github.com/duongdvh/gon-kit.git
   git push -u origin main
   ```

   Nếu đã có origin hoặc repo không trống, kiểm tra git remote -v và git fetch origin trước; tạo PR nếu main đã có lịch sử. Không force-push.

4. Kiểm tra Actions → CI xanh. Tạo tag trùng phiên bản 0.1.0:

   ```bash
   git tag -a v0.1.0 -m "gon-kit MVP v0.1.0"
   git push origin v0.1.0
   ```

5. Actions → Publish phải xanh ở cả job npm và docker. Workflow dùng GITHUB_TOKEN và quyền packages: write. Không cần thêm token cá nhân vào workflow. Nếu publish bị từ chối, kiểm tra Actions permissions và package đã tồn tại; package cần cấp quyền ghi cho repo. npm version đã xuất bản không thể ghi đè: tăng version nếu sửa lỗi.
6. Vào profile → Packages, kiểm tra @duongdvh/gon-env phiên bản 0.1.0, gon-api tags 0.1.0 và latest. Trong Package settings, kiểm tra giá trị visibility từng package (repo public không tự bảo đảm package public); chuyển Public nếu sẵn sàng. npm vẫn đòi xác thực ngay cả public, GHCR public có thể pull anonymous. Xem [GitHub package access](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility).
7. Kiểm tra cài npm với PAT classic read:packages và Docker pull/health như README. Tạo GitHub Release ghi changelog từ tag; ghi rõ giới hạn. Tạo board theo PROJECTS_SETUP.md.
8. Bản tiếp theo: tăng đồng nhất version trong package.json gốc, hai package.json con, lockfile và FastAPI app version; chạy test, commit/PR, tag phiên bản mới sau khi CI xanh.

Không push tag khi CI chưa xanh. Docker latest được cập nhật mỗi khi publish tag stable. Dùng tag cụ thể khi triển khai.
