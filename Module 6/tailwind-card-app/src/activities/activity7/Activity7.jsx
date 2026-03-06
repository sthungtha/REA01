import React, { useState } from "react";
import Header from "../../components/Header";
import UserInput from "../../components/UserInput";
import Output from "../../components/Output";
import { generatepdf } from "../../util/generateReport";
import { calculateInvestmentResults } from "../../util/investments";

const Activity7 = () => {
  const [input, setInput] = useState(null);
  const [results, setResults] = useState(null);

  function handleCalculate(data) {
    const calculated = calculateInvestmentResults(data);
    setInput(data);
    setResults(calculated);
  }

  function handlePDF() {
    if (!input || !results) return;

    generatepdf({
      ...input,
      results: results,
    });
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Activity 7 –  Investment Calculator</h2>
      </div>

      <Header
        title="Investment Calculator"
        subtitle="Practical Activity 7"
      />

      <UserInput onCalculate={handleCalculate} />

      <Output input={input} results={results} />

      {results && (
        <button onClick={handlePDF} className="center">
          Download PDF Report
        </button>
      )}
    </div>
  );
};

export default Activity7;


