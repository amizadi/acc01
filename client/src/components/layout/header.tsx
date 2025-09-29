import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, Search, User } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-foreground">داشبورد</h2>
        <p className="text-sm text-muted-foreground">خلاصه وضعیت مالی شرکت</p>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative">
          <Input
            type="text"
            placeholder="جستجو..."
            className="pl-10 pr-4 py-2 bg-muted border border-border text-sm w-64"
            data-testid="search-input"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          className="relative text-muted-foreground hover:text-foreground"
          data-testid="notifications-button"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
            ۳
          </span>
        </Button>
        
        <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User className="text-primary-foreground w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground" data-testid="user-name">
              احمد محمدی
            </p>
            <p className="text-xs text-muted-foreground">مدیر مالی</p>
          </div>
        </div>
      </div>
    </header>
  );
}
