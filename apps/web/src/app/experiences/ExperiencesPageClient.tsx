'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { experiencesPage, PageContent } from '@susan/contracts/content';
import { Header } from '@/components/global/Header';
import { PageHero } from '@/components/global/PageHero';
import { Footer } from '@/components/global/Footer';
import { ReservationModal } from '@/components/global/ReservationModal';
import { WhatsAppCTA } from '@/components/global/WhatsAppCTA';
import type { Experience } from '@/types';

export default function ExperiencesPageClient({ experiences, content }: { experiences: Experience[]; content: PageContent<typeof experiencesPage> }) {
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      <Header />

      <PageHero slot="experiencesHero" hero={content.hero} />

      <section id="content" className="py-20 max-w-wide mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-forest-deep text-ivory overflow-hidden border border-champagne/30 shadow-xl flex flex-col justify-between">
              <div className="relative aspect-[16/10]">
                <Image src={exp.image} alt={exp.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-forest-deep/90 text-champagne text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-champagne/30">
                  {exp.duration} • {exp.location}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-champagne font-semibold block">{exp.category}</span>
                  <h3 className="font-serif text-xl text-ivory">{exp.title}</h3>
                  <p className="text-xs text-ivory/70 leading-relaxed">{exp.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsReserveModalOpen(true)}
                  className="w-full min-h-[44px] bg-champagne hover:bg-champagne-light text-forest-deep py-2.5 rounded-xl font-semibold uppercase text-xs tracking-wider transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  {content.reserveButtonLabel}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppCTA />
      <ReservationModal
        isOpen={isReserveModalOpen}
        onClose={() => setIsReserveModalOpen(false)}
        preselectedType="event"
      />
    </div>
  );
}
