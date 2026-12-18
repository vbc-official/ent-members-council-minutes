#!/usr/bin/env python3
"""Python runner and input validator for ent-members-council-minutes."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "017",
  "slug": "ent-members-council-minutes",
  "title": "Soạn Biên bản họp và Nghị quyết Hội đồng thành viên",
  "description": "Hướng dẫn quy trình triệu tập, tổ chức họp (hoặc lấy ý kiến bằng văn bản) và soạn thảo Biên bản họp, Nghị quyết Hội đồng thành viên Công ty TNHH Hai thành viên trở lên đúng thể thức Luật Doanh nghiệp.",
  "category": "Pháp lý Doanh nghiệp & Đăng ký Kinh doanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin doanh nghiệp & Cuộc họp",
      "detail": "Tên công ty, mã số doanh nghiệp, thời gian, địa điểm họp và hình thức họp (trực tiếp, trực tuyến hoặc lấy ý kiến bằng văn bản)."
    },
    {
      "field": "Danh sách thành viên & Tỷ lệ vốn",
      "detail": "Họ tên các thành viên (hoặc người đại diện theo ủy quyền), phần vốn góp và tỷ lệ (%) sở hữu tương ứng."
    },
    {
      "field": "Nội dung chương trình nghị sự",
      "detail": "Các vấn đề cần thảo luận và biểu quyết thông qua (thay đổi ĐKKD, phê duyệt hợp đồng, chia lợi nhuận...)."
    },
    {
      "field": "Quy định riêng trong Điều lệ",
      "detail": "Thời hạn gửi thông báo mời họp và tỷ lệ thông qua nghị quyết theo Điều lệ công ty (nếu khác luật)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra thẩm quyền triệu tập và gửi Thông báo mời họp",
      "actions": [
        "Chủ tịch HĐTV triệu tập họp (hoặc thành viên/nhóm thành viên sở hữu từ 10% vốn trở lên yêu cầu triệu tập theo Điều 49).",
        "Gửi Thông báo mời họp kèm chương trình và tài liệu họp trước thời hạn quy định trong Điều lệ (hoặc đảm bảo tất cả thành viên xác nhận đồng ý họp nếu họp đột xuất)."
      ]
    },
    {
      "stepTitle": "Kiểm tra điều kiện tiến hành cuộc họp (Quorum)",
      "actions": [
        "Cuộc họp lần 1 hợp lệ khi có số thành viên dự họp sở hữu từ 65% vốn điều lệ trở lên (hoặc tỷ lệ cụ thể do Điều lệ quy định).",
        "Nếu lần 1 không đủ, triệu tập lần 2 trong 15 ngày (cần >= 50% vốn); nếu vẫn không đủ, triệu tập lần 3 trong 10 ngày làm việc (không phụ thuộc số vốn dự họp)."
      ]
    },
    {
      "stepTitle": "Điều hành thảo luận, biểu quyết và kiểm tra xung đột lợi ích",
      "actions": [
        "Ghi nhận ý kiến phát biểu của từng thành viên dự họp và kết quả biểu quyết (Tán thành / Không tán thành / Không có ý kiến) theo tỷ lệ vốn góp.",
        "Loại trừ quyền biểu quyết của thành viên có liên quan đối với các hợp đồng, giao dịch theo Điều 67 Luật Doanh nghiệp."
      ]
    },
    {
      "stepTitle": "Soạn thảo Biên bản họp và Nghị quyết HĐTV chuẩn pháp lý",
      "actions": [
        "Lập Biên bản họp đầy đủ các nội dung bắt buộc tại khoản 2 Điều 60 Luật Doanh nghiệp (thời gian, địa điểm, người dự họp, tỷ lệ vốn, tóm tắt thảo luận, kết quả biểu quyết, chữ ký Chủ tọa và Thư ký).",
        "Ban hành Nghị quyết HĐTV dựa trên kết quả biểu quyết đã thông qua."
      ]
    },
    {
      "stepTitle": "Ký xác nhận và lưu trữ/nộp cơ quan nhà nước",
      "actions": [
        "Thu thập chữ ký của Chủ tọa và Người ghi biên bản (hoặc chữ ký của các thành viên dự họp nếu Điều lệ yêu cầu hoặc để tăng tính xác thực).",
        "Lưu giữ tại trụ sở chính và trích lục/nộp bản sao hợp lệ cho Phòng Đăng ký kinh doanh hoặc ngân hàng khi cần."
      ]
    }
  ],
  "rules": [
    "Tỷ lệ dự họp hợp lệ (Quorum): Lần 1 >= 65% vốn điều lệ; Lần 2 >= 50% vốn điều lệ; Lần 3 không phụ thuộc tỷ lệ vốn dự họp (nếu Điều lệ không quy định khác).",
    "Tỷ lệ thông qua tại cuộc họp (Điều 59 LDN): >= 65% tổng số vốn góp của các thành viên dự họp đối với vấn đề thông thường; >= 75% đối với quyết định bán tài sản >= 50% tổng giá trị tài sản, sửa đổi bổ sung Điều lệ, tổ chức lại hoặc giải thể công ty.",
    "Tỷ lệ thông qua khi lấy ý kiến bằng văn bản: Phải được số thành viên sở hữu từ 65% vốn điều lệ trở lên tán thành (tính trên tổng vốn điều lệ, không phải trên số người trả lời)."
  ],
  "pitfalls": [
    "Biên bản họp thiếu chữ ký của Chủ tọa hoặc Người ghi biên bản (hoặc thiếu thông tin tỷ lệ % vốn góp của người dự họp).",
    "Nhầm lẫn tỷ lệ 65% khi lấy ý kiến bằng văn bản (tính trên tổng vốn điều lệ) với 65% khi họp trực tiếp (tính trên tổng vốn của các thành viên dự họp).",
    "Cho phép thành viên có lợi ích liên quan tham gia biểu quyết thông qua hợp đồng với chính mình hoặc người có liên quan."
  ],
  "checklist": [
    "Thông báo mời họp Hội đồng thành viên kèm chương trình nghị sự.",
    "Biên bản họp Hội đồng thành viên đầy đủ nội dung theo Điều 60 Luật Doanh nghiệp.",
    "Nghị quyết Hội đồng thành viên chuẩn thể thức nộp Phòng ĐKKD/Ngân hàng.",
    "Mẫu Phiếu lấy ý kiến bằng văn bản (trong trường hợp không tổ chức họp trực tiếp)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
