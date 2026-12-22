-- =============================================================================
-- EARTHKATHA.COM — Reference Seed Data (Safe & Idempotent)
-- Seeds ONLY roles, official categories, default ad slots, and public settings.
-- Does NOT seed fabricated news articles as real journalism.
-- =============================================================================

insert into public.roles (code, label, description) values
  ('super_admin', 'Super Admin', 'Full access to publishing, users, roles, monetization, settings, and audit logs.'),
  ('editor', 'Editor', 'Create, review, edit, and publish articles; manage categories, media, and featured flags.'),
  ('reporter', 'Reporter', 'Create drafts, upload photographs, submit stories for review, and track own articles.')
on conflict (code) do nothing;

insert into public.categories (slug, name_en, name_np, description_en, description_np, display_order, featured_in_nav) values
  ('nepal', 'Nepal', 'नेपाल', 'National affairs and stories across all seven provinces.', 'राष्ट्रिय गतिविधि र सातै प्रदेशका समाचार।', 1, true),
  ('world', 'World', 'विश्व', 'Diplomacy, global shifts, and South Asian perspectives.', 'कूटनीति, विश्व घटनाक्रम र दक्षिण एसियाली दृष्टिकोण।', 2, true),
  ('politics', 'Politics', 'राजनीति', 'Parliament, policy debates, and accountability.', 'संसद, नीतिगत बहस र जवाफदेहिता।', 3, true),
  ('business', 'Business & Economy', 'अर्थतन्त्र', 'Markets, trade, energy, and entrepreneurship.', 'बजार, व्यापार, ऊर्जा र उद्यमशीलता।', 4, true),
  ('technology', 'Technology', 'प्रविधि', 'AI, startups, digital infrastructure, and policy.', 'एआई, स्टार्टअप, डिजिटल पूर्वाधार र प्रविधि नीति।', 5, true),
  ('sports', 'Sports', 'खेलकुद', 'Cricket, football, athletics, and global tournaments.', 'क्रिकेट, फुटबल र अन्तर्राष्ट्रिय प्रतियोगिता।', 6, true),
  ('entertainment', 'Entertainment', 'मनोरञ्जन', 'Cinema, music, literature, and cultural festivals.', 'चलचित्र, संगीत, साहित्य र सांस्कृतिक उत्सव।', 7, true),
  ('education', 'Education', 'शिक्षा', 'Universities, public schooling, and research.', 'विश्वविद्यालय, विद्यालय र अनुसन्धान।', 8, false),
  ('society', 'Society', 'समाज', 'Community life, migration, and heritage.', 'समुदाय, आप्रवासन र सम्पदा।', 9, false),
  ('lifestyle', 'Lifestyle', 'जीवनशैली', 'Food, travel, architecture, and wellness.', 'खानपान, यात्रा, वास्तुकला र जीवनशैली।', 10, true),
  ('health', 'Health', 'स्वास्थ्य', 'Public health and medical research.', 'जनस्वास्थ्य र चिकित्सा अनुसन्धान।', 11, false),
  ('environment', 'Environment', 'वातावरण', 'Himalayan climate science and conservation.', 'हिमाली जलवायु विज्ञान र संरक्षण।', 12, false),
  ('opinion', 'Opinion & Editorial', 'विचार र सम्पादकीय', 'Independent columns and commentary.', 'स्वतन्त्र स्तम्भ र सम्पादकीय विश्लेषण।', 13, false)
on conflict (slug) do nothing;

insert into public.advertisements (slot_key, label, provider, dimensions, enabled) values
  ('home_leaderboard', 'Homepage Leaderboard (Responsive)', 'adsense', '970x90 / 728x90 / 320x100', false),
  ('home_mid_feed', 'Homepage Mid-Feed Banner', 'adsense', '970x250 / 336x280', false),
  ('category_top', 'Category Top Banner', 'adsense', '728x90 / 320x100', false),
  ('article_sidebar', 'Article Sidebar Slot', 'adsense', '300x250', false),
  ('article_inline', 'Article Inline Slot', 'adsense', 'responsive', false),
  ('mobile_sticky', 'Mobile Anchor Slot', 'adsense', '320x50', false)
on conflict (slot_key) do nothing;

insert into public.site_settings (key, value, is_public) values
  ('brand', '{"name":"EarthKatha","domain":"earthkatha.com","tagline_en":"Stories that connect our world.","tagline_np":"विश्वका कथा, सत्यका आवाज।","default_locale":"en"}'::jsonb, true)
on conflict (key) do nothing;
