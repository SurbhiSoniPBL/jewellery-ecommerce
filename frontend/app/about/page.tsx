// import React from 'react';

// export default function AboutPage() {
//   return (
//     // The background-image should point to a specific file in your public directory.
//     // For this example, I'm using a Tailwind arbitrary property for a very subtle grid that suggests craftsmanship,
//     // until you create or find your perfect background pattern image.
//     <div className="min-h-screen relative bg-[#111111] text-[#E5E5E5] font-sans">
      
//       {/* Here is where you'd link your actual background pattern image.
//          I've prepared a placeholder gradient and text that mimics the premium gold filigree and
//          engraving feel without needing an actual image file yet.
//          To use a real image (e.g., 'gold-background.png'):
//          1. Place the image in your /public directory.
//          2. Update the className line to: className="absolute inset-0 z-0 bg-[url('/gold-background.png')] bg-cover bg-center opacity-30"
//       */}
//       <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1a1a1a] via-[#111111] to-[#1a1a1a] opacity-60">
//         {/* Placeholder subtle text pattern in background */}
//         <div className="absolute top-1/4 left-1/4 text-[240px] font-extrabold text-[#9A7D0A] opacity-5 select-none pointer-events-none tracking-tight">
//           LATHE CRAFT
//         </div>
//       </div>

//       {/* Main content container with relative positioning to be above the background */}
//       <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-32">
        
//         {/* Main Title Section - Minimal & Strong */}
//         <header className="mb-24 text-center">
//           <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-5">
//             The Legacy Lathe
//           </h1>
//           {/* Subtle gold-toned tagline */}
//           <p className="text-xl text-[#B59410] font-medium tracking-tight">
//             Engineering. Tradition. Excellence.
//           </p>
//           {/* A minimal separator with a hint of gold */}
//           <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-[#9A7D0A] to-transparent mx-auto mt-8 opacity-60"></div>
//         </header>

//         {/* Content Section - Minimal 1-column layout */}
//         <section className="space-y-16">
//           <div className="md:w-3/4 mx-auto text-lg leading-relaxed space-y-6">
//             <h2 className="text-3xl font-bold mb-5 tracking-tight">Precision. Tradition. Innovation.</h2>
//             <p className="text-zinc-300">
//               Founded on the principles of timeless craftsmanship, <strong>The Legacy Lathe</strong> 
//               was born from a passion for turning raw materials into functional art. We believe 
//               that every piece tells a story, and every cut matters.
//             </p>
//             <p className="text-zinc-300">
//               For us, craftsmanship isn’t just a skill—it’s a commitment to quality that spans 
//               generations. We merge traditional mastery with innovative technology to create tools 
//               and parts that set a new standard of excellence.
//             </p>
//           </div>

//           {/* Key pillars - Minimal 3-column grid for 'Why Choose Us' */}
//           <div className="border-t border-zinc-700/50 pt-16">
//             <h3 className="text-2xl font-bold mb-10 text-center tracking-tight">Built for Craft. Chosen for Excellence.</h3>
//             <div className="grid sm:grid-cols-3 gap-12 text-center md:px-10">
//               {/* Feature 1 */}
//               <div className="space-y-4">
//                 <div className="text-4xl text-[#B59410]">🛠️</div>
//                 <h4 className="font-semibold text-xl">Quality Tools</h4>
//                 <p className="text-zinc-400 text-base leading-relaxed">Sourced from the finest materials to ensure unwavering performance and longevity.</p>
//               </div>
              
//               {/* Feature 2 */}
//               <div className="space-y-4">
//                 <div className="text-4xl text-[#B59410]">🤝</div>
//                 <h4 className="font-semibold text-xl">Expert Community</h4>
//                 <p className="text-zinc-400 text-base leading-relaxed">Connect with a network of skilled makers to share knowledge, inspiration, and expertise.</p>
//               </div>
              
//               {/* Feature 3 */}
//               <div className="space-y-4">
//                 <div className="text-4xl text-[#B59410]">✨</div>
//                 <h4 className="font-semibold text-xl">Our Guarantee</h4>
//                 <p className="text-zinc-400 text-base leading-relaxed">We back every product with a promise of precision and dedication to your craft.</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Minimal Footer Spacer */}
//         <footer className="mt-32 border-t border-zinc-800/50 pt-12 text-center text-zinc-600">
//           <p className="text-sm">© {new Date().getFullYear()} The Legacy Lathe. Crafted with care.</p>
//         </footer>

//       </div>
//     </div>
//   );
// }

import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Shield, Sparkles, RefreshCw, Truck, Award, Users, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>

        {/* Hero */}
        <section className="relative h-[400px] overflow-hidden">
          <Image
            src="/images/hero-banner.jpg"
            alt="About The Legacy Lathe"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div>
              <p className="text-primary font-medium tracking-widest uppercase mb-3 text-sm">
                Est. 1985
              </p>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                About The Legacy Lathe
              </h1>
              <p className="text-white/80 text-lg max-w-xl mx-auto">
                Three decades of crafting timeless jewellery with passion, tradition and elegance.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-[420px] rounded-xl overflow-hidden">
                <Image
                  src="/images/about-craftsman.jpg"
                  alt="Our Craftsman"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-primary font-medium tracking-wider uppercase text-sm mb-3">
                  Our Story
                </p>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6">
                  Crafted with Passion Since 1985
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Legacy Lathe was founded in 1985 in the heart of Indore's famous Sarafa Bazaar by master goldsmith Ramesh Sharma. 
                  What started as a small workshop with a single lathe machine has grown into one of the most trusted jewellery brands in central India.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For over three decades, we have been creating handcrafted gold, silver and diamond jewellery that celebrates 
                  the rich traditions of Indian craftsmanship while embracing modern elegance. Every piece is a labor of love, 
                  made by skilled artisans who have inherited their craft through generations.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Today, The Legacy Lathe serves thousands of families across India, helping them mark their most precious 
                  moments — weddings, anniversaries, and milestones — with jewellery that will be cherished for generations.
                </p>
                <Link href="/products">
                  <Button size="lg">
                    Explore Our Collection <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { number: '38+', label: 'Years of Experience' },
                { number: '50,000+', label: 'Happy Customers' },
                { number: '10,000+', label: 'Pieces Crafted' },
                { number: '100%', label: 'BIS Hallmarked' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-4xl font-bold mb-2">{stat.number}</p>
                  <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-primary font-medium tracking-wider uppercase text-sm mb-3">Why Choose Us</p>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
                Our Promise to You
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We are committed to delivering not just jewellery, but an experience of trust, 
                quality and timeless beauty.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Shield,
                  title: 'BIS Hallmarked',
                  desc: 'Every gold piece is BIS certified for purity and authenticity. You can trust what you buy.'
                },
                {
                  icon: Sparkles,
                  title: 'Master Craftsmanship',
                  desc: 'Handcrafted by skilled artisans with decades of experience in traditional jewellery making.'
                },
                {
                  icon: RefreshCw,
                  title: 'Lifetime Exchange',
                  desc: 'Exchange your old jewellery at the current gold rate anytime, no questions asked.'
                },
                {
                  icon: Truck,
                  title: 'Free Shipping',
                  desc: 'Free insured shipping on all orders above Rs.50,000 across India.'
                },
                {
                  icon: Award,
                  title: 'Custom Designs',
                  desc: 'Bring your dream jewellery to life with our custom design service. Your vision, our craft.'
                },
                {
                  icon: Users,
                  title: 'Trusted by Families',
                  desc: 'Over 50,000 families trust us for their most important occasions across three generations.'
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-6 rounded-xl border border-border bg-card">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Design CTA */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Want Something Unique?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Our custom jewellery service lets you design your dream piece from scratch. 
              Choose your metal, stones, and style — we'll craft it to perfection.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/customize">
                <Button size="lg">
                  Start Custom Design <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="outline">
                  Browse Collection
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold mb-4">Visit Us</h2>
              <p className="text-muted-foreground">Come experience our collection in person at our store</p>
            </div>
            <div className="max-w-2xl mx-auto grid md:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold mb-2">Address</h4>
                <p className="text-muted-foreground text-sm">123, Jewellers Lane, Sarafa Bazaar, Indore, MP</p>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold mb-2">Phone</h4>
                <p className="text-muted-foreground text-sm">+91 78987 65123</p>
                <p className="text-muted-foreground text-sm">Mon–Sat, 10am–8pm</p>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold mb-2">Email</h4>
                <p className="text-muted-foreground text-sm">info@legacylathe.in</p>
                <p className="text-muted-foreground text-sm">Reply within 24 hours</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}