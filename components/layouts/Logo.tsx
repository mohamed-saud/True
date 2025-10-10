import Image from 'next/image';
import React from 'react';
import logo from '@/public/logo.svg';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className: string }) {
  return (
    <Link href='/'>
      <Image
        className={cn(className, 'w-[80px]  ')}
        priority
        src={logo}
        alt='logo'
      />
    </Link>
  );
}
