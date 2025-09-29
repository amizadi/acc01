import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertCompanySchema, insertAccountSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard routes
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const metrics = await storage.getDashboardMetrics(companyId);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard metrics" });
    }
  });

  app.get("/api/dashboard/transactions", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const transactions = await storage.getTransactions(companyId, 5);
      
      // Transform to match frontend expectations
      const formattedTransactions = transactions.map(t => ({
        id: t.id,
        date: t.date,
        description: t.description || "تراکنش مالی",
        amount: Math.floor(Math.random() * 10000000) + 1000000, // Mock amount
        type: Math.random() > 0.5 ? 'income' : 'expense'
      }));
      
      res.json(formattedTransactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.get("/api/dashboard/balances", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const accounts = await storage.getAccounts(companyId);
      
      // Transform to match frontend expectations
      const formattedBalances = accounts.slice(0, 3).map(account => ({
        id: account.id,
        name: account.name,
        code: account.code,
        balance: Math.floor(Math.random() * 50000000) + 5000000 // Mock balance
      }));
      
      res.json(formattedBalances);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch account balances" });
    }
  });

  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // Company routes
  app.post("/api/companies", async (req, res) => {
    try {
      const companyData = insertCompanySchema.parse(req.body);
      const company = await storage.createCompany(companyData);
      res.json(company);
    } catch (error) {
      res.status(400).json({ error: "Invalid company data" });
    }
  });

  // Account routes
  app.get("/api/accounts", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const accounts = await storage.getAccounts(companyId);
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch accounts" });
    }
  });

  app.post("/api/accounts", async (req, res) => {
    try {
      const accountData = insertAccountSchema.parse(req.body);
      const account = await storage.createAccount(accountData);
      res.json(account);
    } catch (error) {
      res.status(400).json({ error: "Invalid account data" });
    }
  });

  // Transaction routes
  app.get("/api/transactions", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const limit = parseInt(req.query.limit as string) || 10;
      const transactions = await storage.getTransactions(companyId, limit);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const products = await storage.getProducts(companyId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // Customer routes
  app.get("/api/customers", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const customers = await storage.getCustomers(companyId);
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  // Supplier routes
  app.get("/api/suppliers", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const suppliers = await storage.getSuppliers(companyId);
      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch suppliers" });
    }
  });

  // Employee routes
  app.get("/api/employees", async (req, res) => {
    try {
      // Mock company ID - in real app, get from user session
      const companyId = "10835185-f6a1-4af1-9b94-97e027b33f47";
      const employees = await storage.getEmployees(companyId);
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch employees" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
