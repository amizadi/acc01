export interface Product {
  id: string;
  code: string;
  name: string;
  category?: string;
  unit: string;
  purchasePrice?: number;
  salePrice?: number;
  minStock: number;
  companyId: string;
  createdAt?: Date;
}

export interface Warehouse {
  id: string;
  name: string;
  address?: string;
  managerId?: string;
  companyId: string;
  createdAt?: Date;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  warehouseId: string;
  type: 'in' | 'out' | 'transfer';
  quantity: number;
  unitPrice?: number;
  date: Date;
  reference?: string;
  createdAt?: Date;
}

export interface StockLevel {
  productId: string;
  warehouseId: string;
  quantity: number;
  averageCost: number;
  totalValue: number;
  lastMovementDate?: Date;
}
