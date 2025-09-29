export interface Employee {
  id: string;
  code: string;
  firstName: string;
  lastName: string;
  nationalId?: string;
  bankAccount?: string;
  baseSalary?: number;
  companyId: string;
  createdAt?: Date;
}

export interface PayrollItem {
  id: string;
  name: string;
  type: 'addition' | 'deduction';
  calculationType: 'fixed' | 'percentage' | 'hours';
  isActive: boolean;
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
  createdAt?: Date;
}
