'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/lib/api';
import { toast } from 'sonner';
import { User, Package, Heart, Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, token, logout, updateUser, isLoading: authLoading } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [profile, setProfile] = useState({ name: '', phone: '' });
  const [address, setAddress] = useState({
    fullName: '', phone: '', addressLine1: '', addressLine2: '',
    city: '', state: '', pincode: '', landmark: '',
  });

  useEffect(() => {
    if (!authLoading && !user) router.push('/login?redirect=/dashboard');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      setProfile({ name: user.name || '', phone: user.phone || '' });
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
    }
  }, [user]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSaving(true);
    try {
      const data = await authApi.updateProfile(token, profile);
      updateUser(data.data || data);
      toast.success('Profile updated successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddressUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!/^\d{6}$/.test(address.pincode)) { toast.error('Please enter a valid 6-digit pincode'); return; }
    setIsSaving(true);
    try {
      const existingAddr = user?.addresses?.find((a: any) => a.isDefault) || user?.addresses?.[0];
      if (existingAddr?._id) {
        await authApi.updateAddress(token, existingAddr._id, { ...address, isDefault: true });
      } else {
        await authApi.addAddress(token, { ...address, isDefault: true });
      }
      toast.success('Address saved successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to save address');
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold">My Account</h1>
              <p className="text-muted-foreground">Welcome back, {user.name}!</p>
            </div>
            <Button variant="outline" onClick={logout}>Sign Out</Button>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-md bg-primary/10 text-primary">
                      <User className="h-5 w-5" /><span>Profile</span>
                    </Link>
                    <Link href="/dashboard/orders" className="flex items-center gap-3 p-3 rounded-md hover:bg-muted">
                      <Package className="h-5 w-5" /><span>My Orders</span>
                    </Link>
                    <Link href="/dashboard/wishlist" className="flex items-center gap-3 p-3 rounded-md hover:bg-muted">
                      <Heart className="h-5 w-5" /><span>Wishlist</span>
                    </Link>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="profile" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="address">Address</TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile Information</CardTitle>
                      <CardDescription>Update your personal details</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" value={profile.name}
                              onChange={e => setProfile({ ...profile, name: e.target.value })} required />
                          </div>
                          <div className="space-y-2">
                            <Label>Email</Label>
                            <Input value={user.email} disabled className="bg-muted" />
                          </div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-2">
                          <Label htmlFor="phone">Mobile Number</Label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm text-muted-foreground">+91</span>
                            <Input id="phone" type="tel" className="rounded-l-none"
                              value={profile.phone}
                              onChange={e => setProfile({ ...profile, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} />
                          </div>
                        </div>
                        <Button type="submit" disabled={isSaving}>
                          {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Changes'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="address">
                  <Card>
                    <CardHeader>
                      <CardTitle>Shipping Address</CardTitle>
                      <CardDescription>Manage your default delivery address</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAddressUpdate} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name *</Label>
                            <Input id="fullName" value={address.fullName}
                              onChange={e => setAddress({ ...address, fullName: e.target.value })} required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="addrPhone">Phone *</Label>
                            <Input id="addrPhone" value={address.phone}
                              onChange={e => setAddress({ ...address, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} required />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Street Address *</Label>
                          <Input placeholder="House/Flat No., Building, Street" value={address.addressLine1}
                            onChange={e => setAddress({ ...address, addressLine1: e.target.value })} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Landmark (Optional)</Label>
                          <Input placeholder="Near..." value={address.landmark}
                            onChange={e => setAddress({ ...address, landmark: e.target.value })} />
                        </div>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label>City *</Label>
                            <Input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} required />
                          </div>
                          <div className="space-y-2">
                            <Label>State *</Label>
                            <Input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} required />
                          </div>
                          <div className="space-y-2">
                            <Label>Pincode *</Label>
                            <Input value={address.pincode}
                              onChange={e => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} required />
                          </div>
                        </div>
                        <Button type="submit" disabled={isSaving}>
                          {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Address'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
