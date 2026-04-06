import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Truck, Shield, RefreshCw } from 'lucide-react';

const categories = [
  { name: 'Rings', image: '/images/products/gold-ring.jpg', href: '/products?category=rings' },
  { name: 'Necklaces', image: '/images/products/gold-necklace.jpg', href: '/products?category=necklaces' },
  { name: 'Earrings', image: '/images/products/gold-earrings.jpg', href: '/products?category=earrings' },
  { name: 'Bangles', image: '/images/products/gold-bangle.jpg', href: '/products?category=bangles' },
  { name: 'Bracelets', image: '/images/products/gold-bracelet.jpg', href: '/products?category=bracelets' },
  { name: 'Chains', image: '/images/products/gold-chain.jpg', href: '/products?category=chains' },
];

const featuredProducts = [
  { id: '1', name: 'Royal Gold Necklace', price: 125000, image: '/images/products/gold-necklace.jpg', metal: 'Gold 22K' },
  { id: '2', name: 'Diamond Solitaire Ring', price: 85000, image: '/images/products/diamond-ring.jpg', metal: 'Gold 18K' },
  { id: '3', name: 'Traditional Bangles Set', price: 95000, image: '/images/products/gold-bangle.jpg', metal: 'Gold 22K' },
  { id: '4', name: 'Men\'s Classic Chain', price: 78000, image: '/images/products/gold-chain.jpg', metal: 'Gold 22K' },
];

const features = [
  { icon: Shield, title: 'BIS Hallmarked', description: 'All gold jewellery is BIS certified' },
  { icon: Truck, title: 'Free Shipping', description: 'On orders above Rs.50,000' },
  { icon: RefreshCw, title: 'Easy Returns', description: '15 days return policy' },
  { icon: Sparkles, title: 'Lifetime Exchange', description: 'Exchange at current gold rate' },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
          <Image
            src="/images/hero-banner.jpg"
            alt="Luxury Jewellery Collection"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-xl">
                <p className="text-gold-light font-medium mb-4 tracking-wider uppercase">
                  Timeless Elegance
                </p>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  Crafted with Passion, Worn with Pride
                </h1>
                <p className="text-white/80 text-lg mb-8">
                  Discover our exquisite collection of handcrafted gold, silver and diamond jewellery. 
                  Each piece tells a story of tradition and modern elegance.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/products">
                    <Button size="lg" className="text-base">
                      Explore Collection
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/customize">
                    <Button size="lg" variant="outline" className="text-base bg-white/10 border-white text-white hover:bg-white hover:text-foreground">
                      Custom Design
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-8 border-b border-border bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
                Shop by Category
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore our diverse collection of handcrafted jewellery, each piece designed to 
                celebrate your unique style.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group relative aspect-square rounded-lg overflow-hidden"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-heading text-xl font-semibold text-white">
                      {category.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Shop by Gender */}
        <section className="py-16 lg:py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Women */}
              <Link href="/products?gender=women" className="group relative h-[400px] rounded-xl overflow-hidden">
                <Image
                  src="/images/category-women.jpg"
                  alt="Women's Jewellery"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="font-heading text-3xl font-bold text-white mb-2">
                    Women&apos;s Collection
                  </h3>
                  <p className="text-white/80 mb-4">
                    Elegant designs for the modern woman
                  </p>
                  <Button variant="secondary">
                    Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Link>

              {/* Men */}
              <Link href="/products?gender=men" className="group relative h-[400px] rounded-xl overflow-hidden">
                <Image
                  src="/images/category-men.jpg"
                  alt="Men's Jewellery"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="font-heading text-3xl font-bold text-white mb-2">
                    Men&apos;s Collection
                  </h3>
                  <p className="text-white/80 mb-4">
                    Bold and sophisticated pieces
                  </p>
                  <Button variant="secondary">
                    Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-2">
                  Featured Collection
                </h2>
                <p className="text-muted-foreground">
                  Handpicked pieces from our latest collection
                </p>
              </div>
              <Link href="/products">
                <Button variant="outline">
                  View All <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group"
                >
                  <div className="bg-card rounded-lg overflow-hidden card-hover border border-border">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground mb-1">{product.metal}</p>
                      <h3 className="font-heading font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-2 font-semibold text-primary">
                        {new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          maximumFractionDigits: 0,
                        }).format(product.price)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Design CTA */}
        <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6">
                  Design Your Dream Jewellery
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-6">
                  Create a unique piece that reflects your style. Choose your metal, 
                  stones, and design to bring your vision to life. Our master craftsmen 
                  will create a masterpiece just for you.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5" />
                    <span>Choose from Gold, Silver or Platinum</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5" />
                    <span>Add diamonds, rubies, emeralds or other stones</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5" />
                    <span>Preview your design in 3D</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5" />
                    <span>Pay only 20% to confirm your order</span>
                  </li>
                </ul>
                <Link href="/customize">
                  <Button size="lg" variant="secondary">
                    Start Designing
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
              <div className="relative h-[400px] rounded-xl overflow-hidden">
                <Image
                  src="/images/custom-jewelry.jpg"
                  alt="Custom Jewellery Design"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
                Why Choose Us
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Trusted by thousands of customers across India for over three decades
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">100% Certified</h3>
                <p className="text-muted-foreground">
                  All our gold jewellery is BIS Hallmarked and certified for purity and authenticity.
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">Master Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Each piece is handcrafted by skilled artisans with decades of experience.
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <RefreshCw className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">Lifetime Exchange</h3>
                <p className="text-muted-foreground">
                  Exchange your old jewellery at the current gold rate anytime.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
