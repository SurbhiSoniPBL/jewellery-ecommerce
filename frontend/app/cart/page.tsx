'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/api';
import { toast } from 'sonner';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Shield, Loader2 } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, totalPrice, clearCart, isLoading } = useCart();
  const { user, isLoading: authLoading } = useAuth();

  const shippingCharge = totalPrice >= 50000 ? 0 : 500;
  const finalTotal = totalPrice + shippingCharge;

  const handleCheckout = () => {
    if (authLoading) return;
    if (!user) { toast.error('Please login to proceed'); router.push('/login?redirect=/cart'); return; }
    router.push('/checkout');
  };

  const handleRemove = async (productId: string) => {
    try { await removeItem(productId); toast.success('Item removed'); }
    catch { toast.error('Failed to remove item'); }
  };

  const handleUpdateQty = async (productId: string, qty: number) => {
    if (qty < 1) { await handleRemove(productId); return; }
    try { await updateQuantity(productId, qty); }
    catch { toast.error('Failed to update quantity'); }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-heading text-3xl font-bold mb-8">Shopping Cart</h1>

          {items.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item._id} className="bg-card rounded-lg p-4 flex gap-4 border border-border">
                    <div className="relative w-24 h-24 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || '/images/products/gold-ring.jpg'} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-heading font-semibold">{item.name}</h3>
                          {item.metalType && (
                            <p className="text-sm text-muted-foreground">
                              {item.metalType}{item.metalPurity ? ` - ${item.metalPurity}` : ''}
                            </p>
                          )}
                        </div>
                        <button onClick={() => handleRemove(item.product)} className="text-muted-foreground hover:text-destructive transition-colors" disabled={isLoading}>
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border rounded-md">
                          <Button variant="ghost" size="icon" className="h-8 w-8" disabled={isLoading}
                            onClick={() => handleUpdateQty(item.product, item.quantity - 1)}>
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-10 text-center text-sm">{item.quantity}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8" disabled={isLoading}
                            onClick={() => handleUpdateQty(item.product, item.quantity + 1)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="font-semibold text-primary">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => clearCart()} disabled={isLoading}>
                    <Trash2 className="h-4 w-4 mr-2" /> Clear Cart
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
                  <h2 className="font-heading text-xl font-semibold mb-4">Order Summary</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{shippingCharge === 0 ? <span className="text-green-600">Free</span> : formatPrice(shippingCharge)}</span>
                    </div>
                    {shippingCharge > 0 && <p className="text-xs text-muted-foreground">Free shipping on orders above Rs.50,000</p>}
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span className="text-primary">{formatPrice(finalTotal)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Inclusive of all taxes</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6" size="lg" onClick={handleCheckout} disabled={authLoading || isLoading}>
                    {authLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {authLoading ? 'Please wait...' : 'Proceed to Checkout'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <div className="mt-6 pt-6 border-t">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Shield className="h-4 w-4" /><span>100% Secure Payment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="font-heading text-2xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Looks like you haven&apos;t added any items yet.</p>
              <Link href="/products"><Button size="lg">Continue Shopping <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
