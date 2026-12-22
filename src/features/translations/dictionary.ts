import type { Locale } from "@/types/editorial";

export interface UiDictionary {
  utility: {
    editionLabel: string;
    sampleNotice: string;
    searchLabel: string;
    menuLabel: string;
    closeMenu: string;
    followUs: string;
  };
  ticker: {
    label: string;
    pause: string;
    resume: string;
    viewAll: string;
  };
  sections: {
    topStories: string;
    latestNews: string;
    nepal: string;
    world: string;
    politics: string;
    business: string;
    technology: string;
    sports: string;
    entertainment: string;
    videos: string;
    trending: string;
    mostRead: string;
    opinion: string;
    photoGallery: string;
    viewAll: string;
    moreIn: string;
    exploreCategories: string;
  };
  timeframes: {
    today: string;
    week: string;
    month: string;
  };
  article: {
    sampleBadge: string;
    sponsoredBadge: string;
    breakingBadge: string;
    featuredBadge: string;
    published: string;
    updated: string;
    by: string;
    share: string;
    copyLink: string;
    linkCopied: string;
    tags: string;
    related: string;
    previous: string;
    next: string;
    correctionTitle: string;
    sourceLabel: string;
    translationMissingTitle: string;
    translationMissingBody: string;
    viewOriginal: string;
    readStory: string;
  };
  video: {
    watchNow: string;
    featuredVideo: string;
    latestVideos: string;
    popularVideos: string;
    allVideos: string;
    durationLabel: string;
    demoNote: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    credit: string;
  };
  search: {
    title: string;
    placeholder: string;
    submit: string;
    allCategories: string;
    allDates: string;
    last24h: string;
    last7d: string;
    last30d: string;
    allLanguages: string;
    resultsFor: string;
    noResultsTitle: string;
    noResultsBody: string;
    suggestions: string;
    matchesFound: string;
  };
  newsletter: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
    cta: string;
    privacyNote: string;
    successTitle: string;
    successBody: string;
    invalidEmail: string;
  };
  ads: {
    label: string;
    placeholderTitle: string;
    placeholderDesc: string;
  };
  footer: {
    sections: string;
    publication: string;
    connect: string;
    newsletterCta: string;
    rights: string;
    demoDisclaimer: string;
    location: string;
  };
}

export const DICTIONARY: Record<Locale, UiDictionary> = {
  en: {
    utility: {
      editionLabel: "Nepal · Global Edition",
      sampleNotice: "Demo Preview · Stories labeled SAMPLE are illustrative mockups",
      searchLabel: "Search",
      menuLabel: "Open navigation menu",
      closeMenu: "Close navigation menu",
      followUs: "Follow EarthKatha",
    },
    ticker: {
      label: "Breaking",
      pause: "Pause ticker",
      resume: "Resume ticker",
      viewAll: "All Alerts",
    },
    sections: {
      topStories: "Top Stories",
      latestNews: "Latest News",
      nepal: "Nepal",
      world: "World",
      politics: "Politics",
      business: "Business & Economy",
      technology: "Technology",
      sports: "Sports",
      entertainment: "Entertainment & Culture",
      videos: "Video News",
      trending: "Trending",
      mostRead: "Most Read",
      opinion: "Opinion & Editorial",
      photoGallery: "Photo Gallery",
      viewAll: "View all",
      moreIn: "More in",
      exploreCategories: "All Sections",
    },
    timeframes: {
      today: "Today",
      week: "This Week",
      month: "This Month",
    },
    article: {
      sampleBadge: "Sample Story",
      sponsoredBadge: "Sponsored Content",
      breakingBadge: "Breaking",
      featuredBadge: "Featured",
      published: "Published",
      updated: "Updated",
      by: "By",
      share: "Share story",
      copyLink: "Copy link",
      linkCopied: "Link copied",
      tags: "Topics",
      related: "Related Stories",
      previous: "Previous Story",
      next: "Next Story",
      correctionTitle: "Correction & Update Note",
      sourceLabel: "Source note",
      translationMissingTitle: "Translation Not Yet Available",
      translationMissingBody:
        "This story does not yet have a verified edition in the selected language. We never publish unreviewed machine translations.",
      viewOriginal: "Read the original article",
      readStory: "Read story",
    },
    video: {
      watchNow: "Watch",
      featuredVideo: "Featured Broadcast",
      latestVideos: "Latest Video Reports",
      popularVideos: "Popular Videos",
      allVideos: "All Videos",
      durationLabel: "Duration",
      demoNote: "Demo preview player — production videos connect to YouTube / Cloudflare Stream.",
    },
    gallery: {
      title: "Photo Gallery",
      subtitle: "Visual journalism and documentary framing from Nepal and around the world.",
      closeLightbox: "Close photo viewer",
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
      credit: "Photo credit",
    },
    search: {
      title: "Search EarthKatha",
      placeholder: "Search headlines, topics, Nepal, economy, technology…",
      submit: "Search",
      allCategories: "All Categories",
      allDates: "Any Time",
      last24h: "Last 24 hours",
      last7d: "Last 7 days",
      last30d: "Last 30 days",
      allLanguages: "All Languages",
      resultsFor: "Results for",
      noResultsTitle: "No matching stories found",
      noResultsBody: "Try broader keywords, switch category filters, or explore our latest desk reports.",
      suggestions: "Popular topics",
      matchesFound: "stories found",
    },
    newsletter: {
      eyebrow: "Daily Briefing",
      title: "Kathmandu to the world, in one calm morning read.",
      description:
        "Receive verified headlines, sharp analysis on Nepal and global affairs, and weekend feature essays directly in your inbox.",
      placeholder: "Enter your email address",
      cta: "Subscribe Free",
      privacyNote: "Demo form — no emails are stored externally yet. Unsubscribe anytime in production.",
      successTitle: "You're previewing the newsletter signup!",
      successBody: "In production, this address will be verified and saved securely in Supabase / Resend.",
      invalidEmail: "Please enter a valid email address.",
    },
    ads: {
      label: "Advertisement",
      placeholderTitle: "Reserved Editorial Ad Slot",
      placeholderDesc: "Responsive Google AdSense or direct sponsor placement.",
    },
    footer: {
      sections: "Sections",
      publication: "Publication",
      connect: "Connect",
      newsletterCta: "Daily Morning Briefing",
      rights: "All rights reserved.",
      demoDisclaimer:
        "Demo Preview Notice: Articles, figures, and author bylines marked SAMPLE are illustrative layout content, not factual news reporting.",
      location: "Kathmandu, Nepal · Global Desk",
    },
  },
  np: {
    utility: {
      editionLabel: "नेपाल · विश्व संस्करण",
      sampleNotice: "डेमो पूर्वावलोकन · 'नमूना' लेखहरू डिजाइन प्रदर्शनका लागि मात्र हुन्",
      searchLabel: "खोज्नुहोस्",
      menuLabel: "मेनु खोल्नुहोस्",
      closeMenu: "मेनु बन्द गर्नुहोस्",
      followUs: "अर्थकथासँग जोडिनुहोस्",
    },
    ticker: {
      label: "ताजा समाचार",
      pause: "रोक्नुहोस्",
      resume: "सुरु गर्नुहोस्",
      viewAll: "सबै ताजा",
    },
    sections: {
      topStories: "मुख्य समाचार",
      latestNews: "पछिल्लो समाचार",
      nepal: "नेपाल",
      world: "विश्व",
      politics: "राजनीति",
      business: "अर्थतन्त्र र व्यापार",
      technology: "प्रविधि",
      sports: "खेलकुद",
      entertainment: "मनोरञ्जन र कला",
      videos: "भिडियो समाचार",
      trending: "ट्रेन्डिङ",
      mostRead: "धेरै पढिएका",
      opinion: "विचार र सम्पादकीय",
      photoGallery: "फोटो ग्यालरी",
      viewAll: "सबै हेर्नुहोस्",
      moreIn: "थप समाचार:",
      exploreCategories: "सबै विधा",
    },
    timeframes: {
      today: "आज",
      week: "यो हप्ता",
      month: "यो महिना",
    },
    article: {
      sampleBadge: "नमूना समाचार",
      sponsoredBadge: "प्रायोजित सामग्री",
      breakingBadge: "ताजा",
      featuredBadge: "प्रमुख",
      published: "प्रकाशित",
      updated: "अद्यावधिक",
      by: "लेखक:",
      share: "सेयर गर्नुहोस्",
      copyLink: "लिङ्क कपी गर्नुहोस्",
      linkCopied: "लिङ्क कपी भयो",
      tags: "विषयहरू",
      related: "सम्बन्धित समाचार",
      previous: "अघिल्लो समाचार",
      next: "अर्को समाचार",
      correctionTitle: "सच्याउने तथा अद्यावधिक नोट",
      sourceLabel: "स्रोत विवरण",
      translationMissingTitle: "नेपाली अनुवाद उपलब्ध छैन",
      translationMissingBody:
        "यो समाचारको प्रमाणित नेपाली संस्करण अहिले तयार भएको छैन। हामी अप्रामाणित स्वचालित अनुवाद प्रकाशित गर्दैनौं।",
      viewOriginal: "मूल समाचार पढ्नुहोस्",
      readStory: "पूर्ण पढ्नुहोस्",
    },
    video: {
      watchNow: "हेर्नुहोस्",
      featuredVideo: "प्रमुख भिडियो",
      latestVideos: "पछिल्ला भिडियोहरू",
      popularVideos: "लोकप्रिय भिडियो",
      allVideos: "सबै भिडियो",
      durationLabel: "अवधि",
      demoNote: "डेमो प्लेयर — उत्पादनमा युट्युब वा क्लाउडफ्लेयर स्ट्रिम जोडिनेछ।",
    },
    gallery: {
      title: "फोटो ग्यालरी",
      subtitle: "नेपाल र विश्वभरिका दृश्य पत्रकारिता तथा विशेष तस्बिरहरू।",
      closeLightbox: "तस्बिर बन्द गर्नुहोस्",
      previousPhoto: "अघिल्लो तस्बिर",
      nextPhoto: "अर्को तस्बिर",
      credit: "तस्बिर श्रेय",
    },
    search: {
      title: "अर्थकथामा खोज्नुहोस्",
      placeholder: "शीर्षक, नेपाल, अर्थतन्त्र, प्रविधि खोज्नुहोस्…",
      submit: "खोज्नुहोस्",
      allCategories: "सबै विधा",
      allDates: "कुनै पनि समय",
      last24h: "पछिल्लो २४ घण्टा",
      last7d: "पछिल्लो ७ दिन",
      last30d: "पछिल्लो ३० दिन",
      allLanguages: "सबै भाषा",
      resultsFor: "खोज नतिजा:",
      noResultsTitle: "मिल्दो समाचार फेला परेन",
      noResultsBody: "अरू शब्द प्रयोग गर्नुहोस् वा पछिल्ला समाचारहरू हेर्नुहोस्।",
      suggestions: "लोकप्रिय विषयहरू",
      matchesFound: "समाचार भेटिए",
    },
    newsletter: {
      eyebrow: "दैनिक ब्रिफिङ",
      title: "काठमाडौं र विश्वका प्रमुख खबर, हरेक बिहान।",
      description:
        "प्रमाणित मुख्य समाचार, गहिरो विश्लेषण र सप्ताहान्तका विशेष सामग्रीहरू सिधै आफ्नो इमेलमा प्राप्त गर्नुहोस्।",
      placeholder: "तपाईंको इमेल ठेगाना लेख्नुहोस्",
      cta: "निःशुल्क सदस्यता लिनुहोस्",
      privacyNote: "डेमो फारम — हाल इमेल बाहिर सेभ हुँदैन।",
      successTitle: "न्युजलेटर पूर्वावलोकन सफल!",
      successBody: "उत्पादन संस्करणमा तपाईंको इमेल सुरक्षित रूपमा Supabase / Resend मा जोडिनेछ।",
      invalidEmail: "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।",
    },
    ads: {
      label: "विज्ञापन",
      placeholderTitle: "आरक्षित विज्ञापन स्थान",
      placeholderDesc: "गुगल एडसेन्स वा प्रत्यक्ष प्रायोजक विज्ञापनका लागि तयार स्थान।",
    },
    footer: {
      sections: "विधाहरू",
      publication: "प्रकाशन",
      connect: "सम्पर्क",
      newsletterCta: "दैनिक बिहानी ब्रिफिङ",
      rights: "सर्वाधिकार सुरक्षित।",
      demoDisclaimer:
        "डेमो पूर्वावलोकन सूचना: 'नमूना' चिन्ह लगाइएका लेख तथा नामहरू डिजाइन प्रदर्शनका लागि मात्र हुन्, वास्तविक समाचार होइनन्।",
      location: "काठमाडौं, नेपाल · विश्व डेस्क",
    },
  },
};

export function getDictionary(locale: Locale): UiDictionary {
  return DICTIONARY[locale];
}
