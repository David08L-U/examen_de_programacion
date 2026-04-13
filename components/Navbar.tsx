'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Search, Heart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tighter">LUXU</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            href="/discover" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/discover' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Discover
          </Link>
          <Link 
            href="/collections" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/collections' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Collections
          </Link>
          <Link 
            href="/favorites" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/favorites' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
          >
            Saved Homes
          </Link>
          <Link 
            href="/about" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/about' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            About
          </Link>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="p-0">
            <Link href="/favorites" className="flex items-center justify-center w-full h-full">
              <Heart className={`h-5 w-5 ${pathname === '/favorites' ? 'fill-primary text-primary' : ''}`} />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Profile" className="p-0">
            <Link href="/profile" className="flex items-center justify-center w-full h-full">
              <User className={`h-5 w-5 ${pathname === '/profile' ? 'text-primary' : ''}`} />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
