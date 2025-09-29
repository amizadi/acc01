// System-wide constants and configuration

export const SYSTEM_CONFIG = {
  APP_NAME: 'AccountingPro',
  APP_VERSION: '1.0.0',
  APP_DESCRIPTION: 'سیستم حسابداری جامع',
  COMPANY: 'AccountingPro Team',
  SUPPORT_EMAIL: 'support@accountingpro.ir',
  SUPPORT_PHONE: '021-88888888'
} as const;

// Database constants
export const DB_CONFIG = {
  MAX_CONNECTIONS: 20,
  CONNECTION_TIMEOUT: 10000,
  QUERY_TIMEOUT: 30000,
  MAX_POOL_SIZE: 50
} as const;

// Pagination constants
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
  MIN_LIMIT: 1
} as const;

// File upload constants
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_DOCUMENTS: [
    'application/pdf',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/csv'
  ],
  UPLOAD_PATH: '/uploads',
  IMAGE_PATH: '/uploads/images',
  DOCUMENT_PATH: '/uploads/documents'
} as const;

// Security constants
export const SECURITY = {
  JWT_EXPIRY: '24h',
  REFRESH_TOKEN_EXPIRY: '7d',
  PASSWORD_MIN_LENGTH: 8,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
  BCRYPT_ROUNDS: 12
} as const;

// API constants
export const API_CONFIG = {
  VERSION: 'v1',
  BASE_URL: '/api',
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100
  }
} as const;

// Number formatting
export const NUMBER_FORMAT = {
  DECIMAL_PLACES: 2,
  MAX_DECIMAL_PLACES: 6,
  THOUSAND_SEPARATOR: ',',
  DECIMAL_SEPARATOR: '.',
  MIN_VALUE: -999999999999,
  MAX_VALUE: 999999999999
} as const;

// Validation patterns
export const VALIDATION_PATTERNS = {
  PERSIAN_TEXT: /^[\u0600-\u06FF\s\d\u200C\u200D]*$/,
  ENGLISH_TEXT: /^[a-zA-Z\s\d]*$/,
  PHONE: /^09\d{9}$/,
  LANDLINE: /^0\d{2,3}\d{7,8}$/,
  NATIONAL_ID: /^\d{10}$/,
  POSTAL_CODE: /^\d{10}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ACCOUNT_CODE: /^\d{1,20}$/,
  VOUCHER_NUMBER: /^\d{1,10}$/
} as const;

// Default values
export const DEFAULTS = {
  CURRENCY: 'IRR',
  LANGUAGE: 'fa',
  TIMEZONE: 'Asia/Tehran',
  DATE_FORMAT: 'YYYY/MM/DD',
  TIME_FORMAT: 'HH:mm',
  DATETIME_FORMAT: 'YYYY/MM/DD HH:mm',
  FISCAL_YEAR_START_MONTH: 1, // فروردین
  WORKING_DAYS_PER_MONTH: 22,
  WORKING_HOURS_PER_DAY: 8
} as const;

// Cache settings
export const CACHE = {
  TTL: {
    SHORT: 5 * 60, // 5 minutes
    MEDIUM: 30 * 60, // 30 minutes
    LONG: 24 * 60 * 60, // 24 hours
    VERY_LONG: 7 * 24 * 60 * 60 // 7 days
  },
  KEYS: {
    USER_PERMISSIONS: 'user_permissions',
    COMPANY_SETTINGS: 'company_settings',
    ACCOUNT_TREE: 'account_tree',
    EXCHANGE_RATES: 'exchange_rates'
  }
} as const;

// Error codes
export const ERROR_CODES = {
  // Authentication
  INVALID_CREDENTIALS: 'AUTH_001',
  TOKEN_EXPIRED: 'AUTH_002',
  UNAUTHORIZED: 'AUTH_003',
  
  // Validation
  VALIDATION_ERROR: 'VAL_001',
  REQUIRED_FIELD: 'VAL_002',
  INVALID_FORMAT: 'VAL_003',
  
  // Business Logic
  DUPLICATE_ENTRY: 'BIZ_001',
  INSUFFICIENT_BALANCE: 'BIZ_002',
  UNBALANCED_TRANSACTION: 'BIZ_003',
  CLOSED_PERIOD: 'BIZ_004',
  
  // System
  DATABASE_ERROR: 'SYS_001',
  FILE_UPLOAD_ERROR: 'SYS_002',
  EXTERNAL_SERVICE_ERROR: 'SYS_003'
} as const;

// Error messages in Persian
export const ERROR_MESSAGES = {
  [ERROR_CODES.INVALID_CREDENTIALS]: 'نام کاربری یا رمز عبور اشتباه است',
  [ERROR_CODES.TOKEN_EXPIRED]: 'نشست شما منقضی شده است',
  [ERROR_CODES.UNAUTHORIZED]: 'شما دسترسی لازم را ندارید',
  [ERROR_CODES.VALIDATION_ERROR]: 'خطای اعتبارسنجی',
  [ERROR_CODES.REQUIRED_FIELD]: 'فیلد الزامی وارد نشده است',
  [ERROR_CODES.INVALID_FORMAT]: 'فرمت وارد شده نامعتبر است',
  [ERROR_CODES.DUPLICATE_ENTRY]: 'این مورد قبلاً ثبت شده است',
  [ERROR_CODES.INSUFFICIENT_BALANCE]: 'موجودی کافی نیست',
  [ERROR_CODES.UNBALANCED_TRANSACTION]: 'سند حسابداری متعادل نیست',
  [ERROR_CODES.CLOSED_PERIOD]: 'دوره مالی بسته شده است',
  [ERROR_CODES.DATABASE_ERROR]: 'خطا در پایگاه داده',
  [ERROR_CODES.FILE_UPLOAD_ERROR]: 'خطا در آپلود فایل',
  [ERROR_CODES.EXTERNAL_SERVICE_ERROR]: 'خطا در سرویس خارجی'
} as const;

// Success messages in Persian
export const SUCCESS_MESSAGES = {
  CREATED: 'با موفقیت ایجاد شد',
  UPDATED: 'با موفقیت ویرایش شد',
  DELETED: 'با موفقیت حذف شد',
  SAVED: 'با موفقیت ذخیره شد',
  SENT: 'با موفقیت ارسال شد',
  IMPORTED: 'با موفقیت وارد شد',
  EXPORTED: 'با موفقیت خروجی گرفته شد',
  APPROVED: 'با موفقیت تأیید شد',
  REJECTED: 'با موفقیت رد شد',
  CANCELLED: 'با موفقیت لغو شد'
} as const;

// Feature flags
export const FEATURE_FLAGS = {
  MULTI_CURRENCY: true,
  INVENTORY_MANAGEMENT: true,
  PAYROLL_MANAGEMENT: true,
  ADVANCED_REPORTS: true,
  API_INTEGRATION: true,
  MOBILE_APP: false,
  MULTI_TENANT: false
} as const;

// Email templates
export const EMAIL_TEMPLATES = {
  WELCOME: 'welcome',
  PASSWORD_RESET: 'password_reset',
  INVOICE_SENT: 'invoice_sent',
  PAYMENT_REMINDER: 'payment_reminder',
  BACKUP_COMPLETED: 'backup_completed'
} as const;

// Backup settings
export const BACKUP = {
  SCHEDULE: '0 2 * * *', // Daily at 2 AM
  RETENTION_DAYS: 30,
  COMPRESSION: true,
  ENCRYPTION: true
} as const;

// Integration settings
export const INTEGRATIONS = {
  BANKS: ['MELLI', 'TEJARAT', 'PARSIAN', 'PASARGAD'],
  PAYMENT_GATEWAYS: ['ZARINPAL', 'MELLAT', 'PARSIAN'],
  ACCOUNTING_SOFTWARE: ['TADBIR', 'HOLOO', 'RAHKARAN']
} as const;
