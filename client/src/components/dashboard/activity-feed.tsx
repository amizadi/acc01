// client/src/components/dashboard/activity-feed.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Users, 
  Package, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2,
  MoreHorizontal
} from "lucide-react";

interface Activity {
  id: string;
  type: 'invoice' | 'customer' | 'product' | 'sale' | 'alert' | 'success';
  title: string;
  description: string;
  time: string;
  user: string;
}

export function ActivityFeed() {
  const activities: Activity[] = [
    {
      id: '1',
      type: 'invoice',
      title: 'فاکتور جدید',
      description: 'فاکتور شماره INV-001 ثبت شد',
      time: '۲ دقیقه پیش',
      user: 'احمد محمدی'
    },
    {
      id: '2',
      type: 'sale',
      title: 'فروش موفق',
      description: 'فروش به ارزش ۱۵ میلیون تومان',
      time: '۱ ساعت پیش',
      user: 'سارا کریمی'
    },
    {
      id: '3',
      type: 'customer',
      title: 'مشتری جدید',
      description: 'شرکت نوآوران به مشتریان اضافه شد',
      time: '۲ ساعت پیش',
      user: 'محمد رضایی'
    },
    {
      id: '4',
      type: 'alert',
      title: 'موجودی کم',
      description: 'موجودی کالای A به حداقل رسید',
      time: '۵ ساعت پیش',
      user: 'سیستم'
    },
    {
      id: '5',
      type: 'success',
      title: 'پرداخت موفق',
      description: 'پرداخت فاکتور INV-045 تکمیل شد',
      time: '۱ روز پیش',
      user: 'سیستم'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'invoice':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'customer':
        return <Users className="w-4 h-4 text-green-600" />;
      case 'product':
        return <Package className="w-4 h-4 text-orange-600" />;
      case 'sale':
        return <TrendingUp className="w-4 h-4 text-purple-600" />;
      case 'alert':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'invoice':
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      case 'customer':
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case 'product':
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400";
      case 'sale':
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400";
      case 'alert':
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      case 'success':
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">فعالیت‌های اخیر</CardTitle>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors group"
            >
              <div className={`p-2 rounded-full ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">
                        {activity.time}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-blue-600 dark:text-blue-400">
                        {activity.user}
                      </span>
                    </div>
                  </div>
                  
                  <Badge 
                    variant="secondary" 
                    className={`text-xs ${getActivityColor(activity.type)} whitespace-nowrap`}
                  >
                    {activity.type === 'invoice' && 'فاکتور'}
                    {activity.type === 'customer' && 'مشتری'}
                    {activity.type === 'product' && 'کالا'}
                    {activity.type === 'sale' && 'فروش'}
                    {activity.type === 'alert' && 'هشدار'}
                    {activity.type === 'success' && 'موفق'}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="outline" className="w-full" size="sm">
            مشاهده همه فعالیت‌ها
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}