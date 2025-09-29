import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuppliersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">تامین‌کنندگان</h1>
          <p className="text-muted-foreground">مدیریت اطلاعات تامین‌کنندگان</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست تامین‌کنندگان</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              تامین‌کنندگان در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
