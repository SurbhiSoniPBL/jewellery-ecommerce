'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SlidersHorizontal, Grid3X3, LayoutGrid, Loader2 } from 'lucide-react';
import { formatPrice, productApi, categoryApi } from '@/lib/api';

const metals = ['All', 'Gold', 'Silver'];
const purities = ['All', '24K', '22K', '18K', '14K', '925'];

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [gridSize, setGridSize] = useState<'small' | 'large'>('large');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'All',
    metal: 'All',
    purity: 'All',
    gender: searchParams.get('gender') || 'all',
  });

  useEffect(() => {
    categoryApi.getAll().then(d => setCategories(d.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters, sortBy, priceRange]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.gender !== 'all') params.set('gender', filters.gender);
      if (filters.metal !== 'All') params.set('metalType', filters.metal.toLowerCase());
      if (filters.purity !== 'All') params.set('purity', filters.purity);
      if (priceRange[0] > 0) params.set('minPrice', priceRange[0].toString());
      if (priceRange[1] < 500000) params.set('maxPrice', priceRange[1].toString());
      if (sortBy === 'price-low') params.set('sort', 'price_low');
      else if (sortBy === 'price-high') params.set('sort', 'price_high');
      params.set('limit', '50');

      const data = await productApi.getAll(params.toString());
      let prods = data.data || [];

      // Client-side category filter (by category name since we have slug/name)
      if (filters.category !== 'All') {
        prods = prods.filter((p: any) =>
          (p.category?.slug || p.category?.name || '').toLowerCase() === filters.category.toLowerCase()
        );
      }
      setProducts(prods);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const categoryNames = ['All', ...categories.map((c: any) => c.name)];

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-heading font-semibold mb-3">Category</h4>
        <div className="space-y-2">
          {categoryNames.map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox id={`cat-${cat}`} checked={filters.category === cat}
                onCheckedChange={() => setFilters({ ...filters, category: cat })} />
              <Label htmlFor={`cat-${cat}`} className="cursor-pointer">{cat}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-3">Metal</h4>
        <div className="space-y-2">
          {metals.map((metal) => (
            <div key={metal} className="flex items-center gap-2">
              <Checkbox id={`metal-${metal}`} checked={filters.metal === metal}
                onCheckedChange={() => setFilters({ ...filters, metal: metal })} />
              <Label htmlFor={`metal-${metal}`} className="cursor-pointer">{metal}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-3">Purity</h4>
        <div className="space-y-2">
          {purities.map((purity) => (
            <div key={purity} className="flex items-center gap-2">
              <Checkbox id={`purity-${purity}`} checked={filters.purity === purity}
                onCheckedChange={() => setFilters({ ...filters, purity: purity })} />
              <Label htmlFor={`purity-${purity}`} className="cursor-pointer">{purity}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-3">Gender</h4>
        <div className="space-y-2">
          {['all', 'women', 'men'].map((gender) => (
            <div key={gender} className="flex items-center gap-2">
              <Checkbox id={`gender-${gender}`} checked={filters.gender === gender}
                onCheckedChange={() => setFilters({ ...filters, gender: gender })} />
              <Label htmlFor={`gender-${gender}`} className="cursor-pointer capitalize">
                {gender === 'all' ? 'All' : gender === 'women' ? "Women's" : "Men's"}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-3">Price Range</h4>
        <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={500000} step={5000} className="mb-4" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={() => {
        setFilters({ category: 'All', metal: 'All', purity: 'All', gender: 'all' });
        setPriceRange([0, 500000]);
      }}>
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="bg-muted py-12">
          <div className="container mx-auto px-4">
            <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-2">
              {filters.gender !== 'all' ? `${filters.gender === 'women' ? "Women's" : "Men's"} Jewellery` : 'All Collections'}
            </h1>
            <p className="text-muted-foreground">Discover our exquisite collection of handcrafted jewellery</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar />
            </aside>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-6 gap-4">
                <p className="text-muted-foreground">Showing {products.length} products</p>
                <div className="flex items-center gap-4">
                  <Sheet>
                    <SheetTrigger asChild className="lg:hidden">
                      <Button variant="outline" size="sm">
                        <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 overflow-y-auto">
                      <h3 className="font-heading text-lg font-semibold mb-6">Filters</h3>
                      <FilterSidebar />
                    </SheetContent>
                  </Sheet>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40"><SelectValue placeholder="Sort by" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="hidden sm:flex items-center border rounded-md">
                    <Button variant={gridSize === 'large' ? 'secondary' : 'ghost'} size="sm" onClick={() => setGridSize('large')}>
                      <LayoutGrid className="h-4 w-4" />
                    </Button>
                    <Button variant={gridSize === 'small' ? 'secondary' : 'ghost'} size="sm" onClick={() => setGridSize('small')}>
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : products.length > 0 ? (
                <div className={`grid gap-6 ${gridSize === 'large' ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-3 lg:grid-cols-4'}`}>
                  {products.map((product) => (
                    <ProductCard key={product._id} product={{
                      ...product,
                      price: product.totalPrice,
                      images: product.images || [],
                      metalPurity: product.purity,
                    }} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
                  <Button variant="link" onClick={() => {
                    setFilters({ category: 'All', metal: 'All', purity: 'All', gender: 'all' });
                    setPriceRange([0, 500000]);
                  }}>Clear all filters</Button>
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

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
      <ProductsContent />
    </Suspense>
  );
}
