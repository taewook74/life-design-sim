// src/calculator.js
const RETURN_RATES = {
  안정형: 0.04, // 연 4%
  균형형: 0.07, // 연 7%
  성장형: 0.10, // 연 10%
};

export function calculateLifeDesign(inputs) {
  // 1. 세분화된 인컴 항목 합산
  const totalMonthlyIncome = 
    Number(inputs.financialIncome || 0) + 
    Number(inputs.rentIncome || 0) + 
    Number(inputs.otherIncome || 0);

  const { currentAsset, livingExpense, monthlyAddition, targetIncome, investType } = inputs;
  const rate = RETURN_RATES[investType] || 0.07;

  // 2. 현재 자유도 계산 (%) [cite: 229]
  let freedomPercent = -1;
  if (livingExpense > 0) {
    freedomPercent = Math.floor((totalMonthlyIncome / livingExpense) * 100);
  }

  // 3. 현재 자산 기준 예상 월인컴 [cite: 230]
  const expectedMonthlyIncomeFromAsset = currentAsset > 0 ? Math.floor((currentAsset * rate) / 12) : 0;
  const totalExpectedIncome = totalMonthlyIncome + expectedMonthlyIncomeFromAsset;
  
  // 4. 목표까지 부족한 월인컴 [cite: 231]
  let shortFallIncome = targetIncome - totalMonthlyIncome;
  if (shortFallIncome < 0) shortFallIncome = 0;

  // 5. 목표 도달 예상 시점 계산 (복리 시뮬레이션) [cite: 233]
  const targetAsset = rate > 0 ? Math.floor((targetIncome * 12) / rate) : 0;
  let yearsToTarget = 0;
  let tempAsset = currentAsset;
  const annualAddition = monthlyAddition * 12;

  if (tempAsset >= targetAsset || shortFallIncome === 0) {
    yearsToTarget = 0;
  } else if (tempAsset === 0 && annualAddition === 0) {
    yearsToTarget = 999; // 도달 불가 케이스
  } else {
    while (tempAsset < targetAsset && yearsToTarget < 100) {
      tempAsset = (tempAsset * (1 + rate)) + annualAddition;
      yearsToTarget++;
    }
  }

  return { 
    freedomPercent, 
    expectedMonthlyIncome: totalExpectedIncome, 
    shortFallIncome, 
    yearsToTarget 
  };
}