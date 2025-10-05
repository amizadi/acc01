// src/services/fiscal-year-service.ts
import { FiscalYear, FiscalCalendar, Holiday, PersianMonth } from '@/types/payroll';

async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`خطا: ${response.status}`);
  }

  return await response.json();
}


const PERSIAN_MONTHS: PersianMonth[] = [
  { number: 1, name: 'فروردین', days: 31 },
  { number: 2, name: 'اردیبهشت', days: 31 },
  { number: 3, name: 'خرداد', days: 31 },
  { number: 4, name: 'تیر', days: 31 },
  { number: 5, name: 'مرداد', days: 31 },
  { number: 6, name: 'شهریور', days: 31 },
  { number: 7, name: 'مهر', days: 30 },
  { number: 8, name: 'آبان', days: 30 },
  { number: 9, name: 'آذر', days: 30 },
  { number: 10, name: 'دی', days: 30 },
  { number: 11, name: 'بهمن', days: 30 },
  { number: 12, name: 'اسفند', days: 29 }
];

export class FiscalYearService {
  // ایجاد سال مالی جدید
  static async createFiscalYear(fiscalYear: Omit<FiscalYear, 'id' | 'createdAt' | 'updatedAt'>) {
    return apiCall<FiscalYear>('/payroll/fiscal-years', {
      method: 'POST',
      body: JSON.stringify(fiscalYear)
    });
  }

  // دریافت لیست سال‌های مالی
  static async getFiscalYears(companyId: string) {
    return apiCall<FiscalYear[]>(`/payroll/fiscal-years?companyId=${companyId}`);
  }

  // به‌روزرسانی سال مالی
  static async updateFiscalYear(id: string, updates: Partial<FiscalYear>) {
    return apiCall<FiscalYear>(`/payroll/fiscal-years/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  // حذف سال مالی
  static async deleteFiscalYear(id: string) {
    return apiCall(`/payroll/fiscal-years/${id}`, {
      method: 'DELETE'
    });
  }
  
  // ایجاد تقویم سال مالی
  static async createFiscalCalendar(fiscalYearId: string, calendars: Omit<FiscalCalendar, 'id' | 'createdAt'>[]) {
    return apiCall<void>(`/payroll/fiscal-years/${fiscalYearId}/calendar`, {
      method: 'POST',
      body: JSON.stringify({ calendars })
    });
  }

  // دریافت تقویم سال مالی
  static async getFiscalCalendar(fiscalYearId: string) {
    return apiCall<FiscalCalendar[]>(`/payroll/fiscal-years/${fiscalYearId}/calendar`);
  }

  // دریافت ماه‌های شمسی
  static getPersianMonths(): PersianMonth[] {
    return PERSIAN_MONTHS;
  }
}