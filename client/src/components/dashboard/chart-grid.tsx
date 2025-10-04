// src/components/dashboard/chart-grid.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RevenueExpenseChart } from "@/components/charts/revenue-expense-chart";
import { CashFlowChart } from "@/components/charts/cash-flow-chart";

interface ChartGridProps {
  metrics?: any;
}

export function ChartGrid({ metrics }: ChartGridProps) {
  return (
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
  );
}