import { COUNTRY_PRICING_MAP, CountryPricingProfile } from "@/data/pricing";

export type CheckoutPlanGroup =
  | "Assessments & Workshops"
  | "The Growth Circle Membership"
  | "Signature Programmes (8 Weeks & Complete)"
  | "S.C.O.U.T (Children & Youth)";

export interface CheckoutPlanOption {
  id: string;
  label: string;
  shortLabel: string;
  group: CheckoutPlanGroup;
  description: string;
  displayPrice: string;
  amount: number;
  currency: string;
  inrAmount: number;
  isPopular?: boolean;
}

export function parseNumericPrice(priceStr: string): number {
  const digits = priceStr.replace(/[^\d.]/g, "");
  const num = parseFloat(digits);
  return Number.isFinite(num) && num > 0 ? Math.round(num * 100) / 100 : 0;
}

export function getCheckoutPlans(pricing: CountryPricingProfile): CheckoutPlanOption[] {
  const inr = COUNTRY_PRICING_MAP.IN;

  return [
    {
      id: "tic23-test",
      label: "TIC23 Self-Discovery Test",
      shortLabel: "TIC23 Self-Discovery Test",
      group: "Assessments & Workshops",
      description: "Core identity, values, strengths & inner direction assessment",
      displayPrice: pricing.entry.tic23Test,
      amount: parseNumericPrice(pricing.entry.tic23Test),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.entry.tic23Test),
    },
    {
      id: "loneliness-assessment",
      label: "Loneliness & Connection Assessment",
      shortLabel: "Loneliness Assessment",
      group: "Assessments & Workshops",
      description: "Deep exploration of loneliness patterns, disconnection & next steps",
      displayPrice: pricing.entry.lonelinessAssessment,
      amount: parseNumericPrice(pricing.entry.lonelinessAssessment),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.entry.lonelinessAssessment),
    },
    {
      id: "discovery-experience",
      label: "The Discovery Experience",
      shortLabel: "Discovery Experience",
      group: "Assessments & Workshops",
      description: "Interactive guided session to experience our approach & pathway match",
      displayPrice: pricing.entry.discoveryExperience,
      amount: parseNumericPrice(pricing.entry.discoveryExperience),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.entry.discoveryExperience),
    },
    {
      id: "single-workshop",
      label: "Single Live Themed Workshop",
      shortLabel: "Single Workshop",
      group: "Assessments & Workshops",
      description: "Join one live workshop (Listening, Confidence, Relationships & more)",
      displayPrice: pricing.entry.singleWorkshop,
      amount: parseNumericPrice(pricing.entry.singleWorkshop),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.entry.singleWorkshop),
    },
    {
      id: "three-workshop-bundle",
      label: "Any 3 Workshops Bundle",
      shortLabel: "3 Workshops Bundle",
      group: "Assessments & Workshops",
      description: "Save on any 3 live themed workshops of your choice",
      displayPrice: pricing.entry.threeWorkshopBundle,
      amount: parseNumericPrice(pricing.entry.threeWorkshopBundle),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.entry.threeWorkshopBundle),
    },
    {
      id: "growth-circle-plus",
      label: "The Growth Circle — Plus (Monthly)",
      shortLabel: "Growth Circle Plus",
      group: "The Growth Circle Membership",
      description: "Live community sessions, guided discussions & monthly challenges",
      displayPrice: `${pricing.membership.plus}/mo`,
      amount: parseNumericPrice(pricing.membership.plus),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.membership.plus),
      isPopular: true,
    },
    {
      id: "growth-circle-premium",
      label: "The Growth Circle — Premium (Monthly)",
      shortLabel: "Growth Circle Premium",
      group: "The Growth Circle Membership",
      description: "Full community access + extra activities & 1-on-1 progress reviews",
      displayPrice: `${pricing.membership.premium}/mo`,
      amount: parseNumericPrice(pricing.membership.premium),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.membership.premium),
    },
    {
      id: "group-8w-teen",
      label: "8-Week Group Interaction (Teenagers)",
      shortLabel: "Group 8-Wk (Teen)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "INNERVA / KINORA / NEXTORA 8-week small cohort for teens",
      displayPrice: pricing.programmes.group8Weeks.teen,
      amount: parseNumericPrice(pricing.programmes.group8Weeks.teen),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.group8Weeks.teen),
    },
    {
      id: "group-8w-adult",
      label: "8-Week Group Interaction (Adults)",
      shortLabel: "Group 8-Wk (Adult)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "INNERVA / KINORA / NEXTORA 8-week small cohort for adults",
      displayPrice: pricing.programmes.group8Weeks.adult,
      amount: parseNumericPrice(pricing.programmes.group8Weeks.adult),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.group8Weeks.adult),
    },
    {
      id: "private-8w-teen",
      label: "8-Week Private 1-to-1 (Teenagers)",
      shortLabel: "Private 1-to-1 (Teen)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "Dedicated personal 1-on-1 mentor pacing for teenagers",
      displayPrice: pricing.programmes.private8Weeks.teen,
      amount: parseNumericPrice(pricing.programmes.private8Weeks.teen),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.private8Weeks.teen),
    },
    {
      id: "private-8w-adult",
      label: "8-Week Private 1-to-1 (Adults)",
      shortLabel: "Private 1-to-1 (Adult)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "Dedicated personal 1-on-1 mentor sessions for adults",
      displayPrice: pricing.programmes.private8Weeks.adult,
      amount: parseNumericPrice(pricing.programmes.private8Weeks.adult),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.private8Weeks.adult),
    },
    {
      id: "complete-journey-teen",
      label: "Complete Journey 16–24 Weeks (Teenagers)",
      shortLabel: "Complete Journey (Teen)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "Full 3-level transformation with progress reviews & completion report",
      displayPrice: pricing.programmes.completeJourney.teen,
      amount: parseNumericPrice(pricing.programmes.completeJourney.teen),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.completeJourney.teen),
    },
    {
      id: "complete-journey-adult",
      label: "Complete Journey 16–24 Weeks (Adults)",
      shortLabel: "Complete Journey (Adult)",
      group: "Signature Programmes (8 Weeks & Complete)",
      description: "Full 3-level transformation with reviews & detailed completion report",
      displayPrice: pricing.programmes.completeJourney.adult,
      amount: parseNumericPrice(pricing.programmes.completeJourney.adult),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.completeJourney.adult),
    },
    {
      id: "group-8w-child",
      label: "S.C.O.U.T Group Interaction · 8 Weeks (Children)",
      shortLabel: "S.C.O.U.T Group (Child)",
      group: "S.C.O.U.T (Children & Youth)",
      description: "Supportive peer cohort for shy, single, and diverse-ability children",
      displayPrice: pricing.programmes.group8Weeks.child,
      amount: parseNumericPrice(pricing.programmes.group8Weeks.child),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.group8Weeks.child),
    },
    {
      id: "private-8w-child",
      label: "S.C.O.U.T Private 1-to-1 · 8 Weeks (Children)",
      shortLabel: "S.C.O.U.T 1-to-1 (Child)",
      group: "S.C.O.U.T (Children & Youth)",
      description: "Dedicated personal child mentor with parent safeguarding updates",
      displayPrice: pricing.programmes.private8Weeks.child,
      amount: parseNumericPrice(pricing.programmes.private8Weeks.child),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.private8Weeks.child),
    },
    {
      id: "complete-journey-child",
      label: "S.C.O.U.T Complete Journey · 16–24 Weeks (Children)",
      shortLabel: "S.C.O.U.T Complete (Child)",
      group: "S.C.O.U.T (Children & Youth)",
      description: "Full structured transformation with parent reviews & report",
      displayPrice: pricing.programmes.completeJourney.child,
      amount: parseNumericPrice(pricing.programmes.completeJourney.child),
      currency: pricing.currency,
      inrAmount: parseNumericPrice(inr.programmes.completeJourney.child),
    },
  ];
}

export function getAdultBookingPlans(pricing: CountryPricingProfile): CheckoutPlanOption[] {
  return getCheckoutPlans(pricing).filter((p) => p.group !== "S.C.O.U.T (Children & Youth)");
}

export function getChildBookingPlans(pricing: CountryPricingProfile): CheckoutPlanOption[] {
  return getCheckoutPlans(pricing).filter((p) => p.group === "S.C.O.U.T (Children & Youth)");
}

export function findCheckoutPlan(
  pricing: CountryPricingProfile,
  planId: string
): CheckoutPlanOption | undefined {
  return getCheckoutPlans(pricing).find((p) => p.id === planId);
}
