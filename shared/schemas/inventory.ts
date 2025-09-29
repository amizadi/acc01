import { z } from "zod";

export const productSchema = z.object({
  code: z.string().min(1, "کد کالا الزامی است"),
  name: z.string().min(1, "نام کالا الزامی است"),
  category: z.string().optional(),
  unit: z.string().min(1, "واحد کالا الزامی است"),
  purchasePrice: z.number().min(0).optional(),
  salePrice: z.number().min(0).optional(),
  minStock: z.number().min(0).default(0),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const warehouseSchema = z.object({
  name: z.string().min(1, "نام انبار الزامی است"),
  address: z.string().optional(),
  managerId: z.string().optional(),
  companyId: z.string().min(1, "شناسه شرکت الزامی است")
});

export const inventoryMovementSchema = z.object({
  productId: z.string().min(1, "شناسه کالا الزامی است"),
  warehouseId: z.string().min(1, "شناسه انبار الزامی است"),
  type: z.enum(["in", "out", "transfer"], {
    errorMap: () => ({ message: "نوع حرکت نامعتبر است" })
  }),
  quantity: z.number().positive("تعداد باید مثبت باشد"),
  unitPrice: z.number().min(0).optional(),
  date: z.string().min(1, "تاریخ الزامی است"),
  reference: z.string().optional()
});

export const stockAdjustmentSchema = z.object({
  productId: z.string().min(1, "شناسه کالا الزامی است"),
  warehouseId: z.string().min(1, "شناسه انبار الزامی است"),
  physicalCount: z.number().min(0, "شمارش فیزیکی نمی‌تواند منفی باشد"),
  systemCount: z.number().min(0, "شمارش سیستمی نمی‌تواند منفی باشد"),
  adjustmentReason: z.string().min(1, "دلیل تعدیل الزامی است")
});

export type ProductInput = z.infer<typeof productSchema>;
export type WarehouseInput = z.infer<typeof warehouseSchema>;
export type InventoryMovementInput = z.infer<typeof inventoryMovementSchema>;
export type StockAdjustmentInput = z.infer<typeof stockAdjustmentSchema>;
