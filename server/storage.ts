// server/storage.ts
import { 
  users, companies, accounts, transactions, transactionItems, 
  products, customers, suppliers, employees, bankAccounts,
  type User, type InsertUser, type Company, type InsertCompany,
  type Account, type InsertAccount, type Transaction, type InsertTransaction,
  type Product, type InsertProduct, type Customer, type InsertCustomer,
  type Supplier, type InsertSupplier, type Employee, type InsertEmployee
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count, sql, gte, lte } from "drizzle-orm";
import bcrypt from "bcrypt";

// Types for pagination and filtering
export interface PaginationOptions {
  page?: number;
  limit?: number;
}

export interface TransactionFilters {
  startDate?: Date;
  endDate?: Date;
  type?: 'income' | 'expense';
}

export interface DatabaseError extends Error {
  code?: string;
}

// Utility functions
function handleDatabaseError(error: unknown, context?: string): never {
  console.error('Database error:', context, error);
  
  const dbError: DatabaseError = new Error(
    error instanceof Error ? error.message : 'Unknown database error'
  );
  
  if (error instanceof Error) {
    dbError.code = (error as any).code;
  }
  
  throw dbError;
}

function validateId(id: string): void {
  if (!id || typeof id !== 'string') {
    throw new Error('Invalid ID provided');
  }
}

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Initialization function
export async function initializeDatabase(): Promise<void> {
  try {
    await initUsers();
    console.log('Database initialization completed');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

async function initUsers(): Promise<void> {
  try {
    // Check if users table has any data
    const existingUsers = await db.select().from(users).limit(1);
    
    if (existingUsers.length === 0) {
      console.log("Creating default admin user...");
      
      const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD || "Admin123!";
      const hashedPassword = await bcrypt.hash(defaultPassword, 12);
      
      // استفاده از InsertUser بدون فیلدهای اضافی
      await db.insert(users).values({
        username: "admin",
        email: "admin@accountingpro.com",
        password: hashedPassword,
        role: "admin"
      } as InsertUser);

      console.log("Admin user created successfully");
      console.log("Default credentials: username=admin, password=Admin123!");
    } else {
      console.log("Users table already populated.");
    }
  } catch (error) {
    console.error("Failed to initialize users:", error);
    throw error;
  }
}

// Storage interface
export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User>;
  deleteUser(id: string): Promise<void>;
  listUsers(options?: PaginationOptions): Promise<{ users: User[]; total: number }>;

  // Company methods
  getCompany(id: string): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompany(id: string, company: Partial<Company>): Promise<Company>;
  listCompanies(options?: PaginationOptions): Promise<{ companies: Company[]; total: number }>;

  // Account methods
  getAccounts(companyId: string, options?: PaginationOptions): Promise<{ accounts: Account[]; total: number }>;
  getAccount(id: string): Promise<Account | undefined>;
  createAccount(account: InsertAccount): Promise<Account>;
  updateAccount(id: string, account: Partial<Account>): Promise<Account>;
  deleteAccount(id: string): Promise<void>;

  // Transaction methods
  getTransactions(
    companyId: string, 
    options?: PaginationOptions & TransactionFilters
  ): Promise<{ transactions: Transaction[]; total: number }>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransaction(id: string, transaction: Partial<Transaction>): Promise<Transaction>;
  deleteTransaction(id: string): Promise<void>;

  // Product methods
  getProducts(companyId: string, options?: PaginationOptions): Promise<{ products: Product[]; total: number }>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<Product>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Customer methods
  getCustomers(companyId: string, options?: PaginationOptions): Promise<{ customers: Customer[]; total: number }>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<Customer>): Promise<Customer>;
  deleteCustomer(id: string): Promise<void>;

  // Supplier methods
  getSuppliers(companyId: string, options?: PaginationOptions): Promise<{ suppliers: Supplier[]; total: number }>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<Supplier>): Promise<Supplier>;
  deleteSupplier(id: string): Promise<void>;

  // Employee methods
  getEmployees(companyId: string, options?: PaginationOptions): Promise<{ employees: Employee[]; total: number }>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<Employee>): Promise<Employee>;
  deleteEmployee(id: string): Promise<void>;

  // Dashboard metrics
  getDashboardMetrics(companyId: string): Promise<{
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    cashBalance: number;
    pendingInvoices: number;
    totalCustomers: number;
    totalProducts: number;
    monthlyTrend: { month: string; revenue: number; expenses: number }[];
  }>;

  // Bank Account methods
  getBankAccounts(companyId: string): Promise<any[]>;
  updateBankAccountBalance(id: string, newBalance: string): Promise<void>;
}

