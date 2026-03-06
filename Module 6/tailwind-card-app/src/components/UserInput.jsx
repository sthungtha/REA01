import React from "react";
import "../index.css";

const UserInput = ({ onCalculate }) => {
  function handleSubmit(e) {
    e.preventDefault();

    const data = {
      initialInvestment: Number(e.target.initial.value),
      annualInvestment: Number(e.target.annual.value),
      expectedReturn: Number(e.target.return.value),
      duration: Number(e.target.years.value),
    };

    onCalculate(data);
  }

  return (
    <section id="user-input">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Initial Investment</label>
          <input name="initial" type="number" required />
        </div>

        <div className="input-group">
          <label>Annual Investment</label>
          <input name="annual" type="number" required />
        </div>

        <div className="input-group">
          <label>Expected Return (%)</label>
          <input name="return" type="number" required />
        </div>

        <div className="input-group">
          <label>Duration (years)</label>
          <input name="years" type="number" required />
        </div>

        <button className="center">Calculate</button>
      </form>
    </section>
  );
};

export default UserInput;


