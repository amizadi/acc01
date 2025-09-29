import { z } from "zod";

// Common validation schemas
export const persianTextSchema = z.string().min(1, "این فیلد الزامی است");

export const nationalIdSchema = z.string()
  .length(10, "کد ملی باید ۱۰ رقم باشد")
  .regex(/^\d{10}$/, "کد ملی باید شامل ارقام باشد")
  .refine(validateNationalId, "کد ملی نامعتبر است");

export const phoneSchema = z.string()
  .regex(/^09\d{9}$/, "شماره تلفن نامعتبر است");

export const emailSchema = z.string()
  .email("آدرس ایمیل نامعتبر است");

export const accountCodeSchema = z.string()
  .min(1, "کد حساب الزامی است")
  .max(20, "کد حساب نباید بیشتر از ۲۰ کاراکتر باشد")
  .regex(/^[0-9]+$/, "کد حساب باید شامل ارقام باشد");

export const amountSchema = z.number()
  .positive("مبلغ باید مثبت باشد")
  .max(999999999999, "مبلغ خیلی بزرگ است");

export const dateSchema = z.string()
  .regex(/^\d{4}\/\d{2}\/\d{2}$/, "فرمت تاریخ نامعتبر است");

// Validation functions
export function validateNationalId(nationalId: string): boolean {
  if (!/^\d{10}$/.test(nationalId)) return false;
  
  const digits = nationalId.split('').map(Number);
  const checkDigit = digits[9];
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += digits[i] * (10 - i);
  }
  
  const remainder = sum % 11;
  
  if (remainder < 2) {
    return checkDigit === remainder;
  } else {
    return checkDigit === 11 - remainder;
  }
}

export function validateAccountCode(code: string, parentCode?: string): boolean {
  if (!code) return false;
  
  // If parent code exists, child code should start with parent code
  if (parentCode && !code.startsWith(parentCode)) {
    return false;
  }
  
  // Code should be numeric
  return /^\d+$/.test(code);
}

export function validateIBAN(iban: string): boolean {
  // Iranian IBAN validation
  const cleanIban = iban.replace(/\s/g, '').toUpperCase();
  
  if (!cleanIban.startsWith('IR') || cleanIban.length !== 26) {
    return false;
  }
  
  // Move first 4 characters to end
  const rearranged = cleanIban.slice(4) + cleanIban.slice(0, 4);
  
  // Replace letters with numbers (A=10, B=11, ..., Z=35)
  const numericString = rearranged.replace(/[A-Z]/g, (char) => 
    (char.charCodeAt(0) - 55).toString()
  );
  
  // Calculate mod 97
  let remainder = '';
  for (let i = 0; i < numericString.length; i++) {
    remainder += numericString[i];
    if (remainder.length >= 9) {
      remainder = (parseInt(remainder) % 97).toString();
    }
  }
  
  return parseInt(remainder) % 97 === 1;
}

export function validateTransactionBalance(items: Array<{debit: number, credit: number}>): boolean {
  const totalDebits = items.reduce((sum, item) => sum + (item.debit || 0), 0);
  const totalCredits = items.reduce((sum, item) => sum + (item.credit || 0), 0);
  
  return Math.abs(totalDebits - totalCredits) < 0.01; // Allow small rounding differences
}

export function validateDateRange(startDate: string, endDate: string): boolean {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return start <= end;
}

export function validateFiscalYear(startDate: string, endDate: string): boolean {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  // Fiscal year should be between 360-366 days
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays >= 360 && diffDays <= 366;
}

export function validatePercentage(value: number): boolean {
  return value >= 0 && value <= 100;
}

export function validateDecimalPlaces(value: number, maxDecimals: number = 2): boolean {
  const decimalPlaces = (value.toString().split('.')[1] || '').length;
  return decimalPlaces <= maxDecimals;
}

// Password validation
export const passwordSchema = z.string()
  .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "رمز عبور باید شامل حروف بزرگ، کوچک و عدد باشد");

// Form validation helpers
export function validateRequired(value: any): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}

export function validateMinLength(value: string, minLength: number): boolean {
  return value.length >= minLength;
}

export function validateMaxLength(value: string, maxLength: number): boolean {
  return value.length <= maxLength;
}

export function validateNumeric(value: string): boolean {
  return /^\d+(\.\d+)?$/.test(value);
}

export function validateInteger(value: string): boolean {
  return /^\d+$/.test(value);
}
