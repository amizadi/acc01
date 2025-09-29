import { z } from "zod";

export const employeeSchema = z.object({
  code: z.string().min(1, "کد پرسنلی الزامی است"),
  firstName: z.string().min(1, "نام الزامی است"),
  lastName: z.string().min(1, "نام خانوادگی الزامی است"),
  nationalId: z.string().length(10, "کد ملی باید ۱۰ رقم باشد").optional(),
  bankAccount: z.string().optional(),
  baseSalary: z.number().min(0).optional(),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const payrollItemSchema = z.object({
  name: z.string().min(1, "نام آیتم الزامی است"),
  type: z.enum(["addition", "deduction"], {
    errorMap: () => ({ message: "نوع آیتم نامعتبر است" })
  }),
  calculationType: z.enum(["fixed", "percentage", "hours"], {
    errorMap: () => ({ message: "نوع محاسبه نامعتبر است" })
  }),
  isActive: z.boolean().default(true),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const payrollSlipSchema = z.object({
  employeeId: z.string().min(1, "شناسه کارمند الزامی است"),
  period: z.string().min(1, "دوره الزامی است"),
  baseSalary: z.number().min(0, "حقوق پایه نمی‌تواند منفی باشد"),
  additions: z.number().min(0).default(0),
  deductions: z.number().min(0).default(0),
  netSalary: z.number().min(0, "حقوق خالص نمی‌تواند منفی باشد")
});

export const salaryCalculationSchema = z.object({
  employeeId: z.string().min(1, "شناسه کارمند الزامی است"),
  period: z.string().min(1, "دوره الزامی است"),
  workingDays: z.number().int().min(0).max(31),
  overtimeHours: z.number().min(0).default(0),
  items: z.array(z.object({
    itemId: z.string(),
    amount: z.number()
  }))
});

export type EmployeeInput = z.infer<typeof employeeSchema>;
export type PayrollItemInput = z.infer<typeof payrollItemSchema>;
export type PayrollSlipInput = z.infer<typeof payrollSlipSchema>;
export type SalaryCalculationInput = z.infer<typeof salaryCalculationSchema>;
