export function calculateInvestment({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const results = [];
  let current = initialInvestment; // BUG: becomes a string if inputs are strings
  const rate = expectedReturn / 100;

  for (let year = 1; year <= duration; year++) {
    const interestGainedYear = current * rate; 
    current = current + interestGainedYear + annualInvestment; // BUG: string concatenation possible

    const investedCapital = initialInvestment + annualInvestment * year;
    const totalInterestGained = current - investedCapital;

    results.push({
      year,
      investmentValue: current,
      interestGainedYear,
      totalInterestGained,
      investedCapital
    });
  }

  return results;
}