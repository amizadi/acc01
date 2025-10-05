// src/pages/payroll/employees.tsx
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { EmployeeModal } from "./employee-modal";
import { EmployeeService } from "@/services/employee-service";
import { Employee } from "@/types/employee";
import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, UserX, Eye } from "lucide-react";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const companyId = "1"; // TODO: از context بگیرید
      const employeesData = await EmployeeService.getEmployees(companyId);
      setEmployees(employeesData);
    } catch (error) {
      console.error('خطا در بارگذاری پرسنل:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'code',
      title: 'کد پرسنلی',
      render: (value: string) => <span className="font-mono">{value}</span>
    },
    {
      key: 'firstName',
      title: 'نام',
      render: (value: string, record: Employee) => (
        <div>
          <div className="font-medium">{value} {record.lastName}</div>
          <div className="text-xs text-muted-foreground">{record.nationalId}</div>
        </div>
      )
    },
    {
      key: 'mobile',
      title: 'تلفن همراه'
    },
    {
      key: 'insuranceNumber',
      title: 'شماره بیمه'
    },
    {
      key: 'isActive',
      title: 'وضعیت',
      render: (value: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'فعال' : 'غیرفعال'}
        </span>
      )
    }
  ];

  const handleView = async (employee: Employee) => {
    try {
      const fullEmployee = await EmployeeService.getEmployeeById(employee.id);
      setSelectedEmployee(fullEmployee);
      setIsDetailModalOpen(true);
    } catch (error) {
      console.error('خطا در دریافت اطلاعات پرسنل:', error);
    }
  };

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDeactivate = async (employee: Employee) => {
    if (confirm(`آیا از غیرفعال کردن پرسنل "${employee.firstName} ${employee.lastName}" مطمئن هستید؟`)) {
      try {
        await EmployeeService.deactivateEmployee(employee.id);
        await loadEmployees();
      } catch (error) {
        console.error('خطا در غیرفعال کردن پرسنل:', error);
      }
    }
  };

  const handleDelete = async (employee: Employee) => {
    if (confirm(`آیا از حذف پرسنل "${employee.firstName} ${employee.lastName}" مطمئن هستید؟`)) {
      try {
        await EmployeeService.deleteEmployee(employee.id);
        await loadEmployees();
      } catch (error) {
        console.error('خطا در حذف پرسنل:', error);
      }
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">اطلاعات پرسنل</h1>
            <p className="text-muted-foreground">مدیریت اطلاعات هویتی و شغلی پرسنل</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 ml-2" />
            پرسنل جدید
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>لیست پرسنل</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={employees}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDeactivate={handleDeactivate}
            />
          </CardContent>
        </Card>

        {/* مودال ایجاد/ویرایش پرسنل */}
        <EmployeeModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedEmployee(null);
          }}
          onSave={loadEmployees}
          employee={selectedEmployee}
        />

        {/* مودال مشاهده جزئیات */}
        <Modal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedEmployee(null);
          }}
          title="جزئیات پرسنل"
        >
          {selectedEmployee && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">نام و نام خانوادگی</p>
                  <p className="font-medium">{selectedEmployee.firstName} {selectedEmployee.lastName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">کد ملی</p>
                  <p className="font-medium">{selectedEmployee.nationalId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">تلفن همراه</p>
                  <p className="font-medium">{selectedEmployee.mobile}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">شماره بیمه</p>
                  <p className="font-medium">{selectedEmployee.insuranceNumber}</p>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </MainLayout>
  );
}