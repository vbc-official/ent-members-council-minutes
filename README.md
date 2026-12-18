# Soạn Biên bản họp và Nghị quyết Hội đồng thành viên

> **Nhóm chuyên môn:** Pháp lý Doanh nghiệp & Đăng ký Kinh doanh | **Kho độc lập:** `vbc-official/ent-members-council-minutes` | **Giấy phép:** MIT

Hướng dẫn quy trình triệu tập, tổ chức họp (hoặc lấy ý kiến bằng văn bản) và soạn thảo Biên bản họp, Nghị quyết Hội đồng thành viên Công ty TNHH Hai thành viên trở lên đúng thể thức Luật Doanh nghiệp.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn Biên bản họp và Nghị quyết Hội đồng thành viên** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Công ty TNHH Hai thành viên trở lên cần thông qua các quyết định quan trọng (tăng giảm vốn, sửa Điều lệ, bổ nhiệm Giám đốc, thông qua BCTC, giao dịch lớn).
- Cần chuẩn bị bộ tài liệu hợp pháp (Thông báo mời họp, Biên bản họp, Nghị quyết) để nộp Phòng Đăng ký kinh doanh hoặc lưu trữ nội bộ chống tranh chấp.
- Cần tính toán điều kiện tiến hành cuộc họp lần 1, lần 2, lần 3 và tỷ lệ biểu quyết hợp lệ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ent-members-council-minutes` để thực hiện: Soạn Biên bản họp và Nghị quyết Hội đồng thành viên."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn Biên bản họp và Nghị quyết Hội đồng thành viên."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn Biên bản họp và Nghị quyết Hội đồng thành viên."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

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


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin doanh nghiệp & Cuộc họp** | Tên công ty, mã số doanh nghiệp, thời gian, địa điểm họp và hình thức họp (trực tiếp, trực tuyến hoặc lấy ý kiến bằng văn bản). |
| **Danh sách thành viên & Tỷ lệ vốn** | Họ tên các thành viên (hoặc người đại diện theo ủy quyền), phần vốn góp và tỷ lệ (%) sở hữu tương ứng. |
| **Nội dung chương trình nghị sự** | Các vấn đề cần thảo luận và biểu quyết thông qua (thay đổi ĐKKD, phê duyệt hợp đồng, chia lợi nhuận...). |
| **Quy định riêng trong Điều lệ** | Thời hạn gửi thông báo mời họp và tỷ lệ thông qua nghị quyết theo Điều lệ công ty (nếu khác luật). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin doanh nghiệp & Cuộc họp": "<Tên công ty, mã số doanh nghiệp, thời gian, địa >",
  "Danh sách thành viên & Tỷ lệ vốn": "<Họ tên các thành viên (hoặc người đại diện theo >",
  "Nội dung chương trình nghị sự": "<Các vấn đề cần thảo luận và biểu quyết thông qua>",
  "Quy định riêng trong Điều lệ": "<Thời hạn gửi thông báo mời họp và tỷ lệ thông qu>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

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

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tỷ lệ dự họp hợp lệ (Quorum): Lần 1 >= 65% vốn điều lệ; Lần 2 >= 50% vốn điều lệ; Lần 3 không phụ thuộc tỷ lệ vốn dự họp (nếu Điều lệ không quy định khác).
- Tỷ lệ thông qua tại cuộc họp (Điều 59 LDN): >= 65% tổng số vốn góp của các thành viên dự họp đối với vấn đề thông thường; >= 75% đối với quyết định bán tài sản >= 50% tổng giá trị tài sản, sửa đổi bổ sung Điều lệ, tổ chức lại hoặc giải thể công ty.
- Tỷ lệ thông qua khi lấy ý kiến bằng văn bản: Phải được số thành viên sở hữu từ 65% vốn điều lệ trở lên tán thành (tính trên tổng vốn điều lệ, không phải trên số người trả lời).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Biên bản họp thiếu chữ ký của Chủ tọa hoặc Người ghi biên bản (hoặc thiếu thông tin tỷ lệ % vốn góp của người dự họp).
- [!] Nhầm lẫn tỷ lệ 65% khi lấy ý kiến bằng văn bản (tính trên tổng vốn điều lệ) với 65% khi họp trực tiếp (tính trên tổng vốn của các thành viên dự họp).
- [!] Cho phép thành viên có lợi ích liên quan tham gia biểu quyết thông qua hợp đồng với chính mình hoặc người có liên quan.

### Checklist đầu ra bắt buộc
- [ ] Thông báo mời họp Hội đồng thành viên kèm chương trình nghị sự.
- [ ] Biên bản họp Hội đồng thành viên đầy đủ nội dung theo Điều 60 Luật Doanh nghiệp.
- [ ] Nghị quyết Hội đồng thành viên chuẩn thể thức nộp Phòng ĐKKD/Ngân hàng.
- [ ] Mẫu Phiếu lấy ý kiến bằng văn bản (trong trường hợp không tổ chức họp trực tiếp).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ent-members-council-minutes.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ent-members-council-minutes` (Windows) hoặc `~/.gemini/config/plugins/ent-members-council-minutes` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ent-members-council-minutes/` vào `.agents/skills/ent-members-council-minutes` hoặc `.claude/skills/ent-members-council-minutes`.

### Cấu trúc tệp trong Repository
```text
ent-members-council-minutes/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ent-members-council-minutes/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
