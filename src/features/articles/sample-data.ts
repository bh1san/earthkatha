import type {
  AdPlacement,
  Article,
  Author,
  Category,
  MediaAsset,
  VideoItem,
} from "@/types/editorial";

/**
 * DEMO / SAMPLE DATA REPOSITORY
 * -----------------------------------------------------------------------------
 * All items below are explicitly flagged `isSampleContent: true` so readers
 * and stakeholders always know they are viewing design-preview content, never
 * fabricated factual journalism.
 *
 * In Phase 4, repository functions swap cleanly to Supabase PostgreSQL queries.
 */

export const SAMPLE_CATEGORIES: Category[] = [
  {
    id: "cat-nepal",
    slug: "nepal",
    name: { en: "Nepal", np: "नेपाल" },
    description: {
      en: "National affairs, provincial governance, infrastructure, and stories shaping everyday life across Nepal.",
      np: "राष्ट्रिय गतिविधि, प्रदेश विकास, पूर्वाधार र नेपालको दैनिक जनजीवनसँग जोडिएका समाचार।",
    },
    displayOrder: 1,
    featuredInNav: true,
  },
  {
    id: "cat-world",
    slug: "world",
    name: { en: "World", np: "विश्व" },
    description: {
      en: "Diplomacy, global shifts, South Asian perspectives, and cross-border reporting.",
      np: "कूटनीति, विश्व राजनीति, दक्षिण एसियाली दृष्टिकोण र अन्तर्राष्ट्रिय रिपोर्टिङ।",
    },
    displayOrder: 2,
    featuredInNav: true,
  },
  {
    id: "cat-politics",
    slug: "politics",
    name: { en: "Politics", np: "राजनीति" },
    description: {
      en: "Parliament, policy debates, elections, and institutional accountability.",
      np: "संसद, नीतिगत बहस, निर्वाचन र सार्वजनिक जवाफदेहितासम्बन्धी रिपोर्ट।",
    },
    displayOrder: 3,
    featuredInNav: true,
  },
  {
    id: "cat-business",
    slug: "business",
    name: { en: "Business & Economy", np: "अर्थतन्त्र" },
    description: {
      en: "Markets, trade corridors, remittances, energy investment, and entrepreneurship.",
      np: "बजार, व्यापार, विप्रेषण, ऊर्जा लगानी र उद्यमशीलतासम्बन्धी खबर।",
    },
    displayOrder: 4,
    featuredInNav: true,
  },
  {
    id: "cat-technology",
    slug: "technology",
    name: { en: "Technology", np: "प्रविधि" },
    description: {
      en: "Artificial intelligence, startups, digital infrastructure, and cyber policy.",
      np: "कृत्रिम बुद्धिमत्ता, स्टार्टअप, डिजिटल पूर्वाधार र प्रविधि नीति।",
    },
    displayOrder: 5,
    featuredInNav: true,
  },
  {
    id: "cat-sports",
    slug: "sports",
    name: { en: "Sports", np: "खेलकुद" },
    description: {
      en: "Cricket, football, athletics, mountaineering milestones, and global tournaments.",
      np: "क्रिकेट, फुटबल, एथलेटिक्स र अन्तर्राष्ट्रिय प्रतियोगिताका समाचार।",
    },
    displayOrder: 6,
    featuredInNav: true,
  },
  {
    id: "cat-entertainment",
    slug: "entertainment",
    name: { en: "Entertainment", np: "मनोरञ्जन" },
    description: {
      en: "Cinema, music, literature, cultural festivals, and creative voices.",
      np: "चलचित्र, संगीत, साहित्य, सांस्कृतिक उत्सव र सिर्जनात्मक क्षेत्र।",
    },
    displayOrder: 7,
    featuredInNav: true,
  },
  {
    id: "cat-education",
    slug: "education",
    name: { en: "Education", np: "शिक्षा" },
    description: {
      en: "Universities, public schooling, scholarships, and research innovation.",
      np: "विश्वविद्यालय, विद्यालय शिक्षा, छात्रवृत्ति र अनुसन्धान क्षेत्रका समाचार।",
    },
    displayOrder: 8,
    featuredInNav: false,
  },
  {
    id: "cat-society",
    slug: "society",
    name: { en: "Society", np: "समाज" },
    description: {
      en: "Community initiatives, migration, heritage preservation, and civic life.",
      np: "समुदाय, आप्रवासन, सम्पदा संरक्षण र नागरिक जीवनका कथाहरू।",
    },
    displayOrder: 9,
    featuredInNav: false,
  },
  {
    id: "cat-lifestyle",
    slug: "lifestyle",
    name: { en: "Lifestyle", np: "जीवनशैली" },
    description: {
      en: "Food, travel, architecture, wellness, and thoughtful living.",
      np: "खानपान, यात्रा, वास्तुकला र सन्तुलित जीवनशैली।",
    },
    displayOrder: 10,
    featuredInNav: true,
  },
  {
    id: "cat-health",
    slug: "health",
    name: { en: "Health", np: "स्वास्थ्य" },
    description: {
      en: "Public health, medical research, rural healthcare access, and mental well-being.",
      np: "जनस्वास्थ्य, चिकित्सा अनुसन्धान, ग्रामीण स्वास्थ्य सेवा र मानसिक कल्याण।",
    },
    displayOrder: 11,
    featuredInNav: false,
  },
  {
    id: "cat-environment",
    slug: "environment",
    name: { en: "Environment", np: "वातावरण" },
    description: {
      en: "Himalayan climate science, conservation, clean energy, and sustainability.",
      np: "हिमाली जलवायु विज्ञान, संरक्षण, स्वच्छ ऊर्जा र दिगोपन।",
    },
    displayOrder: 12,
    featuredInNav: false,
  },
  {
    id: "cat-opinion",
    slug: "opinion",
    name: { en: "Opinion & Editorial", np: "विचार र सम्पादकीय" },
    description: {
      en: "Independent columns, editorial positions, and expert commentary.",
      np: "स्वतन्त्र स्तम्भ, सम्पादकीय दृष्टिकोण र विज्ञ विश्लेषण।",
    },
    displayOrder: 13,
    featuredInNav: false,
  },
];

export const SAMPLE_AUTHORS: Author[] = [
  {
    id: "auth-1",
    slug: "ananya-shrestha",
    name: { en: "Ananya Shrestha (Sample)", np: "अनन्या श्रेष्ठ (नमूना)" },
    roleTitle: { en: "Senior Editor · Nepal & Policy", np: "वरिष्ठ सम्पादक · नेपाल र नीति" },
    bio: {
      en: "Sample editorial profile demonstrating author attribution, beat expertise, and bilingual byline formatting.",
      np: "लेखक परिचय र सम्पादकीय विवरण प्रदर्शनका लागि राखिएको नमूना प्रोफाइल।",
    },
  },
  {
    id: "auth-2",
    slug: "rohan-adhikari",
    name: { en: "Rohan Adhikari (Sample)", np: "रोहन अधिकारी (नमूना)" },
    roleTitle: { en: "International Affairs Correspondent", np: "अन्तर्राष्ट्रिय मामिला संवाददाता" },
    bio: {
      en: "Sample correspondent profile covering diplomacy, South Asian trade, and multilateral climate policy.",
      np: "कूटनीति, व्यापार र जलवायु नीतिसम्बन्धी नमूना संवाददाता प्रोफाइल।",
    },
  },
  {
    id: "auth-3",
    slug: "meera-gurung",
    name: { en: "Meera Gurung (Sample)", np: "मीरा गुरुङ (नमूना)" },
    roleTitle: { en: "Economy & Technology Desk", np: "अर्थतन्त्र र प्रविधि डेस्क" },
    bio: {
      en: "Sample business and technology reporter profile showcasing clean newsroom author cards.",
      np: "अर्थतन्त्र र प्रविधि डेस्कको नमूना पत्रकार प्रोफाइल।",
    },
  },
  {
    id: "auth-4",
    slug: "sagar-poudel",
    name: { en: "Sagar Poudel (Sample)", np: "सागर पौडेल (नमूना)" },
    roleTitle: { en: "Sports & Culture Writer", np: "खेलकुद र संस्कृति संवाददाता" },
    bio: {
      en: "Sample profile for sports coverage, arts festivals, and visual storytelling.",
      np: "खेलकुद तथा सांस्कृतिक समाचारका लागि नमूना प्रोफाइल।",
    },
  },
];

const MEDIA = {
  kathmandu: {
    id: "med-ktm",
    url: "/demo/kathmandu-hero.jpg",
    storageKey: "demo/kathmandu-hero.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Golden-hour panoramic view of Kathmandu Valley with Himalayan peaks in the distance",
      np: "सूर्यास्तको समयमा काठमाडौं उपत्यका र टाढा देखिने हिमालहरू",
    },
    caption: {
      en: "Sample editorial visual: Kathmandu Valley framed at golden hour.",
      np: "नमूना सम्पादकीय तस्बिर: काठमाडौं उपत्यकाको दृश्य।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-22T06:00:00Z",
  },
  diplomacy: {
    id: "med-dip",
    url: "/demo/global-diplomacy.jpg",
    storageKey: "demo/global-diplomacy.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Modern international conference hall atrium with delegates",
      np: "आधुनिक अन्तर्राष्ट्रिय सम्मेलन हल र प्रतिनिधिहरूको दृश्य",
    },
    caption: {
      en: "Sample editorial visual: Multilateral summit venue architecture.",
      np: "नमूना सम्पादकीय तस्बिर: अन्तर्राष्ट्रिय सम्मेलन कक्ष।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-22T05:30:00Z",
  },
  business: {
    id: "med-biz",
    url: "/demo/business-economy.jpg",
    storageKey: "demo/business-economy.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "South Asian financial district glass towers at sunrise",
      np: "सूर्योदयको समयमा आधुनिक वित्तीय केन्द्रका भवनहरू",
    },
    caption: {
      en: "Sample editorial visual: Regional commercial district at dawn.",
      np: "नमूना सम्पादकीय तस्बिर: क्षेत्रीय व्यापारिक केन्द्र।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-22T04:45:00Z",
  },
  tech: {
    id: "med-tech",
    url: "/demo/tech-innovation.jpg",
    storageKey: "demo/tech-innovation.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Engineers collaborating inside a sunlit technology studio",
      np: "उज्यालो प्रविधि स्टुडियोमा सहकार्य गरिरहेका इन्जिनियरहरू",
    },
    caption: {
      en: "Sample editorial visual: Applied AI and software engineering workspace.",
      np: "नमूना सम्पादकीय तस्बिर: प्रविधि तथा अनुसन्धान कार्यस्थल।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-22T03:50:00Z",
  },
  sports: {
    id: "med-spt",
    url: "/demo/sports-cricket.jpg",
    storageKey: "demo/sports-cricket.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Outdoor cricket stadium near green Himalayan foothills during late afternoon",
      np: "हरियो पहाडको फेदमा रहेको क्रिकेट रंगशालाको अपराह्न दृश्य",
    },
    caption: {
      en: "Sample editorial visual: Match atmosphere in the foothills.",
      np: "नमूना सम्पादकीय तस्बिर: पहाडी क्षेत्रको क्रिकेट रंगशाला।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-21T16:20:00Z",
  },
  culture: {
    id: "med-cul",
    url: "/demo/kathmandu-hero.jpg",
    storageKey: "demo/kathmandu-hero.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Historic Kathmandu architecture bathed in golden evening light",
      np: "सूर्यास्तको सुनौलो उज्यालोमा काठमाडौंको ऐतिहासिक वास्तुकला",
    },
    caption: {
      en: "Sample editorial visual: Cultural heritage setting in Kathmandu.",
      np: "नमूना सम्पादकीय तस्बिर: काठमाडौंको सांस्कृतिक सम्पदा क्षेत्र।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-21T14:00:00Z",
  },
  environment: {
    id: "med-env",
    url: "/demo/environment-himalaya.jpg",
    storageKey: "demo/environment-himalaya.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "High-altitude turquoise Himalayan glacial lake under snow-covered peaks",
      np: "हिउँले ढाकिएको शिखरमुनि रहेको हिमाली ताल",
    },
    caption: {
      en: "Sample editorial visual: Alpine watershed and glacial monitoring terrain.",
      np: "नमूना सम्पादकीय तस्बिर: उच्च हिमाली ताल र जलवायु क्षेत्र।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-20T09:15:00Z",
  },
  lifestyle: {
    id: "med-lif",
    url: "/demo/environment-himalaya.jpg",
    storageKey: "demo/environment-himalaya.jpg",
    mimeType: "image/jpeg",
    width: 1280,
    height: 720,
    altText: {
      en: "Serene dawn view over a high-altitude Himalayan valley and glacial lake",
      np: "बिहानीको शान्त हिमाली उपत्यका र तालको दृश्य",
    },
    caption: {
      en: "Sample editorial visual: Himalayan morning landscape.",
      np: "नमूना सम्पादकीय तस्बिर: हिमाली बिहानी दृश्य।",
    },
    credit: "EarthKatha Demo Visual",
    createdAt: "2026-12-19T08:00:00Z",
  },
} satisfies Record<string, MediaAsset>;

export const SAMPLE_GALLERY: MediaAsset[] = [
  MEDIA.kathmandu,
  MEDIA.diplomacy,
  MEDIA.business,
  MEDIA.tech,
  MEDIA.sports,
  MEDIA.environment,
];

export const SAMPLE_ARTICLES: Article[] = [
  {
    id: "art-1",
    categorySlug: "nepal",
    tagSlugs: ["kathmandu", "infrastructure", "regional-trade", "sample"],
    authorId: "auth-1",
    status: "published",
    isBreaking: true,
    isFeatured: true,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.kathmandu,
    publishedAt: "2026-12-22T06:30:00Z",
    updatedAt: "2026-12-22T09:15:00Z",
    viewCount: 18420,
    sourceReference: "Illustrative layout draft — replace with verified newsroom reporting in production.",
    corrections: [
      {
        id: "cor-1",
        note: {
          en: "Sample update note format: Corrections and editorial updates display transparently with timestamps.",
          np: "नमूना अद्यावधिक नोट: सच्याइएका विवरणहरू समयसहित स्पष्ट देखाइनेछन्।",
        },
        correctedAt: "2026-12-22T09:15:00Z",
      },
    ],
    translations: {
      en: {
        locale: "en",
        slug: "sample-kathmandu-regional-connectivity-blueprint",
        headline: "How Nepal Is Framing Its Next Decade of Urban and Regional Connectivity",
        subheadline:
          "A sample flagship feature demonstrating EarthKatha's primary hero card, long-form reading measure, and bilingual structure.",
        summary:
          "From valley transit redesign to cross-border clean-energy corridors, this sample report previews how major national stories read on EarthKatha.",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-22T09:15:00Z",
        seoTitle: "Sample Feature: Regional Connectivity Blueprint | EarthKatha",
        seoDescription: "Illustrative sample news feature previewing EarthKatha's English editorial reading experience.",
        bodyHtml: `
<p><strong>KATHMANDU (Sample Layout) —</strong> This illustrative article demonstrates how EarthKatha structures major national journalism with calm visual hierarchy, clear source transparency, and effortless readability on screens from 320px phones to 4K monitors.</p>
<p>Across South Asia, mid-sized capitals face a shared editorial question: how can heritage architecture, rapid urban mobility, and climate-resilient infrastructure evolve together? In a live newsroom edition, this section would carry verified interviews, parliamentary documents, and field dispatches across all seven provinces.</p>
<blockquote>“Credible journalism connects local detail with global consequence — giving readers context without noise.”</blockquote>
<h2>Structured for Deep Bilingual Reading</h2>
<p>Every story in EarthKatha connects its English and Nepali editions to a single parent article record. When readers switch languages inside an article, they land directly on the verified corresponding translation rather than getting bounced back to the homepage.</p>
<p>Editorial teams can attach image captions, photographer credits, inline callouts, YouTube reports, and transparent correction notes without requiring developer intervention.</p>
<h2>Sample Key Takeaways</h2>
<ul>
  <li>One parent article record powers both English and Nepali URLs with proper canonical and <code>hreflang</code> metadata.</li>
  <li>Reading column stays comfortably around 68 characters on desktop for zero eye fatigue.</li>
  <li>Corrections, update timestamps, and source attributions are built directly into the layout.</li>
</ul>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-kathmandu-regional-connectivity-blueprint",
        headline: "आगामी दशकका लागि नेपालको सहरी र क्षेत्रीय सम्पर्क दृष्टिकोण",
        subheadline:
          "अर्थकथाको मुख्य पृष्ठ, स्पष्ट देवनागरी पठन अनुभव र द्विभाषी संरचना प्रदर्शन गर्ने नमूना सामग्री।",
        summary:
          "उपत्यका यातायात सुधारदेखि स्वच्छ ऊर्जा सहकार्यसम्म — प्रमुख राष्ट्रिय समाचारहरू अर्थकथामा कसरी प्रस्तुत हुन्छन् भन्ने नमूना दृश्य।",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-22T09:15:00Z",
        seoTitle: "नमूना सामग्री: क्षेत्रीय सम्पर्क दृष्टिकोण | अर्थकथा",
        seoDescription: "अर्थकथाको नेपाली सम्पादकीय पठन अनुभव देखाउने नमूना लेख।",
        bodyHtml: `
<p><strong>काठमाडौं (नमूना सामग्री) —</strong> यो लेखले अर्थकथाको प्रमुख समाचार पृष्ठ, स्पष्ट देवनागरी फन्ट र मोबाइलदेखि ठूला मनिटरसम्मको आरामदायी पठन अनुभवलाई प्रदर्शन गर्दछ।</p>
<p>वास्तविक समाचार कक्ष सञ्चालनमा आएपछि यहाँ प्रमाणित अन्तर्वार्ता, सरकारी तथ्याङ्क, सातै प्रदेशका संवाददाताहरूका रिपोर्ट र स्रोत विवरणहरू प्रकाशित गरिनेछन्।</p>
<blockquote>“विश्वसनीय पत्रकारिताले स्थानीय सत्यलाई विश्वव्यापी सन्दर्भसँग जोड्दछ।”</blockquote>
<h2>द्विभाषी संरचनाको विशेषता</h2>
<p>अर्थकथामा अङ्ग्रेजी र नेपाली संस्करण एउटै मुख्य लेख अभिलेखसँग जोडिएका हुन्छन्। पाठकले समाचार पढ्दापढ्दै भाषा परिवर्तन गर्दा सिधै सोही समाचारको अर्को भाषा संस्करण खुल्नेछ।</p>
<ul>
  <li>तस्बिरको क्याप्सन र फोटोग्राफरको श्रेय स्पष्ट रूपमा देखाइनेछ।</li>
  <li>अद्यावधिक समय र सच्याइएका नोटहरू पारदर्शी रूपमा राखिनेछन्।</li>
  <li>देवनागरी अक्षर र मात्राहरू सबै आकारका स्क्रिनमा स्पष्ट देखिनेछन्।</li>
</ul>
        `,
      },
    },
  },
  {
    id: "art-2",
    categorySlug: "world",
    tagSlugs: ["diplomacy", "south-asia", "climate", "sample"],
    authorId: "auth-2",
    status: "published",
    isBreaking: true,
    isFeatured: true,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.diplomacy,
    publishedAt: "2026-12-22T05:10:00Z",
    updatedAt: "2026-12-22T05:10:00Z",
    viewCount: 15210,
    translations: {
      en: {
        locale: "en",
        slug: "sample-global-summit-climate-finance-framework",
        headline: "Global Envoys Outline Shared Framework for Mountain-Nation Climate Finance",
        summary:
          "A sample world-desk dispatch showing how EarthKatha pairs international diplomacy coverage with a South Asian lens.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T05:10:00Z",
        bodyHtml: `
<p><strong>GENEVA (Sample Layout) —</strong> This preview story illustrates EarthKatha's international affairs format, bringing global policy developments into clear focus for readers inside and outside Nepal.</p>
<p>In production, correspondents will file concise briefings alongside downloadable policy summaries and verified treaty references.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-global-summit-climate-finance-framework",
        headline: "हिमाली राष्ट्रका लागि जलवायु वित्त ढाँचामा विश्वव्यापी संवाद",
        summary: "अन्तर्राष्ट्रिय कूटनीति र दक्षिण एसियाली दृष्टिकोणलाई जोड्ने अर्थकथाको विश्व डेस्क नमूना।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T05:10:00Z",
        bodyHtml: `
<p><strong>जेनेभा (नमूना सामग्री) —</strong> अन्तर्राष्ट्रिय नीतिगत छलफल र विश्वव्यापी घटनाक्रमहरू नेपाली पाठकका लागि सरल र तथ्यपरक रूपमा प्रस्तुत गर्ने नमूना ढाँचा।</p>
        `,
      },
    },
  },
  {
    id: "art-3",
    categorySlug: "business",
    tagSlugs: ["economy", "trade", "markets", "sample"],
    authorId: "auth-3",
    status: "published",
    isBreaking: false,
    isFeatured: true,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.business,
    publishedAt: "2026-12-22T04:15:00Z",
    updatedAt: "2026-12-22T04:15:00Z",
    viewCount: 12940,
    translations: {
      en: {
        locale: "en",
        slug: "sample-regional-trade-digital-payments-outlook",
        headline: "Cross-Border Digital Payments Reshape South Asian Trade Corridors",
        summary:
          "Sample economic analysis demonstrating crisp typography, reading-time badges, and business desk card hierarchy.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T04:15:00Z",
        bodyHtml: `
<p><strong>KATHMANDU (Sample Layout) —</strong> Instant settlement networks and merchant interoperability are central themes for business journalism across emerging Asian economies.</p>
<p>Live editions will integrate verified central bank bulletins, remittance charts, and commentary from independent economists.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-regional-trade-digital-payments-outlook",
        headline: "सीमापार डिजिटल भुक्तानीले दक्षिण एसियाली व्यापारमा ल्याएको परिवर्तन",
        summary: "अर्थतन्त्र तथा व्यापार डेस्कको समाचार प्रस्तुतीकरण देखाउने नमूना विश्लेषण।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T04:15:00Z",
        bodyHtml: `
<p><strong>काठमाडौं (नमूना सामग्री) —</strong> आधुनिक डिजिटल भुक्तानी प्रणाली र क्षेत्रीय व्यापार सहजतासम्बन्धी अर्थतन्त्र डेस्कको नमूना लेख।</p>
        `,
      },
    },
  },
  {
    id: "art-4",
    categorySlug: "technology",
    tagSlugs: ["ai", "startups", "engineering", "sample"],
    authorId: "auth-3",
    status: "published",
    isBreaking: false,
    isFeatured: true,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.tech,
    publishedAt: "2026-12-22T03:00:00Z",
    updatedAt: "2026-12-22T03:00:00Z",
    viewCount: 16380,
    translations: {
      en: {
        locale: "en",
        slug: "sample-nepali-language-ai-benchmarks",
        headline: "Inside the Push for High-Accuracy Nepali Language AI Models",
        summary:
          "How local researchers and diaspora engineers are tackling Devanagari tokenization, speech recognition, and evaluation.",
        readingTimeMinutes: 6,
        updatedAt: "2026-12-22T03:00:00Z",
        bodyHtml: `
<p><strong>LALITPUR (Sample Layout) —</strong> High-resource languages dominate contemporary AI tooling, leaving low-resource scripts like Devanagari with higher token costs and uneven quality.</p>
<p>This sample technology feature shows how EarthKatha balances technical depth with clean editorial storytelling.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-nepali-language-ai-benchmarks",
        headline: "नेपाली भाषाको उच्च-सटीक एआई मोडेल निर्माणतर्फ बढ्दो प्रयास",
        summary: "देवनागरी लिपि र नेपाली आवाज पहिचानमा स्थानीय अनुसन्धानकर्ताहरूको योगदानबारे नमूना प्रविधि लेख।",
        readingTimeMinutes: 6,
        updatedAt: "2026-12-22T03:00:00Z",
        bodyHtml: `
<p><strong>ललितपुर (नमूना सामग्री) —</strong> प्रविधि र कृत्रिम बुद्धिमत्ताको क्षेत्रमा नेपाली भाषालाई बलियो बनाउने विषयमा आधारित नमूना रिपोर्ट।</p>
        `,
      },
    },
  },
  {
    id: "art-5",
    categorySlug: "sports",
    tagSlugs: ["cricket", "athletics", "sample"],
    authorId: "auth-4",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.sports,
    publishedAt: "2026-12-21T16:40:00Z",
    updatedAt: "2026-12-21T16:40:00Z",
    viewCount: 21540,
    translations: {
      en: {
        locale: "en",
        slug: "sample-mountain-stadiums-cricket-growth",
        headline: "Matchday Energy: How Grassroots Cricket Is Expanding Across the Foothills",
        summary:
          "Sample sports feature illustrating full-bleed photography, scoreline callouts, and mobile-first reading.",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-21T16:40:00Z",
        bodyHtml: `
<p><strong>POKHARA (Sample Layout) —</strong> Youth academies and community tournaments have turned regional grounds into vibrant sporting hubs across Nepal.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-mountain-stadiums-cricket-growth",
        headline: "पहाडी क्षेत्रहरूमा फैलिँदो क्रिकेट उत्साह र आधारभूत प्रशिक्षण",
        summary: "खेलकुद डेस्कको फोटो-प्रधान प्रस्तुतीकरण प्रदर्शन गर्ने नमूना समाचार।",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-21T16:40:00Z",
        bodyHtml: `
<p><strong>पोखरा (नमूना सामग्री) —</strong> स्थानीय प्रतियोगिता र युवा प्रशिक्षण केन्द्रहरूको उत्साह दर्शाउने नमूना खेलकुद रिपोर्ट।</p>
        `,
      },
    },
  },
  {
    id: "art-6",
    categorySlug: "entertainment",
    tagSlugs: ["cinema", "music", "culture", "sample"],
    authorId: "auth-4",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.culture,
    publishedAt: "2026-12-21T13:15:00Z",
    updatedAt: "2026-12-21T13:15:00Z",
    viewCount: 9850,
    translations: {
      en: {
        locale: "en",
        slug: "sample-independent-cinema-festivals-nepal",
        headline: "New Wave Storytellers Take Center Stage at Courtyard Film & Music Nights",
        summary:
          "Sample arts and culture report highlighting contemporary Nepali cinema, acoustic ensembles, and independent venues.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-21T13:15:00Z",
        bodyHtml: `
<p><strong>PATAN (Sample Layout) —</strong> Restored brick courtyards are giving independent filmmakers and musicians intimate spaces to premiere work directly before local audiences.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-independent-cinema-festivals-nepal",
        headline: "ऐतिहासिक चोकहरूमा नयाँ पुस्ताका चलचित्र र संगीत उत्सवको रौनक",
        summary: "मनोरञ्जन तथा संस्कृति डेस्कको नमूना लेख।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-21T13:15:00Z",
        bodyHtml: `
<p><strong>पाटन (नमूना सामग्री) —</strong> स्वतन्त्र चलचित्रकर्मी र संगीतकारहरूले परम्परागत चोकहरूमा दर्शकमाझ प्रस्तुति दिइरहेका नमूना दृश्य।</p>
        `,
      },
    },
  },
  {
    id: "art-7",
    categorySlug: "politics",
    tagSlugs: ["parliament", "governance", "policy", "sample"],
    authorId: "auth-1",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.diplomacy,
    publishedAt: "2026-12-21T10:00:00Z",
    updatedAt: "2026-12-21T10:00:00Z",
    viewCount: 11260,
    translations: {
      en: {
        locale: "en",
        slug: "sample-parliamentary-accountability-committee-brief",
        headline: "Policy Watch: Key Themes Shaping Parliamentary Oversight This Session",
        summary:
          "Sample political desk briefing illustrating neutral, evidence-based editorial presentation without sensationalism.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-21T10:00:00Z",
        bodyHtml: `
<p><strong>KATHMANDU (Sample Layout) —</strong> EarthKatha's politics section prioritizes verified legislative records, committee transcripts, and non-partisan explainer journalism.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-parliamentary-accountability-committee-brief",
        headline: "नीति विश्लेषण: चालु अधिवेशनमा संसदीय निगरानीका प्रमुख विषयहरू",
        summary: "तटस्थ र तथ्यमा आधारित राजनीतिक रिपोर्टिङ प्रदर्शन गर्ने नमूना सामग्री।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-21T10:00:00Z",
        bodyHtml: `
<p><strong>काठमाडौं (नमूना सामग्री) —</strong> प्रमाणित संसदीय अभिलेख र नीतिगत विश्लेषणलाई प्राथमिकता दिने राजनीतिक डेस्कको नमूना लेख।</p>
        `,
      },
    },
  },
  {
    id: "art-8",
    categorySlug: "environment",
    tagSlugs: ["climate", "himalaya", "conservation", "sample"],
    authorId: "auth-2",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.environment,
    publishedAt: "2026-12-20T08:30:00Z",
    updatedAt: "2026-12-20T08:30:00Z",
    viewCount: 14120,
    translations: {
      en: {
        locale: "en",
        slug: "sample-himalayan-glacier-monitoring-sensors",
        headline: "High-Altitude Sensors Transform Early Warning Along Himalayan Rivers",
        summary:
          "Sample environment report exploring science-backed climate journalism across mountain watersheds.",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-20T08:30:00Z",
        bodyHtml: `
<p><strong>SOLUKHUMBU (Sample Layout) —</strong> Alpine telemetry networks help scientists and downstream communities track seasonal meltwater changes in real time.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-himalayan-glacier-monitoring-sensors",
        headline: "हिमाली नदीहरूमा पूर्व-सूचना प्रणालीका लागि उच्च-उचाइ सेन्सरको प्रयोग",
        summary: "वातावरण र जलवायु विज्ञान डेस्कको नमूना रिपोर्ट।",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-20T08:30:00Z",
        bodyHtml: `
<p><strong>सोलुखुम्बु (नमूना सामग्री) —</strong> हिमाली ताल र नदीको सतह अनुगमन गर्ने प्रविधिसम्बन्धी नमूना वातावरणीय लेख।</p>
        `,
      },
    },
  },
  {
    id: "art-9",
    categorySlug: "lifestyle",
    tagSlugs: ["tea", "culture", "travel", "sample"],
    authorId: "auth-4",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.lifestyle,
    publishedAt: "2026-12-19T07:45:00Z",
    updatedAt: "2026-12-19T07:45:00Z",
    viewCount: 8340,
    translations: {
      en: {
        locale: "en",
        slug: "sample-morning-tea-eastern-hills-essay",
        headline: "Morning Rituals: Inside the Quiet Craft of Nepal's Orthodox Tea Estates",
        summary:
          "Sample weekend lifestyle essay showing calm editorial photography and spacious reading rhythm.",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-19T07:45:00Z",
        bodyHtml: `
<p><strong>ILAM (Sample Layout) —</strong> Steep mist-wrapped slopes produce delicate loose-leaf harvests increasingly sought after by specialty teahouses worldwide.</p>
        `,
      },
      np: {
        locale: "np",
        slug: "sample-morning-tea-eastern-hills-essay",
        headline: "बिहानीको संस्कार: पूर्वी पहाडको अर्गानिक चिया र स्थानीय पहिचान",
        summary: "जीवनशैली र सप्ताहान्त विशेष सामग्रीको नमूना लेख।",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-19T07:45:00Z",
        bodyHtml: `
<p><strong>इलाम (नमूना सामग्री) —</strong> कुहिरोले ढाकिएका डाँडापाखामा उत्पादन हुने नेपाली चियाको कला र संस्कृति झल्काउने नमूना निबन्ध।</p>
        `,
      },
    },
  },
  {
    id: "art-10",
    categorySlug: "opinion",
    tagSlugs: ["editorial", "journalism", "sample"],
    authorId: "auth-1",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.kathmandu,
    publishedAt: "2026-12-18T11:00:00Z",
    updatedAt: "2026-12-18T11:00:00Z",
    viewCount: 9120,
    translations: {
      en: {
        locale: "en",
        slug: "sample-why-slow-verified-journalism-matters",
        headline: "Editorial Note: Why Calm, Verified Journalism Still Matters in a Fast Feed",
        summary:
          "Intentionally English-only sample article to demonstrate EarthKatha's honest missing-translation fallback message.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-18T11:00:00Z",
        bodyHtml: `
<p><strong>EDITORIAL (Sample Layout) —</strong> Notice how switching this article to Nepali displays an honest notice rather than fabricating an unreviewed machine translation.</p>
<p>In real newsroom operations, every translated edition passes editorial sign-off before publication.</p>
        `,
      },
    },
  },
  {
    id: "art-11",
    categorySlug: "education",
    tagSlugs: ["universities", "research", "sample"],
    authorId: "auth-3",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.tech,
    publishedAt: "2026-12-17T09:00:00Z",
    updatedAt: "2026-12-17T09:00:00Z",
    viewCount: 6420,
    translations: {
      en: {
        locale: "en",
        slug: "sample-open-research-libraries-nepal",
        headline: "Digital Archives Open New Doors for University Researchers Across Nepal",
        summary: "Sample education desk report on open-access academic collaboration.",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-17T09:00:00Z",
        bodyHtml: `<p><strong>KATHMANDU (Sample Layout) —</strong> Shared digital libraries lower research barriers for regional campuses outside the capital.</p>`,
      },
      np: {
        locale: "np",
        slug: "sample-open-research-libraries-nepal",
        headline: "डिजिटल अभिलेखालयले विश्वविद्यालयका अनुसन्धानकर्तालाई खोलेको नयाँ ढोका",
        summary: "शिक्षा तथा अनुसन्धान डेस्कको नमूना समाचार।",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-17T09:00:00Z",
        bodyHtml: `<p><strong>काठमाडौं (नमूना सामग्री) —</strong> साझा डिजिटल पुस्तकालयमार्फत क्षेत्रीय क्याम्पसका विद्यार्थीलाई अनुसन्धानमा सहयोग पुग्ने नमूना सामग्री।</p>`,
      },
    },
  },
  {
    id: "art-12",
    categorySlug: "health",
    tagSlugs: ["public-health", "telemedicine", "sample"],
    authorId: "auth-1",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: MEDIA.environment,
    publishedAt: "2026-12-16T08:00:00Z",
    updatedAt: "2026-12-16T08:00:00Z",
    viewCount: 7310,
    translations: {
      en: {
        locale: "en",
        slug: "sample-rural-telemedicine-networks",
        headline: "Connecting Remote Health Posts With Specialists Through Reliable Telemedicine",
        summary: "Sample public-health coverage highlighting community access and practical innovation.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-16T08:00:00Z",
        bodyHtml: `<p><strong>HUMLA (Sample Layout) —</strong> Structured digital consultations help frontline health workers coordinate timely care across mountain districts.</p>`,
      },
      np: {
        locale: "np",
        slug: "sample-rural-telemedicine-networks",
        headline: "टेलिमेडिसिनमार्फत दुर्गम स्वास्थ्य चौकीमा विशेषज्ञ सेवाको पहुँच",
        summary: "जनस्वास्थ्य डेस्कको नमूना लेख।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-16T08:00:00Z",
        bodyHtml: `<p><strong>हुम्ला (नमूना सामग्री) —</strong> दुर्गम जिल्लाका स्वास्थ्यकर्मीलाई विशेषज्ञसँग जोड्ने डिजिटल सेवाको नमूना रिपोर्ट।</p>`,
      },
    },
  },
  {
    id: "art-13",
    categorySlug: "society",
    tagSlugs: ["heritage", "community", "sponsored", "sample"],
    authorId: "auth-4",
    status: "published",
    isBreaking: false,
    isFeatured: false,
    isSponsored: true,
    isSampleContent: true,
    featuredImage: MEDIA.culture,
    publishedAt: "2026-12-15T12:00:00Z",
    updatedAt: "2026-12-15T12:00:00Z",
    viewCount: 5890,
    translations: {
      en: {
        locale: "en",
        slug: "sample-sponsored-artisan-heritage-initiative",
        headline: "Preserving Handcrafted Heritage Through Sustainable Community Cooperatives",
        summary:
          "Sample sponsored content card illustrating transparent paid-partnership disclosure labels required by EarthKatha's policy.",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-15T12:00:00Z",
        bodyHtml: `<p><strong>SPONSORED DEMO —</strong> This article demonstrates how paid partner features are visibly labeled and separated from independent editorial reporting.</p>`,
      },
      np: {
        locale: "np",
        slug: "sample-sponsored-artisan-heritage-initiative",
        headline: "सामुदायिक सहकारीमार्फत परम्परागत हस्तकला र सम्पदा संरक्षण",
        summary: "प्रायोजित सामग्रीको स्पष्ट पहिचान देखाउने नमूना साझेदारी लेख।",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-15T12:00:00Z",
        bodyHtml: `<p><strong>प्रायोजित नमूना —</strong> प्रायोजित सामग्रीलाई स्वतन्त्र सम्पादकीय समाचारबाट स्पष्ट अलग राख्ने अर्थकथाको नीति प्रदर्शन गर्ने लेख।</p>`,
      },
    },
  },
];

export const SAMPLE_VIDEOS: VideoItem[] = [
  {
    id: "vid-1",
    slug: "sample-kathmandu-morning-briefing",
    title: {
      en: "Morning Dispatch: Kathmandu's Changing Skyline & Transit Vision (Sample)",
      np: "बिहानी रिपोर्ट: काठमाडौंको बदलिँदो क्षितिज र यातायात दृष्टि (नमूना)",
    },
    description: {
      en: "Demo broadcast preview showing EarthKatha's dark cinematic video showcase, YouTube-ready embed shell, and editorial captioning.",
      np: "अर्थकथाको भिडियो समाचार खण्ड र युट्युब इम्बेड प्लेयरको नमूना पूर्वावलोकन।",
    },
    categorySlug: "nepal",
    thumbnailUrl: "/demo/kathmandu-hero.jpg",
    durationSeconds: 384,
    publishedAt: "2026-12-22T06:00:00Z",
    isFeatured: true,
    isSampleContent: true,
    viewCount: 9420,
  },
  {
    id: "vid-2",
    slug: "sample-himalayan-climate-explainer",
    title: {
      en: "Explainer: Tracking Glacial Lakes in a Warming Decade (Sample)",
      np: "व्याख्या: हिमाली तालहरूको अवस्था र पूर्व-सूचना प्रणाली (नमूना)",
    },
    description: {
      en: "Visual explainer format designed for short YouTube newsroom features and social distribution.",
      np: "वातावरणीय विज्ञान र जलवायु रिपोर्टिङका लागि तयार गरिएको नमूना भिडियो।",
    },
    categorySlug: "environment",
    thumbnailUrl: "/demo/environment-himalaya.jpg",
    durationSeconds: 265,
    publishedAt: "2026-12-21T08:30:00Z",
    isFeatured: false,
    isSampleContent: true,
    viewCount: 7180,
  },
  {
    id: "vid-3",
    slug: "sample-south-asia-tech-roundtable",
    title: {
      en: "Tech Roundtable: Building Bilingual AI Tools From Kathmandu (Sample)",
      np: "प्रविधि संवाद: काठमाडौंबाट द्विभाषी एआई प्रविधिको निर्माण (नमूना)",
    },
    description: {
      en: "Sample panel video card showing category tagging, view count, and duration overlays.",
      np: "प्रविधि डेस्कको प्यानल संवाद नमूना भिडियो।",
    },
    categorySlug: "technology",
    thumbnailUrl: "/demo/tech-innovation.jpg",
    durationSeconds: 512,
    publishedAt: "2026-12-20T14:00:00Z",
    isFeatured: false,
    isSampleContent: true,
    viewCount: 6290,
  },
  {
    id: "vid-4",
    slug: "sample-courtyard-music-feature",
    title: {
      en: "Culture Note: Acoustic Nights Inside Historic Patan Courtyards (Sample)",
      np: "संस्कृति झलक: पाटनका ऐतिहासिक चोकहरूमा संगीत साँझ (नमूना)",
    },
    description: {
      en: "Short documentary style visual story preview for EarthKatha's culture desk.",
      np: "सांस्कृतिक तथा मनोरञ्जन भिडियो रिपोर्टको नमूना पूर्वावलोकन।",
    },
    categorySlug: "entertainment",
    thumbnailUrl: "/demo/sports-cricket.jpg",
    durationSeconds: 218,
    publishedAt: "2026-12-19T18:00:00Z",
    isFeatured: false,
    isSampleContent: true,
    viewCount: 5410,
  },
];

export const SAMPLE_AD_PLACEMENTS: AdPlacement[] = [
  {
    id: "ad-home-top",
    slotKey: "home_leaderboard",
    label: "Homepage Leaderboard (Responsive)",
    enabled: true,
    provider: "house",
    dimensions: "970×90 / 728×90 / 320×100",
  },
  {
    id: "ad-home-mid",
    slotKey: "home_mid_feed",
    label: "Homepage Mid-Feed Banner",
    enabled: true,
    provider: "house",
    dimensions: "970×250 / 336×280",
  },
  {
    id: "ad-cat-top",
    slotKey: "category_top",
    label: "Category Top Banner",
    enabled: true,
    provider: "house",
    dimensions: "728×90 / 320×100",
  },
  {
    id: "ad-art-side",
    slotKey: "article_sidebar",
    label: "Article Sidebar Slot",
    enabled: true,
    provider: "house",
    dimensions: "300×250",
  },
];
