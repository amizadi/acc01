import { Request, Response } from 'express';
import { EmployeeService } from '@/services/employee-service';

export default async function handler(req: Request, res: Response) {
  try {
    // GET - دریافت لیست کارمندان
    if (req.method === 'GET') {
      const { companyId } = req.query;
      
      if (!companyId || typeof companyId !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'شناسه شرکت الزامی است'
        });
      }

      const employees = await EmployeeService.getEmployees(companyId);
      
      return res.status(200).json({
        success: true,
        data: employees
      });
    }

    // POST - ایجاد کارمند جدید
    if (req.method === 'POST') {
      const employeeData = req.body;
      
      if (!employeeData.companyId) {
        return res.status(400).json({
          success: false,
          error: 'شناسه شرکت الزامی است'
        });
      }

      const newEmployee = await EmployeeService.createEmployee(employeeData);
      
      return res.status(201).json({
        success: true,
        data: newEmployee
      });
    }

    // PUT - به‌روزرسانی کارمند
    if (req.method === 'PUT') {
      const { id, ...updateData } = req.body;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'شناسه کارمند الزامی است'
        });
      }

      const updatedEmployee = await EmployeeService.updateEmployee(id, updateData);
      
      return res.status(200).json({
        success: true,
        data: updatedEmployee
      });
    }

    // DELETE - حذف کارمند
    if (req.method === 'DELETE') {
      const { id } = req.query;
      
      if (!id || typeof id !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'شناسه کارمند الزامی است'
        });
      }

      await EmployeeService.deleteEmployee(id);
      
      return res.status(200).json({
        success: true,
        message: 'کارمند با موفقیت حذف شد'
      });
    }

    // روش غیرمجاز
    return res.status(405).json({
      success: false,
      error: 'متد غیرمجاز'
    });

  } catch (error) {
    console.error('خطا در مدیریت درخواست کارمندان:', error);
    return res.status(500).json({
      success: false,
      error: 'خطای سرور داخلی'
    });
  }
}