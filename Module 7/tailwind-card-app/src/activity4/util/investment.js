export function calculateInvestment({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const results = [];
  let current = initialInvestment;
  const rate = expectedReturn / 100;

  for (let year = 1; year <= duration; year++) {
    const interestGainedYear = current * rate;
    current += interestGainedYear + annualInvestment;

    const investedCapital = initialInvestment + annualInvestment * year;
    const totalInterestGained = current - investedCapital;

    results.push({
      year,
      investmentValue: current,
      interestGainedYear,
      totalInterestGained,
      investedCapital,
    });
  }

  return results;
}