// client/src/components/dashboard/metric-cards.tsx
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet, Users, Package, FileText } from "lucide-react";
import { formatPersianNumber } from "@/lib/persian";

interface MetricCardsProps {
  metrics?: any;
  loading: boolean;
}

export function MetricCards({ metrics, loading }: MetricCardsProps) {
  const cards = [
    {
      title: "درآمد کل",
      value: metrics?.totalRevenue || 0,
      change: "+12.5%",
      trend: "up" as const,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950/20 dark:to-emerald-900/20"
    },
    {
      title: "سود خالص",
      value: metrics?.netProfit || 0,
      change: "+8.2%",
      trend: "up" as const,
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-blue-950/20 dark:to-cyan-900/20"
    },
    {
      title: "موجودی نقد",
      value: metrics?.cashBalance || 0,
      change: "+5.1%",
      trend: "up" as const,
      icon: Wallet,
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-950/20 dark:to-violet-900/20"
    },
    {
      title: "مشتریان",
      value: metrics?.totalCustomers || 0,
      change: "+3.4%",
      trend: "up" as const,
      icon: Users,
      color: "from-orange-500 to-amber-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-amber-100 dark:from-orange-950/20 dark:to-amber-900/20"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className={`absolute inset-0 ${card.bgColor}`} />
          <CardContent className="relative p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  {card.title}
                </p>
                <p className="text-2xl font-bold text-foreground persian-number">
                  {loading ? (
                    <div className="h-8 bg-muted rounded animate-pulse" />
                  ) : (
                    formatPersianNumber(card.value)
                  )}
                </p>
                <div className={`flex items-center gap-1 mt-2 text-sm ${
                  card.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{card.change}</span>
                  <span className="text-muted-foreground">ماه قبل</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color}`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}