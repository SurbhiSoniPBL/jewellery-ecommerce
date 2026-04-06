import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
export default function Page() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-16 max-w-3xl">
          <h1 className="font-heading text-3xl font-bold mb-6">Page Coming Soon</h1>
          <p className="text-muted-foreground">Please contact us at info@legacylathe.in for more information.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
