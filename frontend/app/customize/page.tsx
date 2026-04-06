'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, customApi, paymentApi } from '@/lib/api';
import { toast } from 'sonner';
import { Sparkles, RotateCcw, ArrowRight, Check, Info, Loader2 } from 'lucide-react';

declare global { interface Window { Razorpay: any; } }

const jewelleryTypes = [
  { id: 'ring', name: 'Ring', baseWeight: { min: 3, max: 15 }, image: '/images/products/gold-ring.jpg' },
  { id: 'necklace', name: 'Necklace', baseWeight: { min: 10, max: 80 }, image: '/images/products/gold-necklace.jpg' },
  { id: 'bracelet', name: 'Bracelet', baseWeight: { min: 8, max: 40 }, image: '/images/products/gold-bracelet.jpg' },
  { id: 'bangle', name: 'Bangle', baseWeight: { min: 10, max: 30 }, image: '/images/products/gold-bangle.jpg' },
  { id: 'earring', name: 'Earrings', baseWeight: { min: 4, max: 20 }, image: '/images/products/gold-earrings.jpg' },
  { id: 'chain', name: 'Chain', baseWeight: { min: 15, max: 60 }, image: '/images/products/gold-chain.jpg' },
];

const metalOptions = [
  { id: 'gold', name: 'Gold', purities: ['24K', '22K', '18K', '14K'] },
  { id: 'silver', name: 'Silver', purities: ['925'] },
];

const stoneOptions = [
  { id: 'none', name: 'No Stone' },
  { id: 'diamond', name: 'Diamond' },
  { id: 'ruby', name: 'Ruby' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'sapphire', name: 'Sapphire' },
];

export default function CustomizePage() {
  const router = useRouter();
  const { user, token } = useAuth();
  const [step, setStep] = useState(1);
  const [calcLoading, setCalcLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [config, setConfig] = useState({
    type: 'ring', metal: 'gold', purity: '22K', weight: 5,
    stone: 'none', stoneWeight: 0.3, stoneCount: 1,
    gender: 'women', description: '',
  });
  const [address, setAddress] = useState({
    fullName: '', phone: '', addressLine1: '', city: '', state: '', pincode: '',
  });
  const [price, setPrice] = useState<any>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Pre-fill user info
  useEffect(() => {
    if (user) {
      const defaultAddr = user.addresses?.find((a: any) => a.isDefault) || user.addresses?.[0];
      if (defaultAddr) {
        setAddress({ fullName: defaultAddr.fullName || user.name, phone: defaultAddr.phone || user.phone,
          addressLine1: defaultAddr.addressLine1, city: defaultAddr.city,
          state: defaultAddr.state, pincode: defaultAddr.pincode });
      } else {
        setAddress(prev => ({ ...prev, fullName: user.name, phone: user.phone }));
      }
    }
  }, [user]);

  const calculatePrice = async () => {
    setCalcLoading(true);
    try {
      const data = await customApi.calculatePrice({
        metalType: config.metal,
        purity: config.purity,
        metalWeight: config.weight,
        hasStone: config.stone !== 'none',
        stoneType: config.stone !== 'none' ? config.stone : 'none',
        stoneWeight: config.stone !== 'none' ? config.stoneWeight * config.stoneCount : 0,
        makingChargePercent: 15,
      });
      setPrice(data.data);
    } catch (err: any) {
      toast.error(err.message || 'Failed to calculate price');
    } finally {
      setCalcLoading(false);
    }
  };

  useEffect(() => {
    if (step >= 3 && config.description.length > 0) calculatePrice();
  }, [config.metal, config.purity, config.weight, config.stone, config.stoneWeight, config.stoneCount]);

  const selectedType = jewelleryTypes.find(t => t.id === config.type);
  const selectedMetal = metalOptions.find(m => m.id === config.metal);

  const handleProceed = async () => {
    if (!user) { toast.error('Please login to place a custom order'); router.push('/login?redirect=/customize'); return; }
    if (!config.description.trim()) { toast.error('Please add a design description'); return; }
    if (!price) { await calculatePrice(); return; }
    setShowAddressForm(true);
  };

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

  const handleConfirmOrder = async () => {
    if (!address.fullName || !address.addressLine1 || !address.city || !address.state || !address.pincode) {
      toast.error('Please fill in all address fields'); return;
    }
    if (!token) { toast.error('Please login again'); return; }
    setOrderLoading(true);
    try {
      // Create custom order in backend
      const orderRes = await customApi.createOrder(token, {
        jewelryType: config.type,
        gender: config.gender,
        metalType: config.metal,
        purity: config.purity,
        metalWeight: config.weight,
        hasStone: config.stone !== 'none',
        stoneType: config.stone,
        stoneWeight: config.stone !== 'none' ? config.stoneWeight : 0,
        stonePieces: config.stone !== 'none' ? config.stoneCount : 0,
        designDescription: config.description,
        shippingAddress: address,
      });
      const customOrder = orderRes.data.order;

      // Load Razorpay for 20% advance
      const loaded = await loadRazorpay();
      if (!loaded) { toast.error('Failed to load payment gateway'); return; }

      const advancePayRes = await paymentApi.createAdvanceOrder(token, customOrder._id);
      const payData = advancePayRes.data;

      const options = {
        key: payData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: payData.amount,
        currency: payData.currency,
        name: 'The Legacy Lathe',
        description: 'Custom Jewellery - 20% Advance',
        order_id: payData.orderId,
        handler: async (response: any) => {
          try {
            await paymentApi.verify(token, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: customOrder._id,
              orderType: 'custom-advance',
            });
            toast.success('Advance paid! Your custom order is confirmed.');
            router.push('/dashboard/orders');
          } catch {
            toast.error('Payment verification failed');
          }
        },
        prefill: { name: user?.name, contact: address.phone },
        theme: { color: '#b45309' },
        modal: { ondismiss: () => { setOrderLoading(false); } },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      toast.error(err.message || 'Failed to place order');
      setOrderLoading(false);
    }
  };

  const resetConfig = () => {
    setConfig({ type: 'ring', metal: 'gold', purity: '22K', weight: 5, stone: 'none', stoneWeight: 0.3, stoneCount: 1, gender: 'women', description: '' });
    setPrice(null); setStep(1); setShowAddressForm(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <Sparkles className="h-12 w-12 mx-auto mb-4" />
            <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-4">Design Your Dream Jewellery</h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Create a unique piece. Choose your metal, stones, and describe your design.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Step 1: Type */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                      {step > 1 ? <Check className="h-4 w-4" /> : '1'}
                    </span>
                    Select Jewellery Type
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {jewelleryTypes.map((type) => (
                      <button key={type.id}
                        onClick={() => { setConfig({ ...config, type: type.id, weight: type.baseWeight.min }); setStep(Math.max(step, 2)); }}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${config.type === type.id ? 'border-primary ring-2 ring-primary/30' : 'border-border hover:border-primary/50'}`}>
                        <Image src={type.image} alt={type.name} fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                          <span className="text-white text-xs font-medium">{type.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  {/* Gender */}
                  <div className="mt-4">
                    <Label className="mb-2 block">For</Label>
                    <RadioGroup value={config.gender} onValueChange={v => setConfig({ ...config, gender: v })} className="flex gap-4">
                      <div className="flex items-center gap-2"><RadioGroupItem value="women" id="women" /><Label htmlFor="women">Women</Label></div>
                      <div className="flex items-center gap-2"><RadioGroupItem value="men" id="men" /><Label htmlFor="men">Men</Label></div>
                      <div className="flex items-center gap-2"><RadioGroupItem value="unisex" id="unisex" /><Label htmlFor="unisex">Unisex</Label></div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              {/* Step 2: Metal & Weight */}
              <Card className={step >= 2 ? '' : 'opacity-50'}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                      {step > 2 ? <Check className="h-4 w-4" /> : '2'}
                    </span>
                    Choose Metal & Purity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="mb-3 block">Metal Type</Label>
                    <RadioGroup value={config.metal} onValueChange={v => {
                      const metal = metalOptions.find(m => m.id === v);
                      setConfig({ ...config, metal: v, purity: metal?.purities[0] || '' });
                      setStep(Math.max(step, 3));
                    }} className="flex gap-4">
                      {metalOptions.map(metal => (
                        <div key={metal.id} className="flex items-center gap-2">
                          <RadioGroupItem value={metal.id} id={metal.id} />
                          <Label htmlFor={metal.id} className="cursor-pointer">{metal.name}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  <div>
                    <Label className="mb-3 block">Purity</Label>
                    <RadioGroup value={config.purity} onValueChange={v => setConfig({ ...config, purity: v })} className="flex gap-4 flex-wrap">
                      {selectedMetal?.purities.map(purity => (
                        <div key={purity} className="flex items-center gap-2">
                          <RadioGroupItem value={purity} id={`purity-${purity}`} />
                          <Label htmlFor={`purity-${purity}`} className="cursor-pointer">{purity}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  <div>
                    <Label className="mb-3 block">Weight: {config.weight} grams</Label>
                    <Slider value={[config.weight]} onValueChange={([v]) => setConfig({ ...config, weight: v })}
                      min={selectedType?.baseWeight.min || 1} max={selectedType?.baseWeight.max || 100} step={0.5} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{selectedType?.baseWeight.min}g</span><span>{selectedType?.baseWeight.max}g</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3: Stone */}
              <Card className={step >= 3 ? '' : 'opacity-50'}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                      {step > 3 ? <Check className="h-4 w-4" /> : '3'}
                    </span>
                    Add Stone (Optional)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={config.stone} onValueChange={v => { setConfig({ ...config, stone: v }); setStep(Math.max(step, 4)); }} className="flex gap-4 flex-wrap">
                    {stoneOptions.map(stone => (
                      <div key={stone.id} className="flex items-center gap-2">
                        <RadioGroupItem value={stone.id} id={`stone-${stone.id}`} />
                        <Label htmlFor={`stone-${stone.id}`} className="cursor-pointer">{stone.name}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  {config.stone !== 'none' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="mb-2 block">Stone Weight (carats): {config.stoneWeight}</Label>
                        <Slider value={[config.stoneWeight]} onValueChange={([v]) => setConfig({ ...config, stoneWeight: v })} min={0.1} max={2} step={0.1} />
                      </div>
                      <div>
                        <Label className="mb-2 block">Number of Stones: {config.stoneCount}</Label>
                        <Slider value={[config.stoneCount]} onValueChange={([v]) => setConfig({ ...config, stoneCount: v })} min={1} max={10} step={1} />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Step 4: Description */}
              <Card className={step >= 4 ? '' : 'opacity-50'}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">4</span>
                    Design Description *
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea placeholder="Describe your design in detail. Include any specific patterns, engravings, size requirements, or inspirations you have in mind..."
                    value={config.description} onChange={e => setConfig({ ...config, description: e.target.value })}
                    className="min-h-[120px]" rows={5}
                    onBlur={() => { if (config.description.length > 0) calculatePrice(); }} />
                  <p className="text-xs text-muted-foreground mt-2">
                    {config.description.length}/500 characters. Be as detailed as possible for accurate pricing.
                  </p>
                </CardContent>
              </Card>

              {/* Address Form (shown after proceed) */}
              {showAddressForm && (
                <Card>
                  <CardHeader><CardTitle>Shipping Address</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name *</Label>
                        <Input value={address.fullName} onChange={e => setAddress({ ...address, fullName: e.target.value })} placeholder="Full name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone *</Label>
                        <Input value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="10-digit mobile" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Street Address *</Label>
                      <Input value={address.addressLine1} onChange={e => setAddress({ ...address, addressLine1: e.target.value })} placeholder="House/Flat No., Building, Street" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>City *</Label>
                        <Input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="City" />
                      </div>
                      <div className="space-y-2">
                        <Label>State *</Label>
                        <Input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="State" />
                      </div>
                      <div className="space-y-2">
                        <Label>Pincode *</Label>
                        <Input value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} placeholder="6-digit" />
                      </div>
                    </div>
                    <Button className="w-full" size="lg" onClick={handleConfirmOrder} disabled={orderLoading}>
                      {orderLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing...</> : `Pay ${price ? formatPrice(price.advanceAmount) : ''} Advance (20%)`}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Price Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card>
                  <CardHeader><CardTitle>Price Estimate</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-4">
                      <Image src={selectedType?.image || '/images/products/gold-ring.jpg'} alt="Preview" fill className="object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/60 text-white px-4 py-2 rounded-lg text-sm">Preview</div>
                      </div>
                    </div>

                    {calcLoading ? (
                      <div className="flex items-center justify-center py-4"><Loader2 className="h-6 w-6 animate-spin" /></div>
                    ) : price ? (
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Metal Cost ({config.weight}g {config.purity})</span>
                          <span>{formatPrice(price.metalPrice)}</span>
                        </div>
                        {config.stone !== 'none' && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Stone Cost</span>
                            <span>{formatPrice(price.stonePrice)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Making Charges (15%)</span>
                          <span>{formatPrice(price.makingCharge)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">GST (3%)</span>
                          <span>{formatPrice(price.gst)}</span>
                        </div>
                        <div className="border-t pt-2 mt-2">
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total</span>
                            <span className="text-primary">{formatPrice(price.totalPrice)}</span>
                          </div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-4">
                          <div className="flex items-start gap-2">
                            <Info className="h-5 w-5 text-primary mt-0.5" />
                            <div>
                              <p className="font-medium text-sm">Pay 20% to Confirm</p>
                              <p className="text-xs text-muted-foreground">
                                Pay {formatPrice(price.advanceAmount)} now. Remaining {formatPrice(price.remainingAmount)} at delivery.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        Complete the design options to see price estimate
                      </p>
                    )}

                    <div className="space-y-3 pt-2">
                      {!showAddressForm && (
                        <Button className="w-full" size="lg" onClick={handleProceed} disabled={calcLoading || step < 4 || !config.description}>
                          {calcLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Calculating...</> :
                            price ? `Proceed to Pay ${formatPrice(price.advanceAmount)}` : 'Calculate Price'}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="outline" className="w-full" onClick={resetConfig}>
                        <RotateCcw className="mr-2 h-4 w-4" /> Reset Design
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}


