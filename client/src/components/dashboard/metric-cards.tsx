import { Card, CardContent } from "@/components/ui/card";
import { formatPersianNumber } from "@/lib/persian";
import { TrendingUp, TrendingDown, Wallet, File } from "lucide-react";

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

interface MetricCardsProps {
  metrics?: DashboardMetrics;
  loading?: boolean;
}

export function MetricCards({ metrics, loading }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="hover:shadow-md transition-shadow" data-testid="revenue-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">کل درآمد</p>
              <p className="text-2xl font-bold text-foreground persian-number">
                {loading ? "..." : formatPersianNumber(metrics?.totalRevenue || 0)}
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
                {loading ? "..." : formatPersianNumber(metrics?.totalExpenses || 0)}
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
                {loading ? "..." : formatPersianNumber(metrics?.cashBalance || 0)}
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
                {loading ? "..." : formatPersianNumber(metrics?.pendingInvoices || 0)}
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
  );
}