-- AB Travel Surdo: Supabase PostgreSQL Schema & Initial Data
-- Generated for project lxwpgrwhefolcrwcfesh


-- 1. Users Table
CREATE TABLE IF NOT EXISTS public.users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'super_admin',
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Hero Settings Table
CREATE TABLE IF NOT EXISTS public.hero_settings (
  id SERIAL PRIMARY KEY,
  headline_uz TEXT NOT NULL,
  headline_ru TEXT NOT NULL,
  headline_en TEXT NOT NULL,
  highlight_uz TEXT NOT NULL,
  highlight_ru TEXT NOT NULL,
  highlight_en TEXT NOT NULL,
  description_uz TEXT NOT NULL,
  description_ru TEXT NOT NULL,
  description_en TEXT NOT NULL,
  badge_uz TEXT NOT NULL,
  badge_ru TEXT NOT NULL,
  badge_en TEXT NOT NULL,
  primary_cta_text_uz TEXT NOT NULL,
  primary_cta_text_ru TEXT NOT NULL,
  primary_cta_text_en TEXT NOT NULL,
  primary_cta_url TEXT NOT NULL DEFAULT '/tours',
  secondary_cta_text_uz TEXT NOT NULL,
  secondary_cta_text_ru TEXT NOT NULL,
  secondary_cta_text_en TEXT NOT NULL,
  secondary_cta_url TEXT NOT NULL DEFAULT '#booking',
  background_type VARCHAR(50) NOT NULL DEFAULT 'image',
  background_image_url TEXT NOT NULL,
  background_video_url TEXT,
  video_poster_url TEXT,
  video_autoplay BOOLEAN NOT NULL DEFAULT TRUE,
  video_muted BOOLEAN NOT NULL DEFAULT TRUE,
  video_loop BOOLEAN NOT NULL DEFAULT TRUE,
  feature_surdo_uz TEXT NOT NULL,
  feature_surdo_ru TEXT NOT NULL,
  feature_surdo_en TEXT NOT NULL,
  feature_transport_uz TEXT NOT NULL,
  feature_transport_ru TEXT NOT NULL,
  feature_transport_en TEXT NOT NULL,
  feature_safety_uz TEXT NOT NULL,
  feature_safety_ru TEXT NOT NULL,
  feature_safety_en TEXT NOT NULL,
  feature_inclusive_uz TEXT NOT NULL,
  feature_inclusive_ru TEXT NOT NULL,
  feature_inclusive_en TEXT NOT NULL,
  sign_video_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  sign_video_title_uz TEXT NOT NULL DEFAULT 'Imo-ishora tili videosi',
  sign_video_url TEXT,
  sign_video_thumbnail TEXT,
  draft_data TEXT,
  has_unpublished_changes BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  draft_saved_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tours Table
CREATE TABLE IF NOT EXISTS public.tours (
  id VARCHAR(100) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title_uz TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  category_uz TEXT NOT NULL,
  category_ru TEXT NOT NULL,
  category_en TEXT NOT NULL,
  description_uz TEXT NOT NULL,
  description_ru TEXT NOT NULL,
  description_en TEXT NOT NULL,
  duration_uz TEXT NOT NULL,
  duration_ru TEXT NOT NULL,
  duration_en TEXT NOT NULL,
  location_uz TEXT NOT NULL,
  location_ru TEXT NOT NULL,
  location_en TEXT NOT NULL,
  price BIGINT NOT NULL DEFAULT 0,
  price_formatted_uz TEXT NOT NULL,
  price_formatted_ru TEXT NOT NULL,
  price_formatted_en TEXT NOT NULL,
  rating NUMERIC(3,2) NOT NULL DEFAULT 5.0,
  reviews_count INTEGER NOT NULL DEFAULT 0,
  image TEXT NOT NULL,
  badge_uz TEXT,
  badge_ru TEXT,
  badge_en TEXT,
  surdo_guide BOOLEAN NOT NULL DEFAULT TRUE,
  wheelchair_accessible BOOLEAN NOT NULL DEFAULT TRUE,
  visual_alerts BOOLEAN NOT NULL DEFAULT TRUE,
  easy_transport BOOLEAN NOT NULL DEFAULT TRUE,
  highlights_uz JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_ru JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  itinerary JSONB NOT NULL DEFAULT '[]'::jsonb,
  sign_video_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Destinations Table
CREATE TABLE IF NOT EXISTS public.destinations (
  id VARCHAR(100) PRIMARY KEY,
  name_uz TEXT NOT NULL,
  name_ru TEXT NOT NULL,
  name_en TEXT NOT NULL,
  region_uz TEXT NOT NULL,
  region_ru TEXT NOT NULL,
  region_en TEXT NOT NULL,
  description_uz TEXT NOT NULL,
  description_ru TEXT NOT NULL,
  description_en TEXT NOT NULL,
  image TEXT NOT NULL,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  accessible_spots_count INTEGER NOT NULL DEFAULT 10,
  rating NUMERIC(3,2) NOT NULL DEFAULT 4.9,
  badge_uz TEXT NOT NULL,
  badge_ru TEXT NOT NULL,
  badge_en TEXT NOT NULL,
  highlights_uz JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_ru JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  sign_video_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Bookings Table
CREATE TABLE IF NOT EXISTS public.bookings (
  id SERIAL PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  tour_id VARCHAR(100) NOT NULL,
  tour_title TEXT NOT NULL,
  travel_date VARCHAR(50) NOT NULL,
  travelers_count INTEGER NOT NULL DEFAULT 1,
  full_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  communication_channel VARCHAR(50) NOT NULL DEFAULT 'telegram',
  need_surdo BOOLEAN NOT NULL DEFAULT TRUE,
  need_wheelchair BOOLEAN NOT NULL DEFAULT FALSE,
  need_guide BOOLEAN NOT NULL DEFAULT FALSE,
  need_written BOOLEAN NOT NULL DEFAULT TRUE,
  notes TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'new',
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Media Table
CREATE TABLE IF NOT EXISTS public.media (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) UNIQUE NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size BIGINT NOT NULL,
  file_url TEXT NOT NULL,
  file_category VARCHAR(50) NOT NULL DEFAULT 'image',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Homepage editable text overrides and image settings
CREATE TABLE IF NOT EXISTS public.homepage_content (
  id INTEGER PRIMARY KEY,
  content TEXT NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
INSERT INTO public.homepage_content (id, content) VALUES (1, '{}') ON CONFLICT (id) DO NOTHING;

-- 7. Sign Language Videos Table
CREATE TABLE IF NOT EXISTS public.sign_language_videos (
  id SERIAL PRIMARY KEY,
  title_uz TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  duration VARCHAR(50) NOT NULL DEFAULT '02:00',
  captions_uz TEXT NOT NULL,
  captions_ru TEXT NOT NULL,
  captions_en TEXT NOT NULL,
  video_url TEXT,
  thumbnail_url TEXT,
  related_section VARCHAR(50) NOT NULL DEFAULT 'intro',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
  id SERIAL PRIMARY KEY,
  author_name VARCHAR(255) NOT NULL,
  quote_uz TEXT NOT NULL,
  quote_ru TEXT NOT NULL,
  quote_en TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Services Table
CREATE TABLE IF NOT EXISTS public.services (
  id VARCHAR(100) PRIMARY KEY,
  title_uz TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  desc_uz TEXT NOT NULL,
  desc_ru TEXT NOT NULL,
  desc_en TEXT NOT NULL,
  icon VARCHAR(100) NOT NULL DEFAULT 'ShieldCheck',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE
);

-- 10. Messages Table
CREATE TABLE IF NOT EXISTS public.messages (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  contact_info VARCHAR(255) NOT NULL,
  preferred_channel VARCHAR(50) NOT NULL DEFAULT 'telegram',
  message TEXT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'new',
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. General Settings Table
CREATE TABLE IF NOT EXISTS public.general_settings (
  id SERIAL PRIMARY KEY,
  site_name VARCHAR(255) NOT NULL DEFAULT 'AB Travel Surdo',
  site_logo TEXT NOT NULL DEFAULT '/assets/logo.png',
  contact_phone VARCHAR(100) NOT NULL DEFAULT '+998 91 615 56 99',
  contact_telegram VARCHAR(100) NOT NULL DEFAULT '@Xaydarov_099',
  contact_telegram_url TEXT NOT NULL DEFAULT 'https://t.me/Xaydarov_099',
  contact_instagram VARCHAR(100) NOT NULL DEFAULT '@ab_travel_uz',
  contact_instagram_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/ab_travel_uz/',
  office_address_uz TEXT NOT NULL DEFAULT 'Toshkent, O''zbekiston',
  office_address_ru TEXT NOT NULL DEFAULT 'Ташкент, Узбекистан',
  office_address_en TEXT NOT NULL DEFAULT 'Tashkent, Uzbekistan',
  default_language VARCHAR(10) NOT NULL DEFAULT 'uz',
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  seo_global_title TEXT NOT NULL DEFAULT 'AB Travel Surdo — Inklyuziv Turizm',
  seo_global_desc TEXT NOT NULL DEFAULT 'O''zbekiston bo''ylab eshitish va nutqida nuqsoni bo''lgan insonlar uchun qulay va inklyuziv sayohatlar.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Activity Logs Table
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER,
  username VARCHAR(100) NOT NULL,
  action TEXT NOT NULL,
  details TEXT,
  ip_address VARCHAR(100),
  category VARCHAR(50) DEFAULT 'system',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Disable Row Level Security (RLS) for public tables so service role and REST API can freely query
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.media DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.sign_language_videos DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.services DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.general_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs DISABLE ROW LEVEL SECURITY;

-- Data for users
INSERT INTO public.users (id, username, email, password_hash, full_name, role, status, last_login, created_at) VALUES (1, 'abadmin', 'abadmin@abtravel.uz', '$2b$10$2Ek9TPtRynRpAavugrYFb.i5I3GEIita/iZ73sOAS9ak6d2Nt5SPC', 'Behzod Xaydarov', 'super_admin', 'active', '2026-11-30 07:00:52', '2026-11-29 12:33:26') ON CONFLICT DO NOTHING;

-- Data for hero_settings
INSERT INTO public.hero_settings (id, headline_uz, headline_ru, headline_en, highlight_uz, highlight_ru, highlight_en, description_uz, description_ru, description_en, badge_uz, badge_ru, badge_en, primary_cta_text_uz, primary_cta_text_ru, primary_cta_text_en, primary_cta_url, secondary_cta_text_uz, secondary_cta_text_ru, secondary_cta_text_en, secondary_cta_url, background_type, background_image_url, background_video_url, video_poster_url, video_autoplay, video_muted, video_loop, feature_surdo_uz, feature_surdo_ru, feature_surdo_en, feature_transport_uz, feature_transport_ru, feature_transport_en, feature_safety_uz, feature_safety_ru, feature_safety_en, feature_inclusive_uz, feature_inclusive_ru, feature_inclusive_en, sign_video_enabled, sign_video_title_uz, sign_video_url, sign_video_thumbnail, updated_at, draft_data, has_unpublished_changes, published_at, draft_saved_at) VALUES (1, 'Sayohat qilish —\nhar bir insonning', 'Путешествовать —\nправо каждого', 'Travel is a\nfundamental human', 'huquqi', 'человека', 'right', 'O‘zbekiston bo‘ylab hamma uchun qulay va inklyuziv sayohatlar.', 'Удобные и инклюзивные путешествия по всему Узбекистану.', 'Accessible and inclusive journeys across Uzbekistan.', 'Inklyuziv turizm', 'Инклюзивный туризм', 'Inclusive Tourism', 'Sayohatlarni ko‘rish', 'Смотреть туры', 'Explore Tours', '/tours', 'Bron qilish', 'Бронировать', 'Book Tour', '#booking', 'image', '/assets/hero-bg.jpg', '', '/assets/hero-bg.jpg', TRUE, TRUE, TRUE, 'Surdo-gidlar', 'Сурдогиды', 'Sign Guides', 'Qulay transport', 'Удобный транспорт', 'Easy Transport', 'Xavfsiz sayohat', 'Безопасность', 'Safe Travel', 'Inklyuziv xizmat', 'Инклюзивность', 'Inclusive Care', TRUE, 'Imo-ishora tili videosi', '', '/assets/interpreter.jpg', '2026-11-30 06:53:04', NULL, FALSE, '2026-11-30 06:53:04', '2026-11-29 13:28:07') ON CONFLICT DO NOTHING;

-- Data for tours
INSERT INTO public.tours (id, slug, title_uz, title_ru, title_en, category_uz, category_ru, category_en, description_uz, description_ru, description_en, duration_uz, duration_ru, duration_en, location_uz, location_ru, location_en, price, price_formatted_uz, price_formatted_ru, price_formatted_en, rating, reviews_count, image, badge_uz, badge_ru, badge_en, surdo_guide, wheelchair_accessible, visual_alerts, easy_transport, highlights_uz, highlights_ru, highlights_en, itinerary, sign_video_url, is_featured, display_order, is_published, created_at, updated_at) VALUES ('khiva-ichan-qala-1day', 'khiva-ichan-qala-1day', 'Xiva va Ichan-Qal''a', 'Хива и Ичан-Кала', 'Khiva and Ichan-Kala', 'Tarixiy obidalar', 'Исторические', 'Historical', 'Ichan-Qal''aning betakror arxitekturasi, Kalta Minor va Ko''hna Ark bo''ylab qulay surdo-ekskursiya.', 'Уникальная архитектура Ичан-Калы, минарет Кальта-Минар и Куня-Арк с сурдогидом.', 'The marvelous open-air fortress of Ichan-Kala, Kalta Minor and Kunya-Ark with full sign guidance.', '1 kun', '1 день', '1 day', 'Xiva', 'Хива', 'Khiva', 95, '1 200 000 so''m', '1 200 000 сум', '$95', 4.95, 142, '/assets/tours/tour-khiva.jpg', 'Ommabop', 'Хит', 'Popular', TRUE, TRUE, TRUE, TRUE, '["Ichan-Qal''a ichida shaxsiy surdo-gid","Aravachalar uchun tekis yo''laklar","Tarixiy vizual planshetlar"]', '["Персональный сурдогид в Ичан-Кале","Безбарьерные тропы и пандусы","Планшеты с жестовым языком"]', '["Personal sign-language guide","Step-free paths and ramps","Interactive sign tablets"]', '[{"day":1,"title":{"uz":"Ichan-Qal''a bo''ylab sayohat","ru":"Экскурсия по Ичан-Кале","en":"Ichan-Kala Tour"},"desc":{"uz":"Kalta Minor, Juma masjidi, Toshhovli saroyi.","ru":"Кальта-Минар, Джума-мечеть, дворец Таш-Хаули.","en":"Kalta Minor, Juma Mosque, Tash-Khauli palace."}}]', NULL, TRUE, 1, TRUE, '2026-11-29 12:13:47', '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.tours (id, slug, title_uz, title_ru, title_en, category_uz, category_ru, category_en, description_uz, description_ru, description_en, duration_uz, duration_ru, duration_en, location_uz, location_ru, location_en, price, price_formatted_uz, price_formatted_ru, price_formatted_en, rating, reviews_count, image, badge_uz, badge_ru, badge_en, surdo_guide, wheelchair_accessible, visual_alerts, easy_transport, highlights_uz, highlights_ru, highlights_en, itinerary, sign_video_url, is_featured, display_order, is_published, created_at, updated_at) VALUES ('xorazm-ichan-qala-2days', 'xorazm-ichan-qala-2days', 'Xorazm va Ichan-Qal''a', 'Хорезм и Ичан-Кала', 'Khorezm and Ichan-Kala', 'Tarixiy obidalar', 'Исторические', 'Historical', 'Qadimiy Xorazm sivilizatsiyasi, sahro qal''alari va Ichan-Qal''aning sehrli kechalari.', 'Древнейшая цивилизация Хорезма, пустынные крепости и волшебная вечерняя Хива.', 'Ancient Khorezm civilizations, desert citadels, and enchanting evenings in Khiva.', '2 kun', '2 дня', '2 days', 'Xorazm', 'Хорезм', 'Khorezm', 200, '2 500 000 so''m', '2 500 000 сум', '$200', 4.98, 184, '/assets/tours/tour-xorazm.jpg', 'Tavsiya etiladi', 'Рекомендуем', 'Recommended', TRUE, TRUE, TRUE, TRUE, '["Ayoz qal''a va Tuproq qal''aga qulay transfer","Ichan-Qal''a ichidagi qulay mehmonxona","Doimiy surdo-tarjimon"]', '["Комфортный трансфер к крепостям","Ночь в доступном отеле","Постоянный сурдопереводчик"]', '["Accessible coach to desert citadels","Overnight stay in accessible hotel","Dedicated sign interpreter"]', '[{"day":1,"title":{"uz":"Sahro qal''alari","ru":"Пустынные крепости","en":"Desert Fortresses"},"desc":{"uz":"Ayoz qal''a va Tuproq qal''a ziyorati.","ru":"Осмотр Аяз-кала и Топрак-кала.","en":"Visiting Ayaz-Kala and Toprak-Kala."}},{"day":2,"title":{"uz":"Ichan-Qal''a durdonalari","ru":"Шедевры Ичан-Калы","en":"Ichan-Kala Highlights"},"desc":{"uz":"Pahlavon Mahmud va Toshhovli saroyi.","ru":"Мавзолей Пахлаван-Махмуда и дворец Таш-Хаули.","en":"Pahlavan Mahmud and Tash-Khauli."}}]', NULL, TRUE, 2, TRUE, '2026-11-29 12:13:47', '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.tours (id, slug, title_uz, title_ru, title_en, category_uz, category_ru, category_en, description_uz, description_ru, description_en, duration_uz, duration_ru, duration_en, location_uz, location_ru, location_en, price, price_formatted_uz, price_formatted_ru, price_formatted_en, rating, reviews_count, image, badge_uz, badge_ru, badge_en, surdo_guide, wheelchair_accessible, visual_alerts, easy_transport, highlights_uz, highlights_ru, highlights_en, itinerary, sign_video_url, is_featured, display_order, is_published, created_at, updated_at) VALUES ('xorazm-ichan-qala-moynaq-3days', 'xorazm-ichan-qala-moynaq-3days', 'Xorazm, Ichan-Qal''a va Mo''ynoq', 'Хорезм, Ичан-Кала и Муйнак', 'Khorezm, Ichan-Kala and Moynaq', 'Katta O''zbekiston', 'Гранд Узбекистан', 'Grand Uzbekistan', 'Ichan-Qal''adan Orol dengizi bo''yidagi Mo''ynoq kemalar qabristonigacha bo''lgan unutilmas vizual ekspeditsiya.', 'Экспедиция от сказочной Хивы до легендарного Кладбища кораблей на Аральском море в Муйнаке.', 'An unforgettable sensory expedition from the turquoise citadel of Khiva to the Aral Sea ship cemetery in Moynaq.', '3 kun', '3 дня', '3 days', 'Xorazm', 'Хорезм', 'Khorezm', 240, '3 000 000 so''m', '3 000 000 сум', '$240', 4.97, 118, '/assets/tours/tour-moynaq.jpg', 'Eksklyuziv', 'Эксклюзив', 'Exclusive', TRUE, TRUE, TRUE, TRUE, '["Kemalar qabristoni bo''ylab vizual sayr","Orol tarixi muzeyida surdo-tushuntirish","To''siqsiz mikroavtobus"]', '["Прогулка по Кладбищу кораблей","Экскурсия в музее Арала с сурдогидом","Адаптированный микроавтобус"]', '["Walking among stranded ships","Guided sign tour at Aral museum","High-comfort adapted coach"]', '[{"day":1,"title":{"uz":"Xiva va Ichan-Qal''a","ru":"Прибытие в Хиву","en":"Arrival in Khiva"},"desc":{"uz":"Kutib olish va mehmonxonaga joylashish.","ru":"Встреча и заселение в отель.","en":"Arrival and accessible check-in."}},{"day":2,"title":{"uz":"Mo''ynoq kemalar qabristoni","ru":"Кладбище кораблей в Муйнаке","en":"Moynaq Ship Graveyard"},"desc":{"uz":"Savitskiy muzeyi va Mo''ynoq sayohati.","ru":"Музей Савицкого и Муйнак.","en":"Savitsky Art Museum and Moynaq."}},{"day":3,"title":{"uz":"Mizdakxon va qaytish","ru":"Миздахкан и отъезд","en":"Mizdakhkan & Departure"},"desc":{"uz":"Qadimiy nekropol va kuzatish.","ru":"Древний некрополь и трансфер.","en":"Ancient necropolis and airport transfer."}}]', NULL, TRUE, 3, TRUE, '2026-11-29 12:13:47', '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;

-- Data for destinations
INSERT INTO public.destinations (id, name_uz, name_ru, name_en, region_uz, region_ru, region_en, description_uz, description_ru, description_en, image, gallery, accessible_spots_count, rating, badge_uz, badge_ru, badge_en, highlights_uz, highlights_ru, highlights_en, sign_video_url, display_order, is_published, created_at) VALUES ('khiva', 'Xiva', 'Хива', 'Khiva', 'Xorazm viloyati', 'Хорезмская область', 'Khorezm Region', 'Ochiq osmon ostidagi muzey shahar. Kalta Minor va Ichan-Qal''a bo''ylab to''liq to''siqsiz piyodalar zonasi.', 'Город-музей под открытым небом. Полностью пешеходная крепость Ичан-Кала.', 'Open-air living museum fortress. Step-free pedestrian jewel of Central Asia.', '/assets/destinations/dest-khiva.jpg', '[]', 16, 4.98, 'YUNESKO', 'ЮНЕСКО', 'UNESCO', '["Kalta Minor","Ko''hna Ark","Juma masjidi","Toshhovli"]', '["Кальта-Минар","Куня-Арк","Джума-мечеть","Таш-Хаули"]', '["Kalta Minor","Kunya-Ark","Juma Mosque","Tash-Khauli"]', NULL, 1, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.destinations (id, name_uz, name_ru, name_en, region_uz, region_ru, region_en, description_uz, description_ru, description_en, image, gallery, accessible_spots_count, rating, badge_uz, badge_ru, badge_en, highlights_uz, highlights_ru, highlights_en, sign_video_url, display_order, is_published, created_at) VALUES ('samarkand', 'Samarqand', 'Самарканд', 'Samarkand', 'Samarqand viloyati', 'Самаркандская область', 'Samarkand Region', 'Buyuk Ipak Yo''lining yuragi, Registon maydoni va moviy gumbazlar. Surdo-gidlar hamrohligida unutilmas sayohat.', 'Сердце Великого Шелкового Пути, площадь Регистан и лазурные купола.', 'Heart of the Silk Road with monumental Registan Square and azure domes.', '/assets/destinations/dest-samarkand.jpg', '[]', 22, 4.95, 'Registon', 'Регистан', 'Registan', '["Registon maydoni","Go''ri Amir","Bibixonim","Shohi Zinda"]', '["Площадь Регистан","Гур-Эмир","Биби-Ханым","Шахи-Зинда"]', '["Registan Square","Gur-e-Amir","Bibi-Khanym","Shah-i-Zinda"]', NULL, 2, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.destinations (id, name_uz, name_ru, name_en, region_uz, region_ru, region_en, description_uz, description_ru, description_en, image, gallery, accessible_spots_count, rating, badge_uz, badge_ru, badge_en, highlights_uz, highlights_ru, highlights_en, sign_video_url, display_order, is_published, created_at) VALUES ('bukhara', 'Buxoro', 'Бухара', 'Bukhara', 'Buxoro viloyati', 'Бухарская область', 'Bukhara Region', 'Qadimiy minoralar, Labi Hovuz va 2500 yillik me''moriy obidalar. To''liq vizual xizmat va tinchlik maskani.', 'Древние минареты, Ляби-Хауз и атмосфера 2500-летней истории.', 'Ancient minarets, peaceful Lyabi-Khauz, and 2,500 years of living history.', '/assets/destinations/dest-bukhara.jpg', '[]', 18, 4.94, 'Madaniyat', 'Культура', 'Culture', '["Minorai Kalon","Ark qal''asi","Labi Hovuz","Mir Arab"]', '["Минарет Калян","Крепость Арк","Ляби-Хауз","Мири Араб"]', '["Kalyan Minaret","Ark Citadel","Lyabi-Khauz","Mir-i-Arab"]', NULL, 3, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.destinations (id, name_uz, name_ru, name_en, region_uz, region_ru, region_en, description_uz, description_ru, description_en, image, gallery, accessible_spots_count, rating, badge_uz, badge_ru, badge_en, highlights_uz, highlights_ru, highlights_en, sign_video_url, display_order, is_published, created_at) VALUES ('moynaq', 'Mo''ynoq', 'Муйнак', 'Moynaq', 'Qoraqalpog''iston', 'Каракалпакстан', 'Karakalpakstan', 'Orol dengizining mashhur Kemalar qabristoni, ekologik muzey va o''ziga xos sahro landshafti.', 'Легендарное Кладбище кораблей на дне Аральского моря и музей экологии.', 'Iconic ship cemetery on the former Aral seabed and desert panorama.', '/assets/destinations/dest-moynaq.jpg', '[]', 8, 4.91, 'Orol dengizi', 'Арал', 'Aral Sea', '["Kemalar qabristoni","Orol tarixi muzeyi","Ustyurt platosi"]', '["Кладбище кораблей","Музей Арала","Плато Устюрт"]', '["Ship Graveyard","Aral Museum","Ustyurt Plateau"]', NULL, 4, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;

-- Data for bookings
INSERT INTO public.bookings (id, code, tour_id, tour_title, travel_date, travelers_count, full_name, phone_number, communication_channel, need_surdo, need_wheelchair, need_guide, need_written, notes, status, internal_notes, created_at, updated_at) VALUES (1, 'AB-2026-5169', 'xorazm-ichan-qala-2days', 'Xorazm va Ichan-Qal''a', '2026-12-06', 1, 'Jasur Test', '+998 90 123 45 67', 'telegram', TRUE, FALSE, FALSE, TRUE, '', 'new', NULL, '2026-11-29 12:35:04', '2026-11-29 12:35:04') ON CONFLICT DO NOTHING;

-- Data for sign_language_videos
INSERT INTO public.sign_language_videos (id, title_uz, title_ru, title_en, duration, captions_uz, captions_ru, captions_en, video_url, thumbnail_url, related_section, display_order, is_published, created_at) VALUES (1, 'AB Travel Surdo bilan tanishuv', 'Знакомство с AB Travel Surdo', 'Introduction to AB Travel Surdo', '02:15', 'Assalomu alaykum! AB Travel Surdo — O''zbekistonda eshitishida va nutqida cheklovi bo''lgan barcha do''stlarimiz uchun inklyuziv sayohatlarni taqdim etadi.', 'Здравствуйте! AB Travel Surdo предлагает инклюзивные туры по всему Узбекистану для людей с нарушением слуха.', 'Welcome! AB Travel Surdo delivers fully inclusive tours across Uzbekistan designed for deaf and hard-of-hearing travelers.', NULL, '/assets/interpreter.jpg', 'intro', 1, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.sign_language_videos (id, title_uz, title_ru, title_en, duration, captions_uz, captions_ru, captions_en, video_url, thumbnail_url, related_section, display_order, is_published, created_at) VALUES (2, 'Surdo-gidlar va marshrutlar', 'Сурдогиды и маршруты', 'Sign Interpreters & Itineraries', '01:45', 'Barcha guruhlarimizga litsenziyalangan surdo-tarjimonlar biriktiriladi. Tarixiy obidalar imo-ishora tilida jonlantiriladi.', 'Каждую группу сопровождает сертифицированный гид-сурдопереводчик на жестовом языке.', 'Every group is led by certified sign language experts. Cultural highlights are visually brought to life.', NULL, '/assets/interpreter.jpg', 'tours', 2, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.sign_language_videos (id, title_uz, title_ru, title_en, duration, captions_uz, captions_ru, captions_en, video_url, thumbnail_url, related_section, display_order, is_published, created_at) VALUES (3, 'Xavfsizlik va vizual ogohlantirishlar', 'Безопасность и визуальные оповещения', 'Safety & Visual Notifications', '01:30', 'Mehmonxonalarimiz va avtobuslarimiz ovozga tayanmaydi: maxsus miltillovchi chiroqlar va vizual planshetlar orqali xavfsizlik ta''minlanadi.', 'Отели и трансфер оборудованы световыми сигналами и экранами. Безопасность на 100% визуальна.', 'Our accommodations and coaches use flashing visual alerts and digital screens, ensuring safety without sound.', NULL, '/assets/interpreter.jpg', 'safety', 3, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.sign_language_videos (id, title_uz, title_ru, title_en, duration, captions_uz, captions_ru, captions_en, video_url, thumbnail_url, related_section, display_order, is_published, created_at) VALUES (4, 'Ovozsiz bron qilish tartibi', 'Как забронировать без звонка', 'How to Book Without Voice Calls', '01:10', 'Biz hech qachon telefon qo''ng''irog''ini talab qilmaymiz. Telegram (@Xaydarov_099) yoki SMS orqali tezkor yozma bog''lanamiz.', 'Мы не требуем голосовых звонков. Наш координатор свяжется с вами текстом в Telegram или по SMS.', 'We never require voice phone calls. Choose a tour and enter your contact — our team will message you in writing.', NULL, '/assets/interpreter.jpg', 'booking', 4, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;

-- Data for testimonials
INSERT INTO public.testimonials (id, author_name, quote_uz, quote_ru, quote_en, avatar_url, rating, is_featured, display_order, is_published, created_at) VALUES (1, 'Dilnoza Rahimova', 'AB Travel Surdo bilan sayohat qilish men uchun yangi imkoniyat bo''ldi. Rahmat!', 'Путешествие с AB Travel Surdo открыло для меня новые горизонты. Спасибо огромное!', 'Traveling with AB Travel Surdo opened new horizons for me. Thank you so much!', '/assets/about/dilnoza-avatar.jpg', 5, TRUE, 1, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.testimonials (id, author_name, quote_uz, quote_ru, quote_en, avatar_url, rating, is_featured, display_order, is_published, created_at) VALUES (2, 'Jasur Alimov', 'Samarqand Registonida surdo-gid bilan sayohat qilish shunchaki ajoyib bo''ldi. Barcha do''stlarimga tavsiya qilaman!', 'Экскурсия с сурдогидом по Регистану была великолепной. Огромное спасибо за заботу и комфорт!', 'Touring Registan with a licensed sign interpreter was an unforgettable experience. Highly recommended!', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', 5, TRUE, 2, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;
INSERT INTO public.testimonials (id, author_name, quote_uz, quote_ru, quote_en, avatar_url, rating, is_featured, display_order, is_published, created_at) VALUES (3, 'Nilufar Karimova', 'Buxoroning qadimiy ko''chalari va Labi Hovuzda ovozsiz, sokin dam olish men uchun eng yaxshi xotira bo''lib qoldi.', 'Уютные улочки Бухары и Ляби-Хауз без лишнего шума и звонков. Всё продумано до мелочей!', 'Bukhara was completely barrier-free and peaceful. The visual support made our vacation effortless.', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80', 5, TRUE, 3, TRUE, '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;

-- Data for general_settings
INSERT INTO public.general_settings (id, site_name, site_logo, contact_phone, contact_telegram, contact_telegram_url, contact_instagram, contact_instagram_url, office_address_uz, office_address_ru, office_address_en, default_language, maintenance_mode, seo_global_title, seo_global_desc, updated_at) VALUES (1, 'AB Travel Surdo', '/assets/logo.png', '+998 91 615 56 99', '@Xaydarov_099', 'https://t.me/Xaydarov_099', '@ab_travel_uz', 'https://www.instagram.com/ab_travel_uz/', 'Toshkent, O''zbekiston', 'Ташкент, Узбекистан', 'Tashkent, Uzbekistan', 'uz', FALSE, 'AB Travel Surdo — Inklyuziv Turizm', 'O''zbekiston bo''ylab eshitish va nutqida nuqsoni bo''lgan insonlar uchun qulay va inklyuziv sayohatlar.', '2026-11-29 12:13:47') ON CONFLICT DO NOTHING;

-- Data for activity_logs
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (1, 1, 'admin', 'Boshlang‘ich Super Admin yaratildi', 'Ilk sozlash muvaffaqiyatli yakunlandi', '127.0.0.1', '2026-11-29 12:33:26', 'system') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (2, 1, 'admin', 'Tizimga kirish', 'Muvaffaqiyatli kirildi', '127.0.0.1', '2026-11-29 12:44:15', 'system') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (3, 1, 'admin', 'Tizimga kirish', 'Muvaffaqiyatli kirildi', '127.0.0.1', '2026-11-29 13:27:12', 'security') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (4, 1, 'admin', 'Hero qoralamasi saqlandi (Draft saved)', 'Hero banner o‘zgarishlari qoralama sifatida saqlandi (hali e‘lon qilinmagan)', '127.0.0.1', '2026-11-29 13:28:07', 'hero') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (5, 1, 'admin', 'Hero banner ommaga e‘lon qilindi (Publish)', 'Hero sozlamalari muvaffaqiyatli publish qilindi va ommaga chiqarildi', '127.0.0.1', '2026-11-29 13:28:32', 'publish') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (6, 1, 'abadmin', 'Tizimga kirish', 'Muvaffaqiyatli kirildi', '127.0.0.1', '2026-11-30 06:48:27', 'security') ON CONFLICT DO NOTHING;
INSERT INTO public.activity_logs (id, user_id, username, action, details, ip_address, created_at, category) VALUES (7, 1, 'abadmin', 'Tizimga kirish', 'Muvaffaqiyatli kirildi', '127.0.0.1', '2026-11-30 07:00:52', 'security') ON CONFLICT DO NOTHING;
