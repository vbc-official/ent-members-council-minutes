import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
