// client/src/components/dashboard/quick-stats.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { formatPersianNumber } from "@/lib/persian";
import { ArrowUpLeft, ArrowDownRight, Clock, CheckCircle2, XCircle, MoreHorizontal } from "lucide-react";

interface RecentTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  status: 'completed' | 'pending' | 'failed';
}

export function QuickStats() {
  const { data: recentTransactions = [], isLoading } = useQuery<RecentTransaction[]>({
    queryKey: ['/api/dashboard/transactions'],
  });

  const stats = [
    {
      title: "تراکنش‌های امروز",
      value: "۲۴",
      change: "+۱۲%",
      trend: "up" as const,
      icon: ArrowUpLeft,
      color: "text-green-600"
    },
    {
      title: "در انتظار تایید",
      value: "۸",
      change: "-۲",
      trend: "down" as const,
      icon: Clock,
      color: "text-yellow-600"
    },
    {
      title: "موفق",
      value: "۲۲",
      change: "+۵%",
      trend: "up" as const,
      icon: CheckCircle2,
      color: "text-blue-600"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case 'pending':
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case 'failed':
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">آمار سریع و تراکنش‌ها</CardTitle>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-3 bg-muted/50 rounded-lg">
              <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.title}</p>
              <div className={`flex items-center justify-center gap-1 mt-1 text-xs ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">آخرین تراکنش‌ها</h3>
            <Button variant="ghost" size="sm" className="text-xs">
              مشاهده همه
            </Button>
          </div>
          
          <div className="space-y-3">
            {isLoading ? (
              // Loading skeletons
              Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between p-3 animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-muted rounded-full"></div>
                    <div className="space-y-2">
                      <div className="w-20 h-3 bg-muted rounded"></div>
                      <div className="w-16 h-2 bg-muted rounded"></div>
                    </div>
                  </div>
                  <div className="w-16 h-4 bg-muted rounded"></div>
                </div>
              ))
            ) : recentTransactions.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                هیچ تراکنشی یافت نشد
              </div>
            ) : (
              recentTransactions.slice(0, 5).map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:bg-accent/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600 dark:bg-green-900/20' 
                        : 'bg-red-100 text-red-600 dark:bg-red-900/20'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowUpLeft className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <p className={`text-sm font-semibold ${
                      transaction.type === 'income' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    } persian-number`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatPersianNumber(transaction.amount)}
                    </p>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getStatusColor(transaction.status)}`}
                    >
                      {getStatusIcon(transaction.status)}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}