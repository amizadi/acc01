// Financial and accounting calculation utilities

export function calculateAccountBalance(debit: number, credit: number, normalBalance: 'debit' | 'credit'): number {
  if (normalBalance === 'debit') {
    return debit - credit;
  }
  return credit - debit;
}

export function calculateDepreciation(
  cost: number,
  salvageValue: number,
  usefulLife: number,
  method: 'straight-line' | 'declining-balance' = 'straight-line',
  rate?: number
): number {
  switch (method) {
    case 'straight-line':
      return (cost - salvageValue) / usefulLife;
    case 'declining-balance':
      const depreciationRate = rate || (2 / usefulLife);
      return cost * depreciationRate;
    default:
      return 0;
  }
}

export function calculateCompoundInterest(
  principal: number,
  rate: number,
  time: number,
  compoundingFrequency: number = 1
): number {
  return principal * Math.pow((1 + rate / compoundingFrequency), compoundingFrequency * time);
}

export function calculatePresentValue(futureValue: number, rate: number, periods: number): number {
  return futureValue / Math.pow((1 + rate), periods);
}

export function calculateNetPresentValue(cashFlows: number[], discountRate: number): number {
  return cashFlows.reduce((npv, cashFlow, index) => {
    return npv + cashFlow / Math.pow((1 + discountRate), index);
  }, 0);
}

export function calculateInternalRateOfReturn(cashFlows: number[]): number {
  // Simplified IRR calculation using Newton-Raphson method
  let rate = 0.1; // Initial guess
  const maxIterations = 100;
  const tolerance = 0.0001;

  for (let i = 0; i < maxIterations; i++) {
    const npv = calculateNetPresentValue(cashFlows, rate);
    const derivative = cashFlows.reduce((sum, cashFlow, index) => {
      return sum - (index * cashFlow) / Math.pow((1 + rate), index + 1);
    }, 0);

    const newRate = rate - npv / derivative;
    
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    
    rate = newRate;
  }

  return rate;
}

// Inventory calculations
export function calculateFIFO(inventory: Array<{quantity: number, unitCost: number}>, soldQuantity: number) {
  let remainingToSell = soldQuantity;
  let totalCost = 0;
  const remainingInventory = [...inventory];

  for (let i = 0; i < remainingInventory.length && remainingToSell > 0; i++) {
    const batch = remainingInventory[i];
    const quantityFromBatch = Math.min(batch.quantity, remainingToSell);
    
    totalCost += quantityFromBatch * batch.unitCost;
    remainingToSell -= quantityFromBatch;
    batch.quantity -= quantityFromBatch;
  }

  return {
    costOfGoodsSold: totalCost,
    remainingInventory: remainingInventory.filter(batch => batch.quantity > 0)
  };
}

export function calculateLIFO(inventory: Array<{quantity: number, unitCost: number}>, soldQuantity: number) {
  let remainingToSell = soldQuantity;
  let totalCost = 0;
  const remainingInventory = [...inventory];

  for (let i = remainingInventory.length - 1; i >= 0 && remainingToSell > 0; i--) {
    const batch = remainingInventory[i];
    const quantityFromBatch = Math.min(batch.quantity, remainingToSell);
    
    totalCost += quantityFromBatch * batch.unitCost;
    remainingToSell -= quantityFromBatch;
    batch.quantity -= quantityFromBatch;
  }

  return {
    costOfGoodsSold: totalCost,
    remainingInventory: remainingInventory.filter(batch => batch.quantity > 0)
  };
}

export function calculateWeightedAverage(inventory: Array<{quantity: number, unitCost: number}>): number {
  const totalQuantity = inventory.reduce((sum, batch) => sum + batch.quantity, 0);
  const totalValue = inventory.reduce((sum, batch) => sum + (batch.quantity * batch.unitCost), 0);
  
  return totalQuantity > 0 ? totalValue / totalQuantity : 0;
}

// Payroll calculations
export function calculateIncomeTax(taxableIncome: number, taxBrackets: Array<{min: number, max: number, rate: number, fixed: number}>): number {
  let tax = 0;
  
  for (const bracket of taxBrackets) {
    if (taxableIncome > bracket.min) {
      const taxableInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
      tax += bracket.fixed + (taxableInBracket * bracket.rate);
    }
  }
  
  return tax;
}

export function calculateSocialSecurityContribution(salary: number, employeeRate: number, employerRate: number, ceiling: number) {
  const contributionBase = Math.min(salary, ceiling);
  
  return {
    employeeContribution: contributionBase * employeeRate,
    employerContribution: contributionBase * employerRate,
    totalContribution: contributionBase * (employeeRate + employerRate)
  };
}

export function calculateOvertimePay(baseSalary: number, overtimeHours: number, overtimeRate: number = 1.5): number {
  const hourlyRate = baseSalary / 174; // Assuming 174 working hours per month
  return overtimeHours * hourlyRate * overtimeRate;
}
