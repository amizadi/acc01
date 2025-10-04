export interface Employee {
  id: string;
  code: string;
  firstName: string;
  lastName: string;
  nationalId?: string;
  bankAccount?: string;
  baseSalary?: number;
  position?: string;
  department?: string;
  hireDate?: string;
  companyId: string;
  isActive: boolean;
  createdAt?: string;
}

export interface PayrollItem {
  id: string;
  name: string;
  type: 'addition' | 'deduction';
  calculationType: 'fixed' | 'percentage' | 'hours';
  defaultValue?: number;
  isActive: boolean;
  isTaxable: boolean;
  companyId: string;
}

export interface PayrollSlip {
  id: string;
  employeeId: string;
  period: string;
  baseSalary: number;
  additions: number;
  deductions: number;
  netSalary: number;
  tax: number;
  insurance: number;
  overtime?: number;
  bonus?: number;
  status: 'draft' | 'approved' | 'paid';
  createdAt?: string;
}

export interface PayrollCalculation {
  employeeId: string;
  period: string;
  workingDays: number;
  overtimeHours: number;
  items: PayrollCalculationItem[];
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
}

export interface PayrollCalculationItem {
  itemId: string;
  itemName: string;
  type: 'addition' | 'deduction';
  amount: number;
  isTaxable: boolean;
}

export interface TaxBracket {
  minAmount: number;
  maxAmount: number;
  rate: number;
  fixedAmount: number;
}

export interface FiscalYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  monthCount: number;
  isActive: boolean;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface FiscalCalendar {
  id: string;
  fiscalYearId: string;
  monthNumber: number;
  monthName: string;
  totalDays: number;
  workDays: number;
  holidays: Holiday[];
  dailyWorkHours: number;
  dailyWorkMinutes: number;
  totalWorkMinutes: number;
  createdAt: string;
}

export interface Holiday {
  date: string;
  description: string;
  isHoliday: boolean;
}

export interface PersianMonth {
  number: number;
  name: string;
  days: number;
}