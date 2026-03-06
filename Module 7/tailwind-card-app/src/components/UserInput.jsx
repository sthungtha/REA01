import React, { useState, useEffect } from "react";

const DEFAULT_VALUES = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

const UserInput = ({ onCalculate, userInput, onInputChange, currency, onCurrencyChange }) => {
  const [local, setLocal] = useState(DEFAULT_VALUES);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (userInput) setLocal(userInput);
  }, [userInput]);

  function validate(values) {
    const newErrors = {};
    for (const key of ["initialInvestment", "annualInvestment", "expectedReturn", "duration"]) {
      const value = values[key];
      if (value === "" || value == null || isNaN(value)) {
        newErrors[key] = "Required";
      } else if (+value <= 0) {
        newErrors[key] = "Must be > 0";
      }
    }
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    const numeric = value === "" ? "" : +value;

    const updated = { ...local, [name]: numeric };
    setLocal(updated);

    const newErrors = validate(updated);
    setErrors(newErrors);

    if (onInputChange) {
      onInputChange(name, numeric);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate(local);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    if (onCalculate) onCalculate(local);
  }

  function handleReset() {
    setLocal(DEFAULT_VALUES);
    setErrors({});
    if (onInputChange) {
      Object.entries(DEFAULT_VALUES).forEach(([key, value]) =>
        onInputChange(key, value)
      );
    }
  }

  function handleCurrencyChange(e) {
    const newCurrency = e.target.value;
    if (onCurrencyChange) onCurrencyChange(newCurrency);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Currency</label>
        <select value={currency} onChange={handleCurrencyChange}>
          <option value="GBP">GBP</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      {["initialInvestment", "annualInvestment", "expectedReturn", "duration"].map((field) => (
        <div key={field}>
          <label>{field}</label>
          <input
            name={field}
            type="number"
            value={local[field]}
            onChange={handleChange}
          />
          {errors[field] && (
            <p style={{ color: "red", fontSize: "0.8rem" }}>{errors[field]}</p>
          )}
        </div>
      ))}

      {onCalculate && (
        <div className="flex gap-4">
          <button type="submit">Calculate</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      )}
    </form>
  );
};

export default UserInput;