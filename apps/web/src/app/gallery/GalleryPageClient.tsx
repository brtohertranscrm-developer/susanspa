'use client';

import React from 'react';
import type { galleryPage, PageContent } from '@susan/contracts/content';
import { Header } from '@/components/global/Header';
import { PageHero } from '@/components/global/PageHero';
import { Footer } from '@/components/global/Footer';
import { GalleryGrid } from '@/components/ui/GalleryGrid';
import { WhatsAppCTA } from '@/components/global/WhatsAppCTA';
import type { GalleryItem } from '@/data/gallery';

export default function GalleryPageClient({ items, content }: { items: GalleryItem[]; content: PageContent<typeof galleryPage> }) {
  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      <Header />

      {/* Hero Header */}
      <PageHero slot="galleryHero" hero={content.hero} />

      {/* Masonry Filtered Gallery Grid */}
      <section id="content" className="py-16 max-w-wide mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryGrid items={items} />
      </section>

      <Footer />
      <WhatsAppCTA />
    </div>
  );
}
