// The fixed text of /llms.txt, approved by the owner on 12/15/2026 (report seo/58).
// Copied character for character from the approved report. Do not reword without a new approval.

export const LLMS_SUMMARY = "Metla House Cleaning is a residential cleaning company serving Broward and Miami-Dade counties, with a focus on Pembroke Pines, Miramar, Cooper City, Davie, Plantation, Sunrise, Weston, Miami Lakes and Doral. We do standard cleaning, deep cleaning, move-in/move-out cleaning, vacation rental turnovers and post-construction cleaning. Licensed, bonded and insured.";

export const LLMS_ABOUT = "Metla House Cleaning provides residential cleaning services throughout Broward and Miami-Dade counties. Our technicians clean houses, apartments, condos and townhomes. Metla is licensed, bonded and insured. Our team follows a 50-point cleaning checklist to ensure consistent, high-quality results for every home.";

export const LLMS_SEARCH_WORDS = "People also look for this as a maid service, a cleaning service, house cleaners or housekeeping in Miami and Broward County. It is the same visit, by our technicians, with our tested cleaning checklists, and it is priced by the job.";

export const LLMS_PRICE_LINES: readonly string[] = [
  "- Standard cleaning: $120-$300",
  "- Deep cleaning: $200-$500",
  "- Move-in / move-out cleaning: $250-$500",
  "- Vacation rental turnover: $130-$250",
  "- Post-construction cleaning: custom quote",
];

export const LLMS_PRICE_NOTE = "We price by the job, not by the hour. There is no pet fee. Request a quote and we call you back with your price.";

/** One approved line per service, keyed by the service's slug in SERVICES. */
export const LLMS_SERVICE_LINES: Readonly<Record<string, string>> = {
  "standard-cleaning": "Regular recurring maintenance cleaning — weekly, bi-weekly, or monthly. Kitchen surfaces, bathroom sanitization, dusting, vacuuming, mopping, trash removal, and bed making. Best for homes that already have a baseline of cleanliness and need ongoing upkeep.",
  "deep-cleaning-miami": "Thorough reset cleaning that includes everything in standard cleaning plus baseboards, door frames, ceiling fans, blinds, light fixtures, window sills, cabinet fronts and soap scum in showers. Recommended as a first-time clean or quarterly reset. Inside the fridge and inside the oven are not included; they are available as add-ons.",
  "post-construction-cleaning-miami": "Fine dust and construction residue removed after a renovation or remodel, including interior windows and sills, baseboards, light fixtures and the inside of cabinets and drawers. Paint splatter removal is not included; that is the contractor's job. Priced by custom quote.",
  "vacation-rental-cleaning-airbnb": "Turnover cleaning between guest stays. We wash the unit's own linens and towels and put them back out clean, make the beds, clean the bathrooms and kitchen, restock supplies, sweep the entry and patio, and walk through for damage and left-behind items.",
  "move-in-out-cleaning": "Thorough cleaning for empty homes during property transitions. Includes everything in deep cleaning plus inside fridge, inside oven, inside all cabinets and drawers, and interior windows and sills. Designed to help renters and sellers hand over a clean home.",
};

export const LLMS_SAME_DAY_LINE = "Urgent cleaning requests handled within the same day when scheduling allows. Subject to availability.";

export const LLMS_SPECIALS_LINE = "Current Specials: Our current offer and its terms.";
