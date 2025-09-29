export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  role: string;
  permissions?: string[];
  createdAt?: Date;
}

export interface Company {
  id: string;
  name: string;
  economicCode?: string;
  nationalId?: string;
  address?: string;
  phone?: string;
  logo?: string;
  createdAt?: Date;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}
