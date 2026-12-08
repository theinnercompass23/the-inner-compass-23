export interface CountryData {
  slug: string;
  shortCode: string;
  name: string;
  flag: string;
  currency: string;
  symbol: string;
  timezones: string[];
  heroImage: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  listeningExplanation: string;
  situations: string[];
  tier1CitySlugs: string[];
  tier2CitySlugs: string[];
  tier3CitySlugs: string[];
  faqs: { q: string; a: string }[];
  emergencyDisclaimer: string;
}

export const COUNTRIES_DATA: CountryData[] = [
  {
    slug: "united-states",
    shortCode: "us",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD",
    symbol: "$",
    timezones: ["EST (UTC-5)", "CST (UTC-6)", "MST (UTC-7)", "PST (UTC-8)"],
    heroImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=1200",
    tagline: "Human Emotional Support & Confidential Peer Listening in the USA",
    metaTitle: "Someone to Talk to Online in USA — Human Listening Service | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or overwhelmed in the US? Connect with a compassionate human listener. Real people, real conversations, no judgment. Private 1-on-1 support via WhatsApp.",
    intro: "Life in fast-paced American cities often brings an unexpected sense of profound isolation. From living alone in high-rent apartments in New York or San Francisco to experiencing quiet breakups late at night in Texas or California, having someone who listens without judgment provides immediate comfort.",
    listeningExplanation: "The Inner Compass 23 offers non-clinical human peer listening. We are not psychiatric doctors, clinicians, or medical providers. Our service is designed for everyday adults navigating loneliness, relationship stress, heartbreak, divorce, or emotional exhaustion who need an attentive, empathetic sounding board without expensive therapy fees or clinical labels.",
    situations: [
      "Loneliness from living alone in large metropolitan centers",
      "Late-night overthinking and insomnia after midnight",
      "Grief and heartbreak following a sudden relationship breakup",
      "Marital tension, separation decisions, and divorce recovery",
      "Tech career burnout, imposter syndrome, and corporate pressure",
      "Family conflicts and feeling misunderstood by childhood circles"
    ],
    tier1CitySlugs: ["new-york", "los-angeles", "chicago", "san-francisco", "seattle", "boston"],
    tier2CitySlugs: ["austin", "dallas", "houston", "miami", "denver", "atlanta"],
    tier3CitySlugs: ["portland", "raleigh", "nashville"],
    faqs: [
      {
        q: "How does The Inner Compass 23 differ from licensed therapy in the US?",
        a: "The Inner Compass 23 provides non-clinical human peer listening. While therapy focuses on medical diagnoses and treatment plans, The Inner Compass 23 offers a compassionate, judgment-free space to speak your mind freely without insurance paperwork, waitlists, or clinical files."
      },
      {
        q: "What US timezones are available for conversations?",
        a: "We support Eastern (EST/EDT), Central (CST/CDT), Mountain (MST/MDT), and Pacific (PST/PDT) timezones. You can pick your convenient slot in our booking form."
      },
      {
        q: "How does the WhatsApp conversation work?",
        a: "After you submit your request, our coordinator connects with you on WhatsApp (+91 7022480055). You will be paired with a dedicated human listener for a private, encrypted 1-on-1 chat."
      },
      {
        q: "Is The Inner Compass 23 an emergency crisis hotline?",
        a: "No. The Inner Compass 23 is non-clinical emotional listening. If you are in immediate physical danger, severe mental crisis, or experiencing thoughts of self-harm, please dial 988 (the US Suicide & Crisis Lifeline) or 911 immediately."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is a non-clinical human peer listening service. If you are experiencing an acute mental health emergency or thoughts of self-harm, please call 988 (Suicide & Crisis Lifeline) or 911."
  },
  {
    slug: "united-kingdom",
    shortCode: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP",
    symbol: "£",
    timezones: ["GMT / BST (UTC+0 / UTC+1)"],
    heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200",
    tagline: "Human Listening Service & Empathetic Peer Support in the UK",
    metaTitle: "Someone to Talk to Online UK — Human Listening & Emotional Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or overwhelmed in the UK? Connect with a compassionate human listener. Real people, real conversations, no judgment. Private 1-on-1 support for London, Manchester, and nationwide via WhatsApp.",
    intro: "British culture frequently encourages us to keep our feelings bottled up, but carrying heavy grief, relationship conflict, or silent loneliness is exhausting. Whether you are in London, Manchester, Edinburgh, or a quiet village, The Inner Compass 23 gives you a confidential space to speak openly without shame.",
    listeningExplanation: "NHS talking therapies in the UK often have months-long waiting lists, while many people do not need medical psychiatric treatment—they simply need someone patient to talk to. The Inner Compass 23 provides an immediate, safe, and confidential human connection right when you need to be heard.",
    situations: [
      "Metropolitan loneliness and feeling disconnected in shared flats",
      "Winter darkness and seasonal emotional low periods",
      "Navigating painful breakups, divorce, or legal separation",
      "Workplace burnout in corporate, creative, or healthcare sectors",
      "Family relationship tension and feeling unseen by relatives",
      "Late-night overthinking when friends are unavailable"
    ],
    tier1CitySlugs: ["london", "manchester", "birmingham"],
    tier2CitySlugs: ["edinburgh", "bristol", "leeds", "glasgow", "liverpool"],
    tier3CitySlugs: ["cardiff", "nottingham", "sheffield"],
    faqs: [
      {
        q: "How does The Inner Compass 23 compare to NHS services?",
        a: "The Inner Compass 23 offers non-clinical peer support with zero waiting lists. We do not provide clinical psychiatric prescriptions, but rather a warm, confidential human ear."
      },
      {
        q: "What hours are available for UK residents?",
        a: "We accommodate morning, afternoon, and late-night sessions across GMT and BST hours."
      },
      {
        q: "Is The Inner Compass 23 an emergency service?",
        a: "No. If you are in immediate danger or acute mental crisis, please contact Samaritans at 116 123, call 111, or dial 999 in an emergency."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical human listening. If you are in crisis, please contact the Samaritans at 116 123 or call 999."
  },
  {
    slug: "canada",
    shortCode: "ca",
    name: "Canada",
    flag: "🇨🇦",
    currency: "CAD",
    symbol: "C$",
    timezones: ["Eastern (UTC-5)", "Central (UTC-6)", "Mountain (UTC-7)", "Pacific (UTC-8)"],
    heroImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1200",
    tagline: "Empathetic Human Emotional Support Across Canadian Cities",
    metaTitle: "Someone to Talk to Online Canada — Human Emotional Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, isolated, or heartbroken in Canada? Connect with an attentive human listener. Real people, real conversations, no judgment. Private 1-on-1 support for Toronto, Vancouver, Montreal, and Calgary.",
    intro: "Canada's vast geography, cold winter freeze, and high cost of living in major centers like Toronto and Vancouver can leave individuals feeling deeply isolated. Having a dedicated person who listens without judgment creates an immediate sense of relief.",
    listeningExplanation: "We provide respectful, confidential peer conversations. Our listeners are not clinical therapists, which means there are no formal diagnostic questionnaires or clinical files. Just real, genuine human support.",
    situations: [
      "Sub-zero winter isolation and seasonal affective struggles",
      "High rent, housing stress, and financial anxiety",
      "Immigrant and relocation loneliness far from family roots",
      "Heartbreak, post-breakup loneliness, and marital separation",
      "Academic and professional performance pressure"
    ],
    tier1CitySlugs: ["toronto", "vancouver", "montreal"],
    tier2CitySlugs: ["calgary", "ottawa", "edmonton"],
    tier3CitySlugs: ["halifax", "victoria", "saskatoon"],
    faqs: [
      {
        q: "How do Canadian timezones work for appointments?",
        a: "Our system coordinates slots for Eastern, Central, Mountain, and Pacific times, ensuring prompt availability."
      },
      {
        q: "Is this service confidential?",
        a: "Yes, 100%. What you share in your WhatsApp conversation stays strictly private."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is not a medical crisis line. For emergency mental health support in Canada, call or text 988."
  },
  {
    slug: "australia",
    shortCode: "au",
    name: "Australia",
    flag: "🇦🇺",
    currency: "AUD",
    symbol: "A$",
    timezones: ["AEST / AEDT (UTC+10/11)", "ACST (UTC+9:30)", "AWST (UTC+8)"],
    heroImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    tagline: "Human Emotional Listening & Compassionate Support in Australia",
    metaTitle: "Someone to Talk to Online Australia — Human Listening Service | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or stressed in Australia? Connect with an attentive human listener. Real people, real conversations, no judgment. Private support for Sydney, Melbourne, Brisbane, and Perth.",
    intro: "Australia's major coastal cities boast beautiful outdoor lifestyles, yet urban loneliness and relationship strain affect millions. From Sydney's intense pace to Perth's geographical distance, having someone to unburden your thoughts to brings peace of mind.",
    listeningExplanation: "The Inner Compass 23 offers safe, accessible peer listening. We give you full human presence without clinical checklists, making emotional relief approachable whenever you feel stuck or invisible.",
    situations: [
      "Urban loneliness in high-density Sydney and Melbourne suburbs",
      "Timezone distance from overseas families and loved ones",
      "Fly-In Fly-Out (FIFO) lifestyle strain and partner isolation",
      "Heartbreak, separation, and marriage difficulties",
      "Late-night anxiety and difficulty switching off"
    ],
    tier1CitySlugs: ["sydney", "melbourne", "brisbane"],
    tier2CitySlugs: ["perth", "adelaide", "canberra"],
    tier3CitySlugs: ["gold-coast", "newcastle", "hobart"],
    faqs: [
      {
        q: "What Australian hours are covered?",
        a: "We support Australian Eastern (AEST/AEDT), Central, and Western (AWST) hours with day and nighttime availability."
      },
      {
        q: "Is The Inner Compass 23 an emergency crisis service?",
        a: "No. If in immediate danger, please dial 000 or contact Lifeline Australia at 13 11 14."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. For crisis support in Australia, call Lifeline on 13 11 14 or emergency 000."
  },
  {
    slug: "uae",
    shortCode: "ae",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    currency: "AED",
    symbol: "AED",
    timezones: ["GST (UTC+4)"],
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
    tagline: "Discreet Expat Emotional Support & Human Listening in Dubai & Abu Dhabi",
    metaTitle: "Someone to Talk to in Dubai & UAE — Private Expat Emotional Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, stressed, or heartbroken in Dubai or Abu Dhabi? Connect with a compassionate human listener. Real people, real conversations, no judgment. 100% confidential 1-on-1 peer support via WhatsApp.",
    intro: "Behind the luxury and rapid career milestones of Dubai and Abu Dhabi, over 85% of residents are expatriates living thousands of miles away from family support networks. High expectations and transient friendships can make admitting loneliness difficult. The Inner Compass 23 provides a private sanctuary to share your real feelings freely.",
    listeningExplanation: "We offer private, non-judgmental human conversations with complete discretion. We respect cultural nuances, understand the concept of 'Fadfedah' (فضفضة — unburdening your heart), and never share your identity with employers or third parties.",
    situations: [
      "Expat loneliness and superficial social fatigue",
      "High corporate expectations and career performance anxiety",
      "Relationship heartbreak in a transient city",
      "Family separation and feeling misunderstood across borders",
      "Seeking a confidential, discreet outlet without local gossip"
    ],
    tier1CitySlugs: ["dubai", "abu-dhabi", "sharjah"],
    tier2CitySlugs: ["ajman", "al-ain", "ras-al-khaimah", "fujairah"],
    tier3CitySlugs: ["umm-al-quwain"],
    faqs: [
      {
        q: "Why is The Inner Compass 23 particularly suited for UAE expats?",
        a: "We offer complete neutrality and discretion. You can talk openly under a first name without worrying about social circles or work records."
      },
      {
        q: "How does the WhatsApp connection work?",
        a: "WhatsApp text messaging works seamlessly across the UAE. You connect directly with our coordinator for private 1-on-1 messaging."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer listening. For emergencies in the UAE, please dial 999."
  },
  {
    slug: "germany",
    shortCode: "de",
    name: "Germany",
    flag: "🇩🇪",
    currency: "EUR",
    symbol: "€",
    timezones: ["CET / CEST (UTC+1 / UTC+2)"],
    heroImage: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&q=80&w=1200",
    tagline: "Jemand zum Reden — Empathische menschliche Unterstützung in Deutschland",
    metaTitle: "Jemand zum Reden Online Deutschland — Menschliche Unterstützung | The Inner Compass 23",
    metaDescription: "Einsam, überfordert oder Liebeskummer in Berlin, München oder Frankfurt? Finde jemanden zum Reden. Echte Menschen, echte Gespräche, ohne Vorurteile. Vertraulich über WhatsApp.",
    intro: "In einer geschäftigen, leistungsorientierten Gesellschaft fühlen sich viele Menschen still und allein gelassen. Ob in Berlin, München oder Frankfurt — manchmal braucht man einfach ein menschliches Gegenüber, das vorurteilsfrei und geduldig zuhört.",
    listeningExplanation: "The Inner Compass 23 bietet empathisches, nicht-klinisches Zuhören. Wir sind keine Psychiater oder Ärzte, sondern verständnisvolle Menschen, die Ihnen Raum geben, Sorgen, Liebeskummer oder Einsamkeit von der Seele zu reden.",
    situations: [
      "Einsamkeit in Großstädten und Anonymität des Alltags",
      "Liebeskummer, Trennungsschmerz und Beziehungsprobleme",
      "Beruflicher Leistungsdruck und Überforderung",
      "Familiäre Konflikte und das Gefühl, unverstanden zu sein",
      "Nachtgrübeln, wenn niemand erreichbar ist"
    ],
    tier1CitySlugs: ["berlin", "munich", "frankfurt"],
    tier2CitySlugs: ["hamburg", "cologne", "dusseldorf"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Ist The Inner Compass 23 eine Psychotherapie?",
        a: "Nein. The Inner Compass 23 bietet psychosoziales, menschliches Zuhören auf Augenhöhe ohne Diagnosen oder therapeutische Behandlung."
      },
      {
        q: "Wie läuft das Gespräch ab?",
        a: "Diskret und unkompliziert über WhatsApp. Sie vereinbaren eine passende Uhrzeit und sprechen vertraulich mit einer verständnisvollen Person."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 ersetzt keine medizinische Notfallversorgung. In akuten Krisen wenden Sie sich bitte an die Telefonseelsorge (0800 111 0 111) oder den Notruf 112."
  },
  {
    slug: "netherlands",
    shortCode: "nl",
    name: "Netherlands",
    flag: "🇳🇱",
    currency: "EUR",
    symbol: "€",
    timezones: ["CET / CEST (UTC+1 / UTC+2)"],
    heroImage: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=1200",
    tagline: "Een Luisterend Oor — Human Emotional Support in the Netherlands",
    metaTitle: "Iemand om Mee te Praten Online — Luisterend Oor Nederland | The Inner Compass 23",
    metaDescription: "Voel je je eenzaam of overweldigd in Amsterdam of Rotterdam? Vind een luisterend oor. Echte mensen, echte gesprekken, zonder oordeel. Vertrouwelijk via WhatsApp.",
    intro: "Even in compact, vibrant Dutch cities like Amsterdam and Rotterdam, social isolation and relationship heartbreak can weigh heavily. In the Netherlands, where having a 'luisterend oor' (listening ear) is deeply cherished, The Inner Compass 23 provides a non-judgmental space to share your thoughts.",
    listeningExplanation: "The Inner Compass 23 offers peer listening and compassionate dialogue without clinical bureaucracy or healthcare waiting times. Available in English for both Dutch nationals and the large international expat community.",
    situations: [
      "Urban loneliness in dynamic Dutch university and expat hubs",
      "Relationship heartbreak, breakups, and divorce grief",
      "Burnout, performance pressure, and overthinking",
      "Relocation challenges for expats living in the Randstad"
    ],
    tier1CitySlugs: ["amsterdam", "rotterdam"],
    tier2CitySlugs: ["utrecht", "the-hague", "eindhoven"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Is this service in English or Dutch?",
        a: "Our listeners converse fluently in English, serving both local residents and international expats across the Netherlands."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical listening. For emergencies in the Netherlands, call 112 or contact 113 Zelfmoordpreventie."
  },
  {
    slug: "singapore",
    shortCode: "sg",
    name: "Singapore",
    flag: "🇸🇬",
    currency: "SGD",
    symbol: "S$",
    timezones: ["SGT (UTC+8)"],
    heroImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=1200",
    tagline: "Confidential Human Listening & Peer Support in Singapore",
    metaTitle: "Someone to Talk to Online Singapore — Confidential Human Support | The Inner Compass 23",
    metaDescription: "Feeling stressed, lonely, or overwhelmed in Singapore? Connect with an attentive human listener. Real people, real conversations, no judgment. Private 1-on-1 support via WhatsApp.",
    intro: "Singapore's intense work tempo and societal expectations often make it hard to pause and admit when you are struggling. Behind professional success, many individuals carry silent heartbreak, family expectations, and personal loneliness. The Inner Compass 23 offers a gentle, judgment-free space to speak your mind.",
    listeningExplanation: "We provide accessible human peer listening priced transparently in Singapore Dollars (S$). Completely private, separate from work and local institutions, allowing you to unburden your mind in total comfort.",
    situations: [
      "High workplace stress, long hours, and burnout",
      "Family pressure and traditional generational expectations",
      "Relationship breakup grief and emotional isolation",
      "Late-night overthinking after long workdays"
    ],
    tier1CitySlugs: ["singapore-city", "orchard-river-valley", "marina-bay"],
    tier2CitySlugs: ["jurong-east", "tampines", "woodlands", "punggol-sengkang", "bishan-toa-payoh", "bukit-timah"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "How does booking work in Singapore?",
        a: "Choose your preferred Singapore Time (SGT) slot in our form or chat directly on WhatsApp, with all programmes priced transparently in SGD (S$)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. For crisis intervention in Singapore, contact SOS at 1-767 or emergency 995."
  },
  {
    slug: "ireland",
    shortCode: "ie",
    name: "Ireland",
    flag: "🇮🇪",
    currency: "EUR",
    symbol: "€",
    timezones: ["GMT / IST (UTC+0 / UTC+1)"],
    heroImage: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&q=80&w=1200",
    tagline: "Empathetic Human Listening & Emotional Support in Ireland",
    metaTitle: "Someone to Talk to Online Ireland — Human Listening Service | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or overwhelmed in Dublin, Cork, or Galway? Connect with a compassionate human listener. Real people, real conversations, no judgment.",
    intro: "Despite Ireland's renowned warmth and friendly conversation, personal isolation, housing strain in Dublin, and relationship breakups can make someone feel completely alone. The Inner Compass 23 offers a private, respectful listening ear when you need someone neutral to confide in.",
    listeningExplanation: "We offer non-clinical human peer support with zero judgment. No clinical records or referrals needed.",
    situations: [
      "Living alone and feeling isolated in Dublin or Cork",
      "Relationship breakups, divorce, and personal transitions",
      "Career stress in high-tempo tech and corporate sectors",
      "Late-night loneliness and personal anxiety"
    ],
    tier1CitySlugs: ["dublin", "cork"],
    tier2CitySlugs: ["galway", "limerick"],
    tier3CitySlugs: ["waterford"],
    faqs: [
      {
        q: "Is The Inner Compass 23 available across all Irish counties?",
        a: "Yes, our service is completely online via WhatsApp and accessible from Dublin, Cork, Galway, Limerick, Waterford, and everywhere in Ireland."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical listening. For crisis support in Ireland, call Samaritans at 116 123 or emergency 999/112."
  },
  {
    slug: "new-zealand",
    shortCode: "nz",
    name: "New Zealand",
    flag: "🇳🇿",
    currency: "NZD",
    symbol: "NZ$",
    timezones: ["NZST / NZDT (UTC+12 / UTC+13)"],
    heroImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80&w=1200",
    tagline: "Caring Human Emotional Listening Across New Zealand / Aotearoa",
    metaTitle: "Someone to Talk to Online New Zealand — Human Peer Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or overwhelmed in Auckland, Wellington, or Christchurch? Connect with a compassionate human listener. Real conversations, no judgment.",
    intro: "In Aotearoa New Zealand, community matters, but reaching out to friends when you are hurting can feel daunting. Whether you are living in Auckland, Wellington, or a rural township, The Inner Compass 23 gives you an impartial, confidential person who listens with empathy.",
    listeningExplanation: "Safe, respectful peer listening over WhatsApp without medical jargon, high private therapy fees, or clinical barriers.",
    situations: [
      "Urban isolation in Auckland and Wellington",
      "Geographical isolation from international family",
      "Relationship heartbreak, divorce, and family stress",
      "Nighttime overthinking and personal loneliness"
    ],
    tier1CitySlugs: ["auckland", "wellington", "christchurch"],
    tier2CitySlugs: ["hamilton", "queenstown"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "What New Zealand hours are supported?",
        a: "We support NZST and NZDT hours across the North and South Islands."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. In a crisis in New Zealand, call or text 1737 or dial 111."
  },
  {
    slug: "france",
    shortCode: "fr",
    name: "France",
    flag: "🇫🇷",
    currency: "EUR",
    symbol: "€",
    timezones: ["CET / CEST (UTC+1 / UTC+2)"],
    heroImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200",
    tagline: "Confidential Human Listening & Emotional Support Across France",
    metaTitle: "Someone to Talk to Online France — Confidential Human Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, or overwhelmed in Paris, Lyon, or Marseille? Connect privately 1-on-1 with a compassionate human listener in Euro (€) pricing via WhatsApp.",
    intro: "From busy apartments in Paris to dynamic communities in Lyon, Marseille, and Bordeaux, silent loneliness, relocation fatigue, and relationship heartbreak affect residents and international expats alike. The Inner Compass 23 offers a warm, private human listener without judgment.",
    listeningExplanation: "We provide non-clinical human emotional listening and structured personal-growth pathways in transparent Euro (€) pricing—with zero clinical waitlists or paperwork.",
    situations: [
      "Metropolitan loneliness and expat isolation in Paris and Lyon",
      "Heartbreak, separation, and relationship transitions",
      "Workplace burnout and late-night overthinking",
      "Feeling unheard without a neutral person to confide in"
    ],
    tier1CitySlugs: ["paris", "lyon", "marseille"],
    tier2CitySlugs: ["toulouse", "nice", "bordeaux"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "How do sessions work across France?",
        a: "All sessions are coordinated in Central European Time (CET/CEST) via private 1-on-1 WhatsApp chat or call, with transparent EUR (€) pricing."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical listening. In a crisis in France, dial 3114 (Numéro national de prévention du suicide) or 112."
  },
  {
    slug: "switzerland",
    shortCode: "ch",
    name: "Switzerland",
    flag: "🇨🇭",
    currency: "CHF",
    symbol: "CHF",
    timezones: ["CET / CEST (UTC+1 / UTC+2)"],
    heroImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=1200",
    tagline: "Discreet Human Listening & Emotional Support Across Switzerland",
    metaTitle: "Someone to Talk to Online Switzerland — Private Human Listening | The Inner Compass 23",
    metaDescription: "Feeling isolated, stressed, or heartbroken in Zurich, Geneva, or Basel? Connect privately with an empathetic human listener in CHF pricing via WhatsApp.",
    intro: "Switzerland offers extraordinary quality of life, yet high professional standards and reserved social circles in Zurich, Geneva, and Basel can make loneliness and relationship stress feel deeply isolating. The Inner Compass 23 provides a confidential, non-judgmental space to be heard.",
    listeningExplanation: "Discreet, non-clinical 1-on-1 human listening and personal-growth programmes priced transparently in Swiss Francs (CHF), with zero medical records or insurance disclosures.",
    situations: [
      "Expat and relocation loneliness in Zurich, Geneva, and Basel",
      "High-pressure finance, pharma, and corporate burnout",
      "Marital tension, separation, and quiet heartbreak",
      "Late-night overthinking with total discretion"
    ],
    tier1CitySlugs: ["zurich", "geneva"],
    tier2CitySlugs: ["basel", "bern", "lausanne"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Are prices in Switzerland billed in CHF?",
        a: "Yes. Every assessment, workshop, signature pathway, and Growth Circle plan in Switzerland is displayed transparently in Swiss Francs (CHF)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical listening. In an acute crisis in Switzerland, call Die Dargebotene Hand at 143 or emergency 112."
  },
  {
    slug: "malaysia",
    shortCode: "my",
    name: "Malaysia",
    flag: "🇲🇾",
    currency: "MYR",
    symbol: "RM",
    timezones: ["MYT (UTC+8)"],
    heroImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=1200",
    tagline: "Compassionate Human Listening & Emotional Support Across Malaysia",
    metaTitle: "Someone to Talk to Online Malaysia — Private Human Support | The Inner Compass 23",
    metaDescription: "Feeling stressed, lonely, or heartbroken in Kuala Lumpur, Penang, or Johor Bahru? Connect privately 1-on-1 with an empathetic listener in RM pricing.",
    intro: "Across Kuala Lumpur, Selangor, Penang, and Johor Bahru, fast-moving career pressures, family expectations, and silent relationship struggles often leave little room to speak openly. The Inner Compass 23 gives you a calm, confidential listener whenever life feels heavy.",
    listeningExplanation: "Accessible, judgment-free human peer listening and personal-development programmes priced locally in Malaysian Ringgit (RM), delivered privately over WhatsApp in MYT (UTC+8).",
    situations: [
      "Corporate burnout and long commuting hours in Klang Valley",
      "Family expectations, relationship stress, and heartbreak",
      "Urban loneliness and late-night overthinking",
      "Building confidence and communication skills"
    ],
    tier1CitySlugs: ["kuala-lumpur", "george-town-penang", "johor-bahru"],
    tier2CitySlugs: ["petaling-jaya", "shah-alam", "kota-kinabalu"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Is pricing localized in Malaysian Ringgit (RM)?",
        a: "Yes. All programmes and Growth Circle memberships for Malaysian residents are priced directly in RM (MYR) and scheduled in Malaysia Time (MYT)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. For crisis assistance in Malaysia, contact Befrienders KL at 03-7627 2929 or Talian Kasih 15999."
  },
  {
    slug: "japan",
    shortCode: "jp",
    name: "Japan",
    flag: "🇯🇵",
    currency: "JPY",
    symbol: "¥",
    timezones: ["JST (UTC+9)"],
    heroImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1200",
    tagline: "Private Human Listening & Emotional Support Across Japan",
    metaTitle: "Someone to Talk to Online Japan — Confidential Human Support | The Inner Compass 23",
    metaDescription: "Feeling isolated, burned out, or heartbroken in Tokyo, Osaka, or Yokohama? Connect privately 1-on-1 with a compassionate listener in JPY (¥) pricing.",
    intro: "Living in bustling metropolitan centers like Tokyo, Osaka, and Yokohama can feel extraordinarily lonely—especially when intense work schedules or expat life make vulnerable conversations difficult. The Inner Compass 23 offers a private, empathetic human space to unburden your thoughts.",
    listeningExplanation: "Confidential 1-on-1 human listening and personal-growth pathways scheduled in Japan Standard Time (JST) with transparent Japanese Yen (¥) pricing.",
    situations: [
      "Urban solitude and work burnout in Tokyo and Osaka",
      "Expat and international resident isolation in Japan",
      "Heartbreak, relationship distance, and silent stress",
      "Late-night overthinking with zero judgment"
    ],
    tier1CitySlugs: ["tokyo", "osaka", "yokohama"],
    tier2CitySlugs: ["nagoya", "sapporo", "fukuoka"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Are sessions available in Japan Standard Time (JST)?",
        a: "Yes. All sessions are coordinated in JST (UTC+9) via private WhatsApp messaging or voice, with local JPY (¥) pricing."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer listening. In an emergency in Japan, contact TELL Lifeline at 03-5774-0992 or dial 119."
  },
  {
    slug: "philippines",
    shortCode: "ph",
    name: "Philippines",
    flag: "🇵🇭",
    currency: "PHP",
    symbol: "₱",
    timezones: ["PHT (UTC+8)"],
    heroImage: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&q=80&w=1200",
    tagline: "Warm, Confidential Human Listening Across the Philippines",
    metaTitle: "Someone to Talk to Online Philippines — Human Emotional Support | The Inner Compass 23",
    metaDescription: "Feeling overwhelmed, lonely, or heartbroken in Metro Manila, Cebu, or Davao? Connect 1-on-1 with an empathetic human listener in PHP (₱) pricing.",
    intro: "Even in close-knit Filipino communities across Metro Manila, Cebu, and Davao, breadwinner pressure, night-shift burnout, and quiet heartbreak are often carried alone so you don't worry family. The Inner Compass 23 gives you a safe, judgment-free listener who truly hears you.",
    listeningExplanation: "Non-clinical human emotional support and confidence-building pathways priced affordably in Philippine Pesos (₱), coordinated in PHT (UTC+8) via WhatsApp.",
    situations: [
      "Breadwinner stress, BPO/remote career burnout, and fatigue",
      "Heartbreak, long-distance relationship strain, and separation",
      "Quiet loneliness when you feel unable to burden family",
      "Late-night overthinking and self-doubt"
    ],
    tier1CitySlugs: ["metro-manila", "makati-bgc", "quezon-city"],
    tier2CitySlugs: ["cebu-city", "davao-city", "iloilo-city"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Are programmes priced in Philippine Pesos (₱)?",
        a: "Yes. Every entry assessment, workshop, pathway, and Growth Circle plan in the Philippines is priced locally in PHP (₱)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. For crisis assistance in the Philippines, call the NCMH Crisis Hotline at 1553 or 911."
  },
  {
    slug: "saudi-arabia",
    shortCode: "sa",
    name: "Saudi Arabia",
    flag: "🇸🇦",
    currency: "SAR",
    symbol: "SAR",
    timezones: ["AST (UTC+3)"],
    heroImage: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&q=80&w=1200",
    tagline: "Discreet Human Listening & Emotional Support Across Saudi Arabia",
    metaTitle: "Someone to Talk to Online Saudi Arabia — Private Human Support | The Inner Compass 23",
    metaDescription: "Feeling stressed, isolated, or overwhelmed in Riyadh, Jeddah, or Dammam? Connect privately 1-on-1 with a compassionate human listener in SAR pricing.",
    intro: "Across fast-growing cities like Riyadh, Jeddah, and Al Khobar, professionals, families, and expatriates often carry intense career pressure, relocation loneliness, and personal relationship strain in private. The Inner Compass 23 offers complete discretion and genuine human understanding.",
    listeningExplanation: "100% private, culturally respectful non-clinical peer listening and personal-growth programmes priced in Saudi Riyals (SAR) and scheduled in Arabia Standard Time (AST).",
    situations: [
      "Professional and expat isolation in Riyadh, Jeddah, and Eastern Province",
      "High career pressure and emotional exhaustion",
      "Marriage stress, family expectations, and heartbreak",
      "Seeking a 100% discreet, confidential conversation"
    ],
    tier1CitySlugs: ["riyadh", "jeddah"],
    tier2CitySlugs: ["dammam", "al-khobar", "makkah", "madinah"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Is pricing displayed in Saudi Riyals (SAR)?",
        a: "Yes. All programmes and memberships in Saudi Arabia are displayed in SAR with full privacy over WhatsApp."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer listening. For mental health crisis assistance in Saudi Arabia, call 920033360 or emergency 999."
  },
  {
    slug: "south-africa",
    shortCode: "za",
    name: "South Africa",
    flag: "🇿🇦",
    currency: "ZAR",
    symbol: "R",
    timezones: ["SAST (UTC+2)"],
    heroImage: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=1200",
    tagline: "Empathetic Human Listening & Emotional Support Across South Africa",
    metaTitle: "Someone to Talk to Online South Africa — Human Peer Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, stressed, or heartbroken in Johannesburg, Cape Town, or Durban? Connect privately 1-on-1 with a caring human listener in ZAR (R) pricing.",
    intro: "Whether navigating daily pressures in Johannesburg and Pretoria or quiet isolation in Cape Town and Durban, carrying emotional stress, financial strain, or heartbreak alone takes a heavy toll. The Inner Compass 23 gives you a compassionate listener without clinical hurdles.",
    listeningExplanation: "Confidential 1-on-1 human peer listening and personal-growth programmes priced locally in South African Rand (R) and coordinated in SAST (UTC+2).",
    situations: [
      "Work stress, financial pressure, and emotional fatigue",
      "Heartbreak, divorce recovery, and relationship tension",
      "Loneliness when friends or family have emigrated abroad",
      "Late-night overthinking and needing an impartial ear"
    ],
    tier1CitySlugs: ["johannesburg", "cape-town"],
    tier2CitySlugs: ["durban", "pretoria", "gqeberha"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Are prices in South Africa shown in Rand (ZAR)?",
        a: "Yes. All programmes, assessments, and Growth Circle memberships in South Africa are priced locally in ZAR (R)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. In a crisis in South Africa, contact SADAG at 0800 567 567 or emergency 10111."
  },
  {
    slug: "brazil",
    shortCode: "br",
    name: "Brazil",
    flag: "🇧🇷",
    currency: "BRL",
    symbol: "R$",
    timezones: ["BRT (UTC-3)"],
    heroImage: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=1200",
    tagline: "Human Emotional Listening & Personal Growth Support Across Brazil",
    metaTitle: "Someone to Talk to Online Brazil — Confidential Human Support | The Inner Compass 23",
    metaDescription: "Feeling overwhelmed, lonely, or heartbroken in São Paulo, Rio de Janeiro, or Brasília? Connect privately 1-on-1 via WhatsApp with local BRL (R$) pricing.",
    intro: "Even in vibrant metropolitan cities like São Paulo, Rio de Janeiro, and Belo Horizonte, urban stress, career demands, and painful relationship transitions can make you feel deeply alone. The Inner Compass 23 provides a private, empathetic human listener on WhatsApp.",
    listeningExplanation: "Accessible non-clinical human peer listening and structured growth programmes priced transparently in Brazilian Reais (R$) across BRT (UTC-3).",
    situations: [
      "Metropolitan burnout and urban loneliness in São Paulo and Rio",
      "Heartbreak, separation, and relationship stress",
      "Late-night anxiety and overthinking",
      "Personal confidence and communication growth"
    ],
    tier1CitySlugs: ["sao-paulo", "rio-de-janeiro"],
    tier2CitySlugs: ["brasilia", "belo-horizonte", "curitiba"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Is pricing localized in Brazilian Reais (R$)?",
        a: "Yes. Every assessment, workshop, pathway, and Growth Circle plan in Brazil is priced directly in BRL (R$)."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer listening. In a crisis in Brazil, call CVV (Centro de Valorização da Vida) at 188 or SAMU 192."
  },
  {
    slug: "mexico",
    shortCode: "mx",
    name: "Mexico",
    flag: "🇲🇽",
    currency: "MXN",
    symbol: "MXN",
    timezones: ["CST (UTC-6)", "EST (UTC-5)"],
    heroImage: "https://images.unsplash.com/photo-1518659526054-190340b32735?auto=format&fit=crop&q=80&w=1200",
    tagline: "Confidential Human Listening & Emotional Support Across Mexico",
    metaTitle: "Someone to Talk to Online Mexico — Private Human Support | The Inner Compass 23",
    metaDescription: "Feeling lonely, stressed, or heartbroken in Mexico City, Guadalajara, or Monterrey? Connect privately 1-on-1 via WhatsApp with local MXN pricing.",
    intro: "Across dynamic cities like Mexico City (CDMX), Guadalajara, Monterrey, and Cancún, both local professionals and remote expats experience intense work pressure, relationship heartbreak, and quiet loneliness. The Inner Compass 23 offers a warm, private space to speak freely.",
    listeningExplanation: "Non-clinical 1-on-1 human listening and personal-growth programmes priced locally in Mexican Pesos (MXN) and delivered directly over WhatsApp.",
    situations: [
      "Fast-paced urban stress and loneliness in CDMX and Monterrey",
      "Heartbreak, divorce, and family tension",
      "Remote-work isolation and relocation fatigue",
      "Late-night overthinking without judgment"
    ],
    tier1CitySlugs: ["mexico-city", "guadalajara", "monterrey"],
    tier2CitySlugs: ["puebla", "cancun"],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "Are prices displayed in Mexican Pesos (MXN)?",
        a: "Yes. All programmes, assessments, and Growth Circle memberships in Mexico are priced transparently in MXN."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is non-clinical peer support. In a crisis in Mexico, call Línea de la Vida at 800 911 2000 or emergency 911."
  },
  {
    slug: "india",
    shortCode: "in",
    name: "India",
    flag: "🇮🇳",
    currency: "INR",
    symbol: "₹",
    timezones: ["IST (UTC+5:30)"],
    heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=1200",
    tagline: "Empathetic Human Emotional Support & Confidential Peer Listening Across India",
    metaTitle: "Someone to Talk to Online in India — Emotional Support & Peer Listening | The Inner Compass 23",
    metaDescription: "Feeling lonely, heartbroken, stressed, or misunderstood in India? Connect with a compassionate human listener. Real conversations, no judgment, 100% confidential via WhatsApp.",
    intro: "From high-pressure corporate hubs in Delhi NCR, Bengaluru, and Mumbai to growing metropolitan centers across India, the emotional weight of loneliness, career stress, marital expectations, and heartbreak is often carried in silence. The Inner Compass 23 provides a confidential, empathetic human listener who truly understands without giving unsolicited lectures or cultural judgment.",
    listeningExplanation: "The Inner Compass 23 offers non-clinical human peer listening and emotional companionship. We are not psychiatric doctors or medical clinicians. Our dedicated listeners provide an attentive, warm, and completely private space for everyday adults dealing with loneliness, breakups, marriage friction, anxiety, and emotional overwhelm.",
    situations: [
      "Isolation and loneliness while living away from hometown in Tier 1 metros",
      "Late-night overthinking, insomnia, and mental restlessness",
      "Heartbreak, silent grief, and breakups in modern dating",
      "Marital stress, joint family friction, and divorce separation recovery",
      "Tech and corporate burnout in high-demand startup environments",
      "Feeling misunderstood and unable to share vulnerabilities with family or friends"
    ],
    tier1CitySlugs: [
      "delhi",
      "gurugram",
      "noida",
      "mumbai",
      "bengaluru",
      "hyderabad",
      "chennai",
      "pune",
      "kolkata",
      "ahmedabad"
    ],
    tier2CitySlugs: [
      "jaipur",
      "lucknow",
      "chandigarh",
      "indore",
      "bhopal",
      "surat",
      "vadodara",
      "nagpur",
      "nashik",
      "patna",
      "ranchi",
      "dehradun",
      "kanpur",
      "agra",
      "varanasi",
      "meerut",
      "ludhiana",
      "amritsar",
      "jalandhar",
      "kochi",
      "coimbatore",
      "mysuru",
      "visakhapatnam",
      "vijayawada",
      "bhubaneswar",
      "raipur",
      "rajkot",
      "jodhpur",
      "udaipur",
      "guwahati",
      "thiruvananthapuram",
      "gwalior",
      "jabalpur",
      "faridabad",
      "ghaziabad",
      "greater-noida"
    ],
    tier3CitySlugs: [],
    faqs: [
      {
        q: "How does The Inner Compass 23 work in India?",
        a: "You select your city, share what you are going through, and our empathetic listening team connects with you directly for a private, confidential one-on-one WhatsApp conversation."
      },
      {
        q: "Is the conversation confidential and judgment-free?",
        a: "Yes, 100%. All conversations are private, encrypted, and handled with strict confidentiality. There is zero clinical labeling, unsolicited lecturing, or societal judgment."
      },
      {
        q: "What timings and language support are available in India?",
        a: "We operate across Indian Standard Time (IST) including late evening and midnight hours. Our listeners connect warmly in English, Hindi, and regional conversational contexts."
      }
    ],
    emergencyDisclaimer: "The Inner Compass 23 is a non-clinical human peer listening service. If you are experiencing an acute mental health crisis or require medical emergency assistance in India, please contact Tele-MANAS at 14416 or Vandrevala Foundation at +91 9999 666 555."
  }
];

export function getCountryBySlug(slug: string): CountryData | undefined {
  return COUNTRIES_DATA.find((c) => c.slug === slug || c.shortCode === slug);
}
