'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { cartApi } from '@/lib/api';
import { useAuth } from './AuthContext';

interface CartItem {
  _id: string;
  product: string;
  name: string;
  price: number;
  image: string;
  metalType: string;
  metalPurity?: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user && token) {
      refreshCart();
    } else {
      setItems([]);
    }
  }, [user, token]);

  const refreshCart = async () => {
    if (!token) return;
    try {
      const data = await cartApi.get(token);
      setItems(data.data?.items || []);
    } catch {
      setItems([]);
    }
  };

  const addItem = async (productId: string, quantity = 1) => {
    if (!token) return;
    setIsLoading(true);
    try {
      const data = await cartApi.add(token, productId, quantity);
      setItems(data.data?.items || []);
    } finally {
      setIsLoading(false);
    }
  };

  const removeItem = async (productId: string) => {
    if (!token) return;
    setIsLoading(true);
    try {
      const data = await cartApi.remove(token, productId);
      setItems(data.data?.items || []);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!token) return;
    setIsLoading(true);
    try {
      const data = await cartApi.update(token, productId, quantity);
      setItems(data.data?.items || []);
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      await cartApi.clear(token);
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalItems, totalPrice, isLoading, addItem, removeItem, updateQuantity, clearCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
