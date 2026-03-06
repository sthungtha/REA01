import React from "react";

const Output = ({ input, results }) => {
  if (!input || !results) {
    return <p className="center">Enter values and calculate to see results.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
            <th>Total Value</th>
          </tr>
        </thead>

        <tbody>
          {results.map((year) => (
            <tr key={year.year}>
              <td>{year.year}</td>
              <td>{year.interest.toFixed(2)}</td>
              <td>{year.totalInterest.toFixed(2)}</td>
              <td>{year.investedCapital.toFixed(2)}</td>
              <td>{year.investmentValue.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Output;


