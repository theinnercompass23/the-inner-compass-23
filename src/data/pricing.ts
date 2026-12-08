export type SupportedRegionCode =
  | "US"
  | "CA"
  | "GB"
  | "EU"
  | "CH"
  | "IN"
  | "SG"
  | "MY"
  | "JP"
  | "AU"
  | "NZ"
  | "PH"
  | "AE"
  | "SA"
  | "ZA"
  | "BR"
  | "MX";

export interface AudiencePrices {
  teen: string;
  adult: string;
  child: string;
}

export interface CountryPricingProfile {
  code: SupportedRegionCode;
  isoCode: string;
  countryName: string;
  countrySlug: string;
  currency: string;
  symbol: string;
  flag: string;
  timezoneLabel: string;
  // A. Individual & Entry Programmes
  entry: {
    tic23Test: string;
    lonelinessAssessment: string;
    discoveryExperience: string;
    singleWorkshop: string;
    threeWorkshopBundle: string;
  };
  // B. Three Main Signature Programmes (INNERVA, KINORA, NEXTORA)
  programmes: {
    group8Weeks: AudiencePrices;
    private8Weeks: AudiencePrices;
    completeJourney: AudiencePrices;
  };
  // C. The Growth Circle Monthly Membership (Basic removed — Plus & Premium only)
  membership: {
    plus: string; // Main / Recommended offering
    premium: string;
  };
  // D. Corporate & Institutional Programmes (starting prices)
  corporate: {
    awareness90Min: string;
    halfDayWorkshop: string;
    fourWeekGroup: string;
    eightWeekInstitutional: string;
    customTransformation: string;
  };
}

export const COUNTRY_PRICING_MAP: Record<SupportedRegionCode, CountryPricingProfile> = {
  US: {
    code: "US",
    isoCode: "US",
    countryName: "United States",
    countrySlug: "united-states",
    currency: "USD",
    symbol: "$",
    flag: "🇺🇸",
    timezoneLabel: "EST · CST · MST · PST",
    entry: {
      tic23Test: "$19",
      lonelinessAssessment: "$29",
      discoveryExperience: "$49",
      singleWorkshop: "$39",
      threeWorkshopBundle: "$99",
    },
    programmes: {
      group8Weeks: { teen: "$249", adult: "$299", child: "$279" },
      private8Weeks: { teen: "$699", adult: "$799", child: "$749" },
      completeJourney: { teen: "$1,499", adult: "$1,799", child: "$1,599" },
    },
    membership: {
      plus: "$39",
      premium: "$79",
    },
    corporate: {
      awareness90Min: "$500",
      halfDayWorkshop: "$1,000",
      fourWeekGroup: "$2,500",
      eightWeekInstitutional: "$5,000",
      customTransformation: "$7,500+",
    },
  },
  IN: {
    code: "IN",
    isoCode: "IN",
    countryName: "India",
    countrySlug: "india",
    currency: "INR",
    symbol: "₹",
    flag: "🇮🇳",
    timezoneLabel: "IST · Pan-India",
    entry: {
      tic23Test: "₹499",
      lonelinessAssessment: "₹699",
      discoveryExperience: "₹1,299",
      singleWorkshop: "₹999",
      threeWorkshopBundle: "₹2,499",
    },
    programmes: {
      group8Weeks: { teen: "₹6,999", adult: "₹8,499", child: "₹7,999" },
      private8Weeks: { teen: "₹19,999", adult: "₹22,999", child: "₹21,499" },
      completeJourney: { teen: "₹42,999", adult: "₹51,999", child: "₹46,999" },
    },
    membership: {
      plus: "₹999",
      premium: "₹1,999",
    },
    corporate: {
      awareness90Min: "₹15,000",
      halfDayWorkshop: "₹30,000",
      fourWeekGroup: "₹75,000",
      eightWeekInstitutional: "₹1,50,000",
      customTransformation: "₹2,25,000+",
    },
  },
  CA: {
    code: "CA",
    isoCode: "CA",
    countryName: "Canada",
    countrySlug: "canada",
    currency: "CAD",
    symbol: "C$",
    flag: "🇨🇦",
    timezoneLabel: "EST · CST · MST · PST",
    entry: {
      tic23Test: "C$25",
      lonelinessAssessment: "C$39",
      discoveryExperience: "C$65",
      singleWorkshop: "C$52",
      threeWorkshopBundle: "C$129",
    },
    programmes: {
      group8Weeks: { teen: "C$329", adult: "C$399", child: "C$369" },
      private8Weeks: { teen: "C$929", adult: "C$1,059", child: "C$999" },
      completeJourney: { teen: "C$1,999", adult: "C$2,399", child: "C$2,150" },
    },
    membership: {
      plus: "C$52",
      premium: "C$105",
    },
    corporate: {
      awareness90Min: "C$650",
      halfDayWorkshop: "C$1,300",
      fourWeekGroup: "C$3,300",
      eightWeekInstitutional: "C$6,500",
      customTransformation: "C$9,500+",
    },
  },
  GB: {
    code: "GB",
    isoCode: "GB",
    countryName: "United Kingdom",
    countrySlug: "united-kingdom",
    currency: "GBP",
    symbol: "£",
    flag: "🇬🇧",
    timezoneLabel: "GMT / BST",
    entry: {
      tic23Test: "£15",
      lonelinessAssessment: "£22",
      discoveryExperience: "£37",
      singleWorkshop: "£29",
      threeWorkshopBundle: "£75",
    },
    programmes: {
      group8Weeks: { teen: "£189", adult: "£229", child: "£215" },
      private8Weeks: { teen: "£529", adult: "£599", child: "£565" },
      completeJourney: { teen: "£1,149", adult: "£1,375", child: "£1,225" },
    },
    membership: {
      plus: "£29",
      premium: "£59",
    },
    corporate: {
      awareness90Min: "£375",
      halfDayWorkshop: "£750",
      fourWeekGroup: "£1,875",
      eightWeekInstitutional: "£3,750",
      customTransformation: "£5,500+",
    },
  },
  EU: {
    code: "EU",
    isoCode: "DE",
    countryName: "Germany",
    countrySlug: "germany",
    currency: "EUR",
    symbol: "€",
    flag: "🇩🇪",
    timezoneLabel: "CET / CEST",
    entry: {
      tic23Test: "€17",
      lonelinessAssessment: "€25",
      discoveryExperience: "€42",
      singleWorkshop: "€34",
      threeWorkshopBundle: "€85",
    },
    programmes: {
      group8Weeks: { teen: "€215", adult: "€259", child: "€239" },
      private8Weeks: { teen: "€605", adult: "€689", child: "€645" },
      completeJourney: { teen: "€1,299", adult: "€1,550", child: "€1,380" },
    },
    membership: {
      plus: "€34",
      premium: "€69",
    },
    corporate: {
      awareness90Min: "€425",
      halfDayWorkshop: "€850",
      fourWeekGroup: "€2,125",
      eightWeekInstitutional: "€4,250",
      customTransformation: "€6,500+",
    },
  },
  CH: {
    code: "CH",
    isoCode: "CH",
    countryName: "Switzerland",
    countrySlug: "switzerland",
    currency: "CHF",
    symbol: "CHF ",
    flag: "🇨🇭",
    timezoneLabel: "CET / CEST",
    entry: {
      tic23Test: "CHF 16",
      lonelinessAssessment: "CHF 23",
      discoveryExperience: "CHF 39",
      singleWorkshop: "CHF 31",
      threeWorkshopBundle: "CHF 79",
    },
    programmes: {
      group8Weeks: { teen: "CHF 205", adult: "CHF 249", child: "CHF 229" },
      private8Weeks: { teen: "CHF 575", adult: "CHF 659", child: "CHF 615" },
      completeJourney: { teen: "CHF 1,240", adult: "CHF 1,490", child: "CHF 1,325" },
    },
    membership: {
      plus: "CHF 31",
      premium: "CHF 63",
    },
    corporate: {
      awareness90Min: "CHF 400",
      halfDayWorkshop: "CHF 800",
      fourWeekGroup: "CHF 2,000",
      eightWeekInstitutional: "CHF 4,000",
      customTransformation: "CHF 6,000+",
    },
  },
  SG: {
    code: "SG",
    isoCode: "SG",
    countryName: "Singapore",
    countrySlug: "singapore",
    currency: "SGD",
    symbol: "S$",
    flag: "🇸🇬",
    timezoneLabel: "SGT (UTC+8)",
    entry: {
      tic23Test: "S$25",
      lonelinessAssessment: "S$35",
      discoveryExperience: "S$59",
      singleWorkshop: "S$49",
      threeWorkshopBundle: "S$119",
    },
    programmes: {
      group8Weeks: { teen: "S$299", adult: "S$359", child: "S$329" },
      private8Weeks: { teen: "S$839", adult: "S$959", child: "S$899" },
      completeJourney: { teen: "S$1,799", adult: "S$2,159", child: "S$1,929" },
    },
    membership: {
      plus: "S$49",
      premium: "S$99",
    },
    corporate: {
      awareness90Min: "S$650",
      halfDayWorkshop: "S$1,300",
      fourWeekGroup: "S$3,250",
      eightWeekInstitutional: "S$6,500",
      customTransformation: "S$9,750+",
    },
  },
  MY: {
    code: "MY",
    isoCode: "MY",
    countryName: "Malaysia",
    countrySlug: "malaysia",
    currency: "MYR",
    symbol: "RM ",
    flag: "🇲🇾",
    timezoneLabel: "MYT (UTC+8)",
    entry: {
      tic23Test: "RM 59",
      lonelinessAssessment: "RM 79",
      discoveryExperience: "RM 129",
      singleWorkshop: "RM 99",
      threeWorkshopBundle: "RM 249",
    },
    programmes: {
      group8Weeks: { teen: "RM 799", adult: "RM 959", child: "RM 899" },
      private8Weeks: { teen: "RM 2,249", adult: "RM 2,559", child: "RM 2,399" },
      completeJourney: { teen: "RM 4,799", adult: "RM 5,759", child: "RM 5,119" },
    },
    membership: {
      plus: "RM 99",
      premium: "RM 199",
    },
    corporate: {
      awareness90Min: "RM 1,500",
      halfDayWorkshop: "RM 3,000",
      fourWeekGroup: "RM 7,500",
      eightWeekInstitutional: "RM 15,000",
      customTransformation: "RM 22,500+",
    },
  },
  JP: {
    code: "JP",
    isoCode: "JP",
    countryName: "Japan",
    countrySlug: "japan",
    currency: "JPY",
    symbol: "¥",
    flag: "🇯🇵",
    timezoneLabel: "JST (UTC+9)",
    entry: {
      tic23Test: "¥2,500",
      lonelinessAssessment: "¥3,500",
      discoveryExperience: "¥5,900",
      singleWorkshop: "¥4,500",
      threeWorkshopBundle: "¥11,500",
    },
    programmes: {
      group8Weeks: { teen: "¥29,800", adult: "¥35,800", child: "¥33,800" },
      private8Weeks: { teen: "¥83,800", adult: "¥95,800", child: "¥89,800" },
      completeJourney: { teen: "¥179,800", adult: "¥215,800", child: "¥191,800" },
    },
    membership: {
      plus: "¥4,900",
      premium: "¥9,900",
    },
    corporate: {
      awareness90Min: "¥65,000",
      halfDayWorkshop: "¥130,000",
      fourWeekGroup: "¥325,000",
      eightWeekInstitutional: "¥650,000",
      customTransformation: "¥975,000+",
    },
  },
  AU: {
    code: "AU",
    isoCode: "AU",
    countryName: "Australia",
    countrySlug: "australia",
    currency: "AUD",
    symbol: "A$",
    flag: "🇦🇺",
    timezoneLabel: "AEST · ACST · AWST",
    entry: {
      tic23Test: "A$29",
      lonelinessAssessment: "A$45",
      discoveryExperience: "A$75",
      singleWorkshop: "A$59",
      threeWorkshopBundle: "A$149",
    },
    programmes: {
      group8Weeks: { teen: "A$379", adult: "A$455", child: "A$425" },
      private8Weeks: { teen: "A$1,065", adult: "A$1,215", child: "A$1,135" },
      completeJourney: { teen: "A$2,280", adult: "A$2,735", child: "A$2,430" },
    },
    membership: {
      plus: "A$59",
      premium: "A$119",
    },
    corporate: {
      awareness90Min: "A$750",
      halfDayWorkshop: "A$1,500",
      fourWeekGroup: "A$3,750",
      eightWeekInstitutional: "A$7,500",
      customTransformation: "A$11,250+",
    },
  },
  NZ: {
    code: "NZ",
    isoCode: "NZ",
    countryName: "New Zealand",
    countrySlug: "new-zealand",
    currency: "NZD",
    symbol: "NZ$",
    flag: "🇳🇿",
    timezoneLabel: "NZST / NZDT",
    entry: {
      tic23Test: "NZ$32",
      lonelinessAssessment: "NZ$49",
      discoveryExperience: "NZ$79",
      singleWorkshop: "NZ$65",
      threeWorkshopBundle: "NZ$159",
    },
    programmes: {
      group8Weeks: { teen: "NZ$419", adult: "NZ$499", child: "NZ$465" },
      private8Weeks: { teen: "NZ$1,180", adult: "NZ$1,345", child: "NZ$1,260" },
      completeJourney: { teen: "NZ$2,540", adult: "NZ$3,050", child: "NZ$2,710" },
    },
    membership: {
      plus: "NZ$65",
      premium: "NZ$129",
    },
    corporate: {
      awareness90Min: "NZ$850",
      halfDayWorkshop: "NZ$1,700",
      fourWeekGroup: "NZ$4,250",
      eightWeekInstitutional: "NZ$8,500",
      customTransformation: "NZ$12,750+",
    },
  },
  PH: {
    code: "PH",
    isoCode: "PH",
    countryName: "Philippines",
    countrySlug: "philippines",
    currency: "PHP",
    symbol: "₱",
    flag: "🇵🇭",
    timezoneLabel: "PHT (UTC+8)",
    entry: {
      tic23Test: "₱599",
      lonelinessAssessment: "₱899",
      discoveryExperience: "₱1,499",
      singleWorkshop: "₱1,199",
      threeWorkshopBundle: "₱2,999",
    },
    programmes: {
      group8Weeks: { teen: "₱8,999", adult: "₱10,999", child: "₱9,999" },
      private8Weeks: { teen: "₱24,999", adult: "₱28,999", child: "₱26,999" },
      completeJourney: { teen: "₱53,999", adult: "₱64,999", child: "₱57,999" },
    },
    membership: {
      plus: "₱1,199",
      premium: "₱2,399",
    },
    corporate: {
      awareness90Min: "₱15,000",
      halfDayWorkshop: "₱30,000",
      fourWeekGroup: "₱75,000",
      eightWeekInstitutional: "₱1,50,000",
      customTransformation: "₱2,25,000+",
    },
  },
  AE: {
    code: "AE",
    isoCode: "AE",
    countryName: "United Arab Emirates",
    countrySlug: "uae",
    currency: "AED",
    symbol: "AED ",
    flag: "🇦🇪",
    timezoneLabel: "GST (UTC+4)",
    entry: {
      tic23Test: "AED 69",
      lonelinessAssessment: "AED 99",
      discoveryExperience: "AED 179",
      singleWorkshop: "AED 139",
      threeWorkshopBundle: "AED 349",
    },
    programmes: {
      group8Weeks: { teen: "AED 899", adult: "AED 1,099", child: "AED 999" },
      private8Weeks: { teen: "AED 2,499", adult: "AED 2,899", child: "AED 2,699" },
      completeJourney: { teen: "AED 5,399", adult: "AED 6,499", child: "AED 5,799" },
    },
    membership: {
      plus: "AED 139",
      premium: "AED 279",
    },
    corporate: {
      awareness90Min: "AED 1,800",
      halfDayWorkshop: "AED 3,600",
      fourWeekGroup: "AED 9,000",
      eightWeekInstitutional: "AED 18,000",
      customTransformation: "AED 27,000+",
    },
  },
  SA: {
    code: "SA",
    isoCode: "SA",
    countryName: "Saudi Arabia",
    countrySlug: "saudi-arabia",
    currency: "SAR",
    symbol: "SAR ",
    flag: "🇸🇦",
    timezoneLabel: "AST (UTC+3)",
    entry: {
      tic23Test: "SAR 69",
      lonelinessAssessment: "SAR 99",
      discoveryExperience: "SAR 179",
      singleWorkshop: "SAR 139",
      threeWorkshopBundle: "SAR 349",
    },
    programmes: {
      group8Weeks: { teen: "SAR 899", adult: "SAR 1,099", child: "SAR 999" },
      private8Weeks: { teen: "SAR 2,499", adult: "SAR 2,899", child: "SAR 2,699" },
      completeJourney: { teen: "SAR 5,399", adult: "SAR 6,499", child: "SAR 5,799" },
    },
    membership: {
      plus: "SAR 139",
      premium: "SAR 279",
    },
    corporate: {
      awareness90Min: "SAR 1,875",
      halfDayWorkshop: "SAR 3,750",
      fourWeekGroup: "SAR 9,375",
      eightWeekInstitutional: "SAR 18,750",
      customTransformation: "SAR 28,000+",
    },
  },
  ZA: {
    code: "ZA",
    isoCode: "ZA",
    countryName: "South Africa",
    countrySlug: "south-africa",
    currency: "ZAR",
    symbol: "R",
    flag: "🇿🇦",
    timezoneLabel: "SAST (UTC+2)",
    entry: {
      tic23Test: "R199",
      lonelinessAssessment: "R299",
      discoveryExperience: "R499",
      singleWorkshop: "R399",
      threeWorkshopBundle: "R999",
    },
    programmes: {
      group8Weeks: { teen: "R2,499", adult: "R2,999", child: "R2,799" },
      private8Weeks: { teen: "R6,999", adult: "R7,999", child: "R7,499" },
      completeJourney: { teen: "R14,999", adult: "R17,999", child: "R15,999" },
    },
    membership: {
      plus: "R399",
      premium: "R799",
    },
    corporate: {
      awareness90Min: "R8,500",
      halfDayWorkshop: "R17,000",
      fourWeekGroup: "R42,500",
      eightWeekInstitutional: "R85,000",
      customTransformation: "R125,000+",
    },
  },
  BR: {
    code: "BR",
    isoCode: "BR",
    countryName: "Brazil",
    countrySlug: "brazil",
    currency: "BRL",
    symbol: "R$",
    flag: "🇧🇷",
    timezoneLabel: "BRT (UTC-3)",
    entry: {
      tic23Test: "R$99",
      lonelinessAssessment: "R$149",
      discoveryExperience: "R$249",
      singleWorkshop: "R$199",
      threeWorkshopBundle: "R$499",
    },
    programmes: {
      group8Weeks: { teen: "R$999", adult: "R$1,199", child: "R$1,099" },
      private8Weeks: { teen: "R$2,799", adult: "R$3,199", child: "R$2,999" },
      completeJourney: { teen: "R$5,999", adult: "R$7,199", child: "R$6,399" },
    },
    membership: {
      plus: "R$199",
      premium: "R$399",
    },
    corporate: {
      awareness90Min: "R$2,700",
      halfDayWorkshop: "R$5,400",
      fourWeekGroup: "R$13,500",
      eightWeekInstitutional: "R$27,000",
      customTransformation: "R$40,000+",
    },
  },
  MX: {
    code: "MX",
    isoCode: "MX",
    countryName: "Mexico",
    countrySlug: "mexico",
    currency: "MXN",
    symbol: "MXN ",
    flag: "🇲🇽",
    timezoneLabel: "CST (UTC-6)",
    entry: {
      tic23Test: "MXN 199",
      lonelinessAssessment: "MXN 299",
      discoveryExperience: "MXN 499",
      singleWorkshop: "MXN 399",
      threeWorkshopBundle: "MXN 999",
    },
    programmes: {
      group8Weeks: { teen: "MXN 2,499", adult: "MXN 2,999", child: "MXN 2,799" },
      private8Weeks: { teen: "MXN 6,999", adult: "MXN 7,999", child: "MXN 7,499" },
      completeJourney: { teen: "MXN 14,999", adult: "MXN 17,999", child: "MXN 15,999" },
    },
    membership: {
      plus: "MXN 399",
      premium: "MXN 799",
    },
    corporate: {
      awareness90Min: "MXN 9,000",
      halfDayWorkshop: "MXN 18,000",
      fourWeekGroup: "MXN 45,000",
      eightWeekInstitutional: "MXN 90,000",
      customTransformation: "MXN 135,000+",
    },
  },
};

const EUROZONE_ISO_CODES = new Set([
  "DE", "FR", "NL", "IE", "ES", "IT", "AT", "BE", "PT", "FI", "GR", "LU", "SK", "SI", "EE", "LV", "LT", "CY", "MT", "HR",
]);

const EU_COUNTRY_SLUG_MAP: Record<string, { name: string; slug: string; flag: string }> = {
  DE: { name: "Germany", slug: "germany", flag: "🇩🇪" },
  FR: { name: "France", slug: "france", flag: "🇫🇷" },
  NL: { name: "Netherlands", slug: "netherlands", flag: "🇳🇱" },
  IE: { name: "Ireland", slug: "ireland", flag: "🇮🇪" },
};

const SLUG_OR_NAME_TO_ISO: Record<string, string> = {
  us: "US",
  usa: "US",
  "united-states": "US",
  "united states": "US",
  in: "IN",
  ind: "IN",
  india: "IN",
  ca: "CA",
  can: "CA",
  canada: "CA",
  gb: "GB",
  uk: "GB",
  gbr: "GB",
  "united-kingdom": "GB",
  "united kingdom": "GB",
  sg: "SG",
  sgp: "SG",
  singapore: "SG",
  ae: "AE",
  uae: "AE",
  are: "AE",
  "united-arab-emirates": "AE",
  "united arab emirates": "AE",
  au: "AU",
  aus: "AU",
  australia: "AU",
  nz: "NZ",
  nzl: "NZ",
  "new-zealand": "NZ",
  "new zealand": "NZ",
  de: "DE",
  deu: "DE",
  germany: "DE",
  fr: "FR",
  fra: "FR",
  france: "FR",
  nl: "NL",
  nld: "NL",
  netherlands: "NL",
  ie: "IE",
  irl: "IE",
  ireland: "IE",
  ch: "CH",
  che: "CH",
  switzerland: "CH",
  my: "MY",
  mys: "MY",
  malaysia: "MY",
  jp: "JP",
  jpn: "JP",
  japan: "JP",
  ph: "PH",
  phl: "PH",
  philippines: "PH",
  sa: "SA",
  sau: "SA",
  "saudi-arabia": "SA",
  "saudi arabia": "SA",
  za: "ZA",
  zaf: "ZA",
  "south-africa": "ZA",
  "south africa": "ZA",
  br: "BR",
  bra: "BR",
  brazil: "BR",
  mx: "MX",
  mex: "MX",
  mexico: "MX",
};

