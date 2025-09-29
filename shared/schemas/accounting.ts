import { z } from "zod";

export const accountSchema = z.object({
  code: z.string().min(1, "کد حساب الزامی است"),
  name: z.string().min(1, "نام حساب الزامی است"),
  parentId: z.string().optional(),
  accountTypeId: z.string().min(1, "نوع حساب الزامی است"),
  level: z.number().int().min(1),
  isActive: z.boolean().default(true),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const transactionSchema = z.object({
  voucherNumber: z.string().min(1, "شماره سند الزامی است"),
  date: z.string().min(1, "تاریخ الزامی است"),
  description: z.string().optional(),
  fiscalYearId: z.string().optional(),
  createdBy: z.string().optional()
});

export const transactionItemSchema = z.object({
  transactionId: z.string().min(1, "شناسه تراکنش الزامی است"),
  accountId: z.string().min(1, "شناسه حساب الزامی است"),
  debit: z.number().min(0).default(0),
  credit: z.number().min(0).default(0),
  description: z.string().optional()
}).refine((data) => {
  return (data.debit > 0 && data.credit === 0) || (data.credit > 0 && data.debit === 0);
}, {
  message: "هر آیتم باید یا بدهکار یا بستانکار باشد، نه هر دو"
});

export const fiscalYearSchema = z.object({
  companyId: z.string().min(1, "شناسه شرکت الزامی است"),
  year: z.number().int().min(1300).max(1500),
  startDate: z.string().min(1, "تاریخ شروع الزامی است"),
  endDate: z.string().min(1, "تاریخ پایان الزامی است"),
  isActive: z.boolean().default(false)
});

export const journalEntrySchema = z.object({
  voucherNumber: z.string().min(1, "شماره سند الزامی است"),
  date: z.string().min(1, "تاریخ الزامی است"),
  description: z.string().optional(),
  items: z.array(transactionItemSchema).min(2, "حداقل دو آیتم برای هر سند الزامی است")
}).refine((data) => {
  const totalDebits = data.items.reduce((sum, item) => sum + item.debit, 0);
  const totalCredits = data.items.reduce((sum, item) => sum + item.credit, 0);
  return Math.abs(totalDebits - totalCredits) < 0.01;
}, {
  message: "مجموع بدهکار و بستانکار باید برابر باشد"
});

export type AccountInput = z.infer<typeof accountSchema>;
export type TransactionInput = z.infer<typeof transactionSchema>;
export type TransactionItemInput = z.infer<typeof transactionItemSchema>;
export type FiscalYearInput = z.infer<typeof fiscalYearSchema>;
export type JournalEntryInput = z.infer<typeof journalEntrySchema>;
