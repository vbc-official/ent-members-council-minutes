---
name: ent-members-council-minutes
description: >-
  Kích hoạt khi: Công ty TNHH Hai thành viên trở lên cần thông qua các quyết định quan trọng (tăng giảm vốn, sửa Điều lệ, bổ nhiệm Giám đốc, thông qua BCTC, giao dịch lớn). Hướng dẫn quy trình triệu tập, tổ chức họp (hoặc lấy ý kiến bằng văn bản) và soạn thảo Biên bản họp, Nghị quyết Hội đồng thành viên Công ty TNHH Hai thành viên trở lên đúng thể thức Luật Doanh nghiệp. Đầu ra: Thông báo mời họp Hội đồng thành viên kèm chương trình nghị sự.
---

# Soạn Biên bản họp và Nghị quyết Hội đồng thành viên

> **Nhóm chuyên môn:** Pháp lý Doanh nghiệp & Đăng ký Kinh doanh | **Repository:** `vbc-official/ent-members-council-minutes`

## 1. Khi nào kích hoạt
- Công ty TNHH Hai thành viên trở lên cần thông qua các quyết định quan trọng (tăng giảm vốn, sửa Điều lệ, bổ nhiệm Giám đốc, thông qua BCTC, giao dịch lớn).
- Cần chuẩn bị bộ tài liệu hợp pháp (Thông báo mời họp, Biên bản họp, Nghị quyết) để nộp Phòng Đăng ký kinh doanh hoặc lưu trữ nội bộ chống tranh chấp.
- Cần tính toán điều kiện tiến hành cuộc họp lần 1, lần 2, lần 3 và tỷ lệ biểu quyết hợp lệ.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Luật Doanh nghiệp số 59/2020/QH14 (Điều 55 đến Điều 62 về Hội đồng thành viên Công ty TNHH 2TV).
- Điều lệ công ty hiện hành (về thời hạn mời họp, tỷ lệ thông qua nghị quyết).
- Nghị định hướng dẫn về đăng ký doanh nghiệp hiện hành (yêu cầu bản sao hợp lệ Biên bản họp và Nghị quyết khi nộp hồ sơ thay đổi).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin doanh nghiệp & Cuộc họp** | Tên công ty, mã số doanh nghiệp, thời gian, địa điểm họp và hình thức họp (trực tiếp, trực tuyến hoặc lấy ý kiến bằng văn bản). |
| **Danh sách thành viên & Tỷ lệ vốn** | Họ tên các thành viên (hoặc người đại diện theo ủy quyền), phần vốn góp và tỷ lệ (%) sở hữu tương ứng. |
| **Nội dung chương trình nghị sự** | Các vấn đề cần thảo luận và biểu quyết thông qua (thay đổi ĐKKD, phê duyệt hợp đồng, chia lợi nhuận...). |
| **Quy định riêng trong Điều lệ** | Thời hạn gửi thông báo mời họp và tỷ lệ thông qua nghị quyết theo Điều lệ công ty (nếu khác luật). |

## 4. Quy trình thực hiện từng bước
### Bước 1: Kiểm tra thẩm quyền triệu tập và gửi Thông báo mời họp
  - Chủ tịch HĐTV triệu tập họp (hoặc thành viên/nhóm thành viên sở hữu từ 10% vốn trở lên yêu cầu triệu tập theo Điều 49).
  - Gửi Thông báo mời họp kèm chương trình và tài liệu họp trước thời hạn quy định trong Điều lệ (hoặc đảm bảo tất cả thành viên xác nhận đồng ý họp nếu họp đột xuất).

### Bước 2: Kiểm tra điều kiện tiến hành cuộc họp (Quorum)
  - Cuộc họp lần 1 hợp lệ khi có số thành viên dự họp sở hữu từ 65% vốn điều lệ trở lên (hoặc tỷ lệ cụ thể do Điều lệ quy định).
  - Nếu lần 1 không đủ, triệu tập lần 2 trong 15 ngày (cần >= 50% vốn); nếu vẫn không đủ, triệu tập lần 3 trong 10 ngày làm việc (không phụ thuộc số vốn dự họp).

### Bước 3: Điều hành thảo luận, biểu quyết và kiểm tra xung đột lợi ích
  - Ghi nhận ý kiến phát biểu của từng thành viên dự họp và kết quả biểu quyết (Tán thành / Không tán thành / Không có ý kiến) theo tỷ lệ vốn góp.
  - Loại trừ quyền biểu quyết của thành viên có liên quan đối với các hợp đồng, giao dịch theo Điều 67 Luật Doanh nghiệp.

### Bước 4: Soạn thảo Biên bản họp và Nghị quyết HĐTV chuẩn pháp lý
  - Lập Biên bản họp đầy đủ các nội dung bắt buộc tại khoản 2 Điều 60 Luật Doanh nghiệp (thời gian, địa điểm, người dự họp, tỷ lệ vốn, tóm tắt thảo luận, kết quả biểu quyết, chữ ký Chủ tọa và Thư ký).
  - Ban hành Nghị quyết HĐTV dựa trên kết quả biểu quyết đã thông qua.

### Bước 5: Ký xác nhận và lưu trữ/nộp cơ quan nhà nước
  - Thu thập chữ ký của Chủ tọa và Người ghi biên bản (hoặc chữ ký của các thành viên dự họp nếu Điều lệ yêu cầu hoặc để tăng tính xác thực).
  - Lưu giữ tại trụ sở chính và trích lục/nộp bản sao hợp lệ cho Phòng Đăng ký kinh doanh hoặc ngân hàng khi cần.

## 5. Công thức & Quy tắc kiểm soát
- Tỷ lệ dự họp hợp lệ (Quorum): Lần 1 >= 65% vốn điều lệ; Lần 2 >= 50% vốn điều lệ; Lần 3 không phụ thuộc tỷ lệ vốn dự họp (nếu Điều lệ không quy định khác).
- Tỷ lệ thông qua tại cuộc họp (Điều 59 LDN): >= 65% tổng số vốn góp của các thành viên dự họp đối với vấn đề thông thường; >= 75% đối với quyết định bán tài sản >= 50% tổng giá trị tài sản, sửa đổi bổ sung Điều lệ, tổ chức lại hoặc giải thể công ty.
- Tỷ lệ thông qua khi lấy ý kiến bằng văn bản: Phải được số thành viên sở hữu từ 65% vốn điều lệ trở lên tán thành (tính trên tổng vốn điều lệ, không phải trên số người trả lời).

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Biên bản họp thiếu chữ ký của Chủ tọa hoặc Người ghi biên bản (hoặc thiếu thông tin tỷ lệ % vốn góp của người dự họp).
- [!] Nhầm lẫn tỷ lệ 65% khi lấy ý kiến bằng văn bản (tính trên tổng vốn điều lệ) với 65% khi họp trực tiếp (tính trên tổng vốn của các thành viên dự họp).
- [!] Cho phép thành viên có lợi ích liên quan tham gia biểu quyết thông qua hợp đồng với chính mình hoặc người có liên quan.

### Checklist đầu ra bắt buộc
- [ ] Thông báo mời họp Hội đồng thành viên kèm chương trình nghị sự.
- [ ] Biên bản họp Hội đồng thành viên đầy đủ nội dung theo Điều 60 Luật Doanh nghiệp.
- [ ] Nghị quyết Hội đồng thành viên chuẩn thể thức nộp Phòng ĐKKD/Ngân hàng.
- [ ] Mẫu Phiếu lấy ý kiến bằng văn bản (trong trường hợp không tổ chức họp trực tiếp).
