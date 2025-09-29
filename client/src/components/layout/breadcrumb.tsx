import { ChevronLeft } from "lucide-react";
import { Link } from "wouter";

interface BreadcrumbItem {
  title: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 space-x-reverse text-sm text-muted-foreground mb-6">
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && (
            <ChevronLeft className="w-4 h-4 mx-2 transform rotate-180" />
          )}
          {item.href && index < items.length - 1 ? (
            <Link href={item.href}>
              <a className="hover:text-foreground transition-colors">
                {item.title}
              </a>
            </Link>
          ) : (
            <span className={index === items.length - 1 ? "text-foreground font-medium" : ""}>
              {item.title}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
