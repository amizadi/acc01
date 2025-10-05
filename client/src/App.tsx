import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";

// Pages
import Dashboard from "@/pages/dashboard";
import AuthPage from "@/pages/auth/auth-page";
import AccountsPage from "@/pages/accounting/accounts";
import TransactionsPage from "@/pages/accounting/transactions";
import LedgerPage from "@/pages/accounting/ledger";
import FinancialReportsPage from "@/pages/accounting/financial-reports";
import CashFlowPage from "@/pages/treasury/cash-flow";
import BankAccountsPage from "@/pages/treasury/bank-accounts";
import ProductsPage from "@/pages/inventory/products";
import WarehousesPage from "@/pages/inventory/warehouses";
import InventoryMovementsPage from "@/pages/inventory/inventory-movements";
import CustomersPage from "@/pages/sales/customers";
import InvoicesPage from "@/pages/sales/invoices";
import SuppliersPage from "@/pages/purchase/suppliers";
import PurchaseOrdersPage from "@/pages/purchase/purchase-orders";
import EmployeesPage from "@/pages/payroll/employees";
import FiscalYearsPage from "@/pages/payroll/fiscal-years";
import PayrollCalculationsPage from "@/pages/payroll/payroll-calculations";
import CompanyPage from "@/pages/settings/company";
import SystemSettingsPage from "@/pages/settings/system-settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={Dashboard} />
      
      {/* Accounting Routes */}
      <Route path="/accounting/accounts" component={AccountsPage} />
      <Route path="/accounting/transactions" component={TransactionsPage} />
      <Route path="/accounting/ledger" component={LedgerPage} />
      <Route path="/accounting/reports" component={FinancialReportsPage} />
      
      {/* Treasury Routes */}
      <Route path="/treasury/cash-flow" component={CashFlowPage} />
      <Route path="/treasury/bank-accounts" component={BankAccountsPage} />
      
      {/* Inventory Routes */}
      <Route path="/inventory/products" component={ProductsPage} />
      <Route path="/inventory/warehouses" component={WarehousesPage} />
      <Route path="/inventory/movements" component={InventoryMovementsPage} />
      
      {/* Sales Routes */}
      <Route path="/sales/customers" component={CustomersPage} />
      <Route path="/sales/invoices" component={InvoicesPage} />
      
      {/* Purchase Routes */}
      <Route path="/purchase/suppliers" component={SuppliersPage} />
      <Route path="/purchase/orders" component={PurchaseOrdersPage} />
      
      {/* Payroll Routes */}
      <Route path="/payroll/employees" component={EmployeesPage} />
      <Route path="/payroll/fiscal-years" component={FiscalYearsPage} />
      <Route path="/payroll/calculations" component={PayrollCalculationsPage} />
      
      {/* Settings Routes */}
      <Route path="/settings/company" component={CompanyPage} />
      <Route path="/settings/system" component={SystemSettingsPage} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
