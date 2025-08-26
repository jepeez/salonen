import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PageHeaderProps {
  title: string;
  backHref?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, backHref, children }: PageHeaderProps) {
  return (
    <header className="relative mb-8 flex items-center justify-center border-b pb-4">
      {backHref && (
        <Button variant="ghost" size="icon" asChild className="absolute left-0">
          <Link href={backHref} aria-label="Takaisin">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
      )}
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
      {children && <div className="absolute right-0">{children}</div>}
    </header>
  );
}
