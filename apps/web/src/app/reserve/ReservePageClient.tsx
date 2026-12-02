'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Users,
  MessageCircle,
  Phone,
  ShieldCheck,
  ArrowRight,
  BedDouble,
  Clock,
} from 'lucide-react';
import { Header } from '@/components/global/Header';
import { Footer } from '@/components/global/Footer';
import { WhatsAppCTA } from '@/components/global/WhatsAppCTA';
import { useSiteConfig } from '@/components/global/SiteConfigProvider';
import { roomCapacity } from '@/lib/room-display';
import { inquiryWhatsAppUrl } from '@/lib/inquiry-whatsapp';
import type { PageContent, reservePage } from '@susan/contracts/content';
import type { Room } from '@/types';

type ServiceType = 'room' | 'spa' | 'wedding';

export default function ReservePageClient({ rooms, content }: { rooms: Room[]; content: PageContent<typeof reservePage> }) {
  const site = useSiteConfig();
  const [serviceType, setServiceType] = useState<ServiceType>('room');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]?.slug || '');
  const [targetDate, setTargetDate] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const labels = content.formLabels;

  const currentRoom = useMemo(() => {
    return rooms.find((r) => r.slug === selectedRoom) || rooms[0];
  }, [rooms, selectedRoom]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceType === 'room') return;
    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      type: serviceType,
      fullName,
      email,
      phone,
      notes: specialRequests || undefined,
      source: 'reserve-page',
      targetDate: targetDate || undefined,
    };

    try {
      window.location.assign(inquiryWhatsAppUrl(site.contact.whatsapp, payload));
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : labels.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-[#252A28] font-sans selection:bg-champagne selection:text-forest-deep">
      <Header />

      {/* Hero Header */}
      <section className="pt-32 pb-14 bg-forest-deep text-ivory border-b border-champagne/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-champagne font-semibold block">
            {content.hero.eyebrow}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-ivory leading-tight font-normal">
            {content.hero.title}
          </h1>
          <p className="text-xs sm:text-sm text-ivory/80 max-w-xl mx-auto leading-relaxed">
            {content.hero.intro}
          </p>
        </div>
      </section>

      {/* Main Reservation Container */}
      <main className="max-w-wide mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Room Booking / Spa & Wedding Inquiry (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
            {/* Service Selector Tabs */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#4A5852] font-bold block">
                {labels.typeLabel}
              </label>
              <div className="grid grid-cols-3 gap-2 p-1 bg-ivory rounded-2xl border border-stone-200">
                <button
                  type="button"
                  onClick={() => setServiceType('room')}
                  aria-pressed={serviceType === 'room'}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none ${
                    serviceType === 'room'
                      ? 'bg-forest-deep text-champagne shadow-sm font-bold'
                      : 'text-stone-700 hover:text-forest-deep'
                  }`}
                >
                  {labels.typeRoom}
                </button>
                <button
                  type="button"
                  onClick={() => setServiceType('spa')}
                  aria-pressed={serviceType === 'spa'}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none ${
                    serviceType === 'spa'
                      ? 'bg-forest-deep text-champagne shadow-sm font-bold'
                      : 'text-stone-700 hover:text-forest-deep'
                  }`}
                >
                  {labels.typeSpa}
                </button>
                <button
                  type="button"
                  onClick={() => setServiceType('wedding')}
                  aria-pressed={serviceType === 'wedding'}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none ${
                    serviceType === 'wedding'
                      ? 'bg-forest-deep text-champagne shadow-sm font-bold'
                      : 'text-stone-700 hover:text-forest-deep'
                  }`}
                >
                  {labels.typeWedding}
                </button>
              </div>
            </div>

            {serviceType === 'room' ? (
              <div className="space-y-6 pt-2 border-t border-stone-100">
                {rooms.length > 0 && (
                  <div className="space-y-1.5">
                    <label htmlFor="reserve-room" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                      {labels.roomLabel}
                    </label>
                    <select
                      id="reserve-room"
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full min-h-[44px] bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep font-medium focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none"
                    >
                      {rooms.map((room) => (
                        <option key={room.id} value={room.slug}>
                          {room.name} ({room.category})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="rounded-2xl bg-ivory p-5 sm:p-6 border border-stone-200 space-y-4">
                  <p className="text-sm text-[#252A28] leading-relaxed">
                    Pemesanan kamar dan villa dilakukan langsung melalui booking engine resmi Susan Spa &amp; Resort untuk melihat ketersediaan tanggal dan tarif terkini.
                  </p>
                  <a
                    href={site.bookingEngineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] bg-forest-deep hover:bg-forest text-champagne hover:text-champagne-light py-4 px-6 rounded-xl text-xs font-bold uppercase tracking-[0.2em] shadow-lg transition-colors flex items-center justify-center space-x-2 focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Pesan Kamar Sekarang</span>
                  </a>
                  <p className="text-xs text-[#4A5852] text-center">
                    Tautan akan membuka halaman booking resmi SwiftBook di tab baru.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                    {submitError}
                  </div>
                )}

                <div className="space-y-4 pt-2 border-t border-stone-100">
                  <div className="space-y-1">
                    <label htmlFor="reserve-target-date" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                      {labels.targetDateLabel}
                    </label>
                    <input
                      id="reserve-target-date"
                      type="date"
                      required
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="w-full min-h-[44px] bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none"
                    />
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-3 pt-2 border-t border-stone-100">
                  <div className="space-y-1">
                    <label htmlFor="reserve-name" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                      {labels.nameLabel}
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      required
                      placeholder={labels.namePlaceholder}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full min-h-[44px] bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep placeholder:text-stone-400 focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="reserve-phone" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                        {labels.phoneLabel}
                      </label>
                      <input
                        id="reserve-phone"
                        type="tel"
                        required
                        placeholder={labels.phonePlaceholder}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[44px] bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep placeholder:text-stone-400 focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="reserve-email" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                        {labels.emailLabel}
                      </label>
                      <input
                        id="reserve-email"
                        type="email"
                        required
                        placeholder={labels.emailPlaceholder}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[44px] bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep placeholder:text-stone-400 focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="reserve-notes" className="text-[10px] uppercase tracking-wider text-[#4A5852] font-bold block">
                      {labels.notesLabel}
                    </label>
                    <textarea
                      id="reserve-notes"
                      rows={3}
                      placeholder={labels.notesPlaceholder}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full bg-ivory/50 border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-forest-deep placeholder:text-stone-400 focus:border-forest-deep focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[44px] bg-forest-deep hover:bg-forest text-champagne hover:text-champagne-light py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {isSubmitting ? (
                      <span>{labels.submittingLabel}</span>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>Lanjut ke WhatsApp</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-[#4A5852] text-center pt-2">
                    Pesan belum terkirim. Periksa dan kirim pesan di WhatsApp.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Accommodation Preview & Quick Concierge (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Selected Room Preview Card */}
            {serviceType === 'room' && currentRoom && (
              <div className="bg-white border border-stone-200/90 overflow-hidden shadow-lg space-y-4 p-5 sm:p-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-deep">
                  <Image
                    src={currentRoom.images[0] || '/images/rooms/room-1.jpg'}
                    alt={currentRoom.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-forest-deep/90 text-champagne text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-champagne/30 font-semibold">
                    {currentRoom.category}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl text-forest-deep font-normal">
                    {currentRoom.name}
                  </h3>
                  <p className="text-xs text-[#57635E] leading-relaxed line-clamp-2">
                    {currentRoom.description || currentRoom.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 py-3 border-y border-stone-100 text-xs text-forest-deep">
                  <div className="flex items-center space-x-2">
                    <BedDouble className="w-4 h-4 text-champagne-dark" />
                    <span>{currentRoom.bedType || content.bedFallback}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-champagne-dark" />
                    <span>{roomCapacity(currentRoom)}</span>
                  </div>
                </div>

                <Link
                  href={`/rooms/${currentRoom.slug}`}
                  className="inline-flex items-center space-x-1.5 text-xs text-forest-deep hover:text-botanical font-bold uppercase tracking-wider pt-1 transition-colors"
                >
                  <span>{content.roomDetailLink}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {/* Direct WhatsApp Concierge Card */}
            <div className="bg-forest-deep text-ivory rounded-3xl p-6 sm:p-8 space-y-4 border border-champagne/30 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-champagne">{content.helpTitle}</h4>
                  <p className="text-xs text-ivory/70">{content.helpSubtitle}</p>
                </div>
              </div>

              <p className="text-xs text-ivory/80 leading-relaxed">
                {content.helpBody}
              </p>

              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-ivory/90">
                  <Clock className="w-4 h-4 text-champagne" />
                  <span>{content.helpHours}</span>
                </div>
                <div className="flex items-center space-x-2 text-ivory/90">
                  <Phone className="w-4 h-4 text-champagne" />
                  <a href={`tel:${site.contact.phone}`} className="hover:text-champagne transition-colors">
                    {site.contact.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
                    content.helpMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{content.helpButtonLabel}</span>
                </a>
              </div>
            </div>

            {/* Direct Booking Guarantee */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200 text-xs space-y-2 text-[#4A5852]">
              <div className="flex items-center space-x-2 font-bold text-forest-deep uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-botanical" />
                <span>{content.benefitsTitle}</span>
              </div>
              <ul className="space-y-1.5 pl-6 list-disc">
                {content.benefits.map((benefit, index) => (
                  <li key={index}>{benefit.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppCTA />
    </div>
  );
}
