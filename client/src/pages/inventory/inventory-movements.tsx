import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventoryMovementsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">حرکت موجودی</h1>
          <p className="text-muted-foreground">مشاهده حرکات ورودی و خروجی انبار</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>حرکت موجودی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              حرکت موجودی در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
