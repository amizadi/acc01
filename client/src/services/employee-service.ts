// src/services/employee-service.ts
import { Employee, PreviousJob, EmployeeDocument } from '@/types/employee';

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

export class EmployeeService {
  // ایجاد پرسنل جدید
  static async createEmployee(employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>) {
    return apiCall<Employee>('/payroll/employees', {
      method: 'POST',
      body: JSON.stringify(employee)
    });
  }


  // دریافت لیست پرسنل
  static async getEmployees(companyId: string, filters?: { isActive?: boolean }) {
    const params = new URLSearchParams({ companyId });
    if (filters?.isActive !== undefined) {
      params.append('isActive', filters.isActive.toString());
    }
    
    return apiCall<Employee[]>(`/payroll/employees?${params}`);
  }

  // دریافت اطلاعات کامل یک پرسنل
  static async getEmployeeById(id: string) {
    return apiCall<Employee>(`/payroll/employees/${id}`);
  }

   // به‌روزرسانی پرسنل
  static async updateEmployee(id: string, updates: Partial<Employee>) {
    return apiCall<Employee>(`/payroll/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  // غیرفعال کردن پرسنل
  static async deactivateEmployee(id: string) {
    return apiCall<Employee>(`/payroll/employees/${id}/deactivate`, {
      method: 'POST'
    });
  }

  // حذف پرسنل
  static async deleteEmployee(id: string) {
    return apiCall(`/payroll/employees/${id}`, {
      method: 'DELETE'
    });
  }

  // اضافه کردن سابقه شغلی
  static async addPreviousJob(job: Omit<PreviousJob, 'id' | 'createdAt'>) {
    return apiCall<PreviousJob>('/payroll/employees/previous-jobs', {
      method: 'POST',
      body: JSON.stringify(job)
    });
  }

  // اضافه کردن مدرک
  static async addDocument(document: Omit<EmployeeDocument, 'id' | 'uploadedAt'>) {
    return apiCall<EmployeeDocument>('/payroll/employees/documents', {
      method: 'POST',
      body: JSON.stringify(document)
    });
  }
}