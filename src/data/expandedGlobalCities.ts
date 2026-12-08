import type { CityData } from "./cities";

interface QuickCitySpec {
  slug: string;
  countrySlug: string;
  countryName: string;
  name: string;
  stateOrRegion: string;
  tier: 1 | 2 | 3;
  population: string;
  timezone: string;
  nearby: string[];
}

const DEFAULT_HERO =
  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=1200";

function makeCity(spec: QuickCitySpec): CityData {
  return {
    slug: spec.slug,
    countrySlug: spec.countrySlug,
    countryName: spec.countryName,
    name: spec.name,
    stateOrRegion: spec.stateOrRegion,
    tier: spec.tier,
    population: spec.population,
    timezone: spec.timezone,
    heroImage: DEFAULT_HERO,
    tagline: `Someone to Talk to in ${spec.name}, ${spec.stateOrRegion} — Confidential Human Listening`,
    metaTitle: `Someone to Talk to in ${spec.name} (${spec.stateOrRegion}) — Human Emotional Support | The Inner Compass 23`,
    metaDescription: `Feeling lonely, heartbroken, or overwhelmed in ${spec.name}, ${spec.stateOrRegion}? Connect privately 1-on-1 with a compassionate human listener in your local timezone.`,
    intro: `Life in ${spec.name} (${spec.stateOrRegion}) moves quickly, and even surrounded by busy neighborhoods and career demands, quiet loneliness, relationship stress, or late-night overthinking can feel heavy. The Inner Compass 23 offers a calm, confidential space to speak with a real human listener without judgment.`,
    localContext: `Residents across ${spec.name} and ${spec.stateOrRegion} connect remotely in ${spec.timezone} via private encrypted WhatsApp chat or voice call—with zero waitlists, zero clinical labels, and transparent local pricing.`,
    situations: [
      `Feeling lonely or isolated in ${spec.name} and needing someone to listen`,
      `Navigating heartbreak, separation, or divorce recovery in ${spec.stateOrRegion}`,
      "Late-night overthinking, work burnout, and silent emotional fatigue",
      "Family tension, relocation stress, and feeling misunderstood",
    ],
    faqs: [
      {
        q: `Can I connect with a human listener from ${spec.name}, ${spec.stateOrRegion} in my timezone?`,
        a: `Yes. Sessions are scheduled across ${spec.timezone} via private 1-on-1 WhatsApp chat or call—completely remote, confidential, and nickname-friendly.`,
      },
      {
        q: `Do I need health insurance or a clinical referral in ${spec.stateOrRegion}?`,
        a: "No. The Inner Compass 23 provides non-clinical human emotional listening and personal-growth programmes with transparent local pricing and zero insurance paperwork.",
      },
    ],
    nearbyCitySlugs: spec.nearby,
  };
}

const SPECS: QuickCitySpec[] = [
  // United States — Additional States & Major Cities
  { slug: "houston", countrySlug: "united-states", countryName: "United States", name: "Houston", stateOrRegion: "Texas", tier: 1, population: "7.3M Metro", timezone: "CST (UTC-6)", nearby: ["austin", "dallas", "miami"] },
  { slug: "austin", countrySlug: "united-states", countryName: "United States", name: "Austin", stateOrRegion: "Texas", tier: 1, population: "2.4M Metro", timezone: "CST (UTC-6)", nearby: ["houston", "dallas", "denver"] },
  { slug: "dallas", countrySlug: "united-states", countryName: "United States", name: "Dallas", stateOrRegion: "Texas", tier: 1, population: "8.1M Metro", timezone: "CST (UTC-6)", nearby: ["austin", "houston", "atlanta"] },
  { slug: "denver", countrySlug: "united-states", countryName: "United States", name: "Denver", stateOrRegion: "Colorado", tier: 2, population: "3.0M Metro", timezone: "MST (UTC-7)", nearby: ["austin", "chicago", "seattle"] },
  { slug: "atlanta", countrySlug: "united-states", countryName: "United States", name: "Atlanta", stateOrRegion: "Georgia", tier: 1, population: "6.3M Metro", timezone: "EST (UTC-5)", nearby: ["miami", "nashville", "raleigh"] },
  { slug: "phoenix", countrySlug: "united-states", countryName: "United States", name: "Phoenix", stateOrRegion: "Arizona", tier: 2, population: "5.0M Metro", timezone: "MST (UTC-7)", nearby: ["los-angeles", "denver", "dallas"] },
  { slug: "philadelphia", countrySlug: "united-states", countryName: "United States", name: "Philadelphia", stateOrRegion: "Pennsylvania", tier: 2, population: "6.2M Metro", timezone: "EST (UTC-5)", nearby: ["new-york", "boston", "washington-dc"] },
  { slug: "washington-dc", countrySlug: "united-states", countryName: "United States", name: "Washington, D.C.", stateOrRegion: "D.C. / Virginia / Maryland", tier: 1, population: "6.4M Metro", timezone: "EST (UTC-5)", nearby: ["new-york", "philadelphia", "raleigh"] },
  { slug: "portland", countrySlug: "united-states", countryName: "United States", name: "Portland", stateOrRegion: "Oregon", tier: 3, population: "2.5M Metro", timezone: "PST (UTC-8)", nearby: ["seattle", "san-francisco"] },
  { slug: "raleigh", countrySlug: "united-states", countryName: "United States", name: "Raleigh", stateOrRegion: "North Carolina", tier: 3, population: "1.5M Metro", timezone: "EST (UTC-5)", nearby: ["atlanta", "washington-dc"] },
  { slug: "nashville", countrySlug: "united-states", countryName: "United States", name: "Nashville", stateOrRegion: "Tennessee", tier: 3, population: "2.1M Metro", timezone: "CST (UTC-6)", nearby: ["atlanta", "chicago"] },

  // United Arab Emirates — All Emirates & Major Cities
  { slug: "sharjah", countrySlug: "uae", countryName: "United Arab Emirates", name: "Sharjah", stateOrRegion: "Emirate of Sharjah", tier: 1, population: "1.8M", timezone: "GST (UTC+4)", nearby: ["dubai", "ajman"] },
  { slug: "ajman", countrySlug: "uae", countryName: "United Arab Emirates", name: "Ajman", stateOrRegion: "Emirate of Ajman", tier: 2, population: "540K", timezone: "GST (UTC+4)", nearby: ["sharjah", "dubai"] },
  { slug: "al-ain", countrySlug: "uae", countryName: "United Arab Emirates", name: "Al Ain", stateOrRegion: "Abu Dhabi Region", tier: 2, population: "850K", timezone: "GST (UTC+4)", nearby: ["abu-dhabi", "dubai"] },
  { slug: "ras-al-khaimah", countrySlug: "uae", countryName: "United Arab Emirates", name: "Ras Al Khaimah", stateOrRegion: "Emirate of RAK", tier: 2, population: "400K", timezone: "GST (UTC+4)", nearby: ["dubai", "sharjah"] },
  { slug: "fujairah", countrySlug: "uae", countryName: "United Arab Emirates", name: "Fujairah", stateOrRegion: "Emirate of Fujairah", tier: 2, population: "310K", timezone: "GST (UTC+4)", nearby: ["dubai", "sharjah"] },
  { slug: "umm-al-quwain", countrySlug: "uae", countryName: "United Arab Emirates", name: "Umm Al Quwain", stateOrRegion: "Emirate of UAQ", tier: 3, population: "110K", timezone: "GST (UTC+4)", nearby: ["ajman", "ras-al-khaimah"] },

  // United Kingdom — Regions & Cities
  { slug: "edinburgh", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Edinburgh", stateOrRegion: "Scotland", tier: 1, population: "550K", timezone: "GMT / BST", nearby: ["glasgow", "manchester"] },
  { slug: "glasgow", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Glasgow", stateOrRegion: "Scotland", tier: 2, population: "1.7M Metro", timezone: "GMT / BST", nearby: ["edinburgh", "manchester"] },
  { slug: "bristol", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Bristol", stateOrRegion: "South West England", tier: 2, population: "700K", timezone: "GMT / BST", nearby: ["london", "cardiff"] },
  { slug: "leeds", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Leeds", stateOrRegion: "West Yorkshire", tier: 2, population: "820K", timezone: "GMT / BST", nearby: ["manchester", "sheffield"] },
  { slug: "liverpool", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Liverpool", stateOrRegion: "Merseyside", tier: 2, population: "910K", timezone: "GMT / BST", nearby: ["manchester", "birmingham"] },
  { slug: "cardiff", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Cardiff", stateOrRegion: "Wales", tier: 2, population: "480K", timezone: "GMT / BST", nearby: ["bristol", "birmingham"] },
  { slug: "nottingham", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Nottingham", stateOrRegion: "East Midlands", tier: 3, population: "800K Metro", timezone: "GMT / BST", nearby: ["birmingham", "sheffield"] },
  { slug: "sheffield", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Sheffield", stateOrRegion: "South Yorkshire", tier: 3, population: "590K", timezone: "GMT / BST", nearby: ["leeds", "manchester"] },
  { slug: "belfast", countrySlug: "united-kingdom", countryName: "United Kingdom", name: "Belfast", stateOrRegion: "Northern Ireland", tier: 2, population: "630K Metro", timezone: "GMT / BST", nearby: ["glasgow", "london"] },

  // Canada — Provinces & Major Cities
  { slug: "montreal", countrySlug: "canada", countryName: "Canada", name: "Montreal", stateOrRegion: "Quebec", tier: 1, population: "4.3M Metro", timezone: "EST (UTC-5)", nearby: ["toronto", "ottawa"] },
  { slug: "calgary", countrySlug: "canada", countryName: "Canada", name: "Calgary", stateOrRegion: "Alberta", tier: 1, population: "1.6M Metro", timezone: "MST (UTC-7)", nearby: ["edmonton", "vancouver"] },
  { slug: "ottawa", countrySlug: "canada", countryName: "Canada", name: "Ottawa", stateOrRegion: "Ontario", tier: 2, population: "1.5M Metro", timezone: "EST (UTC-5)", nearby: ["toronto", "montreal"] },
  { slug: "edmonton", countrySlug: "canada", countryName: "Canada", name: "Edmonton", stateOrRegion: "Alberta", tier: 2, population: "1.5M Metro", timezone: "MST (UTC-7)", nearby: ["calgary", "vancouver"] },
  { slug: "halifax", countrySlug: "canada", countryName: "Canada", name: "Halifax", stateOrRegion: "Nova Scotia", tier: 3, population: "480K", timezone: "AST (UTC-4)", nearby: ["montreal", "toronto"] },
  { slug: "victoria", countrySlug: "canada", countryName: "Canada", name: "Victoria", stateOrRegion: "British Columbia", tier: 3, population: "400K", timezone: "PST (UTC-8)", nearby: ["vancouver", "calgary"] },
  { slug: "saskatoon", countrySlug: "canada", countryName: "Canada", name: "Saskatoon", stateOrRegion: "Saskatchewan", tier: 3, population: "340K", timezone: "CST (UTC-6)", nearby: ["calgary", "edmonton"] },

  // Australia — States & Territories
  { slug: "brisbane", countrySlug: "australia", countryName: "Australia", name: "Brisbane", stateOrRegion: "Queensland", tier: 1, population: "2.6M", timezone: "AEST (UTC+10)", nearby: ["gold-coast", "sydney"] },
  { slug: "perth", countrySlug: "australia", countryName: "Australia", name: "Perth", stateOrRegion: "Western Australia", tier: 1, population: "2.2M", timezone: "AWST (UTC+8)", nearby: ["adelaide", "melbourne"] },
  { slug: "adelaide", countrySlug: "australia", countryName: "Australia", name: "Adelaide", stateOrRegion: "South Australia", tier: 2, population: "1.4M", timezone: "ACST (UTC+9:30)", nearby: ["melbourne", "perth"] },
  { slug: "canberra", countrySlug: "australia", countryName: "Australia", name: "Canberra", stateOrRegion: "ACT", tier: 2, population: "470K", timezone: "AEST / AEDT", nearby: ["sydney", "melbourne"] },
  { slug: "gold-coast", countrySlug: "australia", countryName: "Australia", name: "Gold Coast", stateOrRegion: "Queensland", tier: 2, population: "730K", timezone: "AEST (UTC+10)", nearby: ["brisbane", "sydney"] },
  { slug: "newcastle", countrySlug: "australia", countryName: "Australia", name: "Newcastle", stateOrRegion: "New South Wales", tier: 3, population: "510K", timezone: "AEST / AEDT", nearby: ["sydney", "canberra"] },
  { slug: "hobart", countrySlug: "australia", countryName: "Australia", name: "Hobart", stateOrRegion: "Tasmania", tier: 3, population: "250K", timezone: "AEST / AEDT", nearby: ["melbourne", "adelaide"] },

  // Germany, Netherlands, Singapore, Ireland, New Zealand
  { slug: "munich", countrySlug: "germany", countryName: "Germany", name: "Munich", stateOrRegion: "Bavaria", tier: 1, population: "1.5M", timezone: "CET / CEST", nearby: ["berlin", "frankfurt"] },
  { slug: "frankfurt", countrySlug: "germany", countryName: "Germany", name: "Frankfurt", stateOrRegion: "Hesse", tier: 1, population: "775K", timezone: "CET / CEST", nearby: ["munich", "cologne"] },
  { slug: "hamburg", countrySlug: "germany", countryName: "Germany", name: "Hamburg", stateOrRegion: "Hamburg", tier: 2, population: "1.9M", timezone: "CET / CEST", nearby: ["berlin", "dusseldorf"] },
  { slug: "cologne", countrySlug: "germany", countryName: "Germany", name: "Cologne", stateOrRegion: "North Rhine-Westphalia", tier: 2, population: "1.1M", timezone: "CET / CEST", nearby: ["dusseldorf", "frankfurt"] },
  { slug: "dusseldorf", countrySlug: "germany", countryName: "Germany", name: "Düsseldorf", stateOrRegion: "North Rhine-Westphalia", tier: 2, population: "630K", timezone: "CET / CEST", nearby: ["cologne", "frankfurt"] },

  { slug: "rotterdam", countrySlug: "netherlands", countryName: "Netherlands", name: "Rotterdam", stateOrRegion: "South Holland", tier: 1, population: "660K", timezone: "CET / CEST", nearby: ["amsterdam", "the-hague"] },
  { slug: "the-hague", countrySlug: "netherlands", countryName: "Netherlands", name: "The Hague", stateOrRegion: "South Holland", tier: 2, population: "560K", timezone: "CET / CEST", nearby: ["rotterdam", "amsterdam"] },
  { slug: "utrecht", countrySlug: "netherlands", countryName: "Netherlands", name: "Utrecht", stateOrRegion: "Utrecht", tier: 2, population: "370K", timezone: "CET / CEST", nearby: ["amsterdam", "rotterdam"] },
  { slug: "eindhoven", countrySlug: "netherlands", countryName: "Netherlands", name: "Eindhoven", stateOrRegion: "North Brabant", tier: 2, population: "245K", timezone: "CET / CEST", nearby: ["rotterdam", "utrecht"] },

  // Singapore — All 5 Regions & Major Residential / Business Hubs
  { slug: "orchard-river-valley", countrySlug: "singapore", countryName: "Singapore", name: "Orchard & River Valley", stateOrRegion: "Central Region", tier: 1, population: "Central Hub", timezone: "SGT (UTC+8)", nearby: ["singapore-city", "marina-bay"] },
  { slug: "marina-bay", countrySlug: "singapore", countryName: "Singapore", name: "Marina Bay & Raffles Place", stateOrRegion: "Central CBD", tier: 1, population: "CBD Hub", timezone: "SGT (UTC+8)", nearby: ["singapore-city", "orchard-river-valley"] },
  { slug: "jurong-east", countrySlug: "singapore", countryName: "Singapore", name: "Jurong East & West Hub", stateOrRegion: "West Region", tier: 2, population: "West Hub", timezone: "SGT (UTC+8)", nearby: ["singapore-city", "bukit-timah"] },
  { slug: "tampines", countrySlug: "singapore", countryName: "Singapore", name: "Tampines & East Coast", stateOrRegion: "East Region", tier: 2, population: "East Hub", timezone: "SGT (UTC+8)", nearby: ["singapore-city", "punggol-sengkang"] },
  { slug: "woodlands", countrySlug: "singapore", countryName: "Singapore", name: "Woodlands & Yishun", stateOrRegion: "North Region", tier: 2, population: "North Hub", timezone: "SGT (UTC+8)", nearby: ["singapore-city", "bishan-toa-payoh"] },
  { slug: "punggol-sengkang", countrySlug: "singapore", countryName: "Singapore", name: "Punggol & Sengkang", stateOrRegion: "North-East Region", tier: 2, population: "North-East Hub", timezone: "SGT (UTC+8)", nearby: ["tampines", "bishan-toa-payoh"] },
  { slug: "bishan-toa-payoh", countrySlug: "singapore", countryName: "Singapore", name: "Bishan & Toa Payoh", stateOrRegion: "Central-North", tier: 2, population: "Heartland Hub", timezone: "SGT (UTC+8)", nearby: ["orchard-river-valley", "singapore-city"] },
  { slug: "bukit-timah", countrySlug: "singapore", countryName: "Singapore", name: "Bukit Timah & Holland Village", stateOrRegion: "Central-West", tier: 2, population: "Residential Hub", timezone: "SGT (UTC+8)", nearby: ["orchard-river-valley", "jurong-east"] },

  // Ireland — Provinces & Major Cities
  { slug: "cork", countrySlug: "ireland", countryName: "Ireland", name: "Cork", stateOrRegion: "Munster", tier: 1, population: "225K", timezone: "GMT / IST", nearby: ["dublin", "galway"] },
  { slug: "galway", countrySlug: "ireland", countryName: "Ireland", name: "Galway", stateOrRegion: "Connacht", tier: 2, population: "85K", timezone: "GMT / IST", nearby: ["dublin", "limerick"] },
  { slug: "limerick", countrySlug: "ireland", countryName: "Ireland", name: "Limerick", stateOrRegion: "Munster", tier: 2, population: "102K", timezone: "GMT / IST", nearby: ["cork", "galway"] },
  { slug: "waterford", countrySlug: "ireland", countryName: "Ireland", name: "Waterford", stateOrRegion: "Munster", tier: 3, population: "60K", timezone: "GMT / IST", nearby: ["cork", "dublin"] },

  // New Zealand — North & South Island Hubs
  { slug: "wellington", countrySlug: "new-zealand", countryName: "New Zealand", name: "Wellington", stateOrRegion: "North Island", tier: 1, population: "440K Metro", timezone: "NZST / NZDT", nearby: ["auckland", "christchurch"] },
  { slug: "christchurch", countrySlug: "new-zealand", countryName: "New Zealand", name: "Christchurch", stateOrRegion: "Canterbury", tier: 1, population: "410K", timezone: "NZST / NZDT", nearby: ["wellington", "queenstown"] },
  { slug: "hamilton", countrySlug: "new-zealand", countryName: "New Zealand", name: "Hamilton", stateOrRegion: "Waikato", tier: 2, population: "185K", timezone: "NZST / NZDT", nearby: ["auckland", "wellington"] },
  { slug: "queenstown", countrySlug: "new-zealand", countryName: "New Zealand", name: "Queenstown", stateOrRegion: "Otago", tier: 2, population: "52K", timezone: "NZST / NZDT", nearby: ["christchurch", "wellington"] },

  // France — Major Regions & Metropolitan Cities
  { slug: "paris", countrySlug: "france", countryName: "France", name: "Paris", stateOrRegion: "Île-de-France", tier: 1, population: "11.2M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["lyon", "bordeaux"] },
  { slug: "lyon", countrySlug: "france", countryName: "France", name: "Lyon", stateOrRegion: "Auvergne-Rhône-Alpes", tier: 1, population: "2.3M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["paris", "marseille"] },
  { slug: "marseille", countrySlug: "france", countryName: "France", name: "Marseille", stateOrRegion: "Provence-Alpes-Côte d'Azur", tier: 1, population: "1.9M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["nice", "lyon"] },
  { slug: "toulouse", countrySlug: "france", countryName: "France", name: "Toulouse", stateOrRegion: "Occitanie", tier: 2, population: "1.5M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["bordeaux", "marseille"] },
  { slug: "nice", countrySlug: "france", countryName: "France", name: "Nice", stateOrRegion: "French Riviera", tier: 2, population: "1.0M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["marseille", "lyon"] },
  { slug: "bordeaux", countrySlug: "france", countryName: "France", name: "Bordeaux", stateOrRegion: "Nouvelle-Aquitaine", tier: 2, population: "1.4M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["paris", "toulouse"] },

  // Switzerland — Major Cantons & Cities
  { slug: "zurich", countrySlug: "switzerland", countryName: "Switzerland", name: "Zurich", stateOrRegion: "Canton of Zurich", tier: 1, population: "1.4M Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["basel", "bern"] },
  { slug: "geneva", countrySlug: "switzerland", countryName: "Switzerland", name: "Geneva", stateOrRegion: "Canton of Geneva", tier: 1, population: "620K Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["lausanne", "bern"] },
  { slug: "basel", countrySlug: "switzerland", countryName: "Switzerland", name: "Basel", stateOrRegion: "Basel-Stadt", tier: 2, population: "560K Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["zurich", "bern"] },
  { slug: "bern", countrySlug: "switzerland", countryName: "Switzerland", name: "Bern", stateOrRegion: "Canton of Bern", tier: 2, population: "420K Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["zurich", "lausanne"] },
  { slug: "lausanne", countrySlug: "switzerland", countryName: "Switzerland", name: "Lausanne", stateOrRegion: "Vaud", tier: 2, population: "430K Metro", timezone: "CET / CEST (UTC+1/+2)", nearby: ["geneva", "bern"] },

  // Malaysia — States & Major Cities
  { slug: "kuala-lumpur", countrySlug: "malaysia", countryName: "Malaysia", name: "Kuala Lumpur", stateOrRegion: "Klang Valley / Federal Territory", tier: 1, population: "8.6M Metro", timezone: "MYT (UTC+8)", nearby: ["petaling-jaya", "shah-alam"] },
  { slug: "george-town-penang", countrySlug: "malaysia", countryName: "Malaysia", name: "George Town (Penang)", stateOrRegion: "Penang", tier: 1, population: "1.8M State", timezone: "MYT (UTC+8)", nearby: ["kuala-lumpur", "petaling-jaya"] },
  { slug: "johor-bahru", countrySlug: "malaysia", countryName: "Malaysia", name: "Johor Bahru", stateOrRegion: "Johor", tier: 1, population: "2.1M Metro", timezone: "MYT (UTC+8)", nearby: ["kuala-lumpur", "shah-alam"] },
  { slug: "petaling-jaya", countrySlug: "malaysia", countryName: "Malaysia", name: "Petaling Jaya", stateOrRegion: "Selangor", tier: 2, population: "920K", timezone: "MYT (UTC+8)", nearby: ["kuala-lumpur", "shah-alam"] },
  { slug: "shah-alam", countrySlug: "malaysia", countryName: "Malaysia", name: "Shah Alam & Subang Jaya", stateOrRegion: "Selangor", tier: 2, population: "1.2M", timezone: "MYT (UTC+8)", nearby: ["kuala-lumpur", "petaling-jaya"] },
  { slug: "kota-kinabalu", countrySlug: "malaysia", countryName: "Malaysia", name: "Kota Kinabalu", stateOrRegion: "Sabah", tier: 2, population: "580K", timezone: "MYT (UTC+8)", nearby: ["kuala-lumpur", "johor-bahru"] },

  // Japan — Prefectures & Major Cities
  { slug: "tokyo", countrySlug: "japan", countryName: "Japan", name: "Tokyo", stateOrRegion: "Kanto Region", tier: 1, population: "37.1M Metro", timezone: "JST (UTC+9)", nearby: ["yokohama", "nagoya"] },
  { slug: "osaka", countrySlug: "japan", countryName: "Japan", name: "Osaka", stateOrRegion: "Kansai Region", tier: 1, population: "19.0M Metro", timezone: "JST (UTC+9)", nearby: ["nagoya", "fukuoka"] },
  { slug: "yokohama", countrySlug: "japan", countryName: "Japan", name: "Yokohama", stateOrRegion: "Kanagawa", tier: 1, population: "3.8M", timezone: "JST (UTC+9)", nearby: ["tokyo", "nagoya"] },
  { slug: "nagoya", countrySlug: "japan", countryName: "Japan", name: "Nagoya", stateOrRegion: "Aichi / Chubu", tier: 2, population: "9.5M Metro", timezone: "JST (UTC+9)", nearby: ["tokyo", "osaka"] },
  { slug: "sapporo", countrySlug: "japan", countryName: "Japan", name: "Sapporo", stateOrRegion: "Hokkaido", tier: 2, population: "2.0M", timezone: "JST (UTC+9)", nearby: ["tokyo", "yokohama"] },
  { slug: "fukuoka", countrySlug: "japan", countryName: "Japan", name: "Fukuoka", stateOrRegion: "Kyushu", tier: 2, population: "2.6M Metro", timezone: "JST (UTC+9)", nearby: ["osaka", "nagoya"] },

  // Philippines — Metro Manila, Visayas & Mindanao
  { slug: "metro-manila", countrySlug: "philippines", countryName: "Philippines", name: "Metro Manila", stateOrRegion: "National Capital Region (NCR)", tier: 1, population: "14.6M Metro", timezone: "PHT (UTC+8)", nearby: ["makati-bgc", "quezon-city"] },
  { slug: "makati-bgc", countrySlug: "philippines", countryName: "Philippines", name: "Makati & BGC Taguig", stateOrRegion: "NCR Business District", tier: 1, population: "1.6M", timezone: "PHT (UTC+8)", nearby: ["metro-manila", "quezon-city"] },
  { slug: "quezon-city", countrySlug: "philippines", countryName: "Philippines", name: "Quezon City", stateOrRegion: "National Capital Region", tier: 1, population: "3.1M", timezone: "PHT (UTC+8)", nearby: ["metro-manila", "makati-bgc"] },
  { slug: "cebu-city", countrySlug: "philippines", countryName: "Philippines", name: "Cebu City", stateOrRegion: "Central Visayas", tier: 2, population: "3.2M Metro", timezone: "PHT (UTC+8)", nearby: ["iloilo-city", "davao-city"] },
  { slug: "davao-city", countrySlug: "philippines", countryName: "Philippines", name: "Davao City", stateOrRegion: "Davao Region", tier: 2, population: "1.9M", timezone: "PHT (UTC+8)", nearby: ["cebu-city", "metro-manila"] },
  { slug: "iloilo-city", countrySlug: "philippines", countryName: "Philippines", name: "Iloilo City", stateOrRegion: "Western Visayas", tier: 2, population: "490K", timezone: "PHT (UTC+8)", nearby: ["cebu-city", "metro-manila"] },

  // Saudi Arabia — Provinces & Major Cities
  { slug: "riyadh", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Riyadh", stateOrRegion: "Riyadh Province", tier: 1, population: "7.8M", timezone: "AST (UTC+3)", nearby: ["dammam", "al-khobar"] },
  { slug: "jeddah", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Jeddah", stateOrRegion: "Makkah Province", tier: 1, population: "4.8M", timezone: "AST (UTC+3)", nearby: ["makkah", "madinah"] },
  { slug: "dammam", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Dammam", stateOrRegion: "Eastern Province", tier: 2, population: "1.5M", timezone: "AST (UTC+3)", nearby: ["al-khobar", "riyadh"] },
  { slug: "al-khobar", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Al Khobar & Dhahran", stateOrRegion: "Eastern Province", tier: 2, population: "1.1M", timezone: "AST (UTC+3)", nearby: ["dammam", "riyadh"] },
  { slug: "makkah", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Makkah", stateOrRegion: "Makkah Province", tier: 2, population: "2.4M", timezone: "AST (UTC+3)", nearby: ["jeddah", "madinah"] },
  { slug: "madinah", countrySlug: "saudi-arabia", countryName: "Saudi Arabia", name: "Madinah", stateOrRegion: "Madinah Province", tier: 2, population: "1.6M", timezone: "AST (UTC+3)", nearby: ["jeddah", "makkah"] },

  // South Africa — Provinces & Major Cities
  { slug: "johannesburg", countrySlug: "south-africa", countryName: "South Africa", name: "Johannesburg", stateOrRegion: "Gauteng", tier: 1, population: "6.3M Metro", timezone: "SAST (UTC+2)", nearby: ["pretoria", "durban"] },
  { slug: "cape-town", countrySlug: "south-africa", countryName: "South Africa", name: "Cape Town", stateOrRegion: "Western Cape", tier: 1, population: "4.9M Metro", timezone: "SAST (UTC+2)", nearby: ["gqeberha", "johannesburg"] },
  { slug: "durban", countrySlug: "south-africa", countryName: "South Africa", name: "Durban", stateOrRegion: "KwaZulu-Natal", tier: 2, population: "3.2M Metro", timezone: "SAST (UTC+2)", nearby: ["johannesburg", "pretoria"] },
  { slug: "pretoria", countrySlug: "south-africa", countryName: "South Africa", name: "Pretoria", stateOrRegion: "Gauteng", tier: 2, population: "2.8M Metro", timezone: "SAST (UTC+2)", nearby: ["johannesburg", "durban"] },
  { slug: "gqeberha", countrySlug: "south-africa", countryName: "South Africa", name: "Gqeberha (Port Elizabeth)", stateOrRegion: "Eastern Cape", tier: 2, population: "1.3M Metro", timezone: "SAST (UTC+2)", nearby: ["cape-town", "durban"] },

  // Brazil — States & Major Cities
  { slug: "sao-paulo", countrySlug: "brazil", countryName: "Brazil", name: "São Paulo", stateOrRegion: "State of São Paulo", tier: 1, population: "22.6M Metro", timezone: "BRT (UTC-3)", nearby: ["rio-de-janeiro", "curitiba"] },
  { slug: "rio-de-janeiro", countrySlug: "brazil", countryName: "Brazil", name: "Rio de Janeiro", stateOrRegion: "State of Rio de Janeiro", tier: 1, population: "13.7M Metro", timezone: "BRT (UTC-3)", nearby: ["sao-paulo", "belo-horizonte"] },
  { slug: "brasilia", countrySlug: "brazil", countryName: "Brazil", name: "Brasília", stateOrRegion: "Federal District", tier: 2, population: "4.8M Metro", timezone: "BRT (UTC-3)", nearby: ["belo-horizonte", "sao-paulo"] },
  { slug: "belo-horizonte", countrySlug: "brazil", countryName: "Brazil", name: "Belo Horizonte", stateOrRegion: "Minas Gerais", tier: 2, population: "6.2M Metro", timezone: "BRT (UTC-3)", nearby: ["rio-de-janeiro", "sao-paulo"] },
  { slug: "curitiba", countrySlug: "brazil", countryName: "Brazil", name: "Curitiba", stateOrRegion: "Paraná", tier: 2, population: "3.8M Metro", timezone: "BRT (UTC-3)", nearby: ["sao-paulo", "rio-de-janeiro"] },

  // Mexico — States & Major Cities
  { slug: "mexico-city", countrySlug: "mexico", countryName: "Mexico", name: "Mexico City (CDMX)", stateOrRegion: "Ciudad de México", tier: 1, population: "22.3M Metro", timezone: "CST (UTC-6)", nearby: ["puebla", "guadalajara"] },
  { slug: "guadalajara", countrySlug: "mexico", countryName: "Mexico", name: "Guadalajara", stateOrRegion: "Jalisco", tier: 1, population: "5.4M Metro", timezone: "CST (UTC-6)", nearby: ["mexico-city", "monterrey"] },
  { slug: "monterrey", countrySlug: "mexico", countryName: "Mexico", name: "Monterrey", stateOrRegion: "Nuevo León", tier: 1, population: "5.3M Metro", timezone: "CST (UTC-6)", nearby: ["guadalajara", "mexico-city"] },
  { slug: "puebla", countrySlug: "mexico", countryName: "Mexico", name: "Puebla", stateOrRegion: "Puebla", tier: 2, population: "3.3M Metro", timezone: "CST (UTC-6)", nearby: ["mexico-city", "cancun"] },
  { slug: "cancun", countrySlug: "mexico", countryName: "Mexico", name: "Cancún & Riviera Maya", stateOrRegion: "Quintana Roo", tier: 2, population: "1.0M", timezone: "EST (UTC-5)", nearby: ["mexico-city", "puebla"] },
];

export const EXPANDED_GLOBAL_CITIES: CityData[] = SPECS.map(makeCity);
