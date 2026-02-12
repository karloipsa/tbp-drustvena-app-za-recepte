'use client';

import { Home, ChefHat, Users, User, PlusCircle, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import KorisnikKartica from '@/komponente/kartice/KorisnikKartica';

const navItems = [
  { label: 'Početna', href: '/pocetna', icon: <Home className="w-5 h-5" /> },
  { label: 'Prijedlog za obrok', href: '/prijedlog-za-obrok', icon: <ChefHat className="w-5 h-5" /> },
  { label: 'Feed', href: '/feed', icon: <Users className="w-5 h-5" /> },
  { label: 'Profil', href: '/korisnik', icon: <User className="w-5 h-5" /> },
  { label: 'Postavke', href: '/postavke', icon: <Settings className="w-5 h-5" /> },  // nova stavka
  { label: 'Objavi recept', href: '/objavi-recept', icon: <PlusCircle className="w-5 h-5" /> },
];

export default function BocnaNavigacija() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh();
    router.push('/prijava');
  };

  return (
    <div className="flex flex-col h-full px-4 py-6">
      <KorisnikKartica />

      <nav className="mt-6 flex-1 flex flex-col gap-2">
        {navItems.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors',
              (pathname === item.href || pathname.startsWith(item.href + '/')) &&
                'bg-yellow-500 text-black font-semibold'
            )}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-red-600"
      >
        <LogOut className="w-5 h-5" />
        Odjava
      </button>
    </div>
  );
}
