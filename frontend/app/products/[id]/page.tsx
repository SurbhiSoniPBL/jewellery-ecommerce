'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, productApi } from '@/lib/api';
import { toast } from 'sonner';
import { Heart, Share2, ShoppingBag, Truck, Shield, RefreshCw, ChevronRight, Minus, Plus, Loader2 } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const { addItem, isLoading: cartLoading } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (params.id) {
      productApi.getById(params.id as string)
        .then(data => setProduct(data.data))
        .catch(() => setProduct(null))
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login to add items to cart'); return; }
    try {
      await addItem(product._id, quantity);
      toast.success(`${product.name} added to cart`);
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold mb-2">Product Not Found</h2>
            <Link href="/products"><Button>Browse Products</Button></Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const discountPrice = null; // No discount field in backend model

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="bg-muted py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/products" className="hover:text-primary">Products</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src={product.images?.[selectedImage] || '/images/products/gold-ring.jpg'}
                  alt={product.name} fill className="object-cover" priority
                />
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-4">
                  {product.images.map((img: string, idx: number) => (
                    <button key={idx} onClick={() => setSelectedImage(idx)}
                      className={`relative w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${selectedImage === idx ? 'border-primary' : 'border-transparent'}`}>
                      <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <span className="capitalize">{product.metalType}</span>
                  <span>•</span><span>{product.purity}</span>
                  <span>•</span><span className="capitalize">{product.category?.name || product.category}</span>
                </div>
                <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-4">{product.name}</h1>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-primary">{formatPrice(product.totalPrice)}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="font-semibold">{product.weight} grams</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Purity</p>
                    <p className="font-semibold">{product.purity}</p>
                  </div>
                  {product.hasStone && product.stoneType !== 'none' && (
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">Stone</p>
                      <p className="font-semibold capitalize">{product.stoneType}</p>
                    </div>
                  )}
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Gender</p>
                    <p className="font-semibold capitalize">{product.gender}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">Quantity:</span>
                  <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={cartLoading}>
                    {cartLoading ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <ShoppingBag className="h-5 w-5 mr-2" />}
                    Add to Cart
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => toast.success('Added to wishlist')}>
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}>
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="border-t pt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <div><p className="font-medium text-sm">BIS Hallmarked</p><p className="text-xs text-muted-foreground">Certified for purity and authenticity</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary" />
                  <div><p className="font-medium text-sm">Free Shipping</p><p className="text-xs text-muted-foreground">On orders above Rs.50,000</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  <div><p className="font-medium text-sm">Lifetime Exchange</p><p className="text-xs text-muted-foreground">At current gold rate</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
