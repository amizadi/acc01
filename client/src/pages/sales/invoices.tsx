import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InvoicesPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">فاکتورها</h1>
          <p className="text-muted-foreground">مدیریت فاکتورهای فروش</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست فاکتورها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              فاکتورها در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
