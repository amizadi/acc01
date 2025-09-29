import { formatPersianNumber } from "@/lib/persian";

// Number formatting utilities
export function formatCurrency(amount: number | string, currency: string = 'ریال', showSymbol: boolean = true): string {
  const formattedNumber = formatPersianNumber(amount);
  return showSymbol ? `${formattedNumber} ${currency}` : formattedNumber;
}

export function formatPercentage(value: number, decimals: number = 1): string {
  const percentage = (value * 100).toFixed(decimals);
  return `${formatPersianNumber(percentage)}%`;
}

export function formatDecimal(value: number, decimals: number = 2): string {
  return formatPersianNumber(value.toFixed(decimals));
}

// Date formatting utilities
export function formatPersianDate(date: Date | string, includeTime: boolean = false): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  // Simple Persian date formatting (in production, use a proper Persian calendar library)
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  
  // Convert to approximate Persian date
  const persianYear = year - 621;
  const formattedDate = `${formatPersianNumber(persianYear)}/${formatPersianNumber(month.toString().padStart(2, '0'))}/${formatPersianNumber(day.toString().padStart(2, '0'))}`;
  
  if (includeTime) {
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    return `${formattedDate} ${formatPersianNumber(hours)}:${formatPersianNumber(minutes)}`;
  }
  
  return formattedDate;
}

export function formatDateRange(startDate: Date | string, endDate: Date | string): string {
  return `${formatPersianDate(startDate)} تا ${formatPersianDate(endDate)}`;
}

// Account formatting utilities
export function formatAccountCode(code: string): string {
  // Add dashes for better readability: 101001 -> 1-01-001
  if (code.length >= 6) {
    return `${code.substring(0, 1)}-${code.substring(1, 3)}-${code.substring(3)}`;
  } else if (code.length >= 3) {
    return `${code.substring(0, 1)}-${code.substring(1)}`;
  }
  return code;
}

export function formatVoucherNumber(number: string | number, prefix: string = ''): string {
  const paddedNumber = number.toString().padStart(6, '0');
  return prefix ? `${prefix}-${formatPersianNumber(paddedNumber)}` : formatPersianNumber(paddedNumber);
}

// Text formatting utilities
export function formatFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

export function formatPhoneNumber(phone: string): string {
  // Iranian phone number formatting
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('09')) {
    return formatPersianNumber(`${cleaned.substring(0, 4)}-${cleaned.substring(4, 7)}-${cleaned.substring(7)}`);
  }
  return formatPersianNumber(phone);
}

export function formatNationalId(nationalId: string): string {
  const cleaned = nationalId.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return formatPersianNumber(`${cleaned.substring(0, 3)}-${cleaned.substring(3, 6)}-${cleaned.substring(6)}`);
  }
  return formatPersianNumber(nationalId);
}

// Financial statement formatting
export function formatBalanceSheetAmount(amount: number, isDebit: boolean = true): string {
  if (amount === 0) return '-';
  return `${formatCurrency(Math.abs(amount))} ${isDebit ? 'بدهکار' : 'بستانکار'}`;
}

export function formatTrialBalanceAmount(debit: number, credit: number): { debit: string, credit: string } {
  return {
    debit: debit > 0 ? formatCurrency(debit) : '-',
    credit: credit > 0 ? formatCurrency(credit) : '-'
  };
}

// Status formatting utilities
export function formatTransactionStatus(status: 'draft' | 'posted' | 'cancelled'): string {
  const statusMap = {
    draft: 'پیش‌نویس',
    posted: 'تأیید شده',
    cancelled: 'لغو شده'
  };
  return statusMap[status] || status;
}

export function formatPaymentStatus(status: 'pending' | 'paid' | 'overdue' | 'cancelled'): string {
  const statusMap = {
    pending: 'در انتظار پرداخت',
    paid: 'پرداخت شده',
    overdue: 'معوق',
    cancelled: 'لغو شده'
  };
  return statusMap[status] || status;
}

// File size formatting
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '۰ بایت';
  
  const k = 1024;
  const sizes = ['بایت', 'کیلوبایت', 'مگابایت', 'گیگابایت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${formatDecimal(bytes / Math.pow(k, i), 1)} ${sizes[i]}`;
}
