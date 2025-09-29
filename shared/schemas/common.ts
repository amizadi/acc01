import { z } from "zod";

export const userSchema = z.object({
  username: z.string().min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد"),
  email: z.string().email("آدرس ایمیل نامعتبر است"),
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
  role: z.string().min(1, "نقش کاربری الزامی است"),
  permissions: z.array(z.string()).optional()
});

export const companySchema = z.object({
  name: z.string().min(1, "نام شرکت الزامی است"),
  economicCode: z.string().optional(),
  nationalId: z.string().length(11, "شناسه ملی باید ۱۱ رقم باشد").optional(),
  address: z.string().optional(),
  phone: z.string().regex(/^0\d{10}$/, "شماره تلفن نامعتبر است").optional(),
  logo: z.string().optional()
});

export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc")
});

export const dateRangeSchema = z.object({
  startDate: z.string().min(1, "تاریخ شروع الزامی است"),
  endDate: z.string().min(1, "تاریخ پایان الزامی است")
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return start <= end;
}, {
  message: "تاریخ پایان باید بعد از تاریخ شروع باشد"
});

export const fileUploadSchema = z.object({
  fileName: z.string().min(1, "نام فایل الزامی است"),
  fileType: z.string().min(1, "نوع فایل الزامی است"),
  fileSize: z.number().max(5 * 1024 * 1024, "حجم فایل نباید بیشتر از ۵ مگابایت باشد")
});

export type UserInput = z.infer<typeof userSchema>;
export type CompanyInput = z.infer<typeof companySchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type DateRangeInput = z.infer<typeof dateRangeSchema>;
export type FileUploadInput = z.infer<typeof fileUploadSchema>;
