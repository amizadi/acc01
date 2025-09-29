import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinancialReportsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">گزارش‌های مالی</h1>
          <p className="text-muted-foreground">تولید و مشاهده گزارش‌های مالی</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>گزارش‌های مالی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              گزارش‌های مالی در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
