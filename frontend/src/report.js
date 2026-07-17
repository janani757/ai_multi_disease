import jsPDF from "jspdf";

export function generateReport(result) {
  const doc = new jsPDF();

  doc.text("AI Medical Report", 10, 10);
  doc.text(`Status: ${result.status}`, 10, 20);
  doc.text(`Risk: ${result.risk}%`, 10, 30);
  doc.text(`Level: ${result.level}`, 10, 40);

  doc.save("medical-report.pdf");
}