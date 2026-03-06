import React, { useState, useMemo, useCallback } from "react";
import { calculateInvestment } from "./util/investment";
import { generatePDF } from "./util/generateReport";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const DEFAULT_INPUT = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

const InvestmentCalculator = () => {
  const [inputCustomer, setInputCustomer] = useState(DEFAULT_INPUT);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [scenarios, setScenarios] = useState([]);

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;
    const numeric = value === "" ? "" : Number(value);

    if (numeric < 0) return; // prevent negative values

    setInputCustomer((prev) => ({
      ...prev,
      [name]: numeric,
    }));
    setError("");
  }, []);

  const validateInputs = useCallback((input) => {
    if (
      input.initialInvestment === "" ||
      input.annualInvestment === "" ||
      input.expectedReturn === "" ||
      input.duration === ""
    ) {
      return "All fields are required.";
    }
    if (
      input.initialInvestment <= 0 ||
      input.annualInvestment <= 0 ||
      input.expectedReturn <= 0
    ) {
      return "All values must be greater than zero.";
    }
    if (input.duration < 1) {
      return "Duration must be at least 1 year.";
    }
    return "";
  }, []);

  const memoizedResults = useMemo(() => {
    const validationError = validateInputs(inputCustomer);
    if (validationError) {
      return null;
    }
    return calculateInvestment(inputCustomer);
  }, [inputCustomer, validateInputs]);

  const handleCalculate = useCallback(() => {
    const validationError = validateInputs(inputCustomer);
    if (validationError) {
      setError(validationError);
      setResults(null);
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      const calculatedResults = calculateInvestment(inputCustomer);
      setResults(calculatedResults);
      setLoading(false);
    }, 500);
  }, [inputCustomer, validateInputs]);

  const handleGeneratePDF = useCallback(() => {
    if (results) {
      generatePDF({ ...inputCustomer, results });
    }
  }, [inputCustomer, results]);

  const handleAddScenario = useCallback(() => {
    if (!results) return;
    const label = `Scenario ${scenarios.length + 1}`;
    setScenarios((prev) => [
      ...prev,
      { label, input: { ...inputCustomer }, results: [...results] },
    ]);
  }, [results, inputCustomer, scenarios.length]);

  const userEnteredValid = !validateInputs(inputCustomer);

  const chartData = useMemo(() => {
    if (!results) return [];
    return results.map((r) => ({
      year: r.year,
      [ "Current" ]: r.investmentValue,
      ...scenarios.reduce((acc, s, idx) => {
        const match = s.results.find((sr) => sr.year === r.year);
        if (match) {
          acc[`Scenario ${idx + 1}`] = match.investmentValue;
        }
        return acc;
      }, {}),
    }));
  }, [results, scenarios]);

  return (
    <div className="investment-calculator">
      <h1>Practical Activity 4 – Enhanced Investment Calculator</h1>

<div className="inputs">
  <label>
    Initial Investment
    <input
      type="number"
      name="initialInvestment"
      value={inputCustomer.initialInvestment}
      onChange={handleInputChange}
    />
  </label>

  <label>
    Annual Investment
    <input
      type="number"
      name="annualInvestment"
      value={inputCustomer.annualInvestment}
      onChange={handleInputChange}
    />
  </label>

  <label>
    Expected Return (%)
    <input
      type="number"
      name="expectedReturn"
      value={inputCustomer.expectedReturn}
      onChange={handleInputChange}
    />
  </label>

  <label>
    Duration (years)
    <input
      type="number"
      name="duration"
      value={inputCustomer.duration}
      onChange={handleInputChange}
    />
  </label>

  <button onClick={handleCalculate} disabled={loading}>
    {loading ? "Calculating..." : "Calculate"}
  </button>
</div>


      {error && <p className="error-message">{error}</p>}

      {!userEnteredValid && !error && (
        <p className="error-message">
          Please ensure all fields are filled with positive values and duration ≥ 1.
        </p>
      )}

      {userEnteredValid && results && (
        <div className="results">
          <h2>Investment Results</h2>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest (Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
              </tr>
            </thead>
            <tbody>
              {results.map((yearData, index) => (
                <tr key={index}>
                  <td>{yearData.year}</td>
                  <td>{yearData.investmentValue.toFixed(2)}</td>
                  <td>{yearData.interestGainedYear.toFixed(2)}</td>
                  <td>{yearData.totalInterestGained.toFixed(2)}</td>
                  <td>{yearData.investedCapital.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="buttons-row">
            <button onClick={handleGeneratePDF}>Download PDF Report</button>
            <button onClick={handleAddScenario}>Save as Scenario</button>
          </div>

          <div className="chart-container">
            <h3>Investment Growth Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Current" stroke="#8884d8" />
                {scenarios.map((s, idx) => (
                  <Line
                    key={s.label}
                    type="monotone"
                    dataKey={`Scenario ${idx + 1}`}
                    stroke={["#82ca9d", "#ff7300", "#ff0000", "#00bcd4"][idx % 4]}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentCalculator;