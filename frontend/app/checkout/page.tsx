'use client';



import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, orderApi, paymentApi } from '@/lib/api';
import { toast } from 'sonner';
import { Loader2, CreditCard, Banknote, Shield } from 'lucide-react';

declare global {
  interface Window { Razorpay: any; }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { user, token } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [address, setAddress] = useState({
    fullName: '', phone: '', addressLine1: '', addressLine2: '',
    city: '', state: '', pincode: '', landmark: '',
  });

  useEffect(() => {
    if (!user) { router.push('/login?redirect=/checkout'); return; }
    if (items.length === 0) { router.push('/cart'); return; }
    // Pre-fill from user's default address
    const defaultAddr = user.addresses?.find((a: any) => a.isDefault) || user.addresses?.[0];
    if (defaultAddr) {
      setAddress({
        fullName: defaultAddr.fullName || user.name,
        phone: defaultAddr.phone || user.phone,
        addressLine1: defaultAddr.addressLine1 || '',
        addressLine2: defaultAddr.addressLine2 || '',
        city: defaultAddr.city || '',
        state: defaultAddr.state || '',
        pincode: defaultAddr.pincode || '',
        landmark: defaultAddr.landmark || '',
      });
    } else {
      setAddress(prev => ({ ...prev, fullName: user.name, phone: user.phone }));
    }
  }, [user, items]);

  const shippingCharge = totalPrice >= 50000 ? 0 : 500;
  const finalTotal = totalPrice + shippingCharge;

  const loadRazorpay = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) { resolve(true); return; }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.addressLine1 || !address.city || !address.state || !address.pincode) {
      toast.error('Please fill in all required address fields'); return;
    }
    if (!/^\d{6}$/.test(address.pincode)) { toast.error('Please enter a valid 6-digit pincode'); return; }
    if (!token) { toast.error('Please login again'); router.push('/login?redirect=/checkout'); return; }

    setIsLoading(true);
    try {
      // Step 1: Create order in backend
      const orderData = {
        items: items.map(item => ({ productId: item.product, quantity: item.quantity })),
        shippingAddress: address,
        paymentMethod,
      };
      const orderRes = await orderApi.create(token, orderData);
      const order = orderRes.data;

      if (paymentMethod === 'COD') {
        // Confirm COD
        await paymentApi.cod(token, order._id);
        toast.success('Order placed successfully! Pay on delivery.');
        await clearCart();
        router.push('/dashboard/orders');
      } else {
        // Razorpay UPI payment
        const loaded = await loadRazorpay();
        if (!loaded) { toast.error('Failed to load payment gateway'); return; }

        const paymentOrder = await paymentApi.createOrder(token, order._id);
        const payData = paymentOrder.data;

        const options = {
          key: payData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: payData.amount,
          currency: payData.currency,
          name: 'The Legacy Lathe',
          description: `Order #${order.orderNumber}`,
          order_id: payData.orderId,
          handler: async (response: any) => {
            try {
              await paymentApi.verify(token, {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderId: order._id,
                orderType: 'regular',
              });
              toast.success('Payment successful! Order confirmed.');
              await clearCart();
              router.push('/dashboard/orders');
            } catch {
              toast.error('Payment verification failed. Contact support.');
            }
          },
          prefill: { name: user?.name, contact: address.phone },
          theme: { color: '#b45309' },
          modal: { ondismiss: () => { setIsLoading(false); toast.error('Payment cancelled'); } },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        return; // Don't turn off loading here — Razorpay handles it
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user || items.length === 0) return null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-heading text-3xl font-bold mb-8">Checkout</h1>
          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Shipping Address */}
                <Card>
                  <CardHeader><CardTitle>Shipping Address</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input id="fullName" placeholder="Full Name" value={address.fullName}
                          onChange={(e) => setAddress({ ...address, fullName: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input id="phone" placeholder="10-digit mobile" value={address.phone}
                          onChange={(e) => setAddress({ ...address, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="addressLine1">Street Address *</Label>
                      <Input id="addressLine1" placeholder="House/Flat No., Building, Street" value={address.addressLine1}
                        onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="landmark">Landmark (Optional)</Label>
                      <Input id="landmark" placeholder="Near..." value={address.landmark}
                        onChange={(e) => setAddress({ ...address, landmark: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input id="city" placeholder="City" value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input id="state" placeholder="State" value={address.state}
                          onChange={(e) => setAddress({ ...address, state: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input id="pincode" placeholder="6-digit" value={address.pincode}
                          onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} required />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
                  <CardContent>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                        <RadioGroupItem value="UPI" id="upi" />
                        <Label htmlFor="upi" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-3">
                            <CreditCard className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-medium">UPI / Cards / Net Banking</p>
                              <p className="text-sm text-muted-foreground">Pay securely via Razorpay</p>
                            </div>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 mt-3">
                        <RadioGroupItem value="COD" id="cod" />
                        <Label htmlFor="cod" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-3">
                            <Banknote className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-medium">Cash on Delivery</p>
                              <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                            </div>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
                  <h2 className="font-heading text-xl font-semibold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item._id} className="flex gap-3">
                        <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                          <Image src={item.image || '/images/products/gold-ring.jpg'} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="text-sm font-semibold text-primary">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span><span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{shippingCharge === 0 ? <span className="text-green-600">Free</span> : formatPrice(shippingCharge)}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span><span className="text-primary">{formatPrice(finalTotal)}</span>
                      </div>
                    </div>
                  </div>
                  <Button type="submit" className="w-full mt-6" size="lg" disabled={isLoading}>
                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing...</> :
                      paymentMethod === 'COD' ? 'Place Order' : `Pay ${formatPrice(finalTotal)}`}
                  </Button>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground justify-center">
                    <Shield className="h-4 w-4" /><span>100% Secure Payment</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
