"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { saveEntry } from '@/lib/storage';

// This would typically come from a database or a shared constant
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

function getProductName(slug: string) {
  const product = vaaleaProducts.find((p) => p.slug === slug);
  return product ? product.name : 'Tuntematon tuote';
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const productName = getProductName(params.slug);

  const [ajettuMaara, setAjettuMaara] = useState('');
  const [lampotila, setLampotila] = useState('');
  const [kommentti, setKommentti] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ajettuMaaraNum = parseFloat(ajettuMaara) || 0;
    const lampotilaNum = parseFloat(lampotila) || 0;

    saveEntry({
      category: 'Vaalea',
      productName,
      ajettuMaara: ajettuMaaraNum,
      lampotila: lampotilaNum,
      kommentti,
    });

    toast({
      title: 'Ajo kuitattu',
      description: `${productName} - ${ajettuMaaraNum} kpl`,
    });

    router.push('/vaalea');
  };

  return (
    <main className="container mx-auto flex min-h-screen flex-col p-4 pt-12 md:p-24">
      <PageHeader title={productName} backHref="/vaalea" />
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
        <Card>
          <CardContent className="grid gap-6 pt-6">
            <div className="grid gap-2">
              <Label htmlFor="ajettu-maara">Ajettu määrä</Label>
              <Input
                id="ajettu-maara"
                type="number"
                inputMode="numeric"
                step={1}
                min={0}
                placeholder="0"
                value={ajettuMaara}
                onChange={(e) => setAjettuMaara(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lampotila">Lämpötilamittaus</Label>
              <Input
                id="lampotila"
                type="number"
                inputMode="numeric"
                step={0.1}
                placeholder="0.0"
                value={lampotila}
                onChange={(e) => setLampotila(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="kommentti">Kommentit ajosta</Label>
              <Textarea
                id="kommentti"
                placeholder="Esim. taikina oli löysää, paistoaikaa lisätty..."
                value={kommentti}
                onChange={(e) => setKommentti(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full">Ajon kuittaus</Button>
            <Button variant="link" asChild>
              <Link href="/vaalea">Takaisin</Link>
            </Button>
          </CardFooter>
        </Card>
      </form>
    </main>
  );
}
