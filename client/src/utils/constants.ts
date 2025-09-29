// Application constants

export const APP_NAME = "AccountingPro";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "سیستم حسابداری جامع";

// Date and time constants
export const PERSIAN_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

export const PERSIAN_WEEKDAYS = [
  'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'
];

export const PERSIAN_WEEKDAYS_SHORT = [
  'ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'
];

// Currency constants
export const DEFAULT_CURRENCY = 'IRR';
export const CURRENCY_SYMBOL = 'ریال';

// Pagination constants
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Account type constants
export const ACCOUNT_TYPES = {
  ASSET: 'asset',
  LIABILITY: 'liability',
  EQUITY: 'equity',
  REVENUE: 'revenue',
  EXPENSE: 'expense'
} as const;

export const ACCOUNT_TYPE_LABELS = {
  [ACCOUNT_TYPES.ASSET]: 'دارایی',
  [ACCOUNT_TYPES.LIABILITY]: 'بدهی',
  [ACCOUNT_TYPES.EQUITY]: 'حقوق صاحبان سهام',
  [ACCOUNT_TYPES.REVENUE]: 'درآمد',
  [ACCOUNT_TYPES.EXPENSE]: 'هزینه'
};

// Normal balance types
export const NORMAL_BALANCE = {
  DEBIT: 'debit',
  CREDIT: 'credit'
} as const;

export const NORMAL_BALANCE_LABELS = {
  [NORMAL_BALANCE.DEBIT]: 'بدهکار',
  [NORMAL_BALANCE.CREDIT]: 'بستانکار'
};

// Transaction statuses
export const TRANSACTION_STATUS = {
  DRAFT: 'draft',
  POSTED: 'posted',
  CANCELLED: 'cancelled'
} as const;

export const TRANSACTION_STATUS_LABELS = {
  [TRANSACTION_STATUS.DRAFT]: 'پیش‌نویس',
  [TRANSACTION_STATUS.POSTED]: 'تأیید شده',
  [TRANSACTION_STATUS.CANCELLED]: 'لغو شده'
};

// Inventory movement types
export const INVENTORY_MOVEMENT_TYPE = {
  IN: 'in',
  OUT: 'out',
  TRANSFER: 'transfer'
} as const;

export const INVENTORY_MOVEMENT_TYPE_LABELS = {
  [INVENTORY_MOVEMENT_TYPE.IN]: 'ورود',
  [INVENTORY_MOVEMENT_TYPE.OUT]: 'خروج',
  [INVENTORY_MOVEMENT_TYPE.TRANSFER]: 'انتقال'
};

// Invoice statuses
export const INVOICE_STATUS = {
  DRAFT: 'draft',
  SENT: 'sent',
  PAID: 'paid',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled'
} as const;

export const INVOICE_STATUS_LABELS = {
  [INVOICE_STATUS.DRAFT]: 'پیش‌نویس',
  [INVOICE_STATUS.SENT]: 'ارسال شده',
  [INVOICE_STATUS.PAID]: 'پرداخت شده',
  [INVOICE_STATUS.OVERDUE]: 'معوق',
  [INVOICE_STATUS.CANCELLED]: 'لغو شده'
};

// Payroll item types
export const PAYROLL_ITEM_TYPE = {
  ADDITION: 'addition',
  DEDUCTION: 'deduction'
} as const;

export const PAYROLL_ITEM_TYPE_LABELS = {
  [PAYROLL_ITEM_TYPE.ADDITION]: 'اضافی',
  [PAYROLL_ITEM_TYPE.DEDUCTION]: 'کسری'
};

// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  ACCOUNTANT: 'accountant',
  USER: 'user'
} as const;

export const USER_ROLE_LABELS = {
  [USER_ROLES.ADMIN]: 'مدیر سیستم',
  [USER_ROLES.MANAGER]: 'مدیر',
  [USER_ROLES.ACCOUNTANT]: 'حسابدار',
  [USER_ROLES.USER]: 'کاربر'
};

// Permissions
export const PERMISSIONS = {
  READ: 'read',
  WRITE: 'write',
  DELETE: 'delete',
  ADMIN: 'admin'
} as const;

// File upload constants
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'application/pdf',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
];

// API endpoints
export const API_ENDPOINTS = {
  AUTH: '/api/auth',
  USERS: '/api/users',
  COMPANIES: '/api/companies',
  ACCOUNTS: '/api/accounts',
  TRANSACTIONS: '/api/transactions',
  PRODUCTS: '/api/products',
  CUSTOMERS: '/api/customers',
  SUPPLIERS: '/api/suppliers',
  EMPLOYEES: '/api/employees',
  REPORTS: '/api/reports',
  DASHBOARD: '/api/dashboard'
} as const;

// Chart colors (matching design reference)
export const CHART_COLORS = {
  PRIMARY: 'hsl(214, 84%, 38%)',
  SECONDARY: 'hsl(215, 20%, 47%)',
  ACCENT: 'hsl(199, 84%, 48%)',
  SUCCESS: 'hsl(147, 78%, 42%)',
  WARNING: 'hsl(42, 93%, 56%)',
  DANGER: 'hsl(0, 84%, 60%)',
  INFO: 'hsl(203, 88%, 53%)'
};

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  COMPANY: 'selected_company'
} as const;

// Validation constants
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_NAME_LENGTH: 255,
  MAX_DESCRIPTION_LENGTH: 1000,
  NATIONAL_ID_LENGTH: 10,
  PHONE_NUMBER_LENGTH: 11
} as const;

// Number formatting
export const NUMBER_FORMAT = {
  DECIMAL_PLACES: 2,
  THOUSAND_SEPARATOR: ',',
  DECIMAL_SEPARATOR: '.'
} as const;

// Report types
export const REPORT_TYPES = {
  BALANCE_SHEET: 'balance_sheet',
  INCOME_STATEMENT: 'income_statement',
  TRIAL_BALANCE: 'trial_balance',
  CASH_FLOW: 'cash_flow',
  GENERAL_LEDGER: 'general_ledger',
  AGED_RECEIVABLES: 'aged_receivables',
  AGED_PAYABLES: 'aged_payables'
} as const;

export const REPORT_TYPE_LABELS = {
  [REPORT_TYPES.BALANCE_SHEET]: 'ترازنامه',
  [REPORT_TYPES.INCOME_STATEMENT]: 'صورت سود و زیان',
  [REPORT_TYPES.TRIAL_BALANCE]: 'تراز آزمایشی',
  [REPORT_TYPES.CASH_FLOW]: 'جریان وجوه نقد',
  [REPORT_TYPES.GENERAL_LEDGER]: 'دفتر کل',
  [REPORT_TYPES.AGED_RECEIVABLES]: 'تجزیه حساب‌های دریافتنی',
  [REPORT_TYPES.AGED_PAYABLES]: 'تجزیه حساب‌های پرداختنی'
};

// Export formats
export const EXPORT_FORMATS = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv'
} as const;

export const EXPORT_FORMAT_LABELS = {
  [EXPORT_FORMATS.PDF]: 'PDF',
  [EXPORT_FORMATS.EXCEL]: 'Excel',
  [EXPORT_FORMATS.CSV]: 'CSV'
};
