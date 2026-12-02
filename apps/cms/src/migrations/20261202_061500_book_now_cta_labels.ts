import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "site_layout_locales" ALTER COLUMN "header_reserve_label" SET DEFAULT 'Book Now';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "room_detail_reserve_button" SET DEFAULT 'Book Now';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "room_detail_check_button" SET DEFAULT 'Book Now';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "treatment_card_book_button" SET DEFAULT 'Book Now';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "wedding_detail_consult_button" SET DEFAULT 'Book Now';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "wedding_detail_proposal_button" SET DEFAULT 'Book Now';
    ALTER TABLE "page_dining_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_experiences_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_facilities_locales" ALTER COLUMN "cta_button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_offers_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_wedding_locales" ALTER COLUMN "consult_button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_ballroom_spaces_locales" ALTER COLUMN "button_label" SET DEFAULT 'Book Now';
    ALTER TABLE "page_events_cards_locales" ALTER COLUMN "button_label" SET DEFAULT 'Book Now';

    UPDATE "site_layout_locales" SET "header_reserve_label" = 'Book Now';
    UPDATE "ui_text_locales"
      SET "room_detail_reserve_button" = 'Book Now',
          "room_detail_check_button" = 'Book Now',
          "treatment_card_book_button" = 'Book Now',
          "wedding_detail_consult_button" = 'Book Now',
          "wedding_detail_proposal_button" = 'Book Now';
    UPDATE "page_dining_locales" SET "reserve_button_label" = 'Book Now';
    UPDATE "page_experiences_locales" SET "reserve_button_label" = 'Book Now';
    UPDATE "page_facilities_locales" SET "cta_button_label" = 'Book Now';
    UPDATE "page_offers_locales" SET "reserve_button_label" = 'Book Now';
    UPDATE "page_wedding_locales" SET "consult_button_label" = 'Book Now';
    UPDATE "page_ballroom_spaces_locales" SET "button_label" = 'Book Now';
    UPDATE "page_events_cards_locales" SET "button_label" = 'Book Now';
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "site_layout_locales" ALTER COLUMN "header_reserve_label" SET DEFAULT 'Reserve';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "room_detail_reserve_button" SET DEFAULT 'Reservasi Kamar Ini';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "room_detail_check_button" SET DEFAULT 'Cek Ketersediaan Kamar';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "treatment_card_book_button" SET DEFAULT 'Reservasi Perawatan';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "wedding_detail_consult_button" SET DEFAULT 'Konsultasi Pernikahan';
    ALTER TABLE "ui_text_locales" ALTER COLUMN "wedding_detail_proposal_button" SET DEFAULT 'Ajukan Konsultasi & Proposal';
    ALTER TABLE "page_dining_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Reservasi Meja Restoran';
    ALTER TABLE "page_experiences_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Reservasi Aktivitas';
    ALTER TABLE "page_facilities_locales" ALTER COLUMN "cta_button_label" SET DEFAULT 'Reservasi Kamar Sekarang';
    ALTER TABLE "page_offers_locales" ALTER COLUMN "reserve_button_label" SET DEFAULT 'Tanya Ketersediaan Paket';
    ALTER TABLE "page_wedding_locales" ALTER COLUMN "consult_button_label" SET DEFAULT 'Konsultasi';
    ALTER TABLE "page_ballroom_spaces_locales" ALTER COLUMN "button_label" SET DEFAULT 'Konsultasi Acara';
    ALTER TABLE "page_events_cards_locales" ALTER COLUMN "button_label" SET DEFAULT 'Konsultasi Acara';

    UPDATE "site_layout_locales" SET "header_reserve_label" = 'Reserve' WHERE "header_reserve_label" = 'Book Now';
    UPDATE "ui_text_locales"
      SET "room_detail_reserve_button" = CASE WHEN "room_detail_reserve_button" = 'Book Now' THEN 'Reservasi Kamar Ini' ELSE "room_detail_reserve_button" END,
          "room_detail_check_button" = CASE WHEN "room_detail_check_button" = 'Book Now' THEN 'Cek Ketersediaan Kamar' ELSE "room_detail_check_button" END,
          "treatment_card_book_button" = CASE WHEN "treatment_card_book_button" = 'Book Now' THEN 'Reservasi Perawatan' ELSE "treatment_card_book_button" END,
          "wedding_detail_consult_button" = CASE WHEN "wedding_detail_consult_button" = 'Book Now' THEN 'Konsultasi Pernikahan' ELSE "wedding_detail_consult_button" END,
          "wedding_detail_proposal_button" = CASE WHEN "wedding_detail_proposal_button" = 'Book Now' THEN 'Ajukan Konsultasi & Proposal' ELSE "wedding_detail_proposal_button" END;
    UPDATE "page_dining_locales" SET "reserve_button_label" = 'Reservasi Meja Restoran' WHERE "reserve_button_label" = 'Book Now';
    UPDATE "page_experiences_locales" SET "reserve_button_label" = 'Reservasi Aktivitas' WHERE "reserve_button_label" = 'Book Now';
    UPDATE "page_facilities_locales" SET "cta_button_label" = 'Reservasi Kamar Sekarang' WHERE "cta_button_label" = 'Book Now';
    UPDATE "page_offers_locales" SET "reserve_button_label" = 'Tanya Ketersediaan Paket' WHERE "reserve_button_label" = 'Book Now';
    UPDATE "page_wedding_locales" SET "consult_button_label" = 'Konsultasi' WHERE "consult_button_label" = 'Book Now';
    UPDATE "page_ballroom_spaces_locales" SET "button_label" = 'Konsultasi Acara' WHERE "button_label" = 'Book Now';
    UPDATE "page_events_cards_locales" SET "button_label" = 'Konsultasi Acara' WHERE "button_label" = 'Book Now';
  `)
}
