import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CompanyPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">اطلاعات شرکت</h1>
          <p className="text-muted-foreground">تنظیمات اطلاعات شرکت</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>اطلاعات شرکت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              اطلاعات شرکت در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
