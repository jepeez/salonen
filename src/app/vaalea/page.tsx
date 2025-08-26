import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/layout/PageHeader';

const vaaleaProducts = [
  { name: 'JL Monivilja', slug: 'jl-monivilja' },
  { name: 'JL Monivilja viipale', slug: 'jl-monivilja-viipale' },
  { name: 'Kaurainen', slug: 'kaurainen' },
  { name: 'Kaurainen Viipale', slug: 'kaurainen-viipale' },
  { name: 'Grano', slug: 'grano' },
  { name: 'Grano Viipale', slug: 'grano-viipale' },
  { name: 'Granosämpylä', slug: 'granosampyla' },
  { name: 'Kaurasämpylä', slug: 'kaurasampyla' },
  { name: 'Pehmoperuna', slug: 'pehmoperuna' },
  { name: 'Pehmokaura', slug: 'pehmokaura' },
  { name: 'Pehmojuusto', slug: 'pehmojuusto' },
  { name: 'Myllykivi Monivilja', slug: 'myllykivi-monivilja' },
  { name: 'Myllykivi Kaurainen', slug: 'myllykivi-kaurainen' },
  { name: 'Myllykivi Juures', slug: 'myllykivi-juures' },
  { name: 'Bari', slug: 'bari' },
  { name: 'Maissileipä', slug: 'maissileipa' },
  { name: 'Levain', slug: 'levain' },
  { name: 'JL Porkkana', slug: 'jl-porkkana' },
];

export default function VaaleaPage() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col p-4 pt-12 md:p-24">
      <PageHeader title="Vaalea" backHref="/" />
      <p className="mb-8 text-center text-muted-foreground">Valitse tuote</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vaaleaProducts.map((product) => (
          <Button key={product.slug} asChild size="lg" className="h-16 text-lg">
            <Link href={`/vaalea/${product.slug}`}>{product.name}</Link>
          </Button>
        ))}
      </div>
    </main>
  );
}
