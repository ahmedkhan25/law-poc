import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-10 lg:px-16 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
          <Image src="/eco-logo-trans.png" alt="Ecoheart logo" width={140} height={42} priority />
          <span className="sr-only">Ecoheart</span>
        </Link>
      </div>
    </header>
  );
}


