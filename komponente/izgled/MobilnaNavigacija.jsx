'use client';

import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu, LogOut, Home, ChefHat, Users, User as UserIcon, PlusCircle, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import KorisnikKartica from '@/komponente/kartice/KorisnikKartica';

const navItems = [
  { label: 'Početna', href: '/pocetna', icon: <Home className="w-5 h-5" /> },
  { label: 'Prijedlog za obrok', href: '/prijedlog-za-obrok', icon: <ChefHat className="w-5 h-5" /> },
  { label: 'Feed', href: '/feed', icon: <Users className="w-5 h-5" /> },
  { label: 'Profil', href: '/korisnik', icon: <UserIcon className="w-5 h-5" /> },
  { label: 'Postavke', href: '/postavke', icon: <Settings className="w-5 h-5" /> },  // nova stavka
  { label: 'Objavi recept', href: '/objavi-recept', icon: <PlusCircle className="w-5 h-5" /> },
];

export default function MobilnaNavigacija() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh();
    router.push('/prijava');
  };

  return (
    <Sheet>
      <SheetTrigger className="p-2 md:hidden">
        <Menu className="w-6 h-6 text-foreground" />
      </SheetTrigger>

      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader>
          <SheetTitle className="sr-only">Navigacija</SheetTitle>
        </SheetHeader>

        <div className="p-4 border-b border-border">
          <KorisnikKartica />
        </div>

        <nav className="flex flex-col">
          {navItems.map(item => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'bg-yellow-500 text-black font-semibold'
                    : 'bg-background text-foreground hover:bg-yellow-500 hover:text-black'
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-red-600"
        >
          <LogOut className="w-5 h-5" />
          <span>Odjava</span>
        </button>
      </SheetContent>
    </Sheet>
  );
}
