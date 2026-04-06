import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading text-2xl font-bold text-gold-light mb-4">The Legacy Lathe</h3>
            <p className="text-background/70 mb-4">
              Crafting timeless jewellery with passion since 1985.
              Each piece tells a story of tradition and elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold-light transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-gold-light transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-gold-light transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/products', label: 'All Collections' },
                { href: '/products?gender=women', label: "Women's Jewellery" },
                { href: '/products?gender=men', label: "Men's Jewellery" },
                { href: '/customize', label: 'Custom Design' },
                { href: '/about', label: 'About Us' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-background/70 hover:text-gold-light transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              {[
                { href: '/shipping', label: 'Shipping & Delivery' },
                { href: '/returns', label: 'Returns & Exchange' },
                { href: '/faq', label: 'FAQs' },
                { href: '/terms', label: 'Terms & Conditions' },
                { href: '/privacy', label: 'Privacy Policy' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-background/70 hover:text-gold-light transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-background/70">123, Jewellers Line, Sarafa Bazaar, Indore</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-background/70">+91 78987 65123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-background/70">info@legacylathe.in</span>
              </li>
            </ul>
          </div>
        </div>
{/* 
        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">© 2024 The Legacy Lathe. All rights reserved.</p>
          <p className="text-background/60 text-sm">Secured payments via Razorpay · BIS Hallmarked Jewellery</p>
        </div> */}
      </div>
    </footer>
  );
}
