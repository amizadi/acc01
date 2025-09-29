import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WarehousesPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">انبارها</h1>
          <p className="text-muted-foreground">مدیریت انبارهای شرکت</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست انبارها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              انبارها در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
