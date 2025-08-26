import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const categories = [
    { name: 'Vaalea', href: '/vaalea', disabled: false },
    { name: 'Tumma', href: '#', disabled: true },
    { name: 'Sämpylä', href: '#', disabled: true },
    { name: 'Taikina', href: '#', disabled: true },
    { name: 'Kahvileipä', href: '#', disabled: true },
  ];

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center p-4 pt-12 md:p-24">
      <h1 className="mb-12 text-4xl font-bold tracking-tight md:text-5xl">Myynti</h1>
      <div className="grid w-full max-w-md grid-cols-1 gap-4">
        {categories.map((category) =>
          category.disabled ? (
            <Button
              key={category.name}
              disabled
              size="lg"
              className="h-16 text-lg"
              title="Tulossa"
            >
              {category.name}
            </Button>
          ) : (
            <Button key={category.name} asChild size="lg" className="h-16 text-lg">
              <Link href={category.href}>{category.name}</Link>
            </Button>
          )
        )}
      </div>
    </main>
  );
}
