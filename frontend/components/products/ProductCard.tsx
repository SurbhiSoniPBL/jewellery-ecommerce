'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/api';
import { toast } from 'sonner';

interface Product {
  _id: string;
  name: string;
  price?: number;
  totalPrice?: number;
  images: string[];
  metalType: string;
  metalPurity?: string;
  purity?: string;
  category: any;
  isNew?: boolean;
  discount?: number;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem, isLoading } = useCart();
  const { user } = useAuth();

  const displayPrice = product.totalPrice || product.price || 0;
  const imageUrl = product.images?.[0] || '/images/products/gold-ring.jpg';
  const purity = product.metalPurity || product.purity || '';

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to add items to cart'); return; }
    try {
      await addItem(product._id, 1);
      toast.success('Added to cart');
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <Link href={`/products/${product._id}`} className="group">
      <div className="bg-card rounded-lg overflow-hidden card-hover border border-border">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image src={imageUrl} alt={product.name} fill
            className="object-cover group-hover:scale-105 transition-transform duration-500" />

          {product.isNew && (
            <div className="absolute top-3 left-3">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded">New</span>
            </div>
          )}

          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="secondary" size="icon" className="h-9 w-9 rounded-full bg-background/90 hover:bg-background"
              onClick={e => { e.preventDefault(); toast.success('Added to wishlist'); }}>
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <Button className="w-full" size="sm" onClick={handleAddToCart} disabled={isLoading}>
              <ShoppingBag className="h-4 w-4 mr-2" /> Add to Cart
            </Button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <span className="capitalize">{product.metalType}</span>
            {purity && <><span>•</span><span>{purity}</span></>}
          </div>
          <h3 className="font-heading font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 font-semibold text-primary">{formatPrice(displayPrice)}</p>
        </div>
      </div>
    </Link>
  );
}
