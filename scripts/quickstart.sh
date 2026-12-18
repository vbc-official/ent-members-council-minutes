#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="017"
SKILL_SLUG="ent-members-council-minutes"
REPO_URL="https://github.com/vbc-official/ent-members-council-minutes.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin doanh nghiệp & Cuộc họp" "Tên công ty, mã số doanh nghiệp, thời gian, địa điểm họp và hình thức họp (trực tiếp, trực tuyến hoặc lấy ý kiến bằng văn bản)."
  printf '  - %s: %s\n' "Danh sách thành viên & Tỷ lệ vốn" "Họ tên các thành viên (hoặc người đại diện theo ủy quyền), phần vốn góp và tỷ lệ (%) sở hữu tương ứng."
  printf '  - %s: %s\n' "Nội dung chương trình nghị sự" "Các vấn đề cần thảo luận và biểu quyết thông qua (thay đổi ĐKKD, phê duyệt hợp đồng, chia lợi nhuận...)."
  printf '  - %s: %s\n' "Quy định riêng trong Điều lệ" "Thời hạn gửi thông báo mời họp và tỷ lệ thông qua nghị quyết theo Điều lệ công ty (nếu khác luật)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Thông báo mời họp Hội đồng thành viên kèm chương trình nghị sự."
  printf '%s\n' "2. [ ] Biên bản họp Hội đồng thành viên đầy đủ nội dung theo Điều 60 Luật Doanh nghiệp."
  printf '%s\n' "3. [ ] Nghị quyết Hội đồng thành viên chuẩn thể thức nộp Phòng ĐKKD/Ngân hàng."
  printf '%s\n' "4. [ ] Mẫu Phiếu lấy ý kiến bằng văn bản (trong trường hợp không tổ chức họp trực tiếp)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
