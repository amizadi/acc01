import { Request, Response } from 'express';
import { FiscalYearService } from '@/services/fiscal-year-service';

export default async function handler(req: Request, res: Response) {
  try {
    // GET - دریافت لیست سال‌های مالی
    if (req.method === 'GET') {
      const { companyId } = req.query;
      
      if (!companyId || typeof companyId !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'شناسه شرکت الزامی است'
        });
      }

      const fiscalYears = await FiscalYearService.getFiscalYears(companyId);
      
      return res.status(200).json({
        success: true,
        data: fiscalYears
      });
    }

    // POST - ایجاد سال مالی جدید
    if (req.method === 'POST') {
      const fiscalYearData = req.body;
      
      if (!fiscalYearData.companyId) {
        return res.status(400).json({
          success: false,
          error: 'شناسه شرکت الزامی است'
        });
      }

      const newFiscalYear = await FiscalYearService.createFiscalYear(fiscalYearData);
      
      return res.status(201).json({
        success: true,
        data: newFiscalYear
      });
    }

    // PUT - به‌روزرسانی سال مالی
    if (req.method === 'PUT') {
      const { id, ...updateData } = req.body;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'شناسه سال مالی الزامی است'
        });
      }

      const updatedFiscalYear = await FiscalYearService.updateFiscalYear(id, updateData);
      
      return res.status(200).json({
        success: true,
        data: updatedFiscalYear
      });
    }

    // DELETE - حذف سال مالی
    if (req.method === 'DELETE') {
      const { id } = req.query;
      
      if (!id || typeof id !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'شناسه سال مالی الزامی است'
        });
      }

      await FiscalYearService.deleteFiscalYear(id);
      
      return res.status(200).json({
        success: true,
        message: 'سال مالی با موفقیت حذف شد'
      });
    }

    // روش غیرمجاز
    return res.status(405).json({
      success: false,
      error: 'متد غیرمجاز'
    });

  } catch (error) {
    console.error('خطا در مدیریت درخواست سال‌های مالی:', error);
    return res.status(500).json({
      success: false,
      error: 'خطای سرور داخلی'
    });
  }
}