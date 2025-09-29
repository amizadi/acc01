// Financial periods and date utilities

export const PERSIAN_MONTHS = [
  { id: 1, name: 'فروردین', days: 31 },
  { id: 2, name: 'اردیبهشت', days: 31 },
  { id: 3, name: 'خرداد', days: 31 },
  { id: 4, name: 'تیر', days: 31 },
  { id: 5, name: 'مرداد', days: 31 },
  { id: 6, name: 'شهریور', days: 31 },
  { id: 7, name: 'مهر', days: 30 },
  { id: 8, name: 'آبان', days: 30 },
  { id: 9, name: 'آذر', days: 30 },
  { id: 10, name: 'دی', days: 30 },
  { id: 11, name: 'بهمن', days: 30 },
  { id: 12, name: 'اسفند', days: 29 } // 30 in leap years
];

export const FISCAL_YEAR_TYPES = {
  CALENDAR: 'calendar', // فروردین تا اسفند
  FINANCIAL: 'financial', // مهر تا شهریور
  CUSTOM: 'custom'
} as const;

export const PERIOD_TYPES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  QUARTERLY: 'quarterly',
  YEARLY: 'yearly'
} as const;

export const QUARTER_NAMES = [
  'سه‌ماهه اول',
  'سه‌ماهه دوم',
  'سه‌ماهه سوم',
  'سه‌ماهه چهارم'
];

export const PERSIAN_WEEKDAYS = [
  'شنبه',
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنج‌شنبه',
  'جمعه'
];

// Standard fiscal year dates
export const STANDARD_FISCAL_YEARS = {
  PERSIAN_CALENDAR: {
    start: { month: 1, day: 1 }, // فروردین ۱
    end: { month: 12, day: 29 }  // اسفند ۲۹ (یا ۳۰ در سال کبیسه)
  },
  FINANCIAL_YEAR: {
    start: { month: 7, day: 1 }, // مهر ۱
    end: { month: 6, day: 31 }   // شهریور ۳۱
  }
} as const;

// Period options for reports
export const REPORT_PERIODS = [
  { value: 'current_month', label: 'ماه جاری' },
  { value: 'last_month', label: 'ماه گذشته' },
  { value: 'current_quarter', label: 'سه‌ماهه جاری' },
  { value: 'last_quarter', label: 'سه‌ماهه گذشته' },
  { value: 'current_year', label: 'سال جاری' },
  { value: 'last_year', label: 'سال گذشته' },
  { value: 'ytd', label: 'ابتدای سال تا امروز' },
  { value: 'custom', label: 'دوره سفارشی' }
] as const;

// Helper functions
export function isPersianLeapYear(year: number): boolean {
  // Simplified Persian leap year calculation
  const cycle = [29, 33, 37, 41];
  const mod = year % 128;
  return cycle.includes(mod) || (mod > 29 && (mod - 29) % 33 === 0);
}

export function getPersianMonthDays(month: number, year: number): number {
  if (month < 1 || month > 12) {
    throw new Error('Invalid month');
  }
  
  if (month === 12) {
    return isPersianLeapYear(year) ? 30 : 29;
  }
  
  return PERSIAN_MONTHS[month - 1].days;
}

export function getPersianYearDays(year: number): number {
  return isPersianLeapYear(year) ? 366 : 365;
}

export function getQuarter(month: number): number {
  if (month < 1 || month > 12) {
    throw new Error('Invalid month');
  }
  
  return Math.ceil(month / 3);
}

export function getQuarterName(quarter: number): string {
  if (quarter < 1 || quarter > 4) {
    throw new Error('Invalid quarter');
  }
  
  return QUARTER_NAMES[quarter - 1];
}

export function getQuarterMonths(quarter: number): number[] {
  if (quarter < 1 || quarter > 4) {
    throw new Error('Invalid quarter');
  }
  
  const startMonth = (quarter - 1) * 3 + 1;
  return [startMonth, startMonth + 1, startMonth + 2];
}

export function getCurrentPersianYear(): number {
  // Simplified conversion - in production use proper Persian calendar library
  const currentYear = new Date().getFullYear();
  return currentYear - 621;
}

export function formatPersianDateRange(startDate: Date, endDate: Date): string {
  // This would use proper Persian date formatting in production
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  
  const start = startDate.toLocaleDateString('fa-IR', options);
  const end = endDate.toLocaleDateString('fa-IR', options);
  
  return `از ${start} تا ${end}`;
}

// Predefined period calculations
export function getPeriodDates(period: string): { startDate: Date, endDate: Date } {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  
  switch (period) {
    case 'current_month':
      return {
        startDate: new Date(currentYear, currentMonth, 1),
        endDate: new Date(currentYear, currentMonth + 1, 0)
      };
      
    case 'last_month':
      return {
        startDate: new Date(currentYear, currentMonth - 1, 1),
        endDate: new Date(currentYear, currentMonth, 0)
      };
      
    case 'current_quarter': {
      const quarterStartMonth = Math.floor(currentMonth / 3) * 3;
      return {
        startDate: new Date(currentYear, quarterStartMonth, 1),
        endDate: new Date(currentYear, quarterStartMonth + 3, 0)
      };
    }
      
    case 'current_year':
      return {
        startDate: new Date(currentYear, 0, 1),
        endDate: new Date(currentYear, 11, 31)
      };
      
    case 'ytd':
      return {
        startDate: new Date(currentYear, 0, 1),
        endDate: today
      };
      
    default:
      return {
        startDate: today,
        endDate: today
      };
  }
}
