import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import { Home, ChevronRight } from 'lucide-react';

interface BreadcrumbNavProps {
  items: Array<{
    label: string;
    href?: string;
    onClick?: () => void;
  }>;
}

export function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  return (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            onClick={() => items[0]?.onClick?.()}
            className="flex items-center gap-1.5 text-[#5C5F62] hover:text-[#C21807] cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {items.map((item, index) => (
          <div key={index} className="flex items-center">
            <BreadcrumbSeparator>
              <ChevronRight className="w-4 h-4 text-[#8B8E91]" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              {index === items.length - 1 ? (
                <BreadcrumbPage className="text-[#1A1A1A] font-medium">
                  {item.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink
                  onClick={item.onClick}
                  className="text-[#5C5F62] hover:text-[#C21807] cursor-pointer transition-colors"
                >
                  {item.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
