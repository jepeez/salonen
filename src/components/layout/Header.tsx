import Image from 'next/image';
import Link from 'next/link';

export const Header = () => {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 bg-background border-b">
      <div className="container mx-auto flex justify-center">
        <Link href="/">
          <Image
            src="https://leipomosalonen.fi/wp-content/uploads/2021/07/Salonen_1905_web-1.png"
            alt="Leipomo Salonen Logo"
            width={180}
            height={40}
            priority
          />
        </Link>
      </div>
    </header>
  );
};
