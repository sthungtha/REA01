export function getFormatter(currency) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
  });
}

export function calculateInvestmentResults({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const results = [];
  let currentSavings = initialInvestment;
  const yearlyRate = expectedReturn / 100;

  for (let year = 1; year <= duration; year++) {
    const interest = currentSavings * yearlyRate;
    currentSavings += interest + annualInvestment;

    results.push({
      year,
      interest,
      valueEndOfYear: currentSavings,
      annualInvestment,
    });
  }

  return results;
}