export interface Customer {
  id: string;
  name: string;
  economicCode?: string;
  nationalId?: string;
  phone?: string;
  address?: string;
  companyId: string;
  createdAt?: Date;
}

export interface Supplier {
  id: string;
  name: string;
  economicCode?: string;
  nationalId?: string;
  phone?: string;
  address?: string;
  companyId: string;
  createdAt?: Date;
}

export interface Invoice {
  id: string;
  number: string;
  date: Date;
  customerId: string;
  totalAmount: number;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  dueDate?: Date;
  companyId: string;
  createdAt?: Date;
}

export interface InvoiceItem {
  id: string;
  invoiceId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface PurchaseOrder {
  id: string;
  number: string;
  date: Date;
  supplierId: string;
  totalAmount: number;
  status: 'pending' | 'approved' | 'received' | 'cancelled';
  companyId: string;
  createdAt?: Date;
}
