import React, { useState, useEffect, useRef } from "react";
import { calculateInvestmentResults, getFormatter } from "../util/investment";
import Chart from "chart.js/auto";

const OutputDataActivity3 = ({ inputValue, currency }) => {
  const [view, setView] = useState("yearly");

  if (
    !inputValue ||
    Object.values(inputValue).some(
      (v) => v === "" || v == null || isNaN(v) || +v <= 0
    )
  ) {
    return <p style={{ color: "red" }}>Please enter valid positive numbers.</p>;
  }

  const formatter = getFormatter(currency);

  // YEARLY DATA
  const yearlyData = calculateInvestmentResults(inputValue);

  // MONTHLY DATA
  const monthlyData = [];
  if (view === "monthly") {
    let current = inputValue.initialInvestment;
    const monthlyRate = inputValue.expectedReturn / 100 / 12;

    for (let m = 1; m <= inputValue.duration * 12; m++) {
      const interest = current * monthlyRate;
      current += interest + inputValue.annualInvestment / 12;

      monthlyData.push({
        month: m,
        valueEndOfMonth: current,
        interest,
      });
    }
  }

  // CHART
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    const labels =
      view === "yearly"
        ? yearlyData.map((y) => `Year ${y.year}`)
        : monthlyData.map((m) => `Month ${m.month}`);

    const values =
      view === "yearly"
        ? yearlyData.map((y) => y.valueEndOfYear)
        : monthlyData.map((m) => m.valueEndOfMonth);

    chartInstanceRef.current = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Investment Growth",
            data: values,
            borderColor: "green",
            fill: false,
          },
        ],
      },
    });
  }, [inputValue, view, currency]);

  const totalInvested =
    inputValue.initialInvestment +
    inputValue.annualInvestment * inputValue.duration;

  const totalInterest =
    yearlyData[yearlyData.length - 1].valueEndOfYear - totalInvested;

  const maxYearlyInterest = Math.max(...yearlyData.map((y) => y.interest));

  const tableRows =
    view === "yearly"
      ? yearlyData.map((yearData) => {
          const totalInterestYear =
            yearData.valueEndOfYear -
            yearData.annualInvestment * yearData.year -
            inputValue.initialInvestment;

          const totalAmountInvested =
            yearData.valueEndOfYear - totalInterestYear;

          return (
            <tr
              key={yearData.year}
              className={
                yearData.interest === maxYearlyInterest ? "highlight-row" : ""
              }
            >
              <td>{yearData.year}</td>
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              <td>{formatter.format(yearData.interest)}</td>
              <td>{formatter.format(totalInterestYear)}</td>
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })
      : monthlyData.map((m) => (
          <tr key={m.month}>
            <td>{m.month}</td>
            <td>{formatter.format(m.valueEndOfMonth)}</td>
            <td>{formatter.format(m.interest)}</td>
            <td>—</td>
            <td>—</td>
          </tr>
        ));

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1rem",
          alignItems: "center",
        }}
      >
        <button onClick={() => setView("yearly")}>Yearly View</button>
        <button onClick={() => setView("monthly")}>Monthly View</button>
      </div>

      <table id="result">
        <thead>
          <tr>
            <th>{view === "yearly" ? "Year" : "Month"}</th>
            <th>Investment Value</th>
            <th>Interest</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody>{tableRows}</tbody>
      </table>

      <h3>Summary</h3>
      <p>Total Invested: {formatter.format(totalInvested)}</p>
      <p>Total Interest Earned: {formatter.format(totalInterest)}</p>

      <canvas ref={chartRef} style={{ marginTop: "2rem" }} />
    </>
  );
};

export default OutputDataActivity3;