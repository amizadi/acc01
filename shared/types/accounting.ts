export interface Account {
  id: string;
  code: string;
  name: string;
  parentId?: string;
  accountTypeId: string;
  level: number;
  isActive: boolean;
  companyId: string;
  createdAt?: Date;
}

export interface AccountType {
  id: string;
  name: string;
  normalBalance: 'debit' | 'credit';
}

export interface Transaction {
  id: string;
  voucherNumber: string;
  date: Date;
  description?: string;
  fiscalYearId?: string;
  createdBy?: string;
  createdAt?: Date;
}

export interface TransactionItem {
  id: string;
  transactionId: string;
  accountId: string;
  debit: number;
  credit: number;
  description?: string;
}

export interface FiscalYear {
  id: string;
  companyId: string;
  year: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt?: Date;
}

export interface FinancialStatement {
  type: 'balance_sheet' | 'income_statement' | 'cash_flow' | 'trial_balance';
  companyId: string;
  fiscalYearId?: string;
  startDate?: Date;
  endDate?: Date;
  data: any;
  generatedAt: Date;
}
