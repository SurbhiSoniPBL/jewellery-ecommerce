'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, orderApi } from '@/lib/api';
import { User, Package, Heart, Loader2 } from 'lucide-react';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/login?redirect=/dashboard/orders'); return; }
    if (user && token) {
      orderApi.getMyOrders(token)
        .then(d => setOrders(d.data || []))
        .catch(() => setOrders([]))
        .finally(() => setLoading(false));
    }
  }, [user, token, authLoading]);

  if (authLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-heading text-3xl font-bold mb-8">My Orders</h1>
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-md hover:bg-muted">
                      <User className="h-5 w-5" /><span>Profile</span>
                    </Link>
                    <Link href="/dashboard/orders" className="flex items-center gap-3 p-3 rounded-md bg-primary/10 text-primary">
                      <Package className="h-5 w-5" /><span>My Orders</span>
                    </Link>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Orders List */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="flex items-center justify-center py-16"><Loader2 className="h-8 w-8 animate-spin" /></div>
              ) : orders.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="font-heading text-xl font-semibold mb-2">No orders yet</h3>
                    <p className="text-muted-foreground mb-6">Start shopping to see your orders here.</p>
                    <Link href="/products"><Button>Browse Products</Button></Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <Card key={order._id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="font-semibold">Order #{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${statusColors[order.orderStatus] || 'bg-gray-100 text-gray-800'}`}>
                              {order.orderStatus}
                            </span>
                            <p className="font-semibold text-primary mt-1">{formatPrice(order.totalAmount)}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          {order.items?.map((item: any, idx: number) => (
                            <div key={idx} className="flex gap-3 items-center">
                              {item.image && (
                                <div className="relative w-14 h-14 rounded overflow-hidden flex-shrink-0">
                                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                              )}
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-muted-foreground">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm">
                          <span className="text-muted-foreground capitalize">
                            {order.paymentMethod} · {order.paymentStatus}
                          </span>
                          <span className="text-muted-foreground">
                            {order.shippingAddress?.city}, {order.shippingAddress?.state}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
