// client/src/components/dashboard/chart-grid.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RevenueExpenseChart } from "@/components/charts/revenue-expense-chart";
import { CashFlowChart } from "@/components/charts/cash-flow-chart";
import { FinancialChart } from "@/components/charts/financial-chart";

interface ChartGridProps {
  metrics?: any;
}

export function ChartGrid({ metrics }: ChartGridProps) {
  const profitLossData = {
    labels: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
    datasets: [
      {
        label: 'سود و زیان',
        data: metrics?.monthlyTrend?.map((item: any) => item.revenue - item.expenses) || [40, 50, 90, 30, 105, 125],
        borderColor: 'hsl(142 76% 36%)',
        backgroundColor: 'hsl(142 76% 36% / 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Revenue vs Expenses */}
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            درآمد در مقابل هزینه‌ها
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueExpenseChart data={metrics?.monthlyTrend ? {
            labels: metrics.monthlyTrend.map((item: any) => item.month),
            revenue: metrics.monthlyTrend.map((item: any) => item.revenue),
            expenses: metrics.monthlyTrend.map((item: any) => item.expenses)
          } : undefined} />
        </CardContent>
      </Card>

      {/* Cash Flow */}
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            جریان نقدی
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CashFlowChart />
        </CardContent>
      </Card>

      {/* Profit/Loss Trend */}
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 lg:col-span-2">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            روند سود و زیان
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FinancialChart 
            data={profitLossData}
            type="line"
            options={{
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    callback: function(value) {
                      return value + 'M';
                    }
                  }
                }
              }
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}