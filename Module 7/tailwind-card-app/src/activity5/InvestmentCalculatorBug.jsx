import React, { useState } from "react";
import { calculateInvestment } from "./util/investment";

const InvestmentCalculatorBug = () => {
  const [inputCustomer, setInputCustomer] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  });

  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  // BUG: value stored as STRING, not number
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    if (value < 0) {
      setError("Negative values are not allowed.");
      return;
    }

    setInputCustomer(prev => ({
      ...prev,// BUG: should be Number(value)
      // [name]: value       }));
        [name]: +value
           }));

    setError("");
  };

  const handleCalculate = () => {
    if (
      inputCustomer.initialInvestment === "" ||
      inputCustomer.annualInvestment === "" ||
      inputCustomer.expectedReturn === "" ||
      inputCustomer.duration === ""
    ) {
      setError("All fields are required.");
      return;
    }

    if (inputCustomer.duration < 1) {
      setError("Duration must be at least 1 year.");
      return;
    }

    const calculatedResults = calculateInvestment(inputCustomer);
    setResults(calculatedResults);
  };

  return (
    <div className="activity5-container">
      <h1>Practical Activity 5 – Debugging in React</h1>

<div className="inputs">
  <label>
    Initial Investment
    <input
      name="initialInvestment"
      value={inputCustomer.initialInvestment}
      onChange={handleInputChange}
      type="number"
    />
  </label>

  <label>
    Annual Investment
    <input
      name="annualInvestment"
      value={inputCustomer.annualInvestment}
      onChange={handleInputChange}
      type="number"
    />
  </label>

  <label>
    Expected Return (%)
    <input
      name="expectedReturn"
      value={inputCustomer.expectedReturn}
      onChange={handleInputChange}
      type="number"
    />
  </label>

  <label>
    Duration (years)
    <input
      name="duration"
      value={inputCustomer.duration}
      onChange={handleInputChange}
      type="number"
    />
  </label>

  <button onClick={handleCalculate}>Calculate</button>
</div>


      {error && <p className="error-message">{error}</p>}

      {results && (
        <pre className="results-box">{JSON.stringify(results, null, 2)}</pre>
      )}
    </div>
  );
};

export default InvestmentCalculatorBug;