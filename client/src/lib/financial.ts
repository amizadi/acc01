// Financial calculation utilities

export interface AccountBalance {
  accountId: string;
  accountCode: string;
  accountName: string;
  debitBalance: number;
  creditBalance: number;
  balance: number;
}

export interface FinancialStatement {
  title: string;
  sections: FinancialSection[];
  totalAssets?: number;
  totalLiabilities?: number;
  totalEquity?: number;
  totalRevenue?: number;
  totalExpenses?: number;
  netIncome?: number;
}

export interface FinancialSection {
  title: string;
  accounts: AccountBalance[];
  total: number;
}

export function calculateAccountBalance(
  debitAmount: number,
  creditAmount: number,
  normalBalance: 'debit' | 'credit'
): number {
  if (normalBalance === 'debit') {
    return debitAmount - creditAmount;
  } else {
    return creditAmount - debitAmount;
  }
}

export function generateTrialBalance(accounts: AccountBalance[]): FinancialStatement {
  const totalDebits = accounts.reduce((sum, acc) => sum + Math.max(0, acc.debitBalance), 0);
  const totalCredits = accounts.reduce((sum, acc) => sum + Math.max(0, acc.creditBalance), 0);

  return {
    title: 'تراز آزمایشی',
    sections: [
      {
        title: 'حساب‌ها',
        accounts: accounts,
        total: totalDebits + totalCredits
      }
    ]
  };
}

export function generateBalanceSheet(accounts: AccountBalance[]): FinancialStatement {
  const assets = accounts.filter(acc => acc.accountCode.startsWith('1'));
  const liabilities = accounts.filter(acc => acc.accountCode.startsWith('2'));
  const equity = accounts.filter(acc => acc.accountCode.startsWith('3'));

  const totalAssets = assets.reduce((sum, acc) => sum + acc.balance, 0);
  const totalLiabilities = liabilities.reduce((sum, acc) => sum + acc.balance, 0);
  const totalEquity = equity.reduce((sum, acc) => sum + acc.balance, 0);

  return {
    title: 'ترازنامه',
    sections: [
      {
        title: 'دارایی‌ها',
        accounts: assets,
        total: totalAssets
      },
      {
        title: 'بدهی‌ها',
        accounts: liabilities,
        total: totalLiabilities
      },
      {
        title: 'حقوق صاحبان سهام',
        accounts: equity,
        total: totalEquity
      }
    ],
    totalAssets,
    totalLiabilities,
    totalEquity
  };
}

export function generateIncomeStatement(accounts: AccountBalance[]): FinancialStatement {
  const revenue = accounts.filter(acc => acc.accountCode.startsWith('4'));
  const expenses = accounts.filter(acc => acc.accountCode.startsWith('5'));

  const totalRevenue = revenue.reduce((sum, acc) => sum + Math.abs(acc.balance), 0);
  const totalExpenses = expenses.reduce((sum, acc) => sum + Math.abs(acc.balance), 0);
  const netIncome = totalRevenue - totalExpenses;

  return {
    title: 'صورت سود و زیان',
    sections: [
      {
        title: 'درآمدها',
        accounts: revenue,
        total: totalRevenue
      },
      {
        title: 'هزینه‌ها',
        accounts: expenses,
        total: totalExpenses
      }
    ],
    totalRevenue,
    totalExpenses,
    netIncome
  };
}

export function calculateDepreciation(
  cost: number,
  salvageValue: number,
  usefulLife: number,
  method: 'straight-line' | 'declining-balance' = 'straight-line'
): number {
  if (method === 'straight-line') {
    return (cost - salvageValue) / usefulLife;
  }
  // Declining balance method would go here
  return 0;
}

export function calculateTax(taxableIncome: number, taxRate: number): number {
  return taxableIncome * (taxRate / 100);
}

export function calculateGrossProfit(revenue: number, costOfGoodsSold: number): number {
  return revenue - costOfGoodsSold;
}

export function calculateGrossProfitMargin(grossProfit: number, revenue: number): number {
  return revenue === 0 ? 0 : (grossProfit / revenue) * 100;
}

export function calculateCurrentRatio(currentAssets: number, currentLiabilities: number): number {
  return currentLiabilities === 0 ? 0 : currentAssets / currentLiabilities;
}

export function calculateDebtToEquityRatio(totalDebt: number, totalEquity: number): number {
  return totalEquity === 0 ? 0 : totalDebt / totalEquity;
}

export function calculateReturnOnAssets(netIncome: number, totalAssets: number): number {
  return totalAssets === 0 ? 0 : (netIncome / totalAssets) * 100;
}

export function calculateReturnOnEquity(netIncome: number, totalEquity: number): number {
  return totalEquity === 0 ? 0 : (netIncome / totalEquity) * 100;
}

export function validateTransaction(items: any[]): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (items.length < 2) {
    errors.push('هر تراکنش باید حداقل دو آیتم داشته باشد');
  }

  let totalDebits = 0;
  let totalCredits = 0;

  items.forEach((item, index) => {
    if (!item.accountId) {
      errors.push(`آیتم ${index + 1}: حساب انتخاب نشده است`);
    }
    if (!item.debit && !item.credit) {
      errors.push(`آیتم ${index + 1}: مبلغ بدهکار یا بستانکار وارد نشده است`);
    }
    if (item.debit && item.credit) {
      errors.push(`آیتم ${index + 1}: نمی‌توان هم بدهکار و هم بستانکار باشد`);
    }

    totalDebits += parseFloat(item.debit || '0');
    totalCredits += parseFloat(item.credit || '0');
  });

  if (Math.abs(totalDebits - totalCredits) > 0.01) {
    errors.push('مجموع بدهکار و بستانکار باید برابر باشد');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
