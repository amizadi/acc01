import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CashFlowPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">جریان وجوه نقد</h1>
          <p className="text-muted-foreground">مدیریت جریان ورودی و خروجی وجوه نقد</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>جریان وجوه نقد</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              جریان وجوه نقد در حال توسعه است
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
