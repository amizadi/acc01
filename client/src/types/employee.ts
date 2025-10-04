// src/types/employee.ts
export interface Employee {
  id: string
  code: string
  firstName: string
  lastName: string
  nationalId: string
  birthDate: string
  fatherName: string
  gender: 'male' | 'female'
  militaryStatus?: 'completed' | 'exempt' | 'not_applicable'
  militaryExemptionReason?: string
  birthPlace: string
  profileImage?: string
  
  // اطلاعات تماس
  mobile: string
  phone?: string
  email?: string
  address: string
  postalCode?: string
  
  // اطلاعات تحصیلی و شغلی
  educationLevel: string
  institution: string
  fieldOfStudy: string
  skills: string[]
  workExperience: number
  previousJobs: PreviousJob[]
  
  // اطلاعات مالی
  bankAccount: string
  bankName: string
  insuranceNumber: string
  
  // سایر اطلاعات
  maritalStatus: 'single' | 'married'
  childrenCount: number
  
  // مدارک
  documents: EmployeeDocument[]
  
  companyId: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface PreviousJob {
  company: string
  position: string
  startDate: string
  endDate: string
  leaveReason: string
}

export interface EmployeeDocument {
  id: string
  title: string
  fileUrl: string
  uploadedAt: string
}