// src/pages/payroll/fiscal-years.tsx
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { FiscalYearModal } from "./fiscal-year-modal";
import { FiscalYearService } from "@/services/fiscal-year-service";
import { FiscalYear } from "@/types/payroll";
import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Calendar } from "lucide-react";

export default function FiscalYearsPage() {
  const [fiscalYears, setFiscalYears] = useState<FiscalYear[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<FiscalYear | null>(null);

  useEffect(() => {
    loadFiscalYears();
  }, []);

  const loadFiscalYears = async () => {
    try {
      setLoading(true);
      // TODO: companyId رو از context بگیرید
      const companyId = "1";
      const years = await FiscalYearService.getFiscalYears(companyId);
      setFiscalYears(years);
    } catch (error) {
      console.error('خطا در بارگذاری سال‌های مالی:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'name',
      title: 'نام سال مالی',
      render: (value: string) => <span className="font-medium">{value}</span>
    },
    {
      key: 'startDate',
      title: 'از تاریخ',
      render: (value: string) => new Date(value).toLocaleDateString('fa-IR')
    },
    {
      key: 'endDate',
      title: 'تا تاریخ',
      render: (value: string) => new Date(value).toLocaleDateString('fa-IR')
    },
    {
      key: 'monthCount',
      title: 'تعداد ماه',
      render: (value: number) => <span className="text-center">{value}</span>
    },
    {
      key: 'isActive',
      title: 'وضعیت',
      render: (value: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {value ? 'فعال' : 'غیرفعال'}
        </span>
      )
    }
  ];

  const handleEdit = (year: FiscalYear) => {
    setSelectedYear(year);
    setIsModalOpen(true);
  };

  const handleDelete = async (year: FiscalYear) => {
    if (confirm(`آیا از حذف سال مالی "${year.name}" مطمئن هستید؟`)) {
      try {
        await FiscalYearService.deleteFiscalYear(year.id);
        await loadFiscalYears();
      } catch (error) {
        console.error('خطا در حذف سال مالی:', error);
      }
    }
  };

  const handleCreateCalendar = (year: FiscalYear) => {
    setSelectedYear(year);
    setIsCalendarModalOpen(true);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">تعریف سال مالی</h1>
            <p className="text-muted-foreground">مدیریت سال‌های مالی و تقویم کاری</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 ml-2" />
            سال مالی جدید
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>لیست سال‌های مالی</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={fiscalYears}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </CardContent>
        </Card>

        {/* مودال تعریف سال مالی */}
        <FiscalYearModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedYear(null);
          }}
          onSave={loadFiscalYears}
          year={selectedYear}
        />

        {/* مودال تعریف تقویم */}
        <CalendarModal
          isOpen={isCalendarModalOpen}
          onClose={() => {
            setIsCalendarModalOpen(false);
            setSelectedYear(null);
          }}
          fiscalYear={selectedYear}
        />
      </div>
    </MainLayout>
  );
}