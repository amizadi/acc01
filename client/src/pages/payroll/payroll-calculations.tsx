import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PayrollCalculationsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">محاسبات حقوق</h1>
          <p className="text-muted-foreground">محاسبه و مدیریت حقوق پرسنل</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>محاسبات حقوق</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              محاسبات حقوق در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
