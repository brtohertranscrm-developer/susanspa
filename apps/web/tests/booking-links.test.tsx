import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BOOKING_ENGINE_URL } from '@susan/contracts';
import {
  ballroomPage,
  defaultsOf,
  diningPage,
  eventsPage,
  experiencesPage,
  facilitiesPage,
  formText,
  homePage,
  offersPage,
  reservePage,
  siteLayout,
  uiText,
  weddingPage,
  type PageContent,
} from '@susan/contracts/content';
import { SiteConfigProvider } from '../src/components/global/SiteConfigProvider';
import { SiteContentProvider } from '../src/components/global/SiteContentProvider';
import { WebsiteImagesProvider } from '../src/components/global/WebsiteImages';
import { Header } from '../src/components/global/Header';
import { MenuOverlay } from '../src/components/global/MenuOverlay';
import { ReservationModal } from '../src/components/global/ReservationModal';
import { RoomCard } from '../src/components/ui/RoomCard';
import { TreatmentCard } from '../src/components/ui/TreatmentCard';
import { WeddingCard } from '../src/components/ui/WeddingCard';
import HomePageClient from '../src/app/HomePageClient';
import RoomDetailTemplate from '../src/app/rooms/[slug]/RoomDetailTemplate';
import RoomDetailClient from '../src/app/stay/[slug]/RoomDetailClient';
import FacilitiesPageClient from '../src/app/facilities/FacilitiesPageClient';
import NearbyDetailTemplate from '../src/app/nearby/[slug]/NearbyDetailTemplate';
import ReservePageClient from '../src/app/reserve/ReservePageClient';
import OffersPageClient from '../src/app/offers/OffersPageClient';
import DiningPageClient from '../src/app/dining/DiningPageClient';
import ExperiencesPageClient from '../src/app/experiences/ExperiencesPageClient';
import WeddingPageClient from '../src/app/wedding/WeddingPageClient';
import WeddingDetailTemplate from '../src/app/wedding/[slug]/WeddingDetailTemplate';
import BallroomPageClient from '../src/app/ballroom/BallroomPageClient';
import EventsPageClient from '../src/app/events/EventsPageClient';
import CustomPageClient from '../src/app/[slug]/CustomPageClient';
import { SITE_CONFIG } from '../src/data/site';
import { ROOMS } from '../src/data/rooms';
import { OFFERS } from '../src/data/offers';
import { NEARBY_DESTINATIONS } from '../src/data/nearby';
import { FACILITIES, type FacilityGroup } from '../src/data/facilities';
import { SPA_TREATMENTS } from '../src/data/spa';
import { DINING_VENUES } from '../src/data/dining';
import { EXPERIENCES } from '../src/data/experiences';
import { WEDDING_PACKAGES } from '../src/data/weddings';
import type { CustomPage } from '../src/lib/custom-pages';

const EXPECTED_BOOKING_URL =
  'https://www.swiftbook.io/inst/#home?propertyId=981MD1UmqP8hXBLdxREAKLq72VNuWEjovrRWUtqNRiYp20koFG972TU4ODU=&JDRN=Y';
const EXPECTED_ESCAPED_URL = EXPECTED_BOOKING_URL.replace(/&/g, '&amp;');

const baseLayout = defaultsOf(siteLayout.fields) as PageContent<typeof siteLayout>;
const baseUi = defaultsOf(uiText.fields) as PageContent<typeof uiText>;
const baseForms = defaultsOf(formText.fields) as PageContent<typeof formText>;
const baseFacilitiesContent = defaultsOf(facilitiesPage.fields) as PageContent<typeof facilitiesPage>;
const baseHomeContent = defaultsOf(homePage.fields) as PageContent<typeof homePage>;
const baseReserveContent = defaultsOf(reservePage.fields) as PageContent<typeof reservePage>;
const baseOffersContent = defaultsOf(offersPage.fields) as PageContent<typeof offersPage>;
const baseDiningContent = defaultsOf(diningPage.fields) as PageContent<typeof diningPage>;
const baseExperiencesContent = defaultsOf(experiencesPage.fields) as PageContent<typeof experiencesPage>;
const baseWeddingContent = defaultsOf(weddingPage.fields) as PageContent<typeof weddingPage>;
const baseBallroomContent = defaultsOf(ballroomPage.fields) as PageContent<typeof ballroomPage>;
const baseEventsContent = defaultsOf(eventsPage.fields) as PageContent<typeof eventsPage>;

const testRooms = ROOMS.map((room) => ({ ...room, images: ['/images/rooms/room-1.jpg'] }));
const testOffers = OFFERS.map((offer) => ({ ...offer, image: '/images/rooms/room-1.jpg' }));
const testFacilityGroups: FacilityGroup[] = [
  {
    category: 'Wellness',
    label: 'Wellness',
    title: 'Wellness & Relaksasi Holistik',
    description: 'Fasilitas wellness.',
    items: FACILITIES.slice(0, 1).map((item) => ({ ...item, image: '/images/rooms/room-1.jpg' })),
  },
];
const testFacilitiesContent: PageContent<typeof facilitiesPage> = {
  ...baseFacilitiesContent,
  hero: { ...baseFacilitiesContent.hero, image: '/images/rooms/room-1.jpg' },
};
const testOffersContent: PageContent<typeof offersPage> = {
  ...baseOffersContent,
  hero: { ...baseOffersContent.hero, image: '/images/rooms/room-1.jpg' },
};
const testDiningContent: PageContent<typeof diningPage> = {
  ...baseDiningContent,
  hero: { ...baseDiningContent.hero, image: '/images/rooms/room-1.jpg' },
};
const testExperiencesContent: PageContent<typeof experiencesPage> = {
  ...baseExperiencesContent,
  hero: { ...baseExperiencesContent.hero, image: '/images/rooms/room-1.jpg' },
};
const testWeddingContent: PageContent<typeof weddingPage> = {
  ...baseWeddingContent,
  hero: { ...baseWeddingContent.hero, image: '/images/rooms/room-1.jpg' },
  venueList: baseWeddingContent.venueList.map((v) => ({ ...v, image: '/images/rooms/room-1.jpg' })),
};
const testBallroomContent: PageContent<typeof ballroomPage> = {
  ...baseBallroomContent,
  hero: { ...baseBallroomContent.hero, image: '/images/rooms/room-1.jpg' },
  spaces: baseBallroomContent.spaces.map((s) => ({ ...s, image: '/images/rooms/room-1.jpg' })),
};
const testEventsContent: PageContent<typeof eventsPage> = {
  ...baseEventsContent,
  hero: { ...baseEventsContent.hero, image: '/images/rooms/room-1.jpg' },
};
const testTreatment = { ...SPA_TREATMENTS[0], image: '/images/rooms/room-1.jpg' };
const testVenues = DINING_VENUES.map((v) => ({ ...v, image: '/images/rooms/room-1.jpg' }));
const testExperiences = EXPERIENCES.map((e) => ({ ...e, image: '/images/rooms/room-1.jpg' }));
const testWeddings = WEDDING_PACKAGES.map((w) => ({
  ...w,
  image: '/images/rooms/room-1.jpg',
  images: ['/images/rooms/room-1.jpg'],
}));
const testDestination = {
  ...NEARBY_DESTINATIONS[0],
  image: '/images/rooms/room-1.jpg',
  images: ['/images/rooms/room-1.jpg'],
};
const testHomeContent: PageContent<typeof homePage> = {
  ...baseHomeContent,
  bestOf: baseHomeContent.bestOf.map((item) => ({ ...item, image: '/images/rooms/room-1.jpg' })),
};
const testCustomPage: CustomPage = {
  slug: 'promo-kamar',
  title: 'Promo Kamar',
  heroEyebrow: null,
  heroTitle: 'Promo Kamar',
  heroSubtitle: null,
  heroImage: null,
  sections: [
    {
      id: 'sec-1',
      blockType: 'imageText',
      eyebrow: null,
      heading: 'Menginap Nyaman',
      body: 'Pilihan kamar dataran tinggi.',
      image: null,
      imagePosition: 'right',
      buttonLabel: 'Reservasi Menginap',
      buttonUrl: '/reserve',
    },
    {
      id: 'sec-2',
      blockType: 'cta',
      eyebrow: 'RESERVASI',
      heading: 'Pesan Kamar Anda',
      body: 'Booking langsung melalui mesin pemesanan resmi.',
      buttonLabel: 'Pesan Sekarang',
      buttonAction: 'reserve',
      buttonUrl: null,
      whatsappMessage: null,
    },
  ],
  seoTitle: 'Promo Kamar',
  seoDescription: '',
};

function wrapProviders(node: React.ReactNode, layout = baseLayout) {
  return renderToStaticMarkup(
    <SiteConfigProvider value={SITE_CONFIG}>
      <SiteContentProvider
        value={{
          layout,
          ui: baseUi,
          forms: baseForms,
          catalog: {
            rooms: testRooms.map(({ id, slug, name, category }) => ({ id, slug, name, category })),
            treatments: [],
          },
        }}
      >
        <WebsiteImagesProvider images={{}}>{node}</WebsiteImagesProvider>
      </SiteContentProvider>
    </SiteConfigProvider>,
  );
}

function countSwiftBookAnchors(html: string) {
  const escapedMatches = html.match(
    new RegExp(
      `<a[^>]*href="${EXPECTED_ESCAPED_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"`,
      'g',
    ),
  );
  return escapedMatches?.length ?? 0;
}

function countBookNowLabels(html: string) {
  return html.match(/>Book Now<\//g)?.length ?? 0;
}

test('booking engine URL matches the exact SwiftBook link across contracts and site config', () => {
  assert.equal(BOOKING_ENGINE_URL, EXPECTED_BOOKING_URL);
  assert.equal(SITE_CONFIG.bookingEngineUrl, EXPECTED_BOOKING_URL);

  const stayCategory = baseLayout.menu.categories.find((cat) => cat.label === 'Kamar & Villa');
  const reserveItem = stayCategory?.links.find((item) => item.label === 'Reservasi Menginap');
  assert.equal(reserveItem?.href, EXPECTED_BOOKING_URL);
});

test('Header and MenuOverlay Book Now CTAs and Reservasi Menginap link to SwiftBook in a new tab', () => {
  const headerHtml = wrapProviders(<Header rooms={testRooms} />);
  assert.equal(countSwiftBookAnchors(headerHtml), 1);
  assert.equal(countBookNowLabels(headerHtml), 1);

  // Verify CMS legacy '/reserve' entries in menu categories resolve to SwiftBook.
  const legacyLayout: PageContent<typeof siteLayout> = {
    ...baseLayout,
    menu: {
      ...baseLayout.menu,
      categories: baseLayout.menu.categories.map((cat) => ({
        ...cat,
        links: cat.links.map((item) =>
          item.label === 'Reservasi Menginap' ? { ...item, href: '/reserve' } : item,
        ),
      })),
    },
  };
  const menuHtml = wrapProviders(<MenuOverlay isOpen={true} onClose={() => {}} />, legacyLayout);
  // Top bar Book Now + desktop Reservasi Menginap + mobile expanded Reservasi Menginap = 3
  assert.equal(countSwiftBookAnchors(menuHtml), 3);
  assert.equal(countBookNowLabels(menuHtml), 1);
  assert.ok(!menuHtml.includes('href="/reserve"'));
});

test('Home, RoomCard, RoomDetailTemplate, RoomDetailClient, FacilitiesPageClient, and NearbyDetailTemplate link room booking CTAs to SwiftBook with Book Now labels', () => {
  const homeHtml = wrapProviders(<HomePageClient rooms={testRooms} content={testHomeContent} />);
  assert.equal(countSwiftBookAnchors(homeHtml), 1);
  assert.equal(countBookNowLabels(homeHtml), 1);

  const roomCardHtml = wrapProviders(<RoomCard room={testRooms[0]} />);
  assert.equal(countSwiftBookAnchors(roomCardHtml), 1);
  assert.match(roomCardHtml, />Book Now<\/a>/);

  const roomDetailHtml = wrapProviders(<RoomDetailTemplate room={testRooms[0]} rooms={testRooms} />);
  // Header Book Now + top CTA + right availability CTA + 3 related RoomCards = 6 links
  assert.equal(countSwiftBookAnchors(roomDetailHtml), 6);
  assert.equal(countBookNowLabels(roomDetailHtml), 6);
  assert.ok(!roomDetailHtml.includes('type="date"'));

  const stayDetailHtml = wrapProviders(<RoomDetailClient room={testRooms[0]} rooms={testRooms} />);
  // Header Book Now + top Book Now + sidebar Book Now = 3 links
  assert.equal(countSwiftBookAnchors(stayDetailHtml), 3);
  assert.equal(countBookNowLabels(stayDetailHtml), 3);

  const facilitiesHtml = wrapProviders(
    <FacilitiesPageClient facilityGroups={testFacilityGroups} content={testFacilitiesContent} />,
  );
  // Header Book Now + bottom room booking CTA = 2 links
  assert.equal(countSwiftBookAnchors(facilitiesHtml), 2);
  assert.equal(countBookNowLabels(facilitiesHtml), 2);

  const nearbyHtml = wrapProviders(<NearbyDetailTemplate destination={testDestination} />);
  // Header Book Now + hero stay CTA + sidebar stay CTA = 3 links
  assert.equal(countSwiftBookAnchors(nearbyHtml), 3);
});

test('ReservePageClient, ReservationModal room tab, OffersPageClient, and CustomPageClient route room booking CTAs to SwiftBook while non-room modal tabs keep WhatsApp', () => {
  const reserveHtml = wrapProviders(<ReservePageClient rooms={testRooms} content={baseReserveContent} />);
  // Header Book Now + room tab direct booking CTA = 2 links
  assert.equal(countSwiftBookAnchors(reserveHtml), 2);
  assert.equal(countBookNowLabels(reserveHtml), 2);
  assert.ok(!reserveHtml.includes('Lanjut ke WhatsApp'));

  const roomModalHtml = wrapProviders(
    <ReservationModal isOpen={true} onClose={() => {}} preselectedType="room" />,
  );
  assert.equal(countSwiftBookAnchors(roomModalHtml), 1);
  assert.equal(countBookNowLabels(roomModalHtml), 1);
  assert.ok(!roomModalHtml.includes('Lanjut ke WhatsApp'));

  const spaModalHtml = wrapProviders(
    <ReservationModal isOpen={true} onClose={() => {}} preselectedType="spa" />,
  );
  assert.equal(countSwiftBookAnchors(spaModalHtml), 0);
  assert.ok(spaModalHtml.includes('Lanjut ke WhatsApp'));

  const offersHtml = wrapProviders(<OffersPageClient offers={testOffers} content={testOffersContent} />);
  // Header Book Now + 3 offer cards = 4 links
  assert.equal(countSwiftBookAnchors(offersHtml), 1 + testOffers.length);
  assert.equal(countBookNowLabels(offersHtml), 1 + testOffers.length);

  const customPageHtml = wrapProviders(<CustomPageClient page={testCustomPage} />);
  // Header Book Now + legacy '/reserve' SmartLink + 'reserve' CTA block = 3 links
  assert.equal(countSwiftBookAnchors(customPageHtml), 3);
  assert.ok(!customPageHtml.includes('href="/reserve"'));
});

test('Spa, Dining, Experiences, Wedding, Ballroom, and Events reservation CTAs all render Book Now', () => {
  const treatmentHtml = wrapProviders(<TreatmentCard treatment={testTreatment} />);
  assert.equal(countBookNowLabels(treatmentHtml), 1);

  const diningHtml = wrapProviders(<DiningPageClient venues={testVenues} content={testDiningContent} />);
  assert.equal(countBookNowLabels(diningHtml), 1 + testVenues.length);

  const experiencesHtml = wrapProviders(
    <ExperiencesPageClient experiences={testExperiences} content={testExperiencesContent} />,
  );
  assert.equal(countBookNowLabels(experiencesHtml), 1 + testExperiences.length);

  const weddingHtml = wrapProviders(
    <WeddingPageClient packages={testWeddings} content={testWeddingContent} />,
  );
  assert.equal(countBookNowLabels(weddingHtml), 1 + testWeddings.length);

  const weddingDetailHtml = wrapProviders(<WeddingDetailTemplate pkg={testWeddings[0]} />);
  // Header Book Now + top Book Now + sidebar Book Now = 3
  assert.equal(countBookNowLabels(weddingDetailHtml), 3);

  const weddingCardHtml = wrapProviders(<WeddingCard pkg={testWeddings[0]} />);
  assert.equal(countBookNowLabels(weddingCardHtml), 1);

  const ballroomHtml = wrapProviders(<BallroomPageClient content={testBallroomContent} />);
  assert.equal(countBookNowLabels(ballroomHtml), 1 + testBallroomContent.spaces.length);

  const eventsHtml = wrapProviders(<EventsPageClient content={testEventsContent} />);
  assert.equal(countBookNowLabels(eventsHtml), 1 + testEventsContent.cards.length);
});
