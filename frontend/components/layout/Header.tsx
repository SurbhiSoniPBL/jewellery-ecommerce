'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShoppingBag, User, Search, X, ChevronDown } from 'lucide-react';

const categories = {
  women: ['Rings', 'Necklaces', 'Earrings', 'Bangles', 'Bracelets', 'Pendants'],
  men: ['Rings', 'Chains', 'Bracelets', 'Cufflinks', 'Pendants'],
};

export function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm">
        Free Shipping on Orders Above Rs.50,000 | COD Available
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon"><Menu className="h-6 w-6" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-heading font-semibold hover:text-primary">Home</Link>
                <div className="space-y-2">
                  <p className="text-lg font-heading font-semibold">Women</p>
                  {categories.women.map(item => (
                    <Link key={item} href={`/products?category=${item.toLowerCase()}&gender=women`}
                      className="block pl-4 py-1 text-muted-foreground hover:text-primary">{item}</Link>
                  ))}
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-heading font-semibold">Men</p>
                  {categories.men.map(item => (
                    <Link key={item} href={`/products?category=${item.toLowerCase()}&gender=men`}
                      className="block pl-4 py-1 text-muted-foreground hover:text-primary">{item}</Link>
                  ))}
                </div>
                <Link href="/customize" className="text-lg font-heading font-semibold hover:text-primary">Custom Design</Link>
                <Link href="/about" className="text-lg font-heading font-semibold hover:text-primary">About Us</Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading text-xl lg:text-2xl font-bold text-primary">The Legacy Lathe</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="font-medium hover:text-primary transition-colors">Home</Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 font-medium hover:text-primary transition-colors">
                Women <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                {categories.women.map(item => (
                  <DropdownMenuItem key={item} asChild>
                    <Link href={`/products?category=${item.toLowerCase()}&gender=women`}>{item}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 font-medium hover:text-primary transition-colors">
                Men <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                {categories.men.map(item => (
                  <DropdownMenuItem key={item} asChild>
                    <Link href={`/products?category=${item.toLowerCase()}&gender=men`}>{item}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/customize" className="font-medium hover:text-primary transition-colors">Custom Design</Link>
            <Link href="/about" className="font-medium hover:text-primary transition-colors">About</Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input type="text" placeholder="Search jewellery..." value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)} autoFocus
                  className="w-40 lg:w-60 px-3 py-2 text-sm border rounded-md bg-input focus:outline-none focus:ring-2 focus:ring-primary" />
                <Button type="submit" variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                  <X className="h-5 w-5" />
                </Button>
              </form>
            ) : (
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
            )}

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon"><User className="h-5 w-5" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild><Link href="/dashboard">My Account</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/dashboard/orders">My Orders</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="icon"><User className="h-5 w-5" /></Button>
              </Link>
            )}

            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
