import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MainLayout } from "@/components/layout/main-layout";
import { RevenueExpenseChart } from "@/components/charts/revenue-expense-chart";
import { CashFlowChart } from "@/components/charts/cash-flow-chart";
import { formatPersianNumber } from "@/lib/persian";
import { useQuery } from "@tanstack/react-query";
import { Plus, FileText, BarChart3, CloudUpload, TrendingUp, TrendingDown, Wallet, File } from "lucide-react";
// client/src/pages/dashboard/index.tsx
import { MetricCards } from "@/components/dashboard/metric-cards";
import { ChartGrid } from "@/components/dashboard/chart-grid";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

interface DashboardMetrics {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  cashBalance: number;
  pendingInvoices: number;
  totalCustomers: number;
  totalProducts: number;
  monthlyTrend: { month: string; revenue: number; expenses: number }[];
}

interface RecentTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
}

interface AccountBalance {
  id: string;
  name: string;
  code: string;
  balance: number;
}

export default function Dashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery<DashboardMetrics>({
    queryKey: ['/api/dashboard/metrics'],
  });

  const { data: recentTransactions = [], isLoading: transactionsLoading } = useQuery<RecentTransaction[]>({
    queryKey: ['/api/dashboard/transactions'],
  });

  const { data: accountBalances = [], isLoading: balancesLoading } = useQuery<AccountBalance[]>({
    queryKey: ['/api/dashboard/balances'],
  });

  const handleQuickAction = (action: string) => {
    console.log(`Quick action: ${action}`);
    // Implement navigation to respective pages
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">داشبورد مالی</h1>
            <p className="text-muted-foreground mt-2">
              خلاصه وضعیت مالی و عملکرد کسب‌وکار
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">امروز</p>
              <p className="font-semibold text-foreground" dir="ltr">
                {new Date().toLocaleDateString('fa-IR')}
              </p>
            </div>
          </div>
        </div>

        {/* Metric Cards */}
        <MetricCards metrics={metrics} loading={metricsLoading} />

        {/* Charts Grid */}
        <ChartGrid metrics={metrics} />

        {/* Key Metrics Cards - Additional detailed metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow" data-testid="revenue-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">کل درآمد</p>
                  <p className="text-2xl font-bold text-foreground persian-number">
                    {metricsLoading ? "..." : formatPersianNumber(metrics?.totalRevenue || 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600 w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-green-600 font-medium">+۱۲.۵%</span>
                <span className="text-sm text-muted-foreground">نسبت به ماه قبل</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow" data-testid="expenses-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">کل هزینه‌ها</p>
                  <p className="text-2xl font-bold text-foreground persian-number">
                    {metricsLoading ? "..." : formatPersianNumber(metrics?.totalExpenses || 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingDown className="text-red-600 w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-red-600 font-medium">+۸.۲%</span>
                <span className="text-sm text-muted-foreground">نسبت به ماه قبل</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow" data-testid="cash-balance-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">موجودی نقد</p>
                  <p className="text-2xl font-bold text-foreground persian-number">
                    {metricsLoading ? "..." : formatPersianNumber(metrics?.cashBalance || 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Wallet className="text-blue-600 w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-blue-600 font-medium">+۵.۱%</span>
                <span className="text-sm text-muted-foreground">نسبت به ماه قبل</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow" data-testid="pending-invoices-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">فاکتورهای معوق</p>
                  <p className="text-2xl font-bold text-foreground persian-number">
                    {metricsLoading ? "..." : formatPersianNumber(metrics?.pendingInvoices || 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <File className="text-yellow-600 w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-yellow-600 font-medium">۱۲ فاکتور</span>
                <span className="text-sm text-muted-foreground">نیاز به پیگیری</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="revenue-expense-chart-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">درآمد و هزینه (۶ ماه اخیر)</CardTitle>
                <Select defaultValue="6months">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6months">۶ ماه اخیر</SelectItem>
                    <SelectItem value="current">سال جاری</SelectItem>
                    <SelectItem value="previous">سال قبل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <RevenueExpenseChart />
            </CardContent>
          </Card>

          <Card data-testid="cash-flow-chart-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">جریان وجوه نقد</CardTitle>
                <Select defaultValue="monthly">
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">ماهانه</SelectItem>
                    <SelectItem value="weekly">هفتگی</SelectItem>
                    <SelectItem value="daily">روزانه</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <CashFlowChart />
            </CardContent>
          </Card>
        </div>

        {/* Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="recent-transactions-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">آخرین تراکنش‌ها</CardTitle>
                <Button variant="ghost" size="sm" data-testid="view-all-transactions">
                  مشاهده همه
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-right pb-3 text-sm font-medium text-muted-foreground">تاریخ</th>
                      <th className="text-right pb-3 text-sm font-medium text-muted-foreground">شرح</th>
                      <th className="text-right pb-3 text-sm font-medium text-muted-foreground">مبلغ</th>
                      <th className="text-right pb-3 text-sm font-medium text-muted-foreground">نوع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactionsLoading ? (
                      <tr>
                        <td colSpan={4} className="text-center py-4 text-muted-foreground">
                          در حال بارگذاری...
                        </td>
                      </tr>
                    ) : recentTransactions.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center py-4 text-muted-foreground">
                          هیچ تراکنشی یافت نشد
                        </td>
                      </tr>
                    ) : (
                      recentTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="py-3 text-sm text-foreground">{transaction.date}</td>
                          <td className="py-3 text-sm text-foreground">{transaction.description}</td>
                          <td className="py-3 text-sm text-foreground persian-number">
                            {formatPersianNumber(transaction.amount)}
                          </td>
                          <td className="py-3">
                            <Badge
                              variant={transaction.type === 'income' ? 'default' : 'destructive'}
                              className={transaction.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                            >
                              {transaction.type === 'income' ? 'درآمد' : 'هزینه'}
                            </Badge>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="account-balances-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">مانده حساب‌ها</CardTitle>
                <Button variant="ghost" size="sm" data-testid="view-all-accounts">
                  مشاهده همه
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {balancesLoading ? (
                  <div className="text-center py-4 text-muted-foreground">
                    در حال بارگذاری...
                  </div>
                ) : accountBalances.length === 0 ? (
                  <div className="text-center py-4 text-muted-foreground">
                    هیچ حسابی یافت نشد
                  </div>
                ) : (
                  accountBalances.map((account) => (
                    <div key={account.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                      <div>
                        <p className="text-sm font-medium text-foreground">{account.name}</p>
                        <p className="text-xs text-muted-foreground">{account.code}</p>
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-foreground persian-number">
                          {formatPersianNumber(account.balance)}
                        </p>
                        <p className="text-xs text-muted-foreground">ریال</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card data-testid="quick-actions-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">عملیات سریع</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="flex flex-col items-center gap-3 p-4 h-auto hover:bg-accent hover:text-accent-foreground"
                onClick={() => handleQuickAction('newTransaction')}
                data-testid="quick-new-transaction"
              >
                <div className="w-12 h-12 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center">
                  <Plus className="text-primary w-6 h-6" />
                </div>
                <span className="text-sm font-medium">سند جدید</span>
              </Button>

              <Button
                variant="outline"
                className="flex flex-col items-center gap-3 p-4 h-auto hover:bg-accent hover:text-accent-foreground"
                onClick={() => handleQuickAction('newInvoice')}
                data-testid="quick-new-invoice"
              >
                <div className="w-12 h-12 bg-accent/10 hover:bg-accent/20 rounded-lg flex items-center justify-center">
                  <FileText className="text-accent w-6 h-6" />
                </div>
                <span className="text-sm font-medium">فاکتور جدید</span>
              </Button>

              <Button
                variant="outline"
                className="flex flex-col items-center gap-3 p-4 h-auto hover:bg-accent hover:text-accent-foreground"
                onClick={() => handleQuickAction('generateReport')}
                data-testid="quick-generate-report"
              >
                <div className="w-12 h-12 bg-secondary/10 hover:bg-secondary/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="text-secondary w-6 h-6" />
                </div>
                <span className="text-sm font-medium">گزارش‌گیری</span>
              </Button>

              <Button
                variant="outline"
                className="flex flex-col items-center gap-3 p-4 h-auto hover:bg-accent hover:text-accent-foreground"
                onClick={() => handleQuickAction('backup')}
                data-testid="quick-backup"
              >
                <div className="w-12 h-12 bg-green-500/10 hover:bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CloudUpload className="text-green-600 w-6 h-6" />
                </div>
                <span className="text-sm font-medium">پشتیبان‌گیری</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Quick Stats */}
          <div className="xl:col-span-2">
            <QuickStats />
          </div>

          {/* Activity Feed */}
          <div className="xl:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}