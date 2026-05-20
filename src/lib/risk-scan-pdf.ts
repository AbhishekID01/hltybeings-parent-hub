import { jsPDF } from "jspdf";
import type { RiskScanResult } from "@/actions/risk-scan.functions";

type Ctx = {
  result: RiskScanResult;
  childAge: number;
  whatsappUrl: string;
};

const BAND_COLORS: Record<string, [number, number, number]> = {
  Green: [34, 139, 87],
  Amber: [217, 145, 32],
  Red: [200, 50, 60],
};

export function buildRiskScanWhatsAppText({ result, childAge }: Ctx): string {
  const actions = result.actions
    .map((a, i) => `${i + 1}. ${a.title} (${a.whenToStart})\n   ${a.how}`)
    .join("\n");
  return [
    `🛡️ HLTYBeings AI Risk Scan`,
    ``,
    `Child age: ${childAge}`,
    `Risk Score: ${result.score}/100  •  Band: ${result.band}`,
    ``,
    `${result.headline}`,
    ``,
    `${result.summary}`,
    ``,
    `Next 3 actions:`,
    actions,
    ``,
    `— Generated on hltybeings.com`,
  ].join("\n");
}

export function downloadRiskScanPdf(ctx: Ctx) {
  const { result, childAge, whatsappUrl } = ctx;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentW = pageW - margin * 2;
  let y = margin;

  const band = BAND_COLORS[result.band] ?? BAND_COLORS.Amber;

  // Header bar
  doc.setFillColor(20, 24, 36);
  doc.rect(0, 0, pageW, 70, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("HLTYBeings", margin, 32);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("AI Risk Scan — personalised digital wellness report", margin, 50);
  doc.setFontSize(9);
  doc.text(new Date().toLocaleDateString(), pageW - margin, 32, { align: "right" });

  y = 100;

  // Score block
  doc.setFillColor(band[0], band[1], band[2]);
  doc.roundedRect(margin, y, contentW, 90, 10, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(40);
  doc.text(`${result.score}`, margin + 24, y + 58);
  doc.setFontSize(11);
  doc.text("/ 100 RISK", margin + 24, y + 74);

  doc.setFontSize(10);
  doc.text(`${result.band.toUpperCase()} BAND`, pageW - margin - 16, y + 28, { align: "right" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  const headlineLines = doc.splitTextToSize(result.headline, contentW - 130);
  doc.text(headlineLines, pageW - margin - 16, y + 50, { align: "right" });

  y += 110;

  // Child info
  doc.setTextColor(80, 80, 80);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`For: ${childAge}-year-old child`, margin, y);
  y += 18;

  // Summary
  doc.setTextColor(30, 30, 30);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const summaryLines = doc.splitTextToSize(result.summary, contentW);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 14 + 16;

  // Top risks
  if (result.topRisks?.length) {
    y = sectionTitle(doc, "Top risks for your child", margin, y);
    for (const r of result.topRisks) {
      y = ensureSpace(doc, y, 60, margin);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(20, 20, 20);
      doc.text(`• ${r.title}`, margin, y);
      y += 14;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      const lines = doc.splitTextToSize(r.why, contentW - 16);
      doc.text(lines, margin + 16, y);
      y += lines.length * 13 + 8;
    }
    y += 6;
  }

  // 3 Actions
  y = sectionTitle(doc, "Your 3 next actions", margin, y);
  result.actions.forEach((a, i) => {
    y = ensureSpace(doc, y, 80, margin);
    // numbered circle
    doc.setFillColor(43, 92, 230);
    doc.circle(margin + 12, y + 6, 11, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`${i + 1}`, margin + 12, y + 10, { align: "center" });

    doc.setTextColor(20, 20, 20);
    doc.setFontSize(12);
    const titleLines = doc.splitTextToSize(a.title, contentW - 40);
    doc.text(titleLines, margin + 32, y + 8);
    y += titleLines.length * 14 + 4;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(34, 139, 87);
    doc.text(`Start: ${a.whenToStart}`, margin + 32, y + 6);
    y += 14;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);
    const howLines = doc.splitTextToSize(a.how, contentW - 40);
    doc.text(howLines, margin + 32, y + 6);
    y += howLines.length * 13 + 16;
  });

  // Watch for
  if (result.watchFor?.length) {
    y = ensureSpace(doc, y, 80, margin);
    y = sectionTitle(doc, "Watch for these in the next 2 weeks", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);
    for (const w of result.watchFor) {
      const lines = doc.splitTextToSize(`• ${w}`, contentW);
      y = ensureSpace(doc, y, lines.length * 13 + 4, margin);
      doc.text(lines, margin, y);
      y += lines.length * 13 + 4;
    }
    y += 8;
  }

  // WhatsApp CTA box
  y = ensureSpace(doc, y, 80, margin);
  doc.setFillColor(229, 246, 235);
  doc.roundedRect(margin, y, contentW, 64, 8, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(20, 80, 50);
  doc.text("Get your full coaching plan on WhatsApp", margin + 16, y + 24);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 90, 70);
  const waLines = doc.splitTextToSize(whatsappUrl, contentW - 32);
  doc.textWithLink(waLines[0], margin + 16, y + 44, { url: whatsappUrl });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(140, 140, 140);
  doc.text(
    "HLTYBeings • Healthier tech & gaming habits for Indian families • hltybeings.com",
    pageW / 2,
    pageH - 20,
    { align: "center" },
  );

  doc.save(`HLTYBeings-Risk-Scan-${result.score}-${result.band}.pdf`);
}

function sectionTitle(doc: jsPDF, text: string, x: number, y: number): number {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(20, 20, 20);
  doc.text(text, x, y);
  doc.setDrawColor(220, 220, 220);
  doc.line(x, y + 4, x + 60, y + 4);
  return y + 20;
}

function ensureSpace(doc: jsPDF, y: number, needed: number, margin: number): number {
  const pageH = doc.internal.pageSize.getHeight();
  if (y + needed > pageH - margin) {
    doc.addPage();
    return margin;
  }
  return y;
}
