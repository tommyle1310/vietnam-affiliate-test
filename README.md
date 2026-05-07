# Hướng Dẫn Cài Đặt và Chạy Website

- **GitHub:** https://github.com/tommyle1310/vietnam-affiliate-test
- **Website (đã triển khai):** https://vietnam-affiliate-test.vercel.app/

Tài liệu này hướng dẫn từng bước để khởi chạy website trên máy tính của bạn.

---

## Yêu Cầu Trước Khi Bắt Đầu

Trước tiên, hãy đảm bảo máy tính đã cài đặt **Node.js** (phiên bản 18 trở lên).

- Tải Node.js tại: https://nodejs.org — chọn bản **LTS** (khuyến nghị)
- Sau khi cài xong, mở **Command Prompt** hoặc **Terminal** và kiểm tra bằng lệnh:

```
node -v
```

Nếu hiện ra số phiên bản (ví dụ: `v20.0.0`) là thành công.

---

## Các Bước Cài Đặt

### Bước 1 — Giải nén file dự án

Nhấn chuột phải vào file `.zip` đã nhận được, chọn **"Giải nén"** (Extract All) vào một thư mục bất kỳ trên máy tính.

> Ví dụ: giải nén vào `C:\vietnam-affiliate`

---

### Bước 2 — Mở thư mục dự án trong Terminal

Có hai cách:

**Cách 1 (dễ hơn):** Mở thư mục vừa giải nén, nhấn vào thanh địa chỉ (address bar) trong Windows Explorer, gõ `cmd` rồi nhấn **Enter**.

**Cách 2:** Mở **Command Prompt**, sau đó điều hướng vào thư mục dự án bằng lệnh:

```
cd C:\vietnam-affiliate
```

*(Thay đường dẫn theo nơi bạn đã giải nén)*

---

### Bước 3 — Cài đặt các gói phụ thuộc

Chạy lệnh sau và **chờ** cho đến khi hoàn tất (có thể mất 1–3 phút):

```
npm install
```

> Lệnh này tải về tất cả các thư viện cần thiết để website hoạt động. Bạn cần có kết nối internet.

---

### Bước 4 — Khởi chạy website

```
npm run dev
```

Sau khi chạy xong, Terminal sẽ hiển thị thông báo tương tự:

```
▲ Next.js ready
- Local: http://localhost:3000
```

---

### Bước 5 — Mở website trên trình duyệt

Mở trình duyệt (Chrome, Edge, ...) và truy cập địa chỉ:

```
http://localhost:3000
```

Website đã sẵn sàng sử dụng.

---

## Dừng Website

Quay lại cửa sổ Terminal và nhấn tổ hợp phím **Ctrl + C** để tắt server.

---

## Ghi Chú

- Mỗi lần muốn chạy lại website, chỉ cần lặp lại **Bước 2** và **Bước 4**.
- Bước 3 (`npm install`) chỉ cần thực hiện **một lần duy nhất** sau khi giải nén.
