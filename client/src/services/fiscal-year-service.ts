// src/services/fiscal-year-service.ts
import { query } from '@/lib/database';
import { FiscalYear, FiscalCalendar, Holiday, PersianMonth } from '@/types/payroll';
import { apiCall } from '@/lib/database';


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
    const result = await query(
      `UPDATE fiscal_years 
       SET name = $1, start_date = $2, end_date = $3, month_count = $4, is_active = $5, updated_at = NOW()
       WHERE id = $6 RETURNING *`,
      [updates.name, updates.startDate, updates.endDate, updates.monthCount, updates.isActive, id]
    );
    return result.rows[0];
  }

  // حذف سال مالی
  static async deleteFiscalYear(id: string) {
    return apiCall(`/payroll/fiscal-years/${id}`, {
      method: 'DELETE'
    });
  }
  
  // ایجاد تقویم سال مالی
  static async createFiscalCalendar(fiscalYearId: string, calendars: Omit<FiscalCalendar, 'id' | 'createdAt'>[]) {
    for (const calendar of calendars) {
      await query(
        `INSERT INTO fiscal_calendars 
         (fiscal_year_id, month_number, month_name, total_days, work_days, holidays, daily_work_hours, daily_work_minutes, total_work_minutes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          fiscalYearId,
          calendar.monthNumber,
          calendar.monthName,
          calendar.totalDays,
          calendar.workDays,
          JSON.stringify(calendar.holidays),
          calendar.dailyWorkHours,
          calendar.dailyWorkMinutes,
          calendar.totalWorkMinutes
        ]
      );
    }
  }

  // دریافت تقویم سال مالی
  static async getFiscalCalendar(fiscalYearId: string) {
    const result = await query(
      'SELECT * FROM fiscal_calendars WHERE fiscal_year_id = $1 ORDER BY month_number',
      [fiscalYearId]
    );
    return result.rows.map(row => ({
      ...row,
      holidays: JSON.parse(row.holidays)
    }));
  }

  // دریافت ماه‌های شمسی
  static getPersianMonths(): PersianMonth[] {
    return PERSIAN_MONTHS;
  }
}