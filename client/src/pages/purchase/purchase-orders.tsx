import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PurchaseOrdersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">سفارشات خرید</h1>
          <p className="text-muted-foreground">مدیریت سفارشات خرید</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست سفارشات خرید</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              سفارشات خرید در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
