import React from "react";
import { getFormatter } from "../util/investment";

const Output = ({ input, results, currency }) => {
  if (!results || !input) return null;

  const formatter = getFormatter(currency);

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Value End of Year</th>
          <th>Interest</th>
          <th>Annual Investment</th>
        </tr>
      </thead>
      <tbody>
        {results.map((yearData) => (
          <tr key={yearData.year}>
            <td>{yearData.year}</td>
            <td>{formatter.format(yearData.valueEndOfYear)}</td>
            <td>{formatter.format(yearData.interest)}</td>
            <td>{formatter.format(yearData.annualInvestment)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Output;