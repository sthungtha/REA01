import jsPDF from "jspdf";

export function generatePDF({ initialInvestment, annualInvestment, expectedReturn, duration, results }) {
  const doc = new jsPDF();
  let y = 10;

  doc.setFontSize(16);
  doc.text("Investment Report", 10, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`Initial Investment: ${initialInvestment}`, 10, y); y += 6;
  doc.text(`Annual Investment: ${annualInvestment}`, 10, y); y += 6;
  doc.text(`Expected Return: ${expectedReturn}%`, 10, y); y += 6;
  doc.text(`Duration: ${duration} years`, 10, y); y += 10;

  doc.text("Year | Value | Interest (Year) | Total Interest | Invested Capital", 10, y);
  y += 6;

  results.forEach((row) => {
    const line = `${row.year} | ${row.investmentValue.toFixed(2)} | ${row.interestGainedYear.toFixed(2)} | ${row.totalInterestGained.toFixed(2)} | ${row.investedCapital.toFixed(2)}`;
    doc.text(line, 10, y);
    y += 6;
    if (y > 280) {
      doc.addPage();
      y = 10;
    }
  });

  doc.save("investment-report.pdf");
}