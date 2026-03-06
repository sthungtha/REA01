import React, { useEffect, useRef } from "react";
import { calculateInvestmentResults, getFormatter } from "../util/investment";
import Chart from "chart.js/auto";

const OutputData = ({ inputValue, currency }) => {
  if (
    !inputValue ||
    Object.values(inputValue).some(
      (v) => v === "" || v == null || isNaN(v) || +v <= 0
    )
  ) {
    return <p style={{ color: "red" }}>Please enter valid positive numbers.</p>;
  }

  const resultData = calculateInvestmentResults(inputValue);
  const formatter = getFormatter(currency);
  const maxInterest = Math.max(...resultData.map((y) => y.interest));

  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    chartInstanceRef.current = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels: resultData.map((y) => `Year ${y.year}`),
        datasets: [
          {
            label: "Investment Value",
            data: resultData.map((y) => y.valueEndOfYear),
            borderColor: "blue",
            fill: false,
          },
        ],
      },
    });
  }, [inputValue, currency]);

  return (
    <>
      <table id="result">
        <thead>
          <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
          </tr>
        </thead>
        <tbody>
          {resultData.map((y) => (
            <tr
              key={y.year}
              className={y.interest === maxInterest ? "highlight-row" : ""}
            >
              <td>{y.year}</td>
              <td>{formatter.format(y.valueEndOfYear)}</td>
              <td>{formatter.format(y.interest)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <canvas ref={chartRef} style={{ marginTop: "2rem" }} />
    </>
  );
};

export default OutputData;