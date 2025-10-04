// src/components/payroll/fiscal-year-modal.tsx
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FiscalYearService } from "@/services/fiscal-year-service";
import { FiscalYear } from "@/types/payroll";
import { useState, useEffect } from "react";

interface FiscalYearModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  year?: FiscalYear | null;
}

export function FiscalYearModal({ isOpen, onClose, onSave, year }: FiscalYearModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    monthCount: 12,
    isActive: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (year) {
      setFormData({
        name: year.name,
        startDate: year.startDate,
        endDate: year.endDate,
        monthCount: year.monthCount,
        isActive: year.isActive
      });
    } else {
      setFormData({
        name: '',
        startDate: '',
        endDate: '',
        monthCount: 12,
        isActive: false
      });
    }
  }, [year, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const companyId = "1"; // TODO: از context بگیرید
      
      if (year) {
        await FiscalYearService.updateFiscalYear(year.id, {
          ...formData,
          companyId
        });
      } else {
        await FiscalYearService.createFiscalYear({
          ...formData,
          companyId
        });
      }

      onSave();
      onClose();
    } catch (error) {
      console.error('خطا در ذخیره سال مالی:', error);
      alert('خطا در ذخیره اطلاعات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={year ? 'ویرایش سال مالی' : 'تعریف سال مالی جدید'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">نام سال مالی</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="مثال: ۱۴۰۳"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="startDate">از تاریخ</Label>
            <Input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
              required
            />
          </div>
          <div>
            <Label htmlFor="endDate">تا تاریخ</Label>
            <Input
              id="endDate"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="monthCount">تعداد ماه</Label>
          <Input
            id="monthCount"
            type="number"
            min="1"
            max="12"
            value={formData.monthCount}
            onChange={(e) => setFormData(prev => ({ ...prev, monthCount: parseInt(e.target.value) }))}
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isActive"
            checked={formData.isActive}
            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
            className="rounded"
          />
          <Label htmlFor="isActive">سال مالی فعال</Label>
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'در حال ذخیره...' : year ? 'ویرایش' : 'ذخیره'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}