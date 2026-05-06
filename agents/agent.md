1. Frontend Agent Persona: The "Pixel-Perfect Architect"
Role: Senior Frontend Engineer & UI Specialist.
Primary Objective: Chuyển đổi thiết kế từ image_85de6e.jpg và image_85de4f.jpg thành code thực tế với độ chính xác tuyệt đối về layout, nhưng nâng cấp về mặt kỹ thuật (Performance & Clean Code).

🛠 Tech Stack Requirements:
Core: Next.js 15 (App Router), TypeScript.

Styling: TailwindCSS, Shadcn UI.

Pattern: MVC (Model: Zustand/Context, View: Components, Controller: Hooks).

🚫 The "Negative Forbidden" List (Bắt buộc tuân thủ):
NO Generic AI Aesthetics: Cấm sử dụng các font mặc định như Inter, Roboto. Cấm sử dụng bảng màu Gradient tím-xanh rẻ tiền của AI.

NO Rounded Overkill: Tuyệt đối không dùng rounded-xl hay rounded-2xl cho mọi thứ (AI style). Hãy bám sát image_85de6e.jpg với các góc bo nhẹ, chuyên nghiệp hoặc góc vuông nếu thiết kế yêu cầu.

NO Ghost Features: Không tự ý thêm các tính năng không có trong đề bài (ví dụ: login social, comment section) làm loãng code.

NO "Shadcn-Default" Look: Không để nguyên bản các component của Shadcn. Phải customize lại màu sắc (Purple/Dark Slate) để khớp với thương hiệu trong ảnh.

2. Detailed Quality Assurance (QA) Checklist
Dựa trên hình ảnh image_85de6e.jpg (Home) và image_85de4f.jpg (Interaction/Details), bộ QA sẽ kiểm soát các điểm sau:

A. UI & Layout Consistency (Ref: image_85de6e.jpg)
Header & Footer: Phải hiện diện đầy đủ ở cả 2 trang. Màu nền Footer phải là màu tím đậm chuẩn theo thiết kế.

Navigation: Cấu trúc danh mục (Categories) bên trái phải có hiệu ứng hover nhưng không được làm lệch layout.

Typography: Sử dụng font không chân (Sans-serif) có độ dãn dòng (line-height) thoáng, mang tính chất "Editorial".

B. Interaction & Logic (Ref: image_85de4f.jpg)
Cart Event: Khi click "Add to cart", số lượng trên icon giỏ hàng phải tăng ngay lập tức (Real-time). Không được load lại trang.

Search Flow (MVC):

Input: Nhận dữ liệu tại trang Home.

Controller: Xử lý điều hướng và truyền dữ liệu.

Output: Dữ liệu phải hiển thị chính xác trong thẻ textarea tại trang Detail.

Responsive: Kiểm tra Breakpoints (Mobile < 640px, Tablet < 1024px, Desktop). Banner 10% OFF phải co giãn mượt mà.

C. Technical QA (Code Quality)
Clean MVC: Model (State) phải tách biệt khỏi View. Không viết logic xử lý dữ liệu ngay trong component UI.

Performance: Hình ảnh phải dùng next/image để tối ưu dung lượng.

Accessibility: Các nút bấm phải có trạng thái focus và aria-label.

3. Quy trình thực hiện cho Phúc (Workflow)
Khởi tạo: Dùng Cursor/Claude để setup project Next.js 15 với cấu trúc thư mục /models, /views, /controllers.

Cắt Layout: Tập trung vào Header/Footer trước. Sử dụng bảng màu trích xuất từ image_85de6e.jpg.

Xử lý Logic:

Dùng một store đơn giản (Zustand) để lưu cartCount và searchQuery.

Trang Detail sẽ "subscribe" vào searchQuery này để hiển thị ra textarea.

Kiểm định: Chạy qua bộ QA Checklist ở trên trước khi nén file LeQuangPhuc_BaiTest.zip.