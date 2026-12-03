import { useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { DeliveryAndReviews } from './components/DeliveryAndReviews';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderSheet } from './components/OrderSheet';
import { ProductGrid } from './components/ProductGrid';
import { SizeGuide } from './components/SizeGuide';
import { Product } from './data/catalog';

export default function App() {
  const [orderDraft, setOrderDraft] = useState<{
    product: Product;
    size: string;
  } | null>(null);

  const handleSelectOrder = (product: Product, size: string) => {
    setOrderDraft({ product, size });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <BrandStory />
        <ProductGrid onSelectOrder={handleSelectOrder} />
        <SizeGuide />
        <DeliveryAndReviews />
        <FaqSection />
      </main>

      <Footer />

      <OrderSheet
        product={orderDraft?.product ?? null}
        initialSize={orderDraft?.size ?? 'L'}
        onClose={() => setOrderDraft(null)}
      />
    </div>
  );
}
