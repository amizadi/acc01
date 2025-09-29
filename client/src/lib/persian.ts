// Persian/Farsi utility functions for RTL support and number formatting

export function formatPersianNumber(number: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const englishDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = number.toString();
  
  // Add thousand separators
  result = result.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  // Convert to Persian digits
  for (let i = 0; i < englishDigits.length; i++) {
    result = result.replace(new RegExp(englishDigits[i], 'g'), persianDigits[i]);
  }
  
  return result;
}

export function formatCurrency(amount: number | string, currency: string = 'ریال'): string {
  return `${formatPersianNumber(amount)} ${currency}`;
}

export function parsePersianNumber(persianNumber: string): number {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const englishDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = persianNumber;
  
  // Convert Persian digits to English
  for (let i = 0; i < persianDigits.length; i++) {
    result = result.replace(new RegExp(persianDigits[i], 'g'), englishDigits[i]);
  }
  
  // Remove commas
  result = result.replace(/,/g, '');
  
  return parseFloat(result) || 0;
}

export const persianMonths = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

export const persianWeekDays = [
  'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'
];

export function formatPersianDate(date: Date): string {
  // This is a simplified version - in production, use a proper Persian calendar library
  const day = formatPersianNumber(date.getDate());
  const month = persianMonths[date.getMonth()];
  const year = formatPersianNumber(1400 + (date.getFullYear() - 2021)); // Approximate conversion
  
  return `${year}/${month}/${day}`;
}
