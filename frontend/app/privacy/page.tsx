import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';


export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Page Header */}
        <div className="bg-muted py-12">
          <div className="container mx-auto px-4">
            <h1 className="font-heading text-3xl lg:text-4xl font-bold mb-2">Terms &amp; Conditions</h1>
            <p className="text-muted-foreground">Last updated: March 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="prose prose-neutral max-w-none space-y-8">

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using The Legacy Lathe website (&quot;Site&quot;) and placing orders, you agree to be
                bound by these Terms &amp; Conditions. If you do not agree to all terms, please do not use our Site.
                These terms apply to all visitors, users, and customers.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">2. Products &amp; Pricing</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>All jewellery is BIS Hallmarked and certified for purity as described on the product page.</li>
                <li>Prices are listed in Indian Rupees (INR) and include applicable GST (3% on jewellery).</li>
                <li>Gold and silver prices are subject to market fluctuations. The price shown at the time of
                  placing your order is the final price for standard products.</li>
                <li>For custom jewellery, the price is calculated based on current metal rates at the time of
                  order confirmation and is locked in after 20% advance payment.</li>
                <li>We reserve the right to correct any pricing errors and will notify you before processing
                  the order.</li>
                <li>Product images are for illustrative purposes. Minor variations in colour and finish may
                  occur due to photography lighting.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">3. Orders &amp; Payment</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Orders are confirmed only after successful payment (UPI/Cards) or upon order placement for COD.</li>
                <li>We accept payments via UPI, Credit/Debit Cards, and Net Banking through Razorpay, and
                  Cash on Delivery (COD) for standard products.</li>
                <li>COD is available only for standard products. Custom jewellery orders require a 20%
                  advance payment online; COD is not available for custom orders.</li>
                <li>You will receive an order confirmation email/notification once your order is placed.</li>
                <li>We reserve the right to cancel any order in case of payment failure, stock unavailability,
                  or fraudulent activity. A full refund will be issued in such cases.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">4. Custom Jewellery Orders</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Custom jewellery requires a non-refundable 20% advance payment to initiate production.</li>
                <li>The remaining 80% is collected at the time of delivery.</li>
                <li>Custom orders take approximately 15–21 working days to complete.</li>
                <li>Once production begins, modifications to the design are not possible.</li>
                <li>Custom orders cannot be returned unless there is a manufacturing defect on our part.</li>
                <li>The final product may have slight variations from the described design due to the
                  handcrafted nature of jewellery.</li>
                <li>Metal prices for custom orders are locked at the time of advance payment.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">5. Shipping &amp; Delivery</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>We offer free shipping on orders above Rs. 50,000. A shipping charge of Rs. 500 applies
                  to orders below this amount.</li>
                <li>Standard delivery takes 5–7 working days. Expedited options may be available on request.</li>
                <li>All jewellery is shipped in insured, tamper-evident packaging.</li>
                <li>We ship across India. International shipping is not currently available.</li>
                <li>Risk of loss and title for products pass to you upon delivery to the carrier.</li>
                <li>Delivery dates are estimates and may vary due to factors beyond our control.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">6. Returns &amp; Exchange Policy</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Standard products may be returned within 15 days of delivery in their original, unworn
                  condition with all original packaging and certificates.</li>
                <li>To initiate a return, contact us at info@legacylathe.in with your order number.</li>
                <li>Refunds are processed within 7–10 working days after we receive and inspect the returned item.</li>
                <li>Items that are worn, damaged, resized, or altered cannot be returned.</li>
                <li><strong>Lifetime Exchange:</strong> We offer lifetime exchange of your jewellery at the
                  prevailing gold rate, subject to assessment of the piece&apos;s condition.</li>
                <li>Custom jewellery is non-returnable and non-refundable except in case of manufacturing defect.</li>
                <li>Making charges are non-refundable on returns.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">7. Warranty &amp; Certification</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>All gold jewellery is BIS Hallmarked as per Bureau of Indian Standards regulations.</li>
                <li>A certificate of authenticity and purity is provided with each purchase.</li>
                <li>We provide a 1-year warranty against manufacturing defects.</li>
                <li>The warranty does not cover damage from wear and tear, accidents, or improper care.</li>
                <li>Complimentary cleaning and polishing is available at our store within the warranty period.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">8. User Accounts</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>You must be at least 18 years old to create an account and make purchases.</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                <li>You agree to provide accurate and complete information when creating your account.</li>
                <li>We reserve the right to suspend or terminate accounts that violate these terms.</li>
                <li>Notify us immediately if you suspect any unauthorised access to your account.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">9. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content on this Site — including images, text, logos, product designs, and graphics — is the
                exclusive property of The Legacy Lathe and is protected by applicable intellectual property laws.
                You may not reproduce, distribute, or use any content without our prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">10. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the fullest extent permitted by law, The Legacy Lathe shall not be liable for any indirect,
                incidental, special, or consequential damages arising from your use of our website or products.
                Our total liability to you for any claim shall not exceed the amount paid by you for the
                specific product or service giving rise to the claim.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">11. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms &amp; Conditions are governed by and construed in accordance with the laws of India.
                Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Indore,
                Madhya Pradesh, India.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">12. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to update these Terms &amp; Conditions at any time. Changes will be posted
                on this page with a revised &quot;Last updated&quot; date. Continued use of our Site after changes
                constitutes acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold mb-4">13. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                For any questions regarding these Terms &amp; Conditions, please reach out to us:
              </p>
              <div className="mt-4 p-6 bg-muted rounded-lg space-y-2">
                <p className="font-semibold">The Legacy Lathe</p>
                <p className="text-muted-foreground">123, Jewellers Lane, Sarafa Bazaar, Indore</p>
                <p className="text-muted-foreground">Email: <a href="mailto:info@legacylathe.in" className="text-primary hover:underline">info@legacylathe.in</a></p>
                <p className="text-muted-foreground">Phone: +91 78987 65123</p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}