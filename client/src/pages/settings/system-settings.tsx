import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SystemSettingsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">تنظیمات سیستم</h1>
          <p className="text-muted-foreground">تنظیمات عمومی سیستم</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>تنظیمات سیستم</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              تنظیمات سیستم در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
