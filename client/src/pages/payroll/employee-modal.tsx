// src/components/payroll/employee-modal.tsx
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmployeeService } from "@/services/employee-service";
import { Employee } from "@/types/employee";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  employee?: Employee | null;
}

export function EmployeeModal({ isOpen, onClose, onSave, employee }: EmployeeModalProps) {
  const [formData, setFormData] = useState({
    // اطلاعات شناسایی و هویتی
    code: '',
    firstName: '',
    lastName: '',
    nationalId: '',
    birthDate: '',
    fatherName: '',
    gender: 'male' as 'male' | 'female',
    militaryStatus: '' as 'completed' | 'exempt' | 'not_applicable' | '',
    militaryExemptionReason: '',
    birthPlace: '',
    profileImage: '',

    // اطلاعات تماس
    mobile: '',
    phone: '',
    email: '',
    address: '',
    postalCode: '',

    // اطلاعات تحصیلی و شغلی
    educationLevel: '',
    institution: '',
    fieldOfStudy: '',
    skills: [] as string[],
    workExperience: 0,

    // اطلاعات مالی
    bankAccount: '',
    bankName: '',
    insuranceNumber: '',

    // سایر اطلاعات
    maritalStatus: 'single' as 'single' | 'married',
    childrenCount: 0,

    isActive: true
  });

  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setFormData({
        code: employee.code,
        firstName: employee.firstName,
        lastName: employee.lastName,
        nationalId: employee.nationalId,
        birthDate: employee.birthDate,
        fatherName: employee.fatherName,
        gender: employee.gender,
        militaryStatus: employee.militaryStatus || '',
        militaryExemptionReason: employee.militaryExemptionReason || '',
        birthPlace: employee.birthPlace || '',
        profileImage: employee.profileImage || '',
        mobile: employee.mobile,
        phone: employee.phone || '',
        email: employee.email || '',
        address: employee.address,
        postalCode: employee.postalCode || '',
        educationLevel: employee.educationLevel || '',
        institution: employee.institution || '',
        fieldOfStudy: employee.fieldOfStudy || '',
        skills: employee.skills || [],
        workExperience: employee.workExperience || 0,
        bankAccount: employee.bankAccount || '',
        bankName: employee.bankName || '',
        insuranceNumber: employee.insuranceNumber || '',
        maritalStatus: employee.maritalStatus,
        childrenCount: employee.childrenCount || 0,
        isActive: employee.isActive
      });
    } else {
      setFormData({
        code: '',
        firstName: '',
        lastName: '',
        nationalId: '',
        birthDate: '',
        fatherName: '',
        gender: 'male',
        militaryStatus: '',
        militaryExemptionReason: '',
        birthPlace: '',
        profileImage: '',
        mobile: '',
        phone: '',
        email: '',
        address: '',
        postalCode: '',
        educationLevel: '',
        institution: '',
        fieldOfStudy: '',
        skills: [],
        workExperience: 0,
        bankAccount: '',
        bankName: '',
        insuranceNumber: '',
        maritalStatus: 'single',
        childrenCount: 0,
        isActive: true
      });
    }
  }, [employee, isOpen]);

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const companyId = "1"; // TODO: از context بگیرید
      
      if (employee) {
        await EmployeeService.updateEmployee(employee.id, {
          ...formData,
          companyId
        });
      } else {
        await EmployeeService.createEmployee({
          ...formData,
          companyId
        });
      }

      onSave();
      onClose();
    } catch (error) {
      console.error('خطا در ذخیره پرسنل:', error);
      alert('خطا در ذخیره اطلاعات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={employee ? 'ویرایش پرسنل' : 'ایجاد پرسنل جدید'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 max-h-[80vh] overflow-y-auto">
        {/* بخش ۱: اطلاعات شناسایی و هویتی */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">اطلاعات شناسایی و هویتی</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="code">کد پرسنلی</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="nationalId">کد ملی</Label>
              <Input
                id="nationalId"
                value={formData.nationalId}
                onChange={(e) => setFormData(prev => ({ ...prev, nationalId: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="firstName">نام</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">نام خانوادگی</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="birthDate">تاریخ تولد</Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData(prev => ({ ...prev, birthDate: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="fatherName">نام پدر</Label>
              <Input
                id="fatherName"
                value={formData.fatherName}
                onChange={(e) => setFormData(prev => ({ ...prev, fatherName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="gender">جنسیت</Label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as 'male' | 'female' }))}
                className="w-full p-2 border rounded-md"
                required
              >
                <option value="male">مرد</option>
                <option value="female">زن</option>
              </select>
            </div>
            <div>
              <Label htmlFor="birthPlace">محل تولد</Label>
              <Input
                id="birthPlace"
                value={formData.birthPlace}
                onChange={(e) => setFormData(prev => ({ ...prev, birthPlace: e.target.value }))}
              />
            </div>
          </div>

          {/* وضعیت سربازی */}
          {formData.gender === 'male' && (
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="militaryStatus">وضعیت سربازی</Label>
                <select
                  id="militaryStatus"
                  value={formData.militaryStatus}
                  onChange={(e) => setFormData(prev => ({ ...prev, militaryStatus: e.target.value as any }))}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">انتخاب کنید</option>
                  <option value="completed">رفته</option>
                  <option value="exempt">معاف</option>
                </select>
              </div>
              {formData.militaryStatus === 'exempt' && (
                <div>
                  <Label htmlFor="militaryExemptionReason">دلیل معافیت</Label>
                  <Input
                    id="militaryExemptionReason"
                    value={formData.militaryExemptionReason}
                    onChange={(e) => setFormData(prev => ({ ...prev, militaryExemptionReason: e.target.value }))}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* بخش ۲: اطلاعات تماس و سکونت */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">اطلاعات تماس و سکونت</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="mobile">شماره تلفن همراه</Label>
              <Input
                id="mobile"
                value={formData.mobile}
                onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">تلفن منزل</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="email">آدرس ایمیل</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="address">نشانی محل سکونت</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="postalCode">کد پستی</Label>
              <Input
                id="postalCode"
                value={formData.postalCode}
                onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* بخش ۳: اطلاعات تحصیلی و شغلی */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">اطلاعات تحصیلی و شغلی</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="educationLevel">آخرین مدرک تحصیلی</Label>
              <Input
                id="educationLevel"
                value={formData.educationLevel}
                onChange={(e) => setFormData(prev => ({ ...prev, educationLevel: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="institution">نام مؤسسه آموزشی</Label>
              <Input
                id="institution"
                value={formData.institution}
                onChange={(e) => setFormData(prev => ({ ...prev, institution: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="fieldOfStudy">رشته تحصیلی</Label>
              <Input
                id="fieldOfStudy"
                value={formData.fieldOfStudy}
                onChange={(e) => setFormData(prev => ({ ...prev, fieldOfStudy: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="workExperience">سابقه کاری (سال)</Label>
              <Input
                id="workExperience"
                type="number"
                value={formData.workExperience}
                onChange={(e) => setFormData(prev => ({ ...prev, workExperience: parseInt(e.target.value) }))}
              />
            </div>
          </div>

          {/* مهارت‌ها */}
          <div className="mt-4">
            <Label>مهارت‌ها</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="مهارت جدید"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <Button type="button" onClick={addSkill}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm flex items-center gap-1">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="text-red-500">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* بخش ۴: اطلاعات مالی و بانکی */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">اطلاعات مالی و بانکی</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bankAccount">شماره حساب بانکی</Label>
              <Input
                id="bankAccount"
                value={formData.bankAccount}
                onChange={(e) => setFormData(prev => ({ ...prev, bankAccount: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="bankName">نام بانک</Label>
              <Input
                id="bankName"
                value={formData.bankName}
                onChange={(e) => setFormData(prev => ({ ...prev, bankName: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="insuranceNumber">شماره بیمه تأمین اجتماعی</Label>
              <Input
                id="insuranceNumber"
                value={formData.insuranceNumber}
                onChange={(e) => setFormData(prev => ({ ...prev, insuranceNumber: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* بخش ۵: سایر اطلاعات */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">سایر اطلاعات</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="maritalStatus">وضعیت تاهل</Label>
              <select
                id="maritalStatus"
                value={formData.maritalStatus}
                onChange={(e) => setFormData(prev => ({ ...prev, maritalStatus: e.target.value as 'single' | 'married' }))}
                className="w-full p-2 border rounded-md"
              >
                <option value="single">مجرد</option>
                <option value="married">متأهل</option>
              </select>
            </div>
            {formData.maritalStatus === 'married' && (
              <div>
                <Label htmlFor="childrenCount">تعداد فرزندان</Label>
                <Input
                  id="childrenCount"
                  type="number"
                  value={formData.childrenCount}
                  onChange={(e) => setFormData(prev => ({ ...prev, childrenCount: parseInt(e.target.value) }))}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'در حال ذخیره...' : employee ? 'ویرایش' : 'ذخیره'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}