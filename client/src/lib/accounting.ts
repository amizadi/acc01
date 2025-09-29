// Accounting business logic and utilities

export interface ChartOfAccounts {
  [key: string]: AccountGroup;
}

export interface AccountGroup {
  code: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  accounts: Account[];
}

export interface Account {
  id: string;
  code: string;
  name: string;
  parentId?: string;
  level: number;
  isActive: boolean;
  balance?: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  voucherNumber: string;
  description: string;
  items: JournalItem[];
  status: 'draft' | 'posted' | 'cancelled';
}

export interface JournalItem {
  id: string;
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  description: string;
}

export interface LedgerAccount {
  account: Account;
  transactions: LedgerTransaction[];
  openingBalance: number;
  closingBalance: number;
}

export interface LedgerTransaction {
  date: string;
  voucherNumber: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

// Standard Persian Chart of Accounts
export const standardChartOfAccounts: ChartOfAccounts = {
  '1': {
    code: '1',
    name: 'دارایی‌ها',
    type: 'asset',
    accounts: [
      { id: '101', code: '101', name: 'دارایی‌های جاری', parentId: '1', level: 1, isActive: true },
      { id: '10101', code: '10101', name: 'نقد و بانک', parentId: '101', level: 2, isActive: true },
      { id: '1010101', code: '1010101', name: 'صندوق', parentId: '10101', level: 3, isActive: true },
      { id: '1010102', code: '1010102', name: 'بانک ملی', parentId: '10101', level: 3, isActive: true },
      { id: '10102', code: '10102', name: 'حساب‌های دریافتنی', parentId: '101', level: 2, isActive: true },
      { id: '10103', code: '10103', name: 'موجودی کالا', parentId: '101', level: 2, isActive: true },
    ]
  },
  '2': {
    code: '2',
    name: 'بدهی‌ها',
    type: 'liability',
    accounts: [
      { id: '201', code: '201', name: 'بدهی‌های جاری', parentId: '2', level: 1, isActive: true },
      { id: '20101', code: '20101', name: 'حساب‌های پرداختنی', parentId: '201', level: 2, isActive: true },
      { id: '20102', code: '20102', name: 'حقوق و دستمزد پرداختنی', parentId: '201', level: 2, isActive: true },
    ]
  },
  '3': {
    code: '3',
    name: 'حقوق صاحبان سهام',
    type: 'equity',
    accounts: [
      { id: '301', code: '301', name: 'سرمایه', parentId: '3', level: 1, isActive: true },
      { id: '302', code: '302', name: 'سود انباشته', parentId: '3', level: 1, isActive: true },
    ]
  },
  '4': {
    code: '4',
    name: 'درآمدها',
    type: 'revenue',
    accounts: [
      { id: '401', code: '401', name: 'درآمد فروش', parentId: '4', level: 1, isActive: true },
      { id: '402', code: '402', name: 'سایر درآمدها', parentId: '4', level: 1, isActive: true },
    ]
  },
  '5': {
    code: '5',
    name: 'هزینه‌ها',
    type: 'expense',
    accounts: [
      { id: '501', code: '501', name: 'بهای تمام شده کالای فروش رفته', parentId: '5', level: 1, isActive: true },
      { id: '502', code: '502', name: 'هزینه‌های عمومی و اداری', parentId: '5', level: 1, isActive: true },
      { id: '503', code: '503', name: 'هزینه‌های فروش و بازاریابی', parentId: '5', level: 1, isActive: true },
    ]
  }
};

export function generateAccountCode(parentCode: string, sequence: number): string {
  if (!parentCode) {
    return sequence.toString();
  }
  return `${parentCode}${sequence.toString().padStart(2, '0')}`;
}

export function getAccountLevel(code: string): number {
  if (!code) return 0;
  return Math.ceil(code.length / 2);
}

export function validateJournalEntry(entry: JournalEntry): boolean {
  if (!entry.items || entry.items.length === 0) return false;
  
  const totalDebits = entry.items.reduce((sum, item) => sum + item.debit, 0);
  const totalCredits = entry.items.reduce((sum, item) => sum + item.credit, 0);
  
  return Math.abs(totalDebits - totalCredits) < 0.01;
}

export function formatAccountCode(code: string): string {
  return code.replace(/(\d{1,2})(\d{2})?(\d{2})?/, (match, p1, p2, p3) => {
    let formatted = p1;
    if (p2) formatted += `-${p2}`;
    if (p3) formatted += `-${p3}`;
    return formatted;
  });
}
