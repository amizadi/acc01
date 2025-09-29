export interface Product {
  id: string;
  code: string;
  name: string;
  category?: string;
  unit: string;
  purchasePrice?: number;
  salePrice?: number;
  minStock: number;
  currentStock?: number;
  companyId: string;
  createdAt?: string;
}

export interface Warehouse {
  id: string;
  name: string;
  address?: string;
  managerId?: string;
  companyId: string;
  createdAt?: string;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  warehouseId: string;
  type: 'in' | 'out' | 'transfer';
  quantity: number;
  unitPrice?: number;
  date: string;
  reference?: string;
  description?: string;
  createdAt?: string;
}

export interface StockLevel {
  productId: string;
  warehouseId: string;
  quantity: number;
  value: number;
  lastMovement?: string;
}

export interface InventoryValuation {
  method: 'FIFO' | 'LIFO' | 'AVERAGE';
  productId: string;
  totalQuantity: number;
  totalValue: number;
  averageCost: number;
}
