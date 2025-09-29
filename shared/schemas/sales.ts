import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(1, "نام مشتری الزامی است"),
  economicCode: z.string().optional(),
  nationalId: z.string().length(10, "کد ملی باید ۱۰ رقم باشد").optional(),
  phone: z.string().regex(/^09\d{9}$/, "شماره تلفن نامعتبر است").optional(),
  address: z.string().optional(),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const supplierSchema = z.object({
  name: z.string().min(1, "نام تامین‌کننده الزامی است"),
  economicCode: z.string().optional(),
  nationalId: z.string().length(10, "کد ملی باید ۱۰ رقم باشد").optional(),
  phone: z.string().regex(/^09\d{9}$/, "شماره تلفن نامعتبر است").optional(),
  address: z.string().optional(),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const invoiceSchema = z.object({
  number: z.string().min(1, "شماره فاکتور الزامی است"),
  date: z.string().min(1, "تاریخ الزامی است"),
  customerId: z.string().min(1, "شناسه مشتری الزامی است"),
  totalAmount: z.number().positive("مبلغ کل باید مثبت باشد"),
  status: z.enum(["pending", "paid", "overdue", "cancelled"]).default("pending"),
  dueDate: z.string().optional(),
  companyId: z.string().min(1, "شناسه شرکت الزامی است"),
  items: z.array(z.object({
    productId: z.string().min(1, "شناسه کالا الزامی است"),
    quantity: z.number().positive("تعداد باید مثبت باشد"),
    unitPrice: z.number().positive("قیمت واحد باید مثبت باشد"),
    amount: z.number().positive("مبلغ باید مثبت باشد")
  })).min(1, "حداقل یک آیتم برای فاکتور الزامی است")
});

export const purchaseOrderSchema = z.object({
  number: z.string().min(1, "شماره سفارش الزامی است"),
  date: z.string().min(1, "تاریخ الزامی است"),
  supplierId: z.string().min(1, "شناسه تامین‌کننده الزامی است"),
  totalAmount: z.number().positive("مبلغ کل باید مثبت باشد"),
  status: z.enum(["pending", "approved", "received", "cancelled"]).default("pending"),
  companyId: z.string().min(1, "شناسه شرکت الزامی است"),
  items: z.array(z.object({
    productId: z.string().min(1, "شناسه کالا الزامی است"),
    quantity: z.number().positive("تعداد باید مثبت باشد"),
    unitPrice: z.number().positive("قیمت واحد باید مثبت باشد"),
    amount: z.number().positive("مبلغ باید مثبت باشد")
  })).min(1, "حداقل یک آیتم برای سفارش الزامی است")
});

export type CustomerInput = z.infer<typeof customerSchema>;
export type SupplierInput = z.infer<typeof supplierSchema>;
export type InvoiceInput = z.infer<typeof invoiceSchema>;
export type PurchaseOrderInput = z.infer<typeof purchaseOrderSchema>;
