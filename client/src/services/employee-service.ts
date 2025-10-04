// src/services/employee-service.ts
import { query } from '@/lib/database';
import { Employee, PreviousJob, EmployeeDocument } from '@/types/employee';
import { apiCall } from '@/lib/database';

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
    const employeeResult = await query('SELECT * FROM employees WHERE id = $1', [id]);
    
    if (employeeResult.rows.length === 0) {
      return null;
    }

    const employee = employeeResult.rows[0];
    
    // دریافت سوابق شغلی
    const jobsResult = await query(
      'SELECT * FROM employee_previous_jobs WHERE employee_id = $1 ORDER BY start_date DESC',
      [id]
    );

    // دریافت مدارک
    const documentsResult = await query(
      'SELECT * FROM employee_documents WHERE employee_id = $1 ORDER BY uploaded_at DESC',
      [id]
    );

    return {
      ...employee,
      previousJobs: jobsResult.rows,
      documents: documentsResult.rows
    };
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
    const result = await query(
      `INSERT INTO employee_previous_jobs (employee_id, company, position, start_date, end_date, leave_reason)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [job.employeeId, job.company, job.position, job.startDate, job.endDate, job.leaveReason]
    );
    return result.rows[0];
  }

  // اضافه کردن مدرک
  static async addDocument(document: Omit<EmployeeDocument, 'id' | 'uploadedAt'>) {
    const result = await query(
      'INSERT INTO employee_documents (employee_id, title, file_url) VALUES ($1, $2, $3) RETURNING *',
      [document.employeeId, document.title, document.fileUrl]
    );
    return result.rows[0];
  }
}