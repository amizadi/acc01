// Standard Persian Chart of Accounts structure

export const ACCOUNT_GROUPS = {
  ASSETS: '1',
  LIABILITIES: '2',
  EQUITY: '3',
  REVENUE: '4',
  EXPENSES: '5'
} as const;

export const STANDARD_ACCOUNTS = {
  // Assets (1xxx)
  CURRENT_ASSETS: '101',
  CASH: '10101',
  PETTY_CASH: '1010101',
  BANK_MELLI: '1010102',
  BANK_TEJARAT: '1010103',
  ACCOUNTS_RECEIVABLE: '10102',
  TRADE_RECEIVABLES: '1010201',
  OTHER_RECEIVABLES: '1010202',
  INVENTORY: '10103',
  RAW_MATERIALS: '1010301',
  WORK_IN_PROCESS: '1010302',
  FINISHED_GOODS: '1010303',
  
  FIXED_ASSETS: '102',
  LAND: '10201',
  BUILDINGS: '10202',
  EQUIPMENT: '10203',
  VEHICLES: '10204',
  FURNITURE: '10205',
  ACCUMULATED_DEPRECIATION: '10299',
  
  // Liabilities (2xxx)
  CURRENT_LIABILITIES: '201',
  ACCOUNTS_PAYABLE: '20101',
  TRADE_PAYABLES: '2010101',
  OTHER_PAYABLES: '2010102',
  ACCRUED_EXPENSES: '20102',
  SALARIES_PAYABLE: '2010201',
  TAXES_PAYABLE: '2010202',
  
  LONG_TERM_LIABILITIES: '202',
  BANK_LOANS: '20201',
  BONDS_PAYABLE: '20202',
  
  // Equity (3xxx)
  CAPITAL: '301',
  SHARE_CAPITAL: '30101',
  RETAINED_EARNINGS: '302',
  CURRENT_YEAR_EARNINGS: '30201',
  
  // Revenue (4xxx)
  SALES_REVENUE: '401',
  SERVICE_REVENUE: '402',
  OTHER_REVENUE: '403',
  INTEREST_INCOME: '404',
  
  // Expenses (5xxx)
  COST_OF_GOODS_SOLD: '501',
  OPERATING_EXPENSES: '502',
  ADMINISTRATIVE_EXPENSES: '50201',
  SELLING_EXPENSES: '50202',
  SALARIES_EXPENSE: '5020101',
  RENT_EXPENSE: '5020102',
  UTILITIES_EXPENSE: '5020103',
  DEPRECIATION_EXPENSE: '5020104',
  
  FINANCIAL_EXPENSES: '503',
  INTEREST_EXPENSE: '50301',
  BANK_CHARGES: '50302'
} as const;

export const ACCOUNT_NAMES = {
  // Assets
  [STANDARD_ACCOUNTS.CURRENT_ASSETS]: 'دارایی‌های جاری',
  [STANDARD_ACCOUNTS.CASH]: 'نقد و بانک',
  [STANDARD_ACCOUNTS.PETTY_CASH]: 'صندوق',
  [STANDARD_ACCOUNTS.BANK_MELLI]: 'بانک ملی',
  [STANDARD_ACCOUNTS.BANK_TEJARAT]: 'بانک تجارت',
  [STANDARD_ACCOUNTS.ACCOUNTS_RECEIVABLE]: 'حساب‌های دریافتنی',
  [STANDARD_ACCOUNTS.TRADE_RECEIVABLES]: 'حساب‌های دریافتنی تجاری',
  [STANDARD_ACCOUNTS.OTHER_RECEIVABLES]: 'سایر حساب‌های دریافتنی',
  [STANDARD_ACCOUNTS.INVENTORY]: 'موجودی کالا',
  [STANDARD_ACCOUNTS.RAW_MATERIALS]: 'مواد اولیه',
  [STANDARD_ACCOUNTS.WORK_IN_PROCESS]: 'کالای در جریان ساخت',
  [STANDARD_ACCOUNTS.FINISHED_GOODS]: 'کالای ساخته شده',
  
  [STANDARD_ACCOUNTS.FIXED_ASSETS]: 'دارایی‌های ثابت',
  [STANDARD_ACCOUNTS.LAND]: 'زمین',
  [STANDARD_ACCOUNTS.BUILDINGS]: 'ساختمان',
  [STANDARD_ACCOUNTS.EQUIPMENT]: 'تجهیزات',
  [STANDARD_ACCOUNTS.VEHICLES]: 'وسایل نقلیه',
  [STANDARD_ACCOUNTS.FURNITURE]: 'اثاثیه و لوازم اداری',
  [STANDARD_ACCOUNTS.ACCUMULATED_DEPRECIATION]: 'استهلاک انباشته',
  
  // Liabilities
  [STANDARD_ACCOUNTS.CURRENT_LIABILITIES]: 'بدهی‌های جاری',
  [STANDARD_ACCOUNTS.ACCOUNTS_PAYABLE]: 'حساب‌های پرداختنی',
  [STANDARD_ACCOUNTS.TRADE_PAYABLES]: 'حساب‌های پرداختنی تجاری',
  [STANDARD_ACCOUNTS.OTHER_PAYABLES]: 'سایر حساب‌های پرداختنی',
  [STANDARD_ACCOUNTS.ACCRUED_EXPENSES]: 'هزینه‌های تعهد شده',
  [STANDARD_ACCOUNTS.SALARIES_PAYABLE]: 'حقوق و دستمزد پرداختنی',
  [STANDARD_ACCOUNTS.TAXES_PAYABLE]: 'مالیات پرداختنی',
  
  [STANDARD_ACCOUNTS.LONG_TERM_LIABILITIES]: 'بدهی‌های بلندمدت',
  [STANDARD_ACCOUNTS.BANK_LOANS]: 'وام‌های بانکی',
  [STANDARD_ACCOUNTS.BONDS_PAYABLE]: 'اوراق قرضه پرداختنی',
  
  // Equity
  [STANDARD_ACCOUNTS.CAPITAL]: 'سرمایه',
  [STANDARD_ACCOUNTS.SHARE_CAPITAL]: 'سرمایه سهامی',
  [STANDARD_ACCOUNTS.RETAINED_EARNINGS]: 'سود انباشته',
  [STANDARD_ACCOUNTS.CURRENT_YEAR_EARNINGS]: 'سود سال جاری',
  
  // Revenue
  [STANDARD_ACCOUNTS.SALES_REVENUE]: 'درآمد فروش',
  [STANDARD_ACCOUNTS.SERVICE_REVENUE]: 'درآمد خدمات',
  [STANDARD_ACCOUNTS.OTHER_REVENUE]: 'سایر درآمدها',
  [STANDARD_ACCOUNTS.INTEREST_INCOME]: 'درآمد سود',
  
  // Expenses
  [STANDARD_ACCOUNTS.COST_OF_GOODS_SOLD]: 'بهای تمام شده کالای فروش رفته',
  [STANDARD_ACCOUNTS.OPERATING_EXPENSES]: 'هزینه‌های عملیاتی',
  [STANDARD_ACCOUNTS.ADMINISTRATIVE_EXPENSES]: 'هزینه‌های اداری',
  [STANDARD_ACCOUNTS.SELLING_EXPENSES]: 'هزینه‌های فروش',
  [STANDARD_ACCOUNTS.SALARIES_EXPENSE]: 'هزینه حقوق و دستمزد',
  [STANDARD_ACCOUNTS.RENT_EXPENSE]: 'هزینه اجاره',
  [STANDARD_ACCOUNTS.UTILITIES_EXPENSE]: 'هزینه آب، برق و گاز',
  [STANDARD_ACCOUNTS.DEPRECIATION_EXPENSE]: 'هزینه استهلاک',
  
  [STANDARD_ACCOUNTS.FINANCIAL_EXPENSES]: 'هزینه‌های مالی',
  [STANDARD_ACCOUNTS.INTEREST_EXPENSE]: 'هزینه سود',
  [STANDARD_ACCOUNTS.BANK_CHARGES]: 'هزینه کارمزد بانک'
} as const;

// Account classification helpers
export function getAccountGroup(accountCode: string): string {
  return accountCode.charAt(0);
}

export function getAccountType(accountCode: string): 'asset' | 'liability' | 'equity' | 'revenue' | 'expense' {
  const group = getAccountGroup(accountCode);
  switch (group) {
    case ACCOUNT_GROUPS.ASSETS:
      return 'asset';
    case ACCOUNT_GROUPS.LIABILITIES:
      return 'liability';
    case ACCOUNT_GROUPS.EQUITY:
      return 'equity';
    case ACCOUNT_GROUPS.REVENUE:
      return 'revenue';
    case ACCOUNT_GROUPS.EXPENSES:
      return 'expense';
    default:
      throw new Error(`Invalid account group: ${group}`);
  }
}

export function getNormalBalance(accountCode: string): 'debit' | 'credit' {
  const type = getAccountType(accountCode);
  switch (type) {
    case 'asset':
    case 'expense':
      return 'debit';
    case 'liability':
    case 'equity':
    case 'revenue':
      return 'credit';
    default:
      throw new Error(`Invalid account type: ${type}`);
  }
}

export function getAccountLevel(accountCode: string): number {
  // Level 1: 1, 2, 3, 4, 5
  // Level 2: 101, 201, 301, etc.
  // Level 3: 10101, 20101, etc.
  // And so on...
  
  if (accountCode.length <= 1) return 1;
  if (accountCode.length <= 3) return 2;
  if (accountCode.length <= 5) return 3;
  return 4;
}

export function isParentAccount(accountCode: string, possibleChild: string): boolean {
  return possibleChild.startsWith(accountCode) && possibleChild !== accountCode;
}

export function generateAccountCode(parentCode: string, sequence: number): string {
  const sequenceStr = sequence.toString().padStart(2, '0');
  return `${parentCode}${sequenceStr}`;
}
