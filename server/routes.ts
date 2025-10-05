import express, { type Express } from 'express';
import { createServer as createHTTPServer } from 'http';
import { storage } from './storage';
import { authenticateToken, AuthUser } from './middleware/auth';

const router = express.Router();

// Dashboard routes
router.get('/dashboard/metrics', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const metrics = await storage.getDashboardMetrics(companyId);
    res.json(metrics);
  } catch (error) {
    console.error('Error fetching dashboard metrics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/dashboard/transactions', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const transactions = await storage.getTransactions(companyId, { 
      limit: 5,
      page: 1
    });
    
    const formattedTransactions = transactions.transactions.map((t: any) => ({
      id: t.id,
      date: t.date,
      description: t.description,
      amount: 0,
      type: 'income'
    }));

    res.json(formattedTransactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/dashboard/balances', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    // استفاده از تابع موجود به جای getAccountBalances
    const accounts = await storage.getAccounts(companyId, { page: 1, limit: 3 });
    
    const formattedBalances = accounts.accounts.map((account: any) => ({
      id: account.id,
      name: account.name,
      balance: 0,
      currency: 'IRR'
    }));

    res.json(formattedBalances);
  } catch (error) {
    console.error('Error fetching account balances:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Accounting routes
router.get('/accounting/accounts', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const { page = 1, limit = 10 } = req.query;
    const accounts = await storage.getAccounts(companyId, {
      page: Number(page),
      limit: Number(limit)
    });

    res.json(accounts);
  } catch (error) {
    console.error('Error fetching accounts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/accounting/accounts', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const accountData = {
      ...req.body,
      companyId
    };

    const account = await storage.createAccount(accountData);
    res.status(201).json(account);
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Transactions routes
router.get('/accounting/transactions', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const { page = 1, limit = 10, startDate, endDate } = req.query;
    
    const filters: any = {
      page: Number(page),
      limit: Number(limit)
    };

    if (startDate) filters.startDate = new Date(startDate as string);
    if (endDate) filters.endDate = new Date(endDate as string);

    const transactions = await storage.getTransactions(companyId, filters);
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/accounting/transactions', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const transactionData = {
      ...req.body,
      companyId
    };

    const transaction = await storage.createTransaction(transactionData);
    res.status(201).json(transaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Inventory routes
router.get('/inventory/products', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const { page = 1, limit = 10 } = req.query;
    const products = await storage.getProducts(companyId, {
      page: Number(page),
      limit: Number(limit)
    });

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Payroll routes
router.get('/payroll/employees', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    const { page = 1, limit = 10 } = req.query;
    const employees = await storage.getEmployees(companyId, {
      page: Number(page),
      limit: Number(limit)
    });

    res.json(employees);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Bank accounts routes
router.get('/treasury/bank-accounts', authenticateToken, async (req, res) => {
  try {
    const companyId = (req.user as AuthUser)?.companyId;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }

    // استفاده از تابع موجود - اگر getBankAccounts وجود ندارد، از تابع جایگزین استفاده کنید
    const accounts = await storage.getAccounts(companyId, { page: 1, limit: 10 });
    const bankAccounts = accounts.accounts.filter((acc: any) => 
      acc.accountTypeId === 'bank' // یا منطق فیلتر مناسب شما
    );
    
    res.json(bankAccounts);
  } catch (error) {
    console.error('Error fetching bank accounts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 404 handler for API routes
router.use('*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

export async function registerRoutes(app: Express) {
  app.use('/api', router);
  
  const httpServer = createHTTPServer(app);
  return httpServer;
}

export default router;