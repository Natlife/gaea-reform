# GAEA — Life, Reimagined.

Concept tái định vị GAEA ra quốc tế bằng React + Vite, có nội dung EN/VI/DE, logo SVG, mockup, Brand Story, Material Passport mẫu và cẩm nang thương hiệu. Đây là proposal độc lập, chưa phải website chính thức của GAEA.

Repository: [Natlife/gaea-reform](https://github.com/Natlife/gaea-reform).

## Bắt đầu

Yêu cầu Node.js 22.12+; `.nvmrc` dùng Node 22. Nếu dùng nvm, chạy `nvm use` trước khi cài.

```bash
npm ci
npm run dev
```

Mở URL Vite in ra, mặc định `http://127.0.0.1:5173`. Không cần API key hoặc biến môi trường.

## Các lệnh

| Lệnh                                          | Mục đích                                                      |
| --------------------------------------------- | ------------------------------------------------------------- |
| `npm run dev`                                 | Dev server với React Fast Refresh                             |
| `npm run format`                              | Format source, cấu hình và tài liệu bằng Prettier             |
| `npm run format:check`                        | Kiểm tra định dạng, không sửa file                            |
| `npm test`                                    | Kiểm tra nội dung, tài sản, ngôn ngữ URL và liên kết passport |
| `npm run build`                               | Tạo bản production trong `dist/`                              |
| `npm run check`                               | Chạy kiểm tra format, test và build                           |
| `npm run preview -- --port 4173 --strictPort` | Chạy bản production trên localhost                            |
| `npm run check:preview`                       | Kiểm tra HTTP khi preview đang chạy ở port 4173               |

GitHub Actions chạy `npm ci`, `npm run check` và HTTP smoke test khi push lên `main` hoặc mở pull request. Bộ kiểm tra HTTP xác nhận file trả đúng byte, không thay thế QA giao diện/tương tác trên trình duyệt.

## Cấu trúc

```text
.github/workflows/ci.yml   Kiểm tra tự động trên GitHub
src/
  main.jsx                 Khởi tạo React, StrictMode, font và CSS
  App.jsx                  Bố cục, trạng thái và tương tác trang
  components/
    Brand.jsx              Symbol và wordmark SVG dùng chung
    Tabs.jsx               Nhóm nút chuyển nội dung
  lib/locale.js            Xử lý ngôn ngữ URL và liên kết passport
  content.js               Nội dung EN/VI/DE, màu sắc và nguồn
  styles.css               Nhận diện và responsive
public/
  brand/                   Logo, font tài liệu và license OFL
  images/gaea-hero.png      Hình concept tạo bằng AI
  brand-book.html          Cẩm nang biểu đạt, có thể đọc/in/lưu PDF
  research.html            Đánh giá PDF và nghiên cứu có nguồn
  editorial.css            Giao diện hai tài liệu
tests/                     Test dữ liệu, URL và HTTP production
docs/image-prompt.txt      Prompt và thông tin hình concept
vite.config.js             React plugin cho Vite
vercel.json                Cấu hình install/build/output và HTTP headers
```

Sửa nội dung trong `src/content.js`; sửa giao diện trong `src/App.jsx` và `src/styles.css`. Hai tài liệu HTML đi cùng bản deploy. Các link bắt đầu từ `/`, phù hợp deploy tại root domain Vercel.

## Deploy Vercel

1. Vercel → Add New Project → Import `Natlife/gaea-reform`.
2. Chọn root directory chứa `package.json`.
3. Dùng framework **Vite**, install **npm ci**, build **npm run build**, output **dist**, Node **22.x**.
4. Không cần biến môi trường; deploy với cấu hình đã có trong `vercel.json`.
5. Kiểm tra `/`, `/brand-book.html`, `/research.html`, `/?lang=de` và `/?passport=sample`.

QR tự dùng tên miền đang mở. Trên localhost, mã chỉ phù hợp mở lại trên cùng thiết bị. Deploy trước khi chia sẻ QR với thiết bị khác.

Vercel Hobby dành cho cá nhân/phi thương mại; xem [điều kiện gói](https://vercel.com/pricing) trước khi dùng cho hoạt động kinh doanh. Hướng dẫn framework: [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite). Push GitHub không đồng nghĩa đã deploy Vercel; project này chưa có URL production được xác minh.

## Tài sản và phạm vi nội dung

Logo chính có phần chữ GAEA bằng vector; slogan trong bản SVG tải về dùng Arial/sans-serif, có thể outline trước khi in. Manrope và Inter được tự lưu trữ; license SIL OFL trong `public/brand/licenses/`.

Hình sản phẩm tạo bằng ImageGen tích hợp, không phải ảnh sản phẩm thật. Passport ghi rõ các trường đang chờ xác minh; không phải chứng nhận môi trường hoặc DPP được EU công nhận. Tên mẫu, thông số, xuất xứ, tác động xã hội, care và dịch vụ sửa chữa cần được thương hiệu xác nhận. Bản Đức cần người bản ngữ duyệt trước phát hành thương mại.

Nghiên cứu dựa trên PDF 9 trang và nguồn công khai. Có nguồn Notre Dame đề cập hỗ trợ GAEA xây dựng website; chưa xác minh được URL chính thức đang hoạt động. Chi tiết và nguồn nằm trong `/research.html`.

Không có chức năng bán hàng, thu thập thông tin khách hàng, CMS hoặc backend. Chưa thực hiện clearance nhãn hiệu EU hay kiểm nghiệm mẫu vật liệu.

## Giới hạn xác minh

Đã kiểm tra dữ liệu, production build và HTTP delivery. Đã render và xem đủ 9 trang PDF, xem hình concept. Chưa có QA trực quan/tương tác desktop/mobile do công cụ trình duyệt không khả dụng ở lần kiểm tra; chưa kiểm tra thiết bị thật hoặc URL Vercel.
