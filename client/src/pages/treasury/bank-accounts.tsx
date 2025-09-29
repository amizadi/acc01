import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BankAccountsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">حساب‌های بانکی</h1>
          <p className="text-muted-foreground">مدیریت حساب‌های بانکی شرکت</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>حساب‌های بانکی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              حساب‌های بانکی در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