export function normalizeCountryInput(input?: string | null): string | null {
  if (!input) return null;
  const cleaned = input.trim().toLowerCase();
  if (!cleaned) return null;
  if (SLUG_OR_NAME_TO_ISO[cleaned]) return SLUG_OR_NAME_TO_ISO[cleaned];
  if (/^[a-z]{2}$/.test(cleaned)) return cleaned.toUpperCase();
  return null;
}

export function resolveRegionPricing(isoOrSlug?: string | null): CountryPricingProfile {
  const normalized = normalizeCountryInput(isoOrSlug) || "US";

  if (EUROZONE_ISO_CODES.has(normalized)) {
    const baseEu = COUNTRY_PRICING_MAP.EU;
    const override = EU_COUNTRY_SLUG_MAP[normalized];
    if (override) {
      return {
        ...baseEu,
        isoCode: normalized,
        countryName: override.name,
        countrySlug: override.slug,
        flag: override.flag,
      };
    }
    return { ...baseEu, isoCode: normalized };
  }

  if (normalized in COUNTRY_PRICING_MAP) {
    return COUNTRY_PRICING_MAP[normalized as SupportedRegionCode];
  }

  return COUNTRY_PRICING_MAP.US;
}

function formatIndianNumber(num: number): string {
  return num.toLocaleString("en-IN");
}

/**
 * Computes a realistic crossed-out regular / MRP price while keeping the main selling price unchanged.
 * - For INR (< ₹1,500): adds ₹300 (e.g. ₹499 -> ₹799, ₹699 -> ₹999, ₹999 -> ₹1,299, ₹1,299 -> ₹1,599)
 * - For higher INR & all 17 global currencies: adds a clean, rounded local regular price (~20-30% higher).
 */
export function getStrikethroughPrice(priceStr: string): string {
  const match = priceStr.match(/^([^\d]*)([\d,]+)(\+?)$/);
  if (!match) return priceStr;

  const [, prefix, numPart, plusSuffix] = match;
  const val = parseInt(numPart.replace(/,/g, ""), 10);
  if (isNaN(val) || val <= 0) return priceStr;

  const isInr = prefix.includes("₹");
  let higher: number;

  if (isInr) {
    if (val < 1500) {
      higher = val + 300;
    } else if (val < 5000) {
      higher = val + 500;
    } else if (val < 15000) {
      higher = val + 1500;
    } else if (val < 35000) {
      higher = val + 3000;
    } else if (val < 70000) {
      higher = val + 6000;
    } else if (val < 120000) {
      higher = val + 15000;
    } else {
      higher = Math.round((val * 1.2) / 5000) * 5000;
    }
    return `${prefix}${formatIndianNumber(higher)}${plusSuffix}`;
  }

  // Global currencies ($, S$, £, €, C$, A$, NZ$, CHF, AED, SAR, RM, ¥, ₱, R, R$, MXN)
  if (val < 35) {
    higher = val + 10;
  } else if (val < 90) {
    higher = val + 20;
  } else if (val < 200) {
    higher = val + 40;
  } else if (val < 500) {
    const raw = val * 1.22;
    higher = val % 10 === 9 ? Math.ceil(raw / 10) * 10 - 1 : Math.ceil(raw / 10) * 10;
  } else if (val < 3000) {
    const raw = val * 1.2;
    higher = val % 10 === 9 ? Math.ceil(raw / 50) * 50 - 1 : Math.ceil(raw / 50) * 50;
  } else {
    const raw = val * 1.2;
    higher = val % 10 === 9 ? Math.ceil(raw / 500) * 500 - 1 : Math.ceil(raw / 500) * 500;
  }

  return `${prefix}${higher.toLocaleString("en-US")}${plusSuffix}`;
}

/**
 * Synchronous browser timezone fallback (used ONLY when IP geolocation is unavailable).
 */
export function detectIsoCountryFromTimezone(): string {
  if (typeof Intl === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.startsWith("Asia/Kolkata") || tz.startsWith("Asia/Calcutta")) return "IN";
    if (tz.startsWith("America/Toronto") || tz.startsWith("America/Vancouver") || tz.startsWith("America/Montreal") || tz.startsWith("America/Edmonton") || tz.startsWith("America/Winnipeg") || tz.startsWith("America/Halifax")) return "CA";
    if (tz.startsWith("America/Mexico_City") || tz.startsWith("America/Cancun") || tz.startsWith("America/Monterrey")) return "MX";
    if (tz.startsWith("America/Sao_Paulo") || tz.startsWith("America/Fortaleza") || tz.startsWith("America/Recife")) return "BR";
    if (tz.startsWith("America/")) return "US";
    if (tz === "Europe/London") return "GB";
    if (tz === "Europe/Zurich") return "CH";
    if (tz === "Europe/Berlin" || tz === "Europe/Munich") return "DE";
    if (tz === "Europe/Paris") return "FR";
    if (tz === "Europe/Amsterdam") return "NL";
    if (tz === "Europe/Dublin") return "IE";
    if (tz.startsWith("Europe/")) return "DE";
    if (tz.startsWith("Australia/")) return "AU";
    if (tz === "Pacific/Auckland") return "NZ";
    if (tz === "Asia/Singapore") return "SG";
    if (tz === "Asia/Kuala_Lumpur") return "MY";
    if (tz === "Asia/Tokyo") return "JP";
    if (tz === "Asia/Manila") return "PH";
    if (tz === "Asia/Dubai") return "AE";
    if (tz === "Asia/Riyadh") return "SA";
    if (tz === "Africa/Johannesburg") return "ZA";
  } catch {
    // ignore
  }
  return "US";
}
