import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Filter, Search } from "lucide-react";

export default function JournalPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">دفتر روزنامه</h1>
            <p className="text-muted-foreground">مشاهده کلیه اسناد حسابداری به ترتیب زمانی</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" data-testid="filter-journal">
              <Filter className="w-4 h-4 ml-2" />
              فیلتر
            </Button>
            <Button data-testid="export-journal">
              خروجی Excel
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>دفتر روزنامه</CardTitle>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Input
                    placeholder="جستجو..."
                    className="pl-10 w-64"
                    data-testid="search-journal"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="انتخاب دوره" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">ماه جاری</SelectItem>
                    <SelectItem value="previous">ماه قبل</SelectItem>
                    <SelectItem value="quarter">سه ماه اخیر</SelectItem>
                    <SelectItem value="year">سال جاری</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">تاریخ</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">شماره سند</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">شرح</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">کد حساب</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">نام حساب</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">بدهکار</th>
                    <th className="text-right pb-3 text-sm font-medium text-muted-foreground">بستانکار</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-muted-foreground">
                      هیچ اطلاعاتی برای نمایش وجود ندارد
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
