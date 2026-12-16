# Ghi chú triển khai GAEA

## Tư liệu ảnh · 16/12/2026

Chín ảnh dùng trong website được chép từ `drive-download-20261216T022305Z-1-001.zip` do người dùng cung cấp trong workspace. Đã xem ảnh tổng hợp và ảnh đội ngũ ở kích thước đầy đủ. Ảnh gian hàng có bảng GAEA, Hanoi Giftshow 2025 và áo xanh ngọc với logo ngực; ảnh workshop có cùng mẫu áo. Website thể hiện mẫu đang có, không tạo đồng phục mới.

Manifest công khai ghi tên ZIP, tên file nguồn và credit GAEA/fanpage. Đã đối chiếu SHA-256: cả chín ảnh khớp nguyên bản trong ZIP. Năm ảnh cũ từ GreenHub và Ngôi Sao Doanh Nhân đã được gỡ khỏi thư mục public; bản build chỉ chứa ảnh từ ZIP GAEA. Kiểm tra tự động đối chiếu thư mục ảnh với manifest để phát hiện ảnh ngoài danh mục.

## Nội dung và chức năng

- Đây là dự án tái định vị theo brief; kiến trúc ba dòng, hệ nhận diện và bao bì là phương án thiết kế. Logo SVG dựng theo hình tham chiếu, chưa phải tệp gốc doanh nghiệp cung cấp.
- “No Direct Foreign Marketing” là giả định nghiên cứu của đề án. Không coi đó là kết luận kiểm toán hoạt động GAEA. Năm thành lập 2023, định hướng B2B và workshop đã được đối chiếu với Techfest 2024/GI Accelerator 2025.
- The Story Cut dùng họa tiết minh họa, không kết nối tồn kho hoặc báo giá.
- Material Story Card giữ nhãn mẫu. Các thông tin chưa có dữ liệu chuyển thành lời mời liên hệ GAEA; không tạo số lô, thành phần, chứng nhận hay hướng dẫn chăm sóc giả.
- Brief được tải/copy trên thiết bị; không gửi hoặc lưu ở máy chủ. Khách liên hệ GAEA qua fanpage để trao đổi lịch và giá.
- Các lưu ý kỹ thuật và giới hạn nghiên cứu được tách khỏi nội dung thương hiệu công khai. Trang `/research.html` hiện giới thiệu câu chuyện và ghi nguồn; nguồn tham chiếu không phải quan hệ hợp tác với GAEA.

## Kiểm tra

Chạy `npm run check` và kiểm tra HTTP bằng `npm run check:preview`. Kiểm tra SSR không thay thế thao tác trình duyệt. Bản Đức cần biên tập viên bản ngữ duyệt trước chiến dịch thương mại; chưa có kiểm nghiệm vật liệu hoặc rà soát nhãn hiệu quốc tế.
