import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Check } from "lucide-react";

export default function FiscalYearPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">سال مالی</h1>
            <p className="text-muted-foreground">مدیریت دوره‌های مالی شرکت</p>
          </div>
          <Button data-testid="add-fiscal-year">
            <Plus className="w-4 h-4 ml-2" />
            سال مالی جدید
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست سال‌های مالی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">سال</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">تاریخ شروع</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">تاریخ پایان</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 text-sm text-foreground">۱۴۰۲</td>
                    <td className="py-3 text-sm text-foreground">۱۴۰۲/۰۱/۰۱</td>
                    <td className="py-3 text-sm text-foreground">۱۴۰۲/۱۲/۲۹</td>
                    <td className="py-3">
                      <Badge variant="default" className="bg-green-100 text-green-800">فعال</Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" data-testid="edit-fiscal-year">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" data-testid="activate-fiscal-year">
                          <Check className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-muted-foreground">
                      سال‌های مالی بیشتری برای نمایش وجود ندارد
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
