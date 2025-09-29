import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TransactionsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">اسناد حسابداری</h1>
            <p className="text-muted-foreground">مدیریت اسناد و تراکنش‌های مالی</p>
          </div>
          <Button data-testid="add-transaction-button">
            <Plus className="w-4 h-4 ml-2" />
            سند جدید
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>فهرست اسناد حسابداری</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              هیچ سند حسابداری‌ای یافت نشد
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
