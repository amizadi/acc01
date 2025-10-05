import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Calculator, 
  Wallet, 
  Warehouse,
  Users, 
  FileText, 
  Settings,
  ChevronRight,
  ChevronLeft,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const menuItems = [
  {
    title: "داشبورد",
    icon: LayoutDashboard,
    href: "/dashboard",
    section: "main"
  },
  {
    title: "حسابداری",
    icon: Calculator,
    section: "accounting",
    items: [
      { title: "طرح حساب‌ها", icon: FileText, href: "/accounting/accounts" },
      { title: "اسناد حسابداری", icon: FileText, href: "/accounting/transactions" },
      { title: "دفتر کل", icon: FileText, href: "/accounting/ledger" },
      { title: "گزارش‌های مالی", icon: FileText, href: "/accounting/reports" },
    ]
  },
  {
    title: "خزانه‌داری",
    icon: Wallet,
    section: "treasury",
    items: [
      { title: "حساب‌های بانکی", icon: Wallet, href: "/treasury/bank-accounts" },
      { title: "جریان وجوه نقد", icon: Wallet, href: "/treasury/cash-flow" },
    ]
  },
  {
    title: "انبارداری",
    icon: Warehouse,
    section: "inventory",
    items: [
      { title: "کالاها", icon: Warehouse, href: "/inventory/products" },
      { title: "انبارها", icon: Warehouse, href: "/inventory/warehouses" },
      { title: "حرکت موجودی", icon: Warehouse, href: "/inventory/movements" },
    ]
  },
  {
    title: "خرید و فروش",
    icon: Users,
    section: "sales",
    items: [
      { title: "مشتریان", icon: Users, href: "/sales/customers" },
      { title: "تامین‌کنندگان", icon: Users, href: "/purchase/suppliers" },
      { title: "فاکتورها", icon: FileText, href: "/sales/invoices" },
    ]
  },
  {
    title: "حقوق و دستمزد",
    icon: Users,
    section: "payroll",
    items: [
      { title: "اطلاعات پرسنل", icon: Users, href: "/payroll/employees" },
      { title: "سال‌های مالی", icon: Calculator, href: "/payroll/fiscal-years" },
      { title: "محاسبات حقوق", icon: Calculator, href: "/payroll/calculations" },
    ]
  },
  {
    title: "تنظیمات",
    icon: Settings,
    section: "settings",
    items: [
      { title: "اطلاعات شرکت", icon: Settings, href: "/settings/company" },
      { title: "تنظیمات سیستم", icon: Settings, href: "/settings/system" },
    ]
  }
];

interface SidebarItemProps {
  item: any;
  isActive: boolean;
  isCollapsed: boolean;
  onItemClick: (href: string) => void;
  currentPath: string;
  expandedSections: string[];
  onToggleSection: (section: string) => void;
}

function SidebarItem({ 
  item, 
  isActive, 
  isCollapsed, 
  onItemClick, 
  currentPath,
  expandedSections,
  onToggleSection 
}: SidebarItemProps) {
  const hasChildren = item.items && item.items.length > 0;
  const isExpanded = expandedSections.includes(item.section);

  const handleMainClick = () => {
    if (hasChildren) {
      onToggleSection(item.section);
    } else {
      onItemClick(item.href);
    }
  };

  const handleSubItemClick = (href: string) => {
    onItemClick(href);
  };

  if (item.section === "main") {
    return (
      <button
        onClick={() => onItemClick(item.href)}
        className={cn(
          "flex items-center w-full p-3 rounded-lg transition-all duration-200 group",
          "hover:bg-accent hover:text-accent-foreground",
          isActive && "bg-primary text-primary-foreground shadow-md",
          isCollapsed && "justify-center"
        )}
      >
        <item.icon className={cn("w-5 h-5 transition-all", isCollapsed ? "mx-auto" : "ml-2")} />
        {!isCollapsed && (
          <span className="flex-1 text-right font-medium">{item.title}</span>
        )}
      </button>
    );
  }

  return (
    <div className="space-y-1">
      <button
        onClick={handleMainClick}
        className={cn(
          "flex items-center w-full p-3 rounded-lg transition-all duration-200 group",
          "hover:bg-accent hover:text-accent-foreground",
          isCollapsed && "justify-center"
        )}
      >
        <item.icon className={cn("w-5 h-5 transition-all", isCollapsed ? "mx-auto" : "ml-2")} />
        {!isCollapsed && (
          <>
            <span className="flex-1 text-right font-medium">{item.title}</span>
            {hasChildren && (
              <ChevronRight className={cn(
                "w-4 h-4 transition-transform duration-200",
                isExpanded && "rotate-90"
              )} />
            )}
          </>
        )}
      </button>

      {!isCollapsed && hasChildren && isExpanded && (
        <div className="mr-6 space-y-1">
          {item.items.map((subItem: any) => (
            <button
              key={subItem.href}
              onClick={() => handleSubItemClick(subItem.href)}
              className={cn(
                "flex items-center w-full p-2 pr-4 rounded-lg transition-all duration-200 text-sm",
                "hover:bg-accent hover:text-accent-foreground",
                currentPath === subItem.href && "bg-primary/20 text-primary font-medium"
              )}
            >
              <subItem.icon className="w-4 h-4 ml-2" />
              <span className="flex-1 text-right">{subItem.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const [location, navigate] = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  // به طور خودکار section مربوط به صفحه فعلی را باز کن
  useEffect(() => {
    const currentSection = menuItems.find(item => 
      item.items?.some(subItem => subItem.href === location)
    )?.section;

    if (currentSection && !expandedSections.includes(currentSection)) {
      setExpandedSections(prev => [...prev, currentSection]);
    }
  }, [location]);

  const handleItemClick = (href: string) => {
    navigate(href);
    if (window.innerWidth < 768) {
      setIsMobileOpen(false);
    }
  };

  const handleToggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section) 
        : [...prev, section]
    );
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    if (!isCollapsed) {
      setExpandedSections([]);
    }
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const sidebarContent = (
    <aside className={cn(
      "bg-gradient-to-b from-card to-card/95 border-l border-border flex flex-col transition-all duration-300 relative",
      "backdrop-blur-lg bg-white/95",
      isCollapsed ? "w-16" : "w-64",
      "md:static fixed inset-y-0 right-0 z-50",
      "h-screen"
    )}>
      {/* هدر سایدبار */}
      <div className={cn(
        "p-4 border-b border-border flex items-center transition-all duration-300",
        isCollapsed ? "justify-center" : "justify-between"
      )}>
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg">
              <Calculator className="text-primary-foreground w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-foreground">AccountingPro</h1>
              <p className="text-xs text-muted-foreground">حسابداری هوشمند</p>
            </div>
          </div>
        )}
        
        {/* دکمه جمع‌شدگی - فقط در دسکتاپ */}
        <button
          onClick={toggleSidebar}
          className={cn(
            "p-2 rounded-lg transition-all duration-200 hover:bg-accent hover:text-accent-foreground",
            "hidden md:flex",
            isCollapsed && "mx-auto"
          )}
        >
          <ChevronLeft className={cn(
            "w-4 h-4 transition-transform duration-200",
            isCollapsed && "rotate-180"
          )} />
        </button>

        {/* دکمه بستن - فقط در موبایل */}
        <button
          onClick={toggleMobileSidebar}
          className="p-2 rounded-lg transition-all duration-200 hover:bg-accent hover:text-accent-foreground md:hidden"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* منو */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.section}
            item={item}
            isActive={location === item.href}
            isCollapsed={isCollapsed}
            onItemClick={handleItemClick}
            currentPath={location}
            expandedSections={expandedSections}
            onToggleSection={handleToggleSection}
          />
        ))}
      </nav>

      {/* فوتر سایدبار */}
      {!isCollapsed && (
        <div className="p-4 border-t border-border">
          <div className="bg-muted/50 rounded-lg p-3 text-center">
            <p className="text-xs text-muted-foreground">
              نسخه ۱.۰.۰
            </p>
          </div>
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* دکمه منو در موبایل */}
      <button
        onClick={toggleMobileSidebar}
        className="fixed top-4 right-4 z-50 p-2 bg-primary text-primary-foreground rounded-lg shadow-lg md:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay برای موبایل */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* سایدبار */}
      <div className={cn(
        "transition-transform duration-300 md:transform-none",
        "fixed inset-y-0 right-0 z-50 md:static",
        isMobileOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
      )}>
        {sidebarContent}
      </div>
    </>
  );
}