export interface Account {
  id: string;
  code: string;
  name: string;
  parentId?: string;
  accountType: string;
  level: number;
  isActive: boolean;
  balance?: number;
}

export interface Transaction {
  id: string;
  voucherNumber: string;
  date: string;
  description: string;
  items: TransactionItem[];
  totalDebit: number;
  totalCredit: number;
}

export interface TransactionItem {
  id: string;
  accountId: string;
  accountName: string;
  debit: number;
  credit: number;
  description?: string;
}

export interface FinancialReport {
  id: string;
  type: 'balance_sheet' | 'income_statement' | 'cash_flow';
  title: string;
  period: string;
  data: any;
  generatedAt: string;
}