// Implementation
export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(users).where(eq(users.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get user');
    }
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    try {
      if (!username) throw new Error('Username is required');
      
      const result = await db.select().from(users).where(eq(users.username, username));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get user by username');
    }
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    try {
      // اعتبارسنجی ایمیل
      if (insertUser.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(insertUser.email)) {
          throw new Error('Invalid email format');
        }
        
        const existingEmail = await db.select()
          .from(users)
          .where(eq(users.email, insertUser.email))
          .limit(1);
        
        if (existingEmail.length > 0) {
          throw new Error('Email already exists');
        }
      }

      // Check if username already exists
      const existingUser = await this.getUserByUsername(insertUser.username);
      if (existingUser) {
        throw new Error('Username already exists');
      }

      // Hash password if provided
      if (insertUser.password) {
        insertUser.password = await bcrypt.hash(insertUser.password, 12);
      }

      const result = await db.insert(users).values(insertUser).returning();
      const user = result[0];
      
      if (!user) throw new Error('Failed to create user');
      
      return user;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create user');
    }
  }

  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    try {
      validateId(id);
      
      // Don't allow updating ID
      const { id: _, ...updateData } = userData;
      
      // Hash password if being updated
      if (updateData.password) {
        updateData.password = await bcrypt.hash(updateData.password, 12);
      }

      const result = await db.update(users)
        .set({ ...updateData })
        .where(eq(users.id, id))
        .returning();

      const user = result[0];
      if (!user) throw new Error('User not found');
      
      return user;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update user');
    }
  }

  async deleteUser(id: string): Promise<void> {
    try {
      validateId(id);
      
      await db.delete(users).where(eq(users.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete user');
    }
  }

  async listUsers(options: PaginationOptions = {}): Promise<{ users: User[]; total: number }> {
    try {
      const { page = 1, limit = 50 } = options;
      const offset = (page - 1) * limit;

      const usersList = await db.select()
        .from(users)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(users.createdAt));

      const totalResult = await db.select({ total: count() }).from(users);
      const total = totalResult[0]?.total || 0;

      return { users: usersList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to list users');
    }
  }

  // Company methods
  async getCompany(id: string): Promise<Company | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(companies).where(eq(companies.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get company');
    }
  }

  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    try {
      const result = await db.insert(companies).values(insertCompany).returning();
      const company = result[0];
      
      if (!company) throw new Error('Failed to create company');
      
      return company;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create company');
    }
  }

  async updateCompany(id: string, companyData: Partial<Company>): Promise<Company> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = companyData;
      
      const result = await db.update(companies)
        .set({ ...updateData })
        .where(eq(companies.id, id))
        .returning();

      const company = result[0];
      if (!company) throw new Error('Company not found');
      
      return company;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update company');
    }
  }

  async listCompanies(options: PaginationOptions = {}): Promise<{ companies: Company[]; total: number }> {
    try {
      const { page = 1, limit = 50 } = options;
      const offset = (page - 1) * limit;

      const companiesList = await db.select()
        .from(companies)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(companies.createdAt));

      const totalResult = await db.select({ total: count() }).from(companies);
      const total = totalResult[0]?.total || 0;

      return { companies: companiesList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to list companies');
    }
  }

  // Account methods
  async getAccounts(companyId: string, options: PaginationOptions = {}): Promise<{ accounts: Account[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 100 } = options;
      const offset = (page - 1) * limit;

      const accountsList = await db.select()
        .from(accounts)
        .where(eq(accounts.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(accounts.code);

      const totalResult = await db.select({ total: count() })
        .from(accounts)
        .where(eq(accounts.companyId, companyId));

      const total = totalResult[0]?.total || 0;

      return { accounts: accountsList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get accounts');
    }
  }

  async getAccount(id: string): Promise<Account | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(accounts).where(eq(accounts.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get account');
    }
  }

  async createAccount(insertAccount: InsertAccount): Promise<Account> {
    try {
      const result = await db.insert(accounts).values(insertAccount).returning();
      const account = result[0];
      
      if (!account) throw new Error('Failed to create account');
      
      return account;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create account');
    }
  }

  async updateAccount(id: string, accountData: Partial<Account>): Promise<Account> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = accountData;
      
      const result = await db.update(accounts)
        .set({ ...updateData })
        .where(eq(accounts.id, id))
        .returning();

      const account = result[0];
      if (!account) throw new Error('Account not found');
      
      return account;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update account');
    }
  }

  async deleteAccount(id: string): Promise<void> {
    try {
      validateId(id);
      
      // Check if account has transactions
      const accountTransactions = await db.select()
        .from(transactionItems)
        .where(eq(transactionItems.accountId, id))
        .limit(1);

      if (accountTransactions.length > 0) {
        throw new Error('Cannot delete account with existing transactions');
      }

      await db.delete(accounts).where(eq(accounts.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete account');
    }
  }

  // Transaction methods
  async getTransactions(
    companyId: string, 
    options: PaginationOptions & TransactionFilters = {}
  ): Promise<{ transactions: Transaction[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 50, startDate, endDate } = options;
      const offset = (page - 1) * limit;

      // ایجاد شرط‌های فیلتر - استفاده از شرط‌های پایه
      let whereConditions: any[] = [];

      // اگر جدول transactions فیلد companyId ندارد، از شرط‌های دیگر استفاده کنید
      // برای نمونه، فرض می‌کنیم که transactions به accounts مرتبط است
      // و از طریق accounts می‌توان به companyId دسترسی پیدا کرد

      if (startDate) {
        whereConditions.push(gte(transactions.date, startDate.toISOString()));
      }

      if (endDate) {
        whereConditions.push(lte(transactions.date, endDate.toISOString()));
      }

      // اگر هیچ شرطی وجود ندارد، شرط پیش‌فرض اضافه کنید
      if (whereConditions.length === 0) {
        whereConditions.push(sql`1=1`); // شرط همیشه درست
      }

      const transactionsList = await db.select()
        .from(transactions)
        .where(and(...whereConditions))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(transactions.date), desc(transactions.createdAt));

      const totalResult = await db.select({ total: count() })
        .from(transactions)
        .where(and(...whereConditions));

      const total = totalResult[0]?.total || 0;

      return { transactions: transactionsList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get transactions');
    }
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(transactions).where(eq(transactions.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get transaction');
    }
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    try {
      const result = await db.insert(transactions).values(insertTransaction).returning();
      const transaction = result[0];
      
      if (!transaction) throw new Error('Failed to create transaction');
      
      return transaction;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create transaction');
    }
  }

  async updateTransaction(id: string, transactionData: Partial<Transaction>): Promise<Transaction> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = transactionData;
      
      const result = await db.update(transactions)
        .set({ ...updateData })
        .where(eq(transactions.id, id))
        .returning();

      const transaction = result[0];
      if (!transaction) throw new Error('Transaction not found');
      
      return transaction;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update transaction');
    }
  }

  async deleteTransaction(id: string): Promise<void> {
    try {
      validateId(id);
      
      // Delete related transaction items first
      await db.delete(transactionItems).where(eq(transactionItems.transactionId, id));
      
      await db.delete(transactions).where(eq(transactions.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete transaction');
    }
  }

  // Product methods
  async getProducts(companyId: string, options: PaginationOptions = {}): Promise<{ products: Product[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 100 } = options;
      const offset = (page - 1) * limit;

      const productsList = await db.select()
        .from(products)
        .where(eq(products.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(products.createdAt));

      const totalResult = await db.select({ total: count() })
        .from(products)
        .where(eq(products.companyId, companyId));

      const total = totalResult[0]?.total || 0;

      return { products: productsList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get products');
    }
  }

  async getProduct(id: string): Promise<Product | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(products).where(eq(products.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get product');
    }
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    try {
      const result = await db.insert(products).values(insertProduct).returning();
      const product = result[0];
      
      if (!product) throw new Error('Failed to create product');
      
      return product;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create product');
    }
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = productData;
      
      const result = await db.update(products)
        .set({ ...updateData })
        .where(eq(products.id, id))
        .returning();

      const product = result[0];
      if (!product) throw new Error('Product not found');
      
      return product;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update product');
    }
  }

  async deleteProduct(id: string): Promise<void> {
    try {
      validateId(id);
      await db.delete(products).where(eq(products.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete product');
    }
  }

  // Customer methods
  async getCustomers(companyId: string, options: PaginationOptions = {}): Promise<{ customers: Customer[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 100 } = options;
      const offset = (page - 1) * limit;

      const customersList = await db.select()
        .from(customers)
        .where(eq(customers.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(customers.createdAt));

      const totalResult = await db.select({ total: count() })
        .from(customers)
        .where(eq(customers.companyId, companyId));

      const total = totalResult[0]?.total || 0;

      return { customers: customersList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get customers');
    }
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(customers).where(eq(customers.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get customer');
    }
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    try {
      const result = await db.insert(customers).values(insertCustomer).returning();
      const customer = result[0];
      
      if (!customer) throw new Error('Failed to create customer');
      
      return customer;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create customer');
    }
  }

  async updateCustomer(id: string, customerData: Partial<Customer>): Promise<Customer> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = customerData;
      
      const result = await db.update(customers)
        .set({ ...updateData })
        .where(eq(customers.id, id))
        .returning();

      const customer = result[0];
      if (!customer) throw new Error('Customer not found');
      
      return customer;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update customer');
    }
  }

  async deleteCustomer(id: string): Promise<void> {
    try {
      validateId(id);
      await db.delete(customers).where(eq(customers.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete customer');
    }
  }

  // Supplier methods
  async getSuppliers(companyId: string, options: PaginationOptions = {}): Promise<{ suppliers: Supplier[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 100 } = options;
      const offset = (page - 1) * limit;

      const suppliersList = await db.select()
        .from(suppliers)
        .where(eq(suppliers.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(suppliers.createdAt));

      const totalResult = await db.select({ total: count() })
        .from(suppliers)
        .where(eq(suppliers.companyId, companyId));

      const total = totalResult[0]?.total || 0;

      return { suppliers: suppliersList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get suppliers');
    }
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(suppliers).where(eq(suppliers.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get supplier');
    }
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    try {
      const result = await db.insert(suppliers).values(insertSupplier).returning();
      const supplier = result[0];
      
      if (!supplier) throw new Error('Failed to create supplier');
      
      return supplier;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create supplier');
    }
  }

  async updateSupplier(id: string, supplierData: Partial<Supplier>): Promise<Supplier> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = supplierData;
      
      const result = await db.update(suppliers)
        .set({ ...updateData })
        .where(eq(suppliers.id, id))
        .returning();

      const supplier = result[0];
      if (!supplier) throw new Error('Supplier not found');
      
      return supplier;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update supplier');
    }
  }

  async deleteSupplier(id: string): Promise<void> {
    try {
      validateId(id);
      await db.delete(suppliers).where(eq(suppliers.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete supplier');
    }
  }

  // Employee methods
  async getEmployees(companyId: string, options: PaginationOptions = {}): Promise<{ employees: Employee[]; total: number }> {
    try {
      validateId(companyId);
      
      const { page = 1, limit = 100 } = options;
      const offset = (page - 1) * limit;

      const employeesList = await db.select()
        .from(employees)
        .where(eq(employees.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(employees.createdAt));

      const totalResult = await db.select({ total: count() })
        .from(employees)
        .where(eq(employees.companyId, companyId));

      const total = totalResult[0]?.total || 0;

      return { employees: employeesList, total };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get employees');
    }
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    try {
      validateId(id);
      const result = await db.select().from(employees).where(eq(employees.id, id));
      return result[0] || undefined;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get employee');
    }
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    try {
      const result = await db.insert(employees).values(insertEmployee).returning();
      const employee = result[0];
      
      if (!employee) throw new Error('Failed to create employee');
      
      return employee;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to create employee');
    }
  }

  async updateEmployee(id: string, employeeData: Partial<Employee>): Promise<Employee> {
    try {
      validateId(id);
      
      const { id: _, ...updateData } = employeeData;
      
      const result = await db.update(employees)
        .set({ ...updateData })
        .where(eq(employees.id, id))
        .returning();

      const employee = result[0];
      if (!employee) throw new Error('Employee not found');
      
      return employee;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update employee');
    }
  }

  async deleteEmployee(id: string): Promise<void> {
    try {
      validateId(id);
      await db.delete(employees).where(eq(employees.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to delete employee');
    }
  }

  // Bank Account methods
  async getBankAccounts(companyId: string): Promise<any[]> {
    try {
      validateId(companyId);
      const result = await db.select()
        .from(bankAccounts)
        .where(eq(bankAccounts.companyId, companyId))
        .orderBy(desc(bankAccounts.createdAt));
      return result;
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get bank accounts');
    }
  }

  async updateBankAccountBalance(id: string, newBalance: string): Promise<void> {
    try {
      validateId(id);
      
      await db.update(bankAccounts)
        .set({ balance: newBalance })
        .where(eq(bankAccounts.id, id));
    } catch (error) {
      return handleDatabaseError(error, 'Failed to update bank account balance');
    }
  }

  // Dashboard metrics
  async getDashboardMetrics(companyId: string): Promise<{
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    cashBalance: number;
    pendingInvoices: number;
    totalCustomers: number;
    totalProducts: number;
    monthlyTrend: { month: string; revenue: number; expenses: number }[];
  }> {
    try {
      validateId(companyId);

      // Cash Balance from bank accounts
      const bankAccountsData = await this.getBankAccounts(companyId);
      const cashBalance = bankAccountsData.reduce((sum, account) => {
        return sum + parseFloat(account.balance || "0");
      }, 0);

      // Total customers
      const customersResult = await db.select({ total: count() })
        .from(customers)
        .where(eq(customers.companyId, companyId));

      // Total products
      const productsResult = await db.select({ total: count() })
        .from(products)
        .where(eq(products.companyId, companyId));

      // Mock data for demo - در نسخه واقعی باید با کوئری‌های واقعی جایگزین شود
      return {
        totalRevenue: 15000000,
        totalExpenses: 8500000,
        netProfit: 6500000,
        cashBalance,
        pendingInvoices: 3,
        totalCustomers: customersResult[0]?.total || 0,
        totalProducts: productsResult[0]?.total || 0,
        monthlyTrend: [
          { month: '1402-10', revenue: 12000000, expenses: 7000000 },
          { month: '1402-11', revenue: 13500000, expenses: 8000000 },
          { month: '1402-12', revenue: 15000000, expenses: 8500000 }
        ]
      };
    } catch (error) {
      return handleDatabaseError(error, 'Failed to get dashboard metrics');
    }
  }
}

// Create and export storage instance
export const storage = new DatabaseStorage();

// Health check function
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    await db.execute(sql`SELECT 1`);
    return true;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}