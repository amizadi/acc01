import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "داشبورد",
    icon: "fas fa-tachometer-alt",
    href: "/dashboard",
    section: "main"
  },
  {
    title: "حسابداری",
    section: "accounting",
    items: [
      { title: "طرح حساب‌ها", icon: "fas fa-list", href: "/accounting/accounts" },
      { title: "اسناد حسابداری", icon: "fas fa-receipt", href: "/accounting/transactions" },
      { title: "دفتر کل", icon: "fas fa-book", href: "/accounting/ledger" },
      { title: "گزارش‌های مالی", icon: "fas fa-chart-line", href: "/accounting/reports" },
    ]
  },
  {
    title: "خزانه‌داری",
    section: "treasury",
    items: [
      { title: "حساب‌های بانکی", icon: "fas fa-university", href: "/treasury/bank-accounts" },
      { title: "جریان وجوه نقد", icon: "fas fa-exchange-alt", href: "/treasury/cash-flow" },
    ]
  },
  {
    title: "انبارداری",
    section: "inventory",
    items: [
      { title: "کالاها", icon: "fas fa-boxes", href: "/inventory/products" },
      { title: "انبارها", icon: "fas fa-warehouse", href: "/inventory/warehouses" },
      { title: "حرکت موجودی", icon: "fas fa-arrows-alt", href: "/inventory/movements" },
    ]
  },
  {
    title: "خرید و فروش",
    section: "sales",
    items: [
      { title: "مشتریان", icon: "fas fa-users", href: "/sales/customers" },
      { title: "تامین‌کنندگان", icon: "fas fa-truck", href: "/purchase/suppliers" },
      { title: "فاکتورها", icon: "fas fa-file-invoice", href: "/sales/invoices" },
    ]
  },
  {
    title: "حقوق و دستمزد",
    section: "payroll",
    items: [
      { title: "پرسنل", icon: "fas fa-id-card", href: "/payroll/employees" },
      { title: "محاسبات حقوق", icon: "fas fa-money-check", href: "/payroll/calculations" },
    ]
  },
  {
    title: "تنظیمات",
    section: "settings",
    items: [
      { title: "اطلاعات شرکت", icon: "fas fa-building", href: "/settings/company" },
      { title: "تنظیمات سیستم", icon: "fas fa-cog", href: "/settings/system" },
    ]
  }
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-card border-l border-border flex-shrink-0 custom-scrollbar overflow-y-auto">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-calculator text-primary-foreground text-lg"></i>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">AccountingPro</h1>
            <p className="text-sm text-muted-foreground">سیستم حسابداری جامع</p>
          </div>
        </div>
      </div>
      
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.section} className="mb-4">
            {item.section === "main" ? (
              <Link href={item.href!}>
                <a
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    location === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                  data-testid={`nav-${item.title}`}
                >
                  <i className={`${item.icon} w-4 h-4`}></i>
                  {item.title}
                </a>
              </Link>
            ) : (
              <>
                <p className="text-xs font-medium text-muted-foreground mb-2 px-3">
                  {item.title}
                </p>
                <div className="space-y-1">
                  {item.items?.map((subItem) => (
                    <Link key={subItem.href} href={subItem.href}>
                      <a
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                          location === subItem.href
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                        data-testid={`nav-${subItem.title}`}
                      >
                        <i className={`${subItem.icon} w-4 h-4`}></i>
                        {subItem.title}
                      </a>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
