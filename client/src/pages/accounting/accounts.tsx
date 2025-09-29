import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Trash2 } from "lucide-react";

export default function AccountsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">طرح حساب‌ها</h1>
            <p className="text-muted-foreground">مدیریت حساب‌های مالی شرکت</p>
          </div>
          <Button data-testid="add-account-button">
            <Plus className="w-4 h-4 ml-2" />
            حساب جدید
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>فهرست حساب‌ها</CardTitle>
              <div className="relative w-64">
                <Input
                  placeholder="جستجو در حساب‌ها..."
                  className="pl-10"
                  data-testid="search-accounts"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">کد حساب</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">نام حساب</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">نوع حساب</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">سطح</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 text-sm text-foreground">۱۰۱</td>
                    <td className="py-3 text-sm text-foreground">دارایی‌های جاری</td>
                    <td className="py-3 text-sm text-foreground">دارایی</td>
                    <td className="py-3 text-sm text-foreground">۱</td>
                    <td className="py-3">
                      <Badge variant="default" className="bg-green-100 text-green-800">فعال</Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" data-testid="edit-account">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" data-testid="delete-account">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-muted-foreground">
                      حساب‌های بیشتری برای نمایش وجود ندارد
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
