PROPOSAL: MODERN E-COMMERCE FRONTEND IMPLEMENTATION
1. Executive Summary
Dự án tập trung vào việc tái cấu trúc giao diện thương mại điện tử từ mẫu thiết kế cơ bản thành một ứng dụng Web hiện đại, hiệu năng cao. Mục tiêu là áp dụng mô hình MVC (Model-View-Controller) trong môi trường React/Next.js để quản lý trạng thái đồng bộ giữa các trang (Home & Detail) và tối ưu hóa trải nghiệm tương tác người dùng.

2. Technical Stack & Architecture
Để đảm bảo tính mở rộng và thẩm mỹ cao cấp, bộ công cụ sau sẽ được sử dụng:

Framework: Next.js 15 (App Router) - Tận dụng Server Components cho hiệu năng và Client Components cho tương tác thực tế.

Styling: TailwindCSS kết hợp với Shadcn UI để xây dựng các component như Search Bar, Navigation, và Product Cards với độ hoàn thiện cao.

State Management (MVC Pattern):

Model: Quản lý thông qua Zustand hoặc Context API để duy trì dữ liệu giỏ hàng (Cart Count) và dữ liệu tìm kiếm xuyên suốt vòng đời ứng dụng.

View: Các UI Component được chia nhỏ (Atomic Design) giúp tái sử dụng và dễ dàng bảo trì.

Controller: Các custom hooks (useCart, useSearch) đóng vai trò điều hướng logic giữa Model và View.

3. Core Features & UX Enhancements
A. Responsive Home Page (Enhanced)
Hero Section: Nâng cấp layout so với mẫu gốc bằng cách sử dụng hiệu ứng staggered animation khi load trang.

Product Grid: Sử dụng CSS Grid/Flexbox để tự động điều chỉnh số lượng cột (1 trên Mobile, 2 trên Tablet, 4 trên Desktop).

Interactive Cart: Xử lý sự kiện "Add to cart" với hiệu ứng phản hồi tức thì (Micro-interactions) tại icon giỏ hàng để người dùng cảm nhận rõ hành động đã thành công.

B. Intelligent Search & Detail Sync
MVC Implementation: Khi người dùng nhập liệu vào ô Search tại Header, dữ liệu sẽ được cập nhật vào Global State (Model).

Data Persistence: Áp dụng logic điều hướng để khi nhấn "Search", ứng dụng sẽ chuyển sang trang Detail, đồng thời render nội dung từ Model vào vùng textarea và tiêu đề trang.

C. Aesthetic & UI Refinement
Thay thế các font hệ thống nhàm chán bằng cặp font chuyên nghiệp (ví dụ: Lexend cho tiêu đề và Geist cho nội dung).

Sử dụng hệ màu sắc sâu (Deep Purple & Slate) thay vì màu bệt, tạo cảm giác sang trọng và đáng tin cậy cho trang thương mại điện tử.

4. Implementation Plan (3-Day Timeline)
Day 1: Thiết lập Project, cấu hình Tailwind/Shadcn và xây dựng Layout tổng thể (Header, Footer).

Day 2: Hoàn thiện trang Home, xử lý Responsive và Logic giỏ hàng.

Day 3: Triển khai trang Detail, áp dụng mô hình MVC cho Search Logic, tối ưu hóa code và đóng gói sản phẩm.