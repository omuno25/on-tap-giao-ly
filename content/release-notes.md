# Version 1.0.2

This maintenance release updates project dependencies, improves build reliability, and keeps group exam connections compatible with the latest P2P library.

## Improvements

- Updated framework, UI, and tooling dependencies across the project (including Next.js, React, Tailwind CSS, Motion, Lucide, and TypeScript).
- Scoped server content path resolution to the `content` directory to eliminate Turbopack filesystem tracing warnings during production builds.

## Fixes

- Updated group exam room connection handling for compatibility with `trystero` 0.27.0 and TypeScript 6.
- Updated dependency overrides (`sharp`, `js-yaml`, `postcss`) and regenerated `bun.lock` for `bun@1.3.13` to resolve CI lockfile and security audit issues.

---

# Version 1.0.1

This update improves group exam stability and streamlines the codebase.

## Improvements

- Added a loading state when opening group exam results, providing clearer feedback while saved data is being restored.
- Improved network change handling and connection management in group exam rooms.
- Optimized the result-loading flow and reorganized shared utilities for easier maintenance.
- Updated project dependencies to newer versions.

## Fixes

- Improved reliability when reading and parsing stored JSON data.
- Updated the feedback API and import paths following the codebase restructuring.

---

# Phiên bản 1.0.0

Phiên bản đầu tiên của Ôn tập Giáo lý.

## Tính năng mới

- Học Giáo lý Hôn nhân bằng flashcard và làm bài kiểm tra.
- Thêm bộ Giáo lý Dự tòng bài 29–40.
- Thêm khu vực 18 Kinh cần thuộc và trình phát audio.
- Lưu tên hiển thị và tiến độ học ngay trên thiết bị.
- Thêm thống kê học tập, cài đặt và chính sách quyền riêng tư.
- Thêm Góc học tập với nội dung bài viết từ Markdown.
