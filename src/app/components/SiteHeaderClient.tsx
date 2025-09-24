'use client';

import { usePathname } from 'next/navigation';
import SiteHeader from './SiteHeader';

export default function SiteHeaderClient() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <SiteHeader />;
}


