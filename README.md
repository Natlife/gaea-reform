# GAEA — Life, Reimagined.

Concept tái định vị GAEA ra quốc tế bằng React + Vite theo hướng **Carry the story forward**. Bản cập nhật dùng xanh ngọc, kiến trúc **GAEA Everyday / GAEA Work / GAEA Collective**, ảnh hoạt động thật có nguồn, The Story Cut tương tác, brief B2B và lối đi workshop. Đây là proposal độc lập, chưa phải website chính thức của GAEA.

Repository: [Natlife/gaea-reform](https://github.com/Natlife/gaea-reform).

## Bắt đầu

Yêu cầu Node.js 22.12+; `.nvmrc` dùng Node 22. Nếu dùng nvm trên macOS/Linux, chạy `nvm use`; với nvm-windows, chọn bản Node 22 đã cài bằng `nvm use <version>`.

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
    MaterialStudio.jsx     The Story Cut, khung cắt và hình dáng minh họa
    BriefDialog.jsx        Chuẩn bị, copy và tải brief để liên hệ GAEA
  lib/locale.js            Xử lý ngôn ngữ URL và liên kết passport
  lib/projectBrief.js      Kiểm tra đầu vào và tạo nội dung brief
  lib/useDialog.js         Native dialog, khóa cuộn và trả focus
  content.js               Nội dung EN/VI/DE, màu sắc và nguồn
  styles.css               Nhận diện và responsive
public/
  brand/                   Logo, font tài liệu và license OFL
  images/gaea/             Ảnh GAEA từ các nguồn xuất bản có credit
  media-credits.json       File, URL gốc, credit và giới hạn quyền ảnh
  brand-book.html          Cẩm nang biểu đạt, có thể đọc/in/lưu PDF
  research.html            Đánh giá PDF và nghiên cứu có nguồn
  editorial.css            Giao diện hai tài liệu
tests/                     Test dữ liệu, URL, brief, React render và HTTP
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

QR tự dùng tên miền đang mở, giữ ngôn ngữ và dòng đang chọn qua `?passport=sample&lang=vi&line=work`. Trên localhost, mã chỉ phù hợp mở lại trên cùng thiết bị. Deploy trước khi chia sẻ QR với thiết bị khác.

Vercel Hobby dành cho cá nhân/phi thương mại; xem [điều kiện gói](https://vercel.com/pricing) trước khi dùng cho hoạt động kinh doanh. Hướng dẫn framework: [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite). Push GitHub không đồng nghĩa đã deploy Vercel; project này chưa có URL production được xác minh.

## Tài sản và phạm vi nội dung

Logo dùng lại hình máy khâu và địa cầu, dựng lại thành SVG từ hình tham chiếu đã đối chiếu; chưa phải file logo gốc lấy từ fanpage. Biểu tượng riêng ở `public/brand/gaea-machine.svg`, lockup ở `public/brand/gaea-logo.svg`. Phần chữ GAEA bằng vector; slogan dùng Arial/sans-serif, có thể outline trước khi in. Manrope và Inter được tự lưu trữ; license SIL OFL trong `public/brand/licenses/`.

Ảnh fanpage: phần này đang chờ ảnh gốc hoặc nguồn Facebook có thể truy cập để thay thế. Không coi ảnh từ các bài viết bên ngoài là ảnh đã được xác minh thuộc fanpage. Lần cập nhật máy khâu không thay ảnh hiện tại bằng một nguồn khác chưa xác minh.

Ảnh thật được tải từ GreenHub và Ngôi Sao Doanh Nhân, không phải tải trực tiếp từ fanpage. Credit đi cùng ảnh và có manifest trong `public/media-credits.json`. Nguồn công khai không tự xác lập quyền tái sử dụng thương mại; cần chủ ảnh/doanh nghiệp xác nhận trước phát hành kinh doanh. Ảnh được dùng làm tham chiếu hoạt động hiện có, không xác nhận danh mục mới hoặc tồn kho. Bản AI cũ đã được gỡ khỏi bản hiện tại.

The Story Cut là minh họa SVG về nguyên lý góc cắt, không phải tồn kho hoặc công cụ báo giá. Material Story Card ghi rõ các trường chờ xác minh; không phải chứng nhận môi trường hoặc DPP được EU công nhận. Kiến trúc ba dòng, logo mới và bao bì là đề xuất. Bản Đức cần người bản ngữ duyệt trước phát hành thương mại.

Nghiên cứu dựa trên brief khách hàng cập nhật, PDF 9 trang và nguồn công khai. Năm thành lập 2023, B2B và workshop được đối chiếu kỷ yếu Techfest 2024 cùng GI Accelerator 2025. “No Direct Foreign Marketing” được giữ đúng vai trò giả định nghiên cứu, không khẳng định tình trạng thực tế. Fanpage bị chặn qua công cụ, chưa đọc được toàn bộ nội dung. Chi tiết và nguồn trong `/research.html`.

Form brief chỉ tạo file/copy trên trình duyệt, không gửi hoặc lưu dữ liệu. Khách chủ động mở fanpage để trao đổi; không có giá, MOQ, lịch workshop hoặc xác nhận đơn tự động. Không có CMS/backend. Chưa thực hiện clearance nhãn hiệu EU hoặc kiểm nghiệm vật liệu.

## Giới hạn xác minh

Kiểm tra gồm: định dạng, đồng nhất ba ngôn ngữ, màu/tài sản, URL ngôn ngữ/dòng, xuất brief và React server render các luồng EN/VI/DE, production build và HTTP delivery. SSR không thay thế kiểm tra thao tác trên trình duyệt. Đã xem ảnh nguồn trước khi dùng; chưa có QA trực quan/tương tác desktop/mobile do browser host không khả dụng, chưa kiểm tra thiết bị thật hoặc URL Vercel.
