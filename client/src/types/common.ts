export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  permissions: string[];
}

export interface Company {
  id: string;
  name: string;
  economicCode?: string;
  nationalId?: string;
  address?: string;
  phone?: string;
  logo?: string;
}

export interface FiscalYear {
  id: string;
  companyId: string;
  year: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
