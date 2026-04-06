'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { adminApi, pricingApi, formatPrice } from '@/lib/api';
import { toast } from 'sonner';
import { Package, ShoppingBag, Loader2, LogOut, Sparkles, IndianRupee } from 'lucide-react';

const orderStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800', confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800', shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-green-100 text-green-800', cancelled: 'bg-red-100 text-red-800',
};

export default function AdminDashboard() {
  const router = useRouter();
  const [adminToken, setAdminToken] = useState('');
  const [admin, setAdmin] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [customOrders, setCustomOrders] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPrice, setEditingPrice] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const adminData = localStorage.getItem('adminData');
    if (!token) { router.push('/admin/login'); return; }
    setAdminToken(token);
    if (adminData) setAdmin(JSON.parse(adminData));
    fetchAll(token);
  }, []);

  const fetchAll = async (token: string) => {
    setLoading(true);
    try {
      const [ordersRes, customRes, pricingRes] = await Promise.all([
        adminApi.getAllOrders(token),
        adminApi.getAllCustomOrders(token),
        pricingApi.getAll(),
      ]);
      setOrders(ordersRes.data || []);
      setCustomOrders(customRes.data || []);
      setPricing(pricingRes.data || []);
    } catch (err: any) {
      if (err.message?.includes('authorized')) { router.push('/admin/login'); }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await adminApi.updateOrderStatus(adminToken, orderId, status);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: status } : o));
      toast.success('Order status updated');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update');
    }
  };

  const handleUpdatePrice = async (priceId: string) => {
    if (!newPrice || isNaN(Number(newPrice))) { toast.error('Enter a valid price'); return; }
    try {
      await adminApi.updatePricing(adminToken, priceId, { pricePerGram: Number(newPrice) });
      setPricing(prev => prev.map(p => p._id === priceId ? { ...p, pricePerGram: Number(newPrice) } : p));
      setEditingPrice(null); setNewPrice('');
      toast.success('Price updated successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update price');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    router.push('/admin/login');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="font-heading text-xl font-bold text-primary">The Legacy Lathe — Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{admin?.name}</span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card><CardContent className="p-6">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <div><p className="text-sm text-muted-foreground">Total Orders</p><p className="text-2xl font-bold">{orders.length}</p></div>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              <div><p className="text-sm text-muted-foreground">Custom Orders</p><p className="text-2xl font-bold">{customOrders.length}</p></div>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Package className="h-8 w-8 text-green-600" />
              <div><p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-2xl font-bold">{orders.filter(o => o.orderStatus === 'delivered').length}</p></div>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6">
            <div className="flex items-center gap-3">
              <IndianRupee className="h-8 w-8 text-primary" />
              <div><p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-2xl font-bold">{formatPrice(orders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.totalAmount, 0))}</p></div>
            </div>
          </CardContent></Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="orders">
          <TabsList className="mb-6">
            <TabsTrigger value="orders">Regular Orders</TabsTrigger>
            <TabsTrigger value="custom">Custom Orders</TabsTrigger>
            <TabsTrigger value="pricing">Gold/Silver Pricing</TabsTrigger>
          </TabsList>

          {/* Regular Orders */}
          <TabsContent value="orders">
            <Card>
              <CardHeader><CardTitle>All Orders ({orders.length})</CardTitle></CardHeader>
              <CardContent>
                {orders.length === 0 ? <p className="text-muted-foreground text-center py-8">No orders yet</p> : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order._id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div>
                            <p className="font-semibold">#{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.user?.name || 'User'} · {new Date(order.createdAt).toLocaleDateString('en-IN')}
                            </p>
                            <p className="text-sm mt-1">{order.shippingAddress?.city}, {order.shippingAddress?.state}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">{formatPrice(order.totalAmount)}</p>
                            <p className="text-xs text-muted-foreground capitalize">{order.paymentMethod} · {order.paymentStatus}</p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-3 flex-wrap">
                          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${statusColors[order.orderStatus]}`}>{order.orderStatus}</span>
                          <Select value={order.orderStatus} onValueChange={v => handleUpdateOrderStatus(order._id, v)}>
                            <SelectTrigger className="w-40 h-8 text-xs"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {orderStatuses.map(s => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Custom Orders */}
          <TabsContent value="custom">
            <Card>
              <CardHeader><CardTitle>Custom Orders ({customOrders.length})</CardTitle></CardHeader>
              <CardContent>
                {customOrders.length === 0 ? <p className="text-muted-foreground text-center py-8">No custom orders yet</p> : (
                  <div className="space-y-4">
                    {customOrders.map(order => (
                      <div key={order._id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div>
                            <p className="font-semibold">#{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.user?.name || 'User'} · {new Date(order.createdAt).toLocaleDateString('en-IN')}
                            </p>
                            <p className="text-sm mt-1 capitalize">{order.jewelryType} · {order.metalType} {order.purity} · {order.metalWeight}g</p>
                            {order.hasStone && <p className="text-xs text-muted-foreground mt-1 capitalize">Stone: {order.stoneType}</p>}
                            <p className="text-sm mt-2 text-muted-foreground line-clamp-2">{order.designDescription}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">{formatPrice(order.totalPrice)}</p>
                            <p className="text-xs text-muted-foreground">Advance: {formatPrice(order.advanceAmount)}</p>
                            <p className={`text-xs mt-1 ${order.advancePaid ? 'text-green-600' : 'text-orange-600'}`}>
                              {order.advancePaid ? '✓ Advance Paid' : '⏳ Advance Pending'}
                            </p>
                          </div>
                        </div>
                        <div className="mt-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pricing */}
          <TabsContent value="pricing">
            <Card>
              <CardHeader><CardTitle>Metal Pricing (per gram)</CardTitle></CardHeader>
              <CardContent>
                {pricing.length === 0 ? <p className="text-muted-foreground text-center py-8">No pricing data. Run seed script first.</p> : (
                  <div className="space-y-4">
                    {pricing.map(p => (
                      <div key={p._id} className="flex items-center justify-between border rounded-lg p-4">
                        <div>
                          <p className="font-semibold capitalize">{p.metalType} — {p.purity}</p>
                          <p className="text-sm text-muted-foreground">
                            {p.metalType === 'diamond' ? `${formatPrice(p.pricePerCarat)}/carat` : `${formatPrice(p.pricePerGram)}/gram`}
                          </p>
                        </div>
                        {editingPrice === p._id ? (
                          <div className="flex items-center gap-2">
                            <input type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)}
                              className="w-28 px-3 py-2 border rounded-md text-sm" placeholder="New price" />
                            <Button size="sm" onClick={() => handleUpdatePrice(p._id)}>Save</Button>
                            <Button size="sm" variant="outline" onClick={() => { setEditingPrice(null); setNewPrice(''); }}>Cancel</Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline" onClick={() => {
                            setEditingPrice(p._id);
                            setNewPrice(String(p.pricePerGram || p.pricePerCarat || ''));
                          }}>Update Price</Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
