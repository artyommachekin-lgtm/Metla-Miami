import { Service, Location, Testimonial } from './types';

export const COMPANY_NAME = "Metla House Cleaning";
export const PHONE_NUMBER = "(786) 723-7533";
export const PHONE_NUMBER_INTL = "+1-786-723-7533";
export const COMPANY_EMAIL = "metlacleanteam@gmail.com";
export const COMPANY_ADDRESS = {
  street: "1221 Brickell Ave",
  city: "Miami",
  state: "FL",
  zip: "33131",
  full: "1221 Brickell Ave, Miami, FL 33131"
};
export const BUSINESS_HOURS = {
  days: "Monday - Sunday",
  open: "9:00 AM",
  close: "7:00 PM",
  display: "Mon-Sun 9am-7pm"
};
export const BOOKING_LINK = "/booking";


export const SERVICES: Service[] = [
  {
    id: 'standard',
    title: "Standard Cleaning",
    slug: "standard-cleaning",
    shortDescription: "Recurring maintenance to keep your home consistently clean.",
    heroIntro: "Standard house cleaning in Miami and Broward County: recurring weekly, bi-weekly or monthly visits that keep your home consistently clean. We clean houses, apartments, condos and townhomes.",
    fullDescription: `Our Standard Cleaning is built for the homeowner who wants a consistently clean, calm living space. Designed to keep your home in showroom condition, this service is most effective on a weekly or bi-weekly schedule. We focus on maintaining the baseline of cleanliness and order that busy Miami families deserve.

## What to Expect From Your Standard Cleaning

When you book a Standard Cleaning with Metla, you're not just getting a surface wipe-down—you're investing in a systematic approach to home maintenance developed over years of serving South Florida homeowners. Every cleaner follows our tested cleaning checklists, which cover every room in your home, so nothing is overlooked.

Before your first appointment, we'll discuss your specific needs and any areas that require extra attention. We believe in complete transparency: you'll know exactly what's included before we arrive, and our team will walk through the home with you afterward so you can point out anything you'd like touched up.

## Our Commitment to Transparency

We know that inviting someone into your home requires trust. That's why we're upfront about our process from the very beginning. Metla is licensed, bonded and insured, and every cleaner follows our tested cleaning checklists.

You'll receive a confirmation before each visit with your assigned cleaner's name and expected arrival time. After the cleaning, we provide a summary of the work completed and invite your feedback. If something doesn't meet your expectations, simply let us know within 24 hours and we'll make it right—that's our satisfaction commitment.

## Customer Service That Sets Us Apart

We're not just a cleaning company—we're your partners in maintaining a comfortable home. Our support team is available to answer questions, adjust schedules, and handle any concerns promptly, so you're never left waiting for days for a response.

Need to reschedule? Just give us 24 hours' notice and we'll find a new time that works for you. Have a last-minute request for extra attention in a particular room? Our team can accommodate most requests on the spot. We're flexible because we understand that life doesn't always go according to plan.

## How Our Process Works

**Booking:** Request your service online or by phone. We'll confirm your appointment and answer any questions about what's included.

**Preparation:** On the day of your cleaning, our team arrives with all necessary supplies and equipment. You don't need to provide anything.

**The Cleaning:** We work systematically through your home, following our detailed checklist. High-touch surfaces are disinfected, floors are vacuumed and mopped, and every room receives attention.

**Quality Check:** Before leaving, we do a final walkthrough. If you're home, we'll invite you to inspect our work. If not, we'll secure your home and send you a notification that we've finished.

**Follow-Up:** We'll check in to ensure you're satisfied. Your feedback helps us continuously improve our service.

## Building a Lasting Relationship

Many of our clients have been with us for years. They appreciate the consistency of having the same cleaning professional who knows their preferences, their home's quirks, and their standards. Our goal is not just to clean your home—it's to give you back your time and the peace of mind that comes with knowing your space is always ready for whatever life brings.

We understand that every home is different. That's why we listen carefully to your needs and customize our approach accordingly. Whether you're a busy professional, a growing family, or an empty-nester enjoying retirement, we tailor our service to fit your lifestyle.

## The Metla Difference

Choosing Metla means choosing a team that genuinely cares about your satisfaction. We're locally owned and operated right here in Miami, so our reputation in this community matters to us. We don't cut corners, we don't rush, and we don't disappear after the first few appointments. We show up, we do exceptional work, and we're here for the long term.

We focus on maintaining the baseline of cleanliness and order:`,
    focusPoints: [
      {
        title: "Surface Management",
        description: "Routine dusting of furniture, fixtures, and décor to maintain clarity and prevent buildup.",
        iconName: 'Feather'
      },
      {
        title: "Key Area Sanitization",
        description: "Thorough cleaning and disinfection of bathrooms and kitchen countertops.",
        iconName: 'ShieldCheck'
      },
      {
        title: "Visual Reset",
        description: "Light straightening of cushions, chairs, and throw blankets for a composed, orderly look.",
        iconName: 'Armchair'
      },
      {
        title: "Floor Care",
        description: "Vacuuming and mopping to ensure high-traffic areas remain spotless.",
        iconName: 'Sparkles'
      }
    ],
    suitability: {
      title: "Is the Maintenance Clean right for you?",
      text: "This service is designed exclusively for routine upkeep. It is the perfect match if your home has been professionally detailed within the last 30 days and you wish to maintain showroom condition effortlessly.",
      points: [
        "You are looking for reliable weekly or bi-weekly housekeeping.",
        "Your home is generally organized but requires professional surface management.",
        "You want a consistently clean home without the effort.",
        "You do not currently need deep tasks like inside-appliance cleaning (available as add-ons)."
      ],
      footer: "Still unsure if we cover a specific area? Go through the full checklist below to see exactly what we touch!"
    },
    iconName: 'Sparkles',
    benefits: ["Weekly / Bi-Weekly Schedule", "Surface Disinfection", "Linens & Beds Made"],
    checklist: {
      "Bedrooms": [
        "Furniture dusted",
        "Mirrors cleaned",
        "Bedside tables cleaned",
        "Cobwebs removed",
        "Beds made",
        "Floors vacuumed/mopped"
      ],
      "Bathrooms": [
        "Mirrors cleaned",
        "Sinks and countertop cleaned",
        "Toilet cleaned inside and out",
        "Shower and bathtub cleaned",
        "Cobwebs removed",
        "Garbage disposed of",
        "Floors vacuumed/mopped"
      ],
      "Kitchen": [
        "Fridge exterior cleaned and polished",
        "Cooktop cleaned and polished",
        "Oven exterior cleaned",
        "Microwave cleaned inside and out",
        "Countertops cleaned and disinfected",
        "Sink cleaned",
        "Dishwasher cleaned and polished",
        "Garbage disposed of",
        "Floors vacuumed/mopped",
        "Counter cleaned and polished"
      ],
      "Dining Room": [
        "Furniture dusted",
        "Dining table cleaned",
        "Floors vacuumed/mopped"
      ],
      "Living Areas": [
        "General straighten up",
        "Mirrors cleaned",
        "Coffee tables cleaned",
        "Furniture dusted",
        "Cobwebs removed",
        "Floors vacuumed/mopped"
      ],
      "Office/Study": [
        "Desks cleaned",
        "Furniture dusted",
        "Cobwebs removed",
        "Floors vacuumed/mopped"
      ],
      "Laundry Room": [
        "Light dusting",
        "Cobwebs removed",
        "Floors vacuumed/mopped"
      ],
      "Other": [
        "Light dusting throughout the home",
        "All floors vacuumed and mopped"
      ]
    }
  },
  {
    id: 'deep',
    title: "Deep Cleaning",
    slug: "deep-cleaning-miami",
    shortDescription: "A top-to-bottom detail that tackles built-up grime on baseboards, fans, fixtures and bathrooms, and resets your home to a clean baseline.",
    heroIntro: "Deep house cleaning in Miami and Broward County: a top-to-bottom detail that tackles built-up grime on baseboards, fans, fixtures and bathrooms, and resets your home to a clean baseline. We clean houses, apartments, condos and townhomes.",
    fullDescription: `Our Deep Cleaning is the foundational service for a truly healthy home. Recommended as an initial service for all new clients or as a quarterly refresh, this rigorous detail goes far beyond surface maintenance. We target the "invisible" layer of dirt—the grime that accumulates on baseboards, the dust clinging to ceiling fans, and the residue on cabinet fronts.

## What Makes Deep Cleaning Different

A Standard Cleaning maintains your home's cleanliness. A Deep Cleaning transforms it. Think of it as pressing the reset button—we address the buildup that accumulates over months or even years, returning your home to a baseline of true cleanliness that's easier to maintain going forward.

This service takes significantly more time than a standard cleaning because we're not just wiping surfaces—we're detail-cleaning every area of your home. From removing hard water deposits to dusting individual blinds and cleaning the tops of door frames, we work through every room in detail. Deep grout scrubbing is available as an add-on.

## Complete Transparency in Our Process

We believe you deserve to know exactly what you're paying for. Before your Deep Cleaning appointment, we provide a detailed breakdown of what's included. Our detailed checklist (available below) shows every task we'll complete, so there are no surprises.

During the cleaning, our team works methodically room by room. If we encounter areas that need additional attention beyond our standard scope—such as heavy staining or significant buildup—we'll communicate with you before proceeding. You're always in control, and we never add charges without your approval.

After we finish, we invite you to walk through your home with our team. We want you to see the difference and ask any questions. Your satisfaction isn't just a goal—it's our standard.

## Customer-Focused Service From Start to Finish

Scheduling a Deep Cleaning should be easy. Contact us by phone or online, and we'll discuss your home's specific needs. How long has it been since the last professional cleaning? Are there particular areas of concern? Do you have pets or specific products you prefer we use? We listen carefully so we can tailor our approach.

On the day of your service, our team arrives on time with all necessary supplies and equipment. We respect your home—wearing shoe covers, protecting your furniture, and treating your belongings with care. We bring our own professional-grade cleaning products unless you have specific preferences.

Throughout the cleaning, we're available to answer questions or address concerns. You're welcome to remain home, step out, or work from another room. Many clients use Deep Cleaning days as an opportunity to run errands, returning to a transformed home.

## Our Standards

Every Metla cleaner follows our tested cleaning checklists for Deep Cleaning. They use safe, proven all-purpose products and know how to clean stainless steel without leaving streaks and remove buildup without damaging finishes. Specialized care for natural stone is available on request.

We're licensed, bonded and insured. When you trust us with your home, you can have confidence that our team is professional, reliable, and committed to excellence.

## When You Need a Deep Cleaning

We recommend Deep Cleaning in several situations:

**Before Starting Recurring Service:** If it's been more than a month since your last professional cleaning, we start with a Deep Clean to establish a proper baseline.

**Seasonal Refresh:** Many Miami homeowners schedule quarterly deep cleans—particularly before the holidays, after hurricane season, or at the start of summer.

**Special Occasions:** Hosting a major event? A Deep Clean ensures your home makes the right impression on guests.

**After Extended Absence:** Returning from a long trip? A Deep Clean addresses the dust and staleness that accumulates in vacant homes.

## The Metla Commitment

We stand behind every Deep Cleaning with our satisfaction commitment. If something doesn't meet your expectations, contact us within 24 hours and we'll address the issue at no additional charge. Our reputation in Miami's neighborhoods matters to us—we succeed when you're genuinely delighted with our work.

We're not here for just one cleaning. We're building lasting relationships with South Florida families who value a clean, healthy home. That's why we take the time to get it right.`,
    focusPoints: [
      {
        title: "Intensive Scrubbing",
        description: "Heavy-duty removal of tough soap scum, mineral deposits in bathrooms, and grease buildup in the kitchen.",
        iconName: 'Brush'
      },
      {
        title: "Vertical Detailing",
        description: "We hand-wipe baseboards, door frames, window sills, and cabinet fronts to remove months of accumulated dust.",
        iconName: 'PanelTop'
      },
      {
        title: "High-Low Reach",
        description: "Addressing neglected areas often missed, from ceiling fan blades and AC vents down to floor corners.",
        iconName: 'Fan'
      },
      {
        title: "Fixture Restoration",
        description: "Deep polishing of chrome, stainless steel, and glass fixtures to remove stubborn water spots and restore shine.",
        iconName: 'Gem'
      }
    ],
    suitability: {
      title: "Is the Deep Clean right for you?",
      text: "This service is designed for homes that need a \"hard reset.\" It is the required starting point for most recurring clients to bring the residence up to our professional maintenance standard.",
      points: [
        "It has been more than 30 days since your last professional cleaning.",
        "You can see visible dust on baseboards, blinds, or air vents.",
        "Your kitchen or bathrooms require heavy scrubbing to remove grime or scale.",
        "You are preparing to host an event or beginning a recurring service schedule."
      ],
      footer: "Still unsure if you need a Deep or Standard clean? Check the full checklist below to see the specific inclusions for this heavy-duty service."
    },
    iconName: 'ShieldCheck',
    benefits: ["Baseboards & Door Frames", "Microwave Inside & Out", "Fans, Blinds & Light Fixtures"],
    checklist: {
      "Bedrooms": [
        "Furniture dusted",
        "Ceiling fans dusted",
        "Window sills dusted",
        "Lamps dusted",
        "Mirrors cleaned",
        "Doors, door frames and door handles cleaned/disinfected",
        "Bedside tables cleaned",
        "Wall hangings dusted",
        "Baseboards dusted",
        "Cobwebs removed",
        "Walls spot cleaned",
        "Blinds dusted"
      ],
      "Bathrooms": [
        "Mirrors cleaned",
        "Sinks and countertop cleaned",
        "Cupboard faces cleaned",
        "Baseboards dusted",
        "Toilet cleaned inside and out",
        "Doors, door frames and door handles cleaned/disinfected",
        "Shower and bathtub cleaned",
        "Towel rack dusted",
        "Soap dispensers, toothbrush holders etc cleaned",
        "Window sills dusted",
        "Cobwebs removed",
        "Garbage disposed",
        "Walls spot cleaned"
      ],
      "Kitchen": [
        "Fridge, oven, dishwasher exterior cleaned/polished",
        "Backsplash cleaned",
        "Cooktop cleaned and polished",
        "Doors, door frames and door handles cleaned/disinfected",
        "Countertops cleaned and disinfected",
        "Microwave cleaned inside and out",
        "Sink cleaned and polished",
        "Sink window cleaned inside",
        "Blinds dusted",
        "Light fixtures dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Cupboard faces cleaned",
        "Garbage disposed"
      ],
      "Dining Room": [
        "Furniture dusted",
        "Wall hangings dusted",
        "Light fixtures dusted",
        "Window sills dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Dining table cleaned",
        "Baseboards dusted",
        "Blinds dusted"
      ],
      "Living Areas": [
        "General straighten up",
        "Mirrors cleaned",
        "Light fixtures dusted",
        "Coffee tables cleaned",
        "Wall hangings dusted",
        "Furniture dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Blinds dusted",
        "Ceiling fans dusted",
        "Window sills dusted"
      ],
      "Office/Study": [
        "Desks cleaned",
        "Wall hangings dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Ceiling fans dusted",
        "Blinds dusted"
      ],
      "Laundry Room": [
        "Appliance exteriors cleaned",
        "Bench cleaned",
        "Cupboard faces cleaned",
        "Walls spot cleaned",
        "Doors, door frames and door handles cleaned/disinfected"
      ],
      "Other": [
        "Light dusting throughout home",
        "Soap scum removal in showers",
        "All floors vacuumed/mopped",
        "Cobwebs removed",
        "Basic bed making"
      ]
    }
  },
  {
    id: 'post-construction',
    title: "Post-Construction Cleaning",
    slug: "post-construction-cleaning-miami",
    shortDescription: "The final step of your renovation. We remove fine dust and construction residue to reveal the true beauty of your new investment.",
    heroIntro: "Post-construction cleaning in Miami and Broward County: the final step of your renovation. We remove fine dust and construction residue to reveal the true beauty of your new investment.",
    fullDescription: `Renovation creates a unique type of mess that standard cleaning cannot handle. "Fine particulate dust" settles into the pores of your new flooring, coats your walls, and hides inside air vents. Our Post-Construction Cleaning is a specialized detail designed to safely extract this dust without scratching your new luxury finishes. We use advanced dust-removal methods and microfiber technology to eliminate the "white haze" left behind by drywall and sanding, turning a construction site into a move-in ready home.

## Understanding Post-Construction Cleaning

Construction dust isn't ordinary dust—it's a fine powder composed of drywall compound, sawdust, concrete particles, and other materials that can damage surfaces if not properly removed. Standard vacuums simply recirculate these particles back into the air. Our specialized approach captures and removes this dust permanently.

This isn't about making a dirty home look clean—it's about transitioning a construction zone into a livable space. We understand the substantial investment you've made in your renovation, and we treat every surface with the care it deserves.

## Our Transparent Process

Before we begin, we walk through your property together (virtually or in person) to assess the scope of work. We'll identify areas with heavy dust accumulation, check for adhesive residue on new windows, and note any surfaces requiring special attention. You'll receive a clear explanation of what we'll address and how long the process typically takes.

We communicate openly about what post-construction cleaning does and doesn't include. For example, we clean construction dust but don't remove paint splatters (that's the contractor's responsibility) or deep-clean carpets (a separate specialty service). By setting clear expectations upfront, you know exactly what you're getting before we start.

## Protecting Your Investment

Your new countertops, flooring, and fixtures represent a significant investment. We use only non-abrasive techniques and products specifically designed for post-construction cleaning. Every cleaner follows our tested cleaning checklists and matches the cleaning method to each material—natural stone, hardwood, porcelain, stainless steel.

We take inventory of your home's new features before we begin, documenting their condition. If we discover any issues that appear to be contractor-related (scratches, damage, incomplete work), we'll alert you before proceeding. This documentation protects both you and us, ensuring transparency throughout the process.

## Scheduling and Coordination

Post-construction cleaning should happen after all contractor work is complete but before furniture delivery and move-in. We recommend scheduling your cleaning at least 24-48 hours after the final construction activities to allow any remaining airborne dust to settle.

We coordinate timing carefully. Rushing this process doesn't serve anyone—dust that hasn't settled will simply reappear after we leave. We'd rather schedule correctly the first time than have you disappointed with the results.

If your project involved extensive work, we may recommend a two-phase approach: an initial heavy cleaning immediately after construction, followed by a detail cleaning before move-in. We'll discuss which approach makes sense for your specific situation.

## Customer Service You Can Count On

We know construction projects are stressful. Timelines slip, budgets stretch, and by the time you're ready for cleaning, you're exhausted. That's why we make the final step easy.

Our team arrives prepared with all necessary equipment and supplies. We work efficiently but thoroughly, respecting your timeline while delivering exceptional results. You're welcome to remain on-site to observe our progress or handle other moving logistics—whatever works best for you.

After completing the cleaning, we do a detailed walkthrough together. We want you to see every cleaned surface, open every cabinet, and verify that your new home is truly move-in ready. If anything doesn't meet your expectations, we address it before leaving.

## Our Commitment to Excellence

Post-Construction Cleaning requires specialized skills that not every cleaning service possesses. Our team has extensive experience with renovation cleanups throughout Miami-Dade and Broward County, from condo renovations in Brickell to whole-house remodels in Coral Gables.

We're licensed, bonded and insured, and we walk through the finished space with you before we leave.

Your renovation deserves a proper finishing touch. Let us reveal the beauty of your investment.`,
    focusPoints: [
      {
        title: "Fine Dust Extraction",
        description: "We meticulously remove the microscopic layer of drywall dust that settles on walls, baseboards, and ledges.",
        iconName: 'Fan'
      },
      {
        title: "Label & Residue Removal",
        description: "Gentle removal of manufacturer stickers, protective tape, and adhesive residue from new windows and appliances.",
        iconName: 'Eraser'
      },
      {
        title: "Sawdust Removal",
        description: "Deep vacuuming of new cabinetry, drawers, and closets to remove trapped wood shavings and debris.",
        iconName: 'Layers'
      },
      {
        title: "Surface Safety",
        description: "We prioritize the protection of your new investment, using versatile, non-abrasive methods to lift dust and debris without scratching or dulling your finishes.",
        iconName: 'ShieldCheck'
      }
    ],
    suitability: {
      title: "Is Post-Construction Cleaning right for you?",
      text: "This service is designed for properties where major renovation work has just been completed. Please note: All contractors must be fully finished with their work before we arrive.",
      points: [
        "Your builders have vacated, but the home is covered in dust.",
        "You see a \"hazy\" film on your floors or tiles.",
        "New cabinets and drawers are full of sawdust or debris.",
        "You need the space finalized for furniture delivery or photography."
      ],
      footer: "Still unsure if we cover a specific area? Go through the full checklist below to see exactly what we touch!"
    },
    iconName: 'Hammer',
    benefits: ["Fine Dust Removal", "Inside Cabinets & Drawers", "Interior Windows & Sills"],
    checklist: {
      "Bedrooms": [
        "Ceiling fans dusted",
        "Interior Windows cleaned and sills dusted",
        "Mirrors cleaned",
        "Doors, door frames and door handles cleaned/disinfected",
        "Baseboards dusted",
        "Cobwebs removed",
        "Walls spot cleaned",
        "Blinds dusted"
      ],
      "Bathrooms": [
        "Mirrors cleaned",
        "Sinks cleaned",
        "Cupboards/drawers cleaned inside and out",
        "Baseboards dusted",
        "Toilet cleaned inside and out",
        "Doors, door frames and door handles cleaned/disinfected",
        "Shower and bathtub cleaned",
        "Towel rack dusted",
        "Interior Windows cleaned and sills dusted",
        "Cobwebs removed",
        "Garbage disposed",
        "Walls spot cleaned"
      ],
      "Kitchen": [
        "Fridge, oven, dishwasher exterior cleaned/polished",
        "Fridge, oven interior cleaned",
        "Backsplash cleaned",
        "Cooktop cleaned and polished",
        "Doors, door frames and door handles cleaned/disinfected",
        "Countertops cleaned and disinfected",
        "Microwave cleaned inside and out",
        "Sink cleaned and polished",
        "Interior Windows cleaned and sills dusted",
        "Blinds dusted",
        "Light fixtures dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Cupboards/drawers cleaned inside and out"
      ],
      "Dining Room": [
        "Light fixtures dusted",
        "Windows cleaned and sills dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Dining table cleaned",
        "Baseboards dusted",
        "Blinds dusted"
      ],
      "Living Areas": [
        "Light fixtures dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Blinds dusted",
        "Ceiling fans dusted",
        "Window sills dusted"
      ],
      "Office/Study": [
        "Doors, door frames and door handles cleaned/disinfected",
        "Ceiling fans dusted",
        "Blinds dusted"
      ],
      "Laundry Room": [
        "Appliance exteriors cleaned",
        "Bench cleaned",
        "Cupboards/drawers cleaned inside and out",
        "Walls spot cleaned",
        "Doors, door frames and door handles cleaned/disinfected"
      ],
      "Other": [
        "Soap scum removal in showers",
        "All floors vacuumed/mopped",
        "Cobwebs removed",
        "Details to make home look as close to new as possible"
      ]
    }
  },
  {
    id: 'vacation-rental',
    title: "Vacation Rental Cleaning",
    slug: "vacation-rental-cleaning-airbnb",
    shortDescription: "Reliable turnovers for busy hosts: fresh linens, clean bathrooms and a guest-ready reset between stays.",
    heroIntro: "Vacation rental cleaning in Miami and Broward County: reliable turnovers for busy hosts, with fresh linens, clean bathrooms and a guest-ready reset between stays.",
    fullDescription: `In the competitive Miami short-term rental market, cleanliness is the single biggest factor in your guest ratings. Our Vacation Rental service is not just a cleaning—it's a "hospitality turnover." We act as your eyes and ears on the ground, staging your property for maximum visual impact and ensuring that every guest feels they're the first person to stay there. We help hosts maintain their reputation with consistent, reliable quality on every turnover.

## Built for Airbnb, VRBO, and Short-Term Rental Hosts

We understand the unique pressures of vacation rental management. Check-out at 11 AM, check-in at 3 PM—and everything needs to be perfect. Our turnover service is designed around these tight windows, combining efficiency with thoroughness to get your property guest-ready on schedule.

We've cleaned hundreds of vacation rentals across Miami Beach, Brickell, Wynwood, and throughout South Florida. We know what guests expect in this market and what triggers negative reviews. Cleanliness complaints are the number one reason for rating downgrades—and the easiest to prevent with the right cleaning partner.

## Complete Transparency in Our Service

You'll always know exactly what we do during each turnover. Our detailed checklist (detailed below) covers every room and every task, from stripping beds to restocking toiletries. You can review this list before your first booking to ensure it matches your property's specific needs.

After each cleaning, we send you a completion notification so you know the property is ready. If you use a property management platform that integrates with scheduling tools, we can coordinate timing to minimize gaps between guest stays.

We're upfront about what's included and what falls outside standard turnover scope. Deep cleaning tasks (oven interiors, refrigerator deep-clean, etc.) are available when needed but aren't part of every turnover. We'll recommend them when we notice buildup that regular turnovers won't address.

## Communication You Can Rely On

The worst thing a host can experience is radio silence from their cleaning team. A guest is arriving in hours, and you don't know if the property is ready. We eliminate that anxiety.

You'll receive confirmation when our team arrives and notification when we're finished. If we encounter any issues—damage from a previous guest, items that need restocking, maintenance problems we notice—we alert you immediately with photos. This gives you time to address issues before the next guest arrives.

Scheduling changes happen. Guests extend stays, cancel last-minute, or arrive early. We're flexible and work with you to adjust as needed. Just give us as much notice as possible, and we'll do our best to accommodate.

## Damage Reporting and Property Protection

We function as your property's first line of defense. During every turnover, our team conducts a visual inspection. We document any damage, stains, or missing items we discover—information you need to file claims with guests or platforms.

This isn't just about protecting you financially. It's about maintaining your property's condition over time. Catching issues early (a drip under the bathroom sink, a cracked tile, a malfunctioning lock) prevents small problems from becoming expensive repairs.

We photograph the property during our inspections, giving you a record of its condition after each guest. This documentation has proven invaluable for hosts handling damage disputes. Metla is licensed, bonded and insured while our team is in your rental.

## Hotel-Style Presentation

First impressions matter. When your guests walk in, they should feel like they've entered a professionally managed hotel—not someone's spare bedroom. Our staging protocols ensure consistent, welcoming presentation.

Towels are folded in uniform style. Beds are made with crisp, tight corners. Decorative elements are arranged attractively. The space looks intentional and cared for.

These details might seem small, but they're what separate good reviews from great ones. They tell guests that the host cares about their experience.

## Building a Partnership

Managing vacation rentals is demanding work. You deserve a cleaning partner who reduces your stress rather than adding to it. We show up when scheduled, we do exceptional work, and we communicate proactively.

Many of our clients have been with us since they started hosting. They trust us with their properties, their reviews, and their rental income. We take that responsibility seriously.

Whether you manage one unit or a portfolio of properties, we bring the same level of care and professionalism to every turnover. Your guests' five-star reviews—and your peace of mind—are our ultimate goal.`,
    focusPoints: [
      {
        title: "Rapid Turnover",
        description: "Efficient, focused workflows designed to get your unit perfectly prepped and ready within standard check-out/check-in windows.",
        iconName: 'Clock'
      },
      {
        title: "Hotel-Style Staging",
        description: "We arrange linens, fold towels, and organize amenities to create a professional, welcoming first impression for guests.",
        iconName: 'Bed'
      },
      {
        title: "Damage Reporting",
        description: "If we spot damage, stains, or missing items from a previous guest, we notify you immediately so you can manage claims.",
        iconName: 'Camera'
      },
      {
        title: "Sanitization Focus",
        description: "Priority disinfection of high-touch points: switches, handles, remotes and faucets.",
        iconName: 'Sparkles'
      }
    ],
    suitability: {
      title: "Is the Vacation Rental service right for you?",
      text: "This service is specifically tailored for Airbnb, VRBO, and short-term rental hosts. It focuses on presentation and sanitization between guest stays.",
      points: [
        "You manage a short-term rental and need reliable turnovers.",
        "You need a cleaning partner who understands \"check-in ready\" presentation.",
        "You require notification of any issues or damages left by previous guests.",
        "You are looking to maintain or achieve 5-star cleanliness ratings."
      ],
      footer: "Need to know if we handle laundry or specific restocking? Check the full checklist below for our turnover specifications."
    },
    iconName: 'Key',
    benefits: ["Linen Turnover & Staging", "Visual Verification Photos", "Damage Reporting"],
    checklist: {
      "Bedrooms": [
        "Linen Turnover: Strip beds; wash and change all linens",
        "Staging: Make beds with 'hospital corners' and arrange pillows neatly",
        "Guest Check: Check drawers and under beds for left-behind items",
        "Furniture: Dust all surfaces, including headboards and bedside tables",
        "Mirrors: Clean and polish streak-free",
        "Floors: Vacuum carpets (including under the bed) and mop hard floors",
        "Sanitize: Wipe down light switches and door handles"
      ],
      "Bathrooms": [
        "Restocking: Refill hand soap, shampoo/conditioner, ensure extra toilet paper",
        "Towels: Replace used towels with fresh, professionally folded sets",
        "Deep Clean: Scrub toilet (inside/out/base), shower walls, bathtub, and sink",
        "Detailing: Polish faucets and mirrors; ensure no hair in drains",
        "Floors: Vacuum and mop, paying attention to corners/behind toilet",
        "Trash: Empty bin and replace liner"
      ],
      "Kitchen": [
        "Fridge: Empty all food; wipe down interior shelves and exterior",
        "Appliances: Clean microwave (in/out), wipe stovetop, check oven interior",
        "Dishes: Empty dishwasher; check cupboards for clean/chip-free dishes",
        "Restocking: Refill coffee/tea, replace paper towels, fresh sponge/trash bag",
        "Sanitize: Disinfect countertops, sink, and cabinet handles",
        "Floors: Vacuum and mop; wipe down baseboards"
      ],
      "Living Areas": [
        "Staging: Fluff sofa cushions, arrange throw blankets, straighten decor",
        "Sanitize High-Touch: Disinfect TV remotes, WiFi router, and light switches",
        "Furniture: Dust coffee tables, TV stands, and shelves",
        "Floors: Vacuum area rugs and mop floors (sofa and upholstery vacuuming on request)",
        "Patio/Entry: Sweep entrance and wipe down outdoor furniture"
      ],
      "Dining Room": [
        "Furniture: Dust dining table and chairs; wipe down placemats",
        "Staging: Arrange chairs neatly and ensure centerpiece is centered",
        "Floors: Vacuum and mop thoroughly"
      ],
      "Laundry / Utility Room": [
        "Appliances: Wipe down washer/dryer exterior; clean dryer lint trap",
        "Restocking: Ensure laundry detergent and dryer sheets are stocked",
        "Floors: Vacuum and mop"
      ],
      "General / Inspections": [
        "Damage Check: Walk through and report broken items/stains immediately",
        "Safety Check: Test smoke detectors and check smart lock/keypad",
        "Thermostat: Reset to standard temperature (e.g., 72°F)",
        "Lights: Check all bulbs; replace if dimmed or burnt out",
        "Secure: Ensure all windows and doors are locked before leaving"
      ]
    }
  },
  {
    id: 'move-in-out',
    title: "Move-In / Move-Out Cleaning",
    slug: "move-in-out-cleaning",
    shortDescription: "A complete reset for empty homes, designed to meet strict property-management standards and give you a fresh start in your new residence.",
    heroIntro: "Move-in and move-out cleaning in Miami and Broward County: a complete reset for empty homes, designed to meet strict property-management standards and give you a fresh start in your new residence.",
    fullDescription: `Our Move-In / Move-Out service is our most exhaustive cleaning package, engineered exclusively for empty properties. Whether you're handing the keys back to a landlord, preparing a newly purchased home for your family, or turning over a rental unit between tenants, this service leaves zero trace of the previous occupants. Unlike furnished home cleanings, this service reaches the areas usually blocked by furniture—we focus on "interior" detailing to ensure the property is truly turnkey ready.

## What Makes Move-In/Move-Out Cleaning Different

Empty homes reveal what furnished homes hide. When furniture moves out, you see dust bunnies behind sofas, scuff marks on baseboards, grime inside cabinets, and residue in appliances. Our Move-In/Move-Out service addresses all of this—the complete interior of your home, from ceiling to floor, inside and out.

This isn't a quick surface clean. We clean inside every cabinet, every drawer, every closet. We detail appliance interiors—the oven, refrigerator, microwave, and dishwasher. We scrub bathrooms to remove hard water deposits and soap scum buildup. We eliminate the traces that time and daily living leave behind.

## Complete Transparency From Start to Finish

We know this cleaning often ties into important deadlines—lease end dates, closing timelines, or new tenant move-ins. That's why we're crystal clear about our process and timing from the beginning.

Before your cleaning, we'll discuss the property's size, condition, and any specific concerns. We'll give you an honest assessment of how long the job will take and what results you can expect. If the property needs more extensive work than a standard move-in/out clean, we'll tell you upfront rather than surprising you later.

Our detailed checklist (below) shows exactly what we include. You'll know what we clean, how we clean it, and what areas receive the most attention. There are no hidden tasks—what we promise is what we deliver.

## Meeting Property Management Standards

If you're a renter fulfilling lease requirements, you need a cleaning that satisfies your landlord or property manager. Our service is designed to meet professional real estate standards for turnover cleanliness.

We understand what property managers look for during walkthroughs: clean appliance interiors, spotless bathroom fixtures, dust-free blinds, and floors free of marks and residue. We address each of these systematically, helping you leave your rental in condition that meets—or exceeds—lease requirements.

For landlords and property managers, we deliver units that are ready for listing photos and tenant showings. A professionally cleaned unit rents faster and attracts quality tenants who expect a high standard of maintenance.

## Customer Service Throughout the Process

Moving is one of life's most stressful experiences. The last thing you need is uncertainty about whether your cleaning will be done on time and done right.

When you book with us, you'll receive confirmation of your appointment and clear communication about arrival time. Our team shows up prepared with all necessary supplies and equipment—you don't need to provide anything.

During the cleaning, we're focused but available. If you need to ask a question or point out a specific concern, we're happy to address it. If you're not on-site, we'll secure the property and let you know when we're finished. Metla is licensed, bonded and insured, whether or not you're there.

After completion, we recommend being present for a final walkthrough if possible. We want you to see the results before we leave and address any concerns on the spot. Your satisfaction with our work is our priority.

## Scheduling Flexibility When You Need It

We understand that moving timelines shift. Closings get delayed, lease end dates change, furniture delivery gets rescheduled. We work with you to accommodate these changes whenever possible.

Need an evening or weekend appointment? We offer flexible scheduling to fit your timeline. Need to adjust your booking at the last minute? Contact us, and we'll do our best to find a solution.

## The Metla Standard

Every Move-In/Move-Out cleaning comes with our satisfaction commitment. If something doesn't meet your expectations, let us know within 24 hours and we'll address it. We're not satisfied until you are.

Your new beginning—or your successful property turnover—starts with a truly clean space. Let us help you achieve it.`,
    focusPoints: [
      {
        title: "Cabinetry Interiors",
        description: "We vacuum and hand-wipe the interior and exterior of all kitchen and bathroom cabinets, drawers, and shelving.",
        iconName: 'Layers'
      },
      {
        title: "Appliance Detailing",
        description: "Deep cleaning of the interiors of the refrigerator, oven, and microwave to remove food residue and odors.",
        iconName: 'Sparkles'
      },
      {
        title: "Full Sanitization",
        description: "Disinfection of surfaces, switches, and handles before the new resident moves in.",
        iconName: 'ShieldCheck'
      },
      {
        title: "Inspection Ready",
        description: "We adhere to professional real estate checklists to ensure the home meets the rigorous cleanliness standards required for turnover.",
        iconName: 'ClipboardCheck'
      }
    ],
    suitability: {
      title: "Is the Move-In / Move-Out Clean right for you?",
      text: "This service is strictly for homes that are completely empty (no furniture). It is the professional standard for lease turnovers and real estate closings.",
      points: [
        "The home is empty of all furniture and personal items.",
        "You need a \"clean slate\" feeling before moving your family in.",
        "You are a tenant looking to fulfill your lease's professional cleaning requirements.",
        "You are a landlord or realtor preparing a unit for listing photos."
      ],
      footer: "Still unsure if we cover a specific area? Go through the full checklist below to see exactly what we touch!"
    },
    iconName: 'Move',
    benefits: ["Inside Fridge & Oven", "Inside Cabinets & Drawers", "Interior Windows & Sills"],
    checklist: {
      "Bedrooms": [
        "Ceiling fans dusted",
        "Interior Windows cleaned and sills dusted",
        "Mirrors cleaned",
        "Doors, door frames and door handles cleaned/disinfected",
        "Baseboards dusted",
        "Cobwebs removed",
        "Walls spot cleaned",
        "Blinds dusted"
      ],
      "Bathrooms": [
        "Mirrors cleaned",
        "Sinks cleaned",
        "Cupboards/drawers cleaned inside and out",
        "Baseboards dusted",
        "Toilet cleaned inside and out",
        "Doors, door frames and door handles cleaned/disinfected",
        "Shower and bathtub cleaned",
        "Towel rack dusted",
        "Interior Windows cleaned and sills dusted",
        "Cobwebs removed",
        "Garbage disposed",
        "Walls spot cleaned"
      ],
      "Kitchen": [
        "Fridge, oven, dishwasher exterior cleaned/polished",
        "Fridge, oven interior cleaned",
        "Backsplash cleaned",
        "Cooktop cleaned and polished",
        "Doors, door frames and door handles cleaned/disinfected",
        "Countertops cleaned and disinfected",
        "Microwave cleaned inside and out",
        "Sink cleaned and polished",
        "Interior Windows cleaned and sills dusted",
        "Blinds dusted",
        "Light fixtures dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Cupboards/drawers cleaned inside and out"
      ],
      "Dining Room": [
        "Light fixtures dusted",
        "Windows cleaned and sills dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Dining table cleaned",
        "Baseboards dusted",
        "Blinds dusted"
      ],
      "Living Areas": [
        "Light fixtures dusted",
        "Walls spot cleaned",
        "Baseboards dusted",
        "Doors, door frames and door handles cleaned/disinfected",
        "Blinds dusted",
        "Ceiling fans dusted",
        "Window sills dusted"
      ],
      "Office/Study": [
        "Doors, door frames and door handles cleaned/disinfected",
        "Ceiling fans dusted",
        "Blinds dusted"
      ],
      "Laundry Room": [
        "Appliance exteriors cleaned",
        "Bench cleaned",
        "Cupboards/drawers cleaned inside and out",
        "Walls spot cleaned",
        "Doors, door frames and door handles cleaned/disinfected"
      ],
      "Other": [
        "Soap scum removal in showers",
        "All floors vacuumed/mopped",
        "Cobwebs removed",
        "Details to make home look as close to new as possible"
      ]
    }
  }
];

/** The nine Miami focus areas, in the order of LOCATIONS-PLAN.md (11/23/2026); /locations shows them first. */
export const FOCUS_AREA_SLUGS = ["pembroke-pines", "miramar", "cooper-city", "davie", "plantation", "sunrise", "weston", "miami-lakes", "doral"] as const;

export const LOCATIONS: Location[] = [
  {
    name: "Miami",
    slug: "miami",
    type: "Urban Core",
    description: "Recurring, deep and move-out cleaning across the greater Miami metropolitan area.",
    tagline: "Premium house cleaning for Miami's diverse neighborhoods—from downtown high-rises to suburban family homes.",
    detailedContent: `Experience the pinnacle of urban living with Metla House Cleaning, the premier choice for residential cleaning throughout Greater Miami. Born from our roots as frustrated property managers who demanded perfection, we bring a hospitality-grade attention to detail that generic maid services simply cannot match.

Miami isn't one neighborhood—it's a mix of distinct communities, each with unique housing styles and cleaning challenges. From the sleek high-rises of Downtown and Edgewater to the family homes of Kendall and Pinecrest, from the artistic lofts of Wynwood to the waterfront estates of Key Biscayne, we've cleaned them all. We understand that a 1950s Coral Gables estate needs different care than a brand-new Brickell condo.

Our Miami-based team knows this city intimately. We understand the humidity that causes buildup in closets and bathrooms. We know how construction dust from Miami's constant growth infiltrates even well-sealed homes. We're familiar with the salt air that drifts blocks inland. And we appreciate that Miami residents—whether busy professionals, active retirees, or growing families—expect their homes to be clean, healthy, and ready for whatever the Magic City throws at them.

Whether you need recurring maintenance to keep pace with Miami's rapid lifestyle, a deep clean to reset your home, or specialized service for a vacation rental, Metla delivers consistent five-star results. We're the trusted choice for Miami homeowners who refuse to settle for "good enough."`,
    keywords: ["House cleaning Miami", "Maid service Miami", "Cleaning services Miami FL", "Miami house cleaners"],
    popularServiceIds: ["move-in-out", "standard", "post-construction"],
    housingTypes: [
      "High-Rise Condos",
      "Single-Family Homes",
      "Townhouses",
      "Waterfront Estates",
      "Historic Homes",
      "New Construction"
    ],
    landmarks: [
      "Downtown Miami",
      "Miami Design District",
      "Wynwood Arts District",
      "Perez Art Museum Miami",
      "Adrienne Arsht Center",
      "American Airlines Arena",
      "Bayside Marketplace"
    ],
    neighborhoods: [
      "Downtown",
      "Edgewater",
      "Midtown",
      "Wynwood",
      "Upper East Side",
      "Little Havana",
      "Kendall",
      "Pinecrest",
      "Key Biscayne"
    ],
    zipCodes: ["33125", "33126", "33127", "33128", "33132", "33136", "33137"],
    cleaningChallenges: [
      {
        title: "Tropical Humidity",
        description: "Miami's year-round humidity creates ideal conditions for dust and buildup. We pay special attention to moisture-prone areas like bathrooms, closets, and window seals."
      },
      {
        title: "Urban Construction Dust",
        description: "Miami's skyline is constantly changing, and construction dust travels far. Our thorough cleaning methods capture fine particles that settle on surfaces throughout your home."
      },
      {
        title: "Salt Air Intrusion",
        description: "Even miles from the beach, salt air affects Miami homes. We clean and protect surfaces from salt residue that corrodes and dulls finishes."
      },
      {
        title: "Diverse Housing Stock",
        description: "From 1920s bungalows to 2024 condos, Miami's housing requires varied expertise. We tailor our approach to each property type."
      }
    ],
    propertyManagerContent: "Managing properties across Miami? We provide reliable service for Airbnb turnovers, tenant move-outs, and real estate showings throughout the city. Quick response times, consistent quality, and the flexibility to handle same-day requests when you need them."
  },
  {
    name: "Brickell",
    slug: "brickell",
    type: "Urban Core",
    description: "Serving the Manhattan of the South with high-efficiency condo cleaning.",
    tagline: "Detailed condo cleaning for Brickell high-rises and the busy professionals who live in them.",
    detailedContent: `Metla House Cleaning knows luxury condo cleaning in Brickell. Living in Miami's Financial District comes with plenty of energy—world-class dining at Brickell City Centre, morning runs along The Underline, and stunning bay views from your 40th-floor balcony. But keeping a condo spotless amid the bustle takes more than a standard cleaning service.

As former property managers who serviced luxury vacation rentals in this very neighborhood, we understand what it takes to keep a Brickell residence at five-star standards. We know the concierge at your building. We understand the freight elevator schedules. We're familiar with the specific requirements of major condo associations from Icon Brickell to Brickell Heights.

Our specialized high-rise cleaning addresses the unique challenges of vertical living. Floor-to-ceiling windows require streak-free techniques that account for sun exposure and salt air drift from the bay. Urban dust from nearby construction settles faster in Brickell than anywhere else in Miami—requiring detailed surface cleaning. And with most Brickell residents working demanding professional schedules, we offer flexible timing that fits your lifestyle.

Whether you're a finance professional at one of the Brickell Avenue towers, a remote worker enjoying your home office with a view, or an investor maintaining a rental property, Metla delivers the reliability, discretion, and quality that Brickell demands. We don't just clean condos—we maintain the lifestyle you've worked hard to achieve.`,
    keywords: ["Maid service Brickell", "Condo cleaning Brickell", "House cleaning Brickell Miami"],
    popularServiceIds: ["vacation-rental", "standard", "move-in-out"],
    housingTypes: [
      "Luxury High-Rise Condos",
      "Brickell Key Waterfront Units",
      "Brickell City Centre Residences",
      "Class-A Office Building Apartments",
      "New Construction Condos"
    ],
    landmarks: [
      "Brickell City Centre",
      "Mary Brickell Village",
      "The Underline",
      "Brickell Key",
      "Icon Brickell",
      "Four Seasons Hotel",
      "SLS Brickell",
      "Brickell Financial District"
    ],
    neighborhoods: [
      "Brickell Key",
      "Brickell Avenue",
      "West Brickell",
      "The Roads",
      "Brickell Hammock"
    ],
    zipCodes: ["33129", "33130", "33131"],
    cleaningChallenges: [
      {
        title: "Floor-to-Ceiling Window Care",
        description: "High-rise living means stunning views—but also challenging window maintenance. We use professional-grade glass cleaning techniques that handle sun exposure, salt drift, and hard water spots without streaking."
      },
      {
        title: "Urban Construction Dust",
        description: "Brickell's constant development means fine construction dust infiltrates even sealed condos. Our thorough cleaning techniques capture particles that standard cleaning methods miss."
      },
      {
        title: "High-Rise Logistics",
        description: "We coordinate with building management on freight elevator schedules, loading dock access, and time-restricted cleaning hours common in luxury buildings."
      },
      {
        title: "Humidity Control Indoors",
        description: "AC systems work overtime in Brickell. We pay attention to humidity-prone areas like bathroom fans, closets, and window seals that moisture affects most."
      }
    ],
    propertyManagerContent: "Managing Airbnbs or rental units in Brickell? We've turned over hundreds of vacation rentals in this neighborhood. We know Icon's security protocols, Echo's check-in procedures, and what guests expect from a Brickell stay. Quick turnovers, consistent 5-star cleanliness, and reliable scheduling—even during Art Basel and F1 weekend rushes."
  },
  {
    name: "Coconut Grove",
    slug: "coconut-grove",
    type: "Urban Core",
    description: "Organic and detailed cleaning for the Grove's unique properties.",
    tagline: "House cleaning in Coconut Grove, where historic charm meets tropical luxury.",
    detailedContent: `Discover a higher standard of cleanliness in Coconut Grove with Metla House Cleaning, where we treat your historic estate or modern bungalow with the reverence it deserves. The Grove isn't just a neighborhood—it's a lifestyle. Nestled among ancient banyan trees, steps from Vizcaya Museum & Gardens and the vibrant energy of CocoWalk, this is Miami's most unique community.

Grove homes present challenges you won't find anywhere else in Miami. Those magnificent banyans drop leaves, aerial roots, and debris year-round. The lush tropical landscaping that makes the Grove beautiful also tracks organic matter into your home. And the proximity to Biscayne Bay means humidity levels that can cause buildup in even well-maintained homes.

We founded Metla because we saw too many historic Grove properties treated like tract homes by generic cleaning services. Your 1920s Mediterranean revival with original Cuban tile floors needs different care than a new-build condo. Your waterfront estate near Dinner Key Marina requires attention to salt air exposure. Your mid-century modern with walls of glass demands streak-free technique.

Whether you're in a bayfront mansion in South Grove, a family home near Ransom Everglades, or one of the new luxury residences at Park Grove, we deliver the detailed, eco-conscious cleaning that Grove residents expect. We use green products that are safe for the families, pets, and wildlife that make this neighborhood special—and gentle enough for your home's unique character.`,
    keywords: ["Green cleaning Coconut Grove", "House cleaning Coconut Grove", "Maid service Coconut Grove", "Eco-friendly cleaning Miami"],
    popularServiceIds: ["deep", "standard", "post-construction"],
    housingTypes: [
      "Historic Estates",
      "Waterfront Mansions",
      "Mediterranean Revival Homes",
      "Modern Bungalows",
      "Mid-Century Modern Homes",
      "Luxury Condo Towers"
    ],
    landmarks: [
      "Vizcaya Museum & Gardens",
      "CocoWalk",
      "Dinner Key Marina",
      "The Barnacle Historic State Park",
      "Peacock Park",
      "Park Grove",
      "Ransom Everglades School"
    ],
    neighborhoods: [
      "South Grove",
      "North Grove",
      "Center Grove",
      "Bay Heights",
      "Tigertail"
    ],
    zipCodes: ["33133", "33129"],
    cleaningChallenges: [
      {
        title: "Banyan Tree & Tropical Debris",
        description: "The Grove's famous banyans and lush landscaping drop leaves, roots, and organic matter constantly. We address debris tracked into homes and organic staining on outdoor surfaces."
      },
      {
        title: "Historic Home Preservation",
        description: "Cuban tile, coral stone, and original hardwoods require specialized care. We use appropriate products and techniques for historic materials."
      },
      {
        title: "Bayfront Humidity & Salt",
        description: "Proximity to Biscayne Bay means higher humidity and salt exposure. We pay attention to moisture-prone areas and protect surfaces from salt damage."
      },
      {
        title: "Eco-Friendly Requirements",
        description: "Grove residents care about environmental impact. Eco-friendly, biodegradable supplies are available on request when you book."
      }
    ],
    propertyManagerContent: "Managing luxury rentals in the Grove? From bayfront estates to Park Grove condos, we handle turnover cleaning with the attention to detail that discerning guests expect. We understand the Grove's character and ensure your property reflects its unique charm."
  },
  {
    name: "Miami Beach",
    slug: "miami-beach",
    type: "Gold Coast",
    description: "Specialized vacation rental turnovers for Art Deco district and luxury condos.",
    tagline: "House cleaning in Miami Beach, from South Beach to North Beach, for vacation rentals and residences.",
    detailedContent: `Metla House Cleaning brings unmatched expertise to Miami Beach, combining our background in luxury vacation rental management with the specific needs of this iconic coastal community. Living in Miami Beach means embracing the beach lifestyle—morning swims at Lummus Park, sunset cocktails on Ocean Drive, and evenings strolling the Art Deco Historic District. It also means battling constant sand, salt air, and humidity that challenge even the most diligent homeowner.

We founded Metla after years of frustration with "good enough" cleaning services that didn't understand the unique demands of Miami Beach properties. Sand tracks in from the beach no matter how careful you are. Salt air corrodes fixtures and leaves residue on windows. Humidity creates conditions in closets and bathrooms that need extra attention. And vacation rental guests expect hotel-level cleanliness—every single time.

Our team has serviced over 70 vacation rentals in Miami Beach alone, giving us intimate knowledge of what it takes to maintain five-star ratings. We know the security procedures at Faena, the check-in requirements at 1 Hotel, and the tight turnaround windows that South Beach rentals demand during Art Basel, Miami Swim Week, and peak season.

For full-time residents, we provide the same hospitality-grade standards to your private home. Whether you live in a historic Art Deco apartment near Lincoln Road, a modern condo overlooking South Pointe Park, or a family home in North Beach, Metla delivers consistent, reliable cleaning that lets you enjoy everything Miami Beach has to offer—without coming home to sandy floors and salt-streaked windows.`,
    keywords: ["Airbnb cleaning Miami Beach", "Vacation rental cleaning South Beach", "House cleaning Miami Beach", "Maid service South Beach"],
    popularServiceIds: ["vacation-rental", "deep", "move-in-out"],
    housingTypes: [
      "Art Deco Apartments",
      "Oceanfront Condos",
      "Luxury High-Rises",
      "Vacation Rental Properties",
      "Historic Boutique Buildings",
      "Beachfront Penthouses"
    ],
    landmarks: [
      "Lincoln Road Mall",
      "Ocean Drive",
      "Lummus Park Beach",
      "South Pointe Park",
      "Collins Avenue",
      "Art Deco Historic District",
      "Faena Hotel",
      "Fontainebleau Miami Beach",
      "Miami Beach Convention Center"
    ],
    neighborhoods: [
      "South Beach (SoBe)",
      "Mid-Beach",
      "North Beach",
      "Collins Park",
      "Sunset Harbour",
      "South of Fifth (SoFi)",
      "Oceanfront"
    ],
    zipCodes: ["33139", "33140", "33141"],
    cleaningChallenges: [
      {
        title: "Constant Sand Infiltration",
        description: "Living steps from the beach means sand in every crevice. We use specialized techniques to remove sand from floors, furniture, and textiles without damaging surfaces."
      },
      {
        title: "Salt Air Corrosion",
        description: "Ocean salt deposits on windows, fixtures, and outdoor furniture. We use protective cleaning products that remove salt residue and help prevent future buildup."
      },
      {
        title: "Tropical Humidity",
        description: "Miami Beach's humidity requires attention to moisture-prone areas like closets, bathrooms, and AC vents. We focus on keeping these spaces clean and fresh."
      },
      {
        title: "Guest-Ready Turnovers",
        description: "Vacation rentals need hotel-level deep cleaning between every guest. We specialize in fast, thorough turnovers that maintain your 5-star rating."
      }
    ],
    propertyManagerContent: "Running Airbnbs on South Beach? We know this market inside and out. Quick same-day turnovers during peak season, flexible scheduling around guest check-ins, and the attention to detail that earns Superhost status. From studio apartments on Collins to penthouses on South of Fifth, we've cleaned them all."
  },
  {
    name: "Bal Harbour",
    slug: "bal-harbour",
    type: "Gold Coast",
    description: "White-glove service for exclusive Bal Harbour residences.",
    tagline: "Ultra-luxury cleaning for Miami's most exclusive enclave—where discretion meets perfection.",
    detailedContent: `For the discerning residents of Bal Harbour, Metla House Cleaning offers a white-glove service that mirrors the exclusivity of the Bal Harbour Shops. This isn't just another Gold Coast neighborhood—it's one of the most affluent communities in America, and your residence deserves cleaning service that matches.

We understand that maintaining a home in buildings like the St. Regis, Oceana Bal Harbour, or the Ritz-Carlton Residences requires more than cleaning—it requires careful stewardship of investment-grade finishes and fine materials. Italian marble floors, custom millwork, designer fixtures—these elements demand expertise that typical cleaning services simply don't possess.

Our vetted, professional team provides discreet, reliable, and meticulous housekeeping. We're familiar with the building protocols, security requirements, and scheduling expectations of Bal Harbour's most prestigious addresses. We combat the salt spray from Haulover Inlet while protecting your investment in designer surfaces and luxury appliances.

Whether you're a full-time resident, a seasonal snowbird who needs your residence fresh upon arrival, or an investor maintaining a rental property, Metla brings the discreet, detailed service that Bal Harbour residents expect, with privacy and professionalism on every visit.`,
    keywords: ["Luxury maid service Bal Harbour", "House cleaning Bal Harbour", "Condo cleaning Bal Harbour"],
    popularServiceIds: ["deep", "standard", "move-in-out"],
    housingTypes: [
      "Ultra-Luxury Oceanfront Condos",
      "Five-Star Residences",
      "Penthouse Units",
      "Seasonal Residences",
      "Investment Properties"
    ],
    landmarks: [
      "Bal Harbour Shops",
      "St. Regis Bal Harbour",
      "Oceana Bal Harbour",
      "Ritz-Carlton Bal Harbour",
      "Haulover Beach Park",
      "Bal Harbour Beach"
    ],
    neighborhoods: [
      "Bal Harbour Village",
      "Oceanfront Collins Avenue"
    ],
    zipCodes: ["33154"],
    cleaningChallenges: [
      {
        title: "Luxury Finish Protection",
        description: "Italian marble, custom cabinetry, and designer fixtures require specialized products and techniques. We know what's safe for your investment."
      },
      {
        title: "Salt Air Exposure",
        description: "Oceanfront living means constant salt exposure. We protect and clean surfaces to prevent corrosion and maintain luster."
      },
      {
        title: "Building Security Protocols",
        description: "We're familiar with the security and access requirements of Bal Harbour's prestigious buildings. Licensed, bonded and insured."
      },
      {
        title: "Seasonal Residence Preparation",
        description: "Many Bal Harbour residents are seasonal. We provide pre-arrival deep cleans and maintenance so your home is fresh and ready when you arrive."
      }
    ],
    propertyManagerContent: "Managing luxury rentals in Bal Harbour? We handle the white-glove service that high-net-worth guests expect. Discreet, professional, and thorough—we maintain your property's five-star standards between guests."
  },
  {
    name: "Sunny Isles Beach",
    slug: "sunny-isles",
    type: "Gold Coast",
    description: "Detail-oriented cleaning for Florida's Riviera.",
    tagline: "Elite cleaning for Florida's Riviera—where architectural marvels meet oceanfront luxury.",
    detailedContent: `Metla House Cleaning provides elite residential cleaning services in Sunny Isles Beach, catering to the sophisticated needs of "Florida's Riviera." This stretch of Collins Avenue has become home to some of the world's most iconic residential towers—the Porsche Design Tower, Acqualina, Turnberry Ocean Club, and Jade Signature—each demanding a level of service as exceptional as the architecture itself.

Living in Sunny Isles means enjoying breathtaking ocean views from floor-to-ceiling windows, resort-style amenities, and some of Miami's finest beaches. It also means battling salt air that affects every surface, humidity that challenges even the best AC systems, and the expectations of an international community accustomed to five-star service.

Our team specializes in maintaining high-end condos along this prestigious corridor. We understand the building access protocols, the expectations of sophisticated residents, and the care required for luxury finishes. From weekly maintenance to seasonal deep cleans for snowbirds, we deliver consistent excellence.

Whether you're a full-time resident enjoying the Sunny Isles lifestyle, a seasonal visitor who needs your unit fresh upon arrival, or an investor maintaining a rental property, Metla is the partner you can trust. We look after your oceanfront home so it is fresh and welcoming whenever you walk in.`,
    keywords: ["Condo cleaning Sunny Isles", "Maid service Sunny Isles", "Luxury cleaning Sunny Isles Beach"],
    popularServiceIds: ["deep", "vacation-rental", "standard"],
    housingTypes: [
      "Ultra-Luxury Oceanfront Towers",
      "Resort Residences",
      "Penthouse Units",
      "Seasonal Condos",
      "Investment Properties"
    ],
    landmarks: [
      "Porsche Design Tower",
      "Acqualina Resort & Residences",
      "Turnberry Ocean Club",
      "Jade Signature",
      "Newport Fishing Pier",
      "Sunny Isles Beach Park"
    ],
    neighborhoods: [
      "Collins Avenue Corridor",
      "Golden Shores",
      "Oceanfront"
    ],
    zipCodes: ["33160"],
    cleaningChallenges: [
      {
        title: "Iconic Tower Protocols",
        description: "Buildings like Porsche Design and Acqualina have specific access and service requirements. We're familiar with security protocols and scheduling expectations."
      },
      {
        title: "Salt & Humidity Control",
        description: "Direct oceanfront exposure means aggressive salt air and humidity. We protect luxury finishes and pay attention to moisture-prone areas."
      },
      {
        title: "Floor-to-Ceiling Glass",
        description: "These towers feature walls of glass requiring specialized streak-free cleaning at heights. We deliver crystal-clear views every time."
      },
      {
        title: "Seasonal Residence Care",
        description: "Many Sunny Isles residents split time between homes. We provide pre-arrival deep cleans and regular maintenance on vacant units."
      }
    ],
    propertyManagerContent: "Managing vacation rentals in Sunny Isles towers? We understand the expectations of international guests and deliver hotel-level cleanliness. Fast turnovers, reliable scheduling, and the premium service your high-end listings require."
  },
  {
    name: "Aventura",
    slug: "aventura",
    type: "Gold Coast",
    description: "Lifestyle management and housekeeping for ultra-luxury high-rises.",
    tagline: "House cleaning in Aventura, where world-class shopping meets resort-style living.",
    detailedContent: `Metla House Cleaning brings a new standard of excellence to Aventura, catering to the families and professionals who call this vibrant city home. Just moments from Aventura Mall—one of the largest shopping destinations in America—and the championship greens of Turnberry Isle, your home should be a reflection of the luxury that surrounds you.

Aventura offers a unique blend of high-rise sophistication and family-friendly living. Whether you're in one of the iconic towers like Williams Island or Porto Vita, a spacious condo overlooking the Intracoastal, or a family home near Founders Park, your property represents a significant investment that deserves professional care.

We started Metla because we were tired of "good enough" cleaning services, and we know Aventura residents demand more. Our team specializes in thorough residential cleaning using professional-grade equipment to tackle the challenges of South Florida living—from humidity affecting your lanai to dust settling on high ceilings.

Aventura families are busy. Between school drop-offs, mall trips, and days at Tidal Cove, the last thing you need is housekeeping stress. Let Metla handle the cleaning so you have more time to enjoy everything Aventura offers—from the Arts Center to championship golf to world-class dining.`,
    keywords: ["Luxury cleaning services Aventura", "High rise cleaning Aventura", "House cleaning Aventura", "Maid service Aventura"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: [
      "Luxury High-Rise Condos",
      "Intracoastal Waterfront Units",
      "Single-Family Homes",
      "Gated Community Residences",
      "Williams Island Properties"
    ],
    landmarks: [
      "Aventura Mall",
      "Turnberry Isle",
      "Williams Island",
      "Founders Park",
      "Tidal Cove Waterpark",
      "Aventura Arts & Cultural Center"
    ],
    neighborhoods: [
      "Williams Island",
      "Porto Vita",
      "Turnberry Village",
      "Aventura Lakes",
      "Biscayne Yacht & Country Club"
    ],
    zipCodes: ["33180"],
    cleaningChallenges: [
      {
        title: "High-Rise Living Dust",
        description: "Aventura's towers mean dust from construction and urban activity. Our thorough cleaning methods capture fine particles for cleaner living spaces."
      },
      {
        title: "Lanai & Balcony Care",
        description: "Waterfront views come with outdoor living spaces that need regular attention. We clean lanais, balconies, and outdoor furniture."
      },
      {
        title: "Family-Friendly Approach",
        description: "Many Aventura homes have children and pets. We pay attention to play areas and pet zones, and eco-friendly supplies are available on request."
      },
      {
        title: "Humidity Control",
        description: "Proximity to the Intracoastal means humidity challenges. We pay attention to moisture-prone areas in bathrooms, closets, and around AC vents."
      }
    ],
    propertyManagerContent: "Managing rentals in Aventura's towers? We provide reliable turnover cleaning and maintenance for vacation rentals and seasonal properties. Consistent quality that keeps your guests happy and your reviews positive."
  },
  {
    name: "Fort Lauderdale",
    slug: "fort-lauderdale",
    type: "Gold Coast",
    description: "Premium housekeeping for Las Olas Isles and Victoria Park estates.",
    tagline: "House cleaning in Fort Lauderdale, the Venice of America, where waterfront living meets the boating lifestyle.",
    detailedContent: `Navigate your way to a cleaner home with Metla House Cleaning, the premier choice for housekeeping in Fort Lauderdale. In the "Venice of America," where life revolves around the water—from the bustle of Las Olas Boulevard to the serenity of the Intracoastal Waterway—keeping a clean home matters.

Fort Lauderdale's waterfront lifestyle is unlike anywhere else in South Florida. Hundreds of miles of canals, yacht-filled marinas, and homes with private docks create a unique living environment. But waterfront living comes with challenges: marine elements tracked inside, humidity from constant water exposure, and salt air that affects every surface.

Our founders transitioned from luxury rental management to cleaning because we demanded a higher standard, and we now bring that expertise to Fort Lauderdale. We understand how to protect your investment from the elements while delivering the deep clean your home deserves.

Whether you own a modern estate in Las Olas Isles, a historic bungalow in Victoria Park, a beachfront condo near Hugh Taylor Birch State Park, or a family home in Rio Vista, Metla delivers professional-grade cleaning that respects your property and your time. Enjoy the boating lifestyle without the worry of household chores.`,
    keywords: ["Cleaning services Fort Lauderdale", "Deep cleaning Fort Lauderdale", "House cleaning Fort Lauderdale", "Maid service Fort Lauderdale"],
    popularServiceIds: ["vacation-rental", "deep", "standard"],
    housingTypes: [
      "Waterfront Estates",
      "Canal-Front Homes",
      "Beachfront Condos",
      "Historic Bungalows",
      "Yacht Club Residences",
      "High-Rise Condos"
    ],
    landmarks: [
      "Las Olas Boulevard",
      "Fort Lauderdale Beach",
      "Hugh Taylor Birch State Park",
      "Riverwalk Fort Lauderdale",
      "NSU Art Museum",
      "Port Everglades"
    ],
    neighborhoods: [
      "Las Olas Isles",
      "Victoria Park",
      "Rio Vista",
      "Coral Ridge",
      "Harbor Beach",
      "Lauderdale Beach"
    ],
    zipCodes: ["33301", "33304", "33305", "33308", "33316"],
    cleaningChallenges: [
      {
        title: "Marine Element Control",
        description: "Living on the water means salt, sand, and marine debris tracked inside. We use specialized techniques to address waterfront home challenges."
      },
      {
        title: "Canal-Side Humidity",
        description: "Constant water proximity creates humidity that can cause buildup. We pay attention to vulnerable areas and help prevent moisture-related issues."
      },
      {
        title: "Boat Lifestyle Cleanup",
        description: "Coming home from the marina means tracking in unique debris. We understand the boating lifestyle and clean accordingly."
      },
      {
        title: "Historic Home Care",
        description: "Victoria Park and other neighborhoods have historic homes requiring careful attention to original materials and finishes."
      }
    ],
    propertyManagerContent: "Fort Lauderdale is a major vacation rental market. We provide reliable turnover cleaning for beach condos and waterfront properties. Quick turnarounds during boat show season, spring break, and peak tourist times."
  },
  {
    name: "Hollywood",
    slug: "hollywood",
    type: "Gold Coast",
    description: "Reliable residential cleaning for Hollywood homes and apartments.",
    tagline: "House cleaning in Hollywood, FL, from beachside cottages to the Broadwalk.",
    detailedContent: `Metla House Cleaning delivers star-quality service to Hollywood, FL, ensuring your home shines as bright as the iconic Seminole Hard Rock Guitar Hotel. Located between Miami and Fort Lauderdale, Hollywood offers a unique blend of beach town charm and urban convenience that attracts families, retirees, and young professionals alike.

Whether you live in a historic beach cottage near the Hollywood Beach Broadwalk, a modern condo in one of the new oceanfront towers, or a family home near ArtsPark at Young Circle, our team provides the reliable, thorough cleaning you've been searching for.

Born from our experience managing luxury vacation rentals, we are experts at handling the sand, salt, and turnover needs unique to Hollywood's coastal properties. The Broadwalk lifestyle means sandy feet and beach gear—we know how to keep your home clean with the beach steps away.

From deep cleaning services to recurring maintenance, Metla is dedicated to building personal relationships with our clients. We serve the diverse neighborhoods of Hollywood—from Downtown's artistic energy to the quiet streets of Emerald Hills to the oceanfront living of Hollywood Beach. Experience a home that feels like a vacation, every day.`,
    keywords: ["Cleaning services Hollywood FL", "House cleaning Hollywood FL", "Maid service Hollywood Florida"],
    popularServiceIds: ["vacation-rental", "deep", "move-in-out"],
    housingTypes: [
      "Beach Cottages",
      "Oceanfront Condos",
      "Single-Family Homes",
      "Historic Bungalows",
      "New Development Towers"
    ],
    landmarks: [
      "Hollywood Beach Broadwalk",
      "Seminole Hard Rock Hotel & Casino",
      "ArtsPark at Young Circle",
      "Hollywood Beach",
      "Anne Kolb Nature Center"
    ],
    neighborhoods: [
      "Hollywood Beach",
      "Downtown Hollywood",
      "Emerald Hills",
      "Hollywood Hills",
      "Hollywood Lakes",
      "Parkside"
    ],
    zipCodes: ["33019", "33020", "33021", "33024"],
    cleaningChallenges: [
      {
        title: "Broadwalk Sand & Salt",
        description: "Living near the beach means constant sand and salt. We specialize in removing beach debris and protecting surfaces from salt damage."
      },
      {
        title: "Vacation Rental Turnovers",
        description: "Hollywood is a popular tourist destination. We provide efficient turnover cleaning that keeps your rental guest-ready."
      },
      {
        title: "Historic Home Care",
        description: "Hollywood's older neighborhoods have homes with character. We know how to clean original materials with appropriate care."
      },
      {
        title: "Tropical Humidity",
        description: "Coastal humidity affects every Hollywood home. We pay attention to moisture-prone areas and maintain clean indoor environments."
      }
    ],
    propertyManagerContent: "Hollywood's Broadwalk area is prime vacation rental territory. We handle turnover cleaning for beach condos and cottages with the speed and quality your guests expect. Flexible scheduling during peak season and winter snowbird arrivals."
  },
  {
    name: "Hallandale Beach",
    slug: "hallandale-beach",
    type: "Gold Coast",
    description: "Condo and apartment cleaning specialists in Hallandale.",
    tagline: "House cleaning in Hallandale Beach, for its high-rise lifestyle.",
    detailedContent: `Place your bet on Metla House Cleaning for a winning home environment in Hallandale Beach. Located at the crossroads of Miami and Fort Lauderdale, near the excitement of Gulfstream Park Racing & Casino, Hallandale has emerged as a vibrant residential destination with stunning oceanfront towers and diverse neighborhoods.

Your home should be a calm retreat from the action. Whether you reside in one of the luxury high-rises along Collins Avenue, a condo in the Beach Club towers, or a family home in the western neighborhoods, you deserve cleaning service that matches your lifestyle.

We bring our background in luxury property management to Hallandale, offering a level of professionalism and detail that stands out. Our team understands the logistics of high-rise building access, the expectations of sophisticated residents, and the necessity of deep cleaning in this busy coastal environment.

From seasonal residents who need their units fresh upon arrival to full-time residents who want consistent weekly maintenance, Metla delivers reliable maid services that prioritize your satisfaction and security. Enjoy the energy of Hallandale—from Gulfstream Park to the beach—and come home to spotless perfection.`,
    keywords: ["Condo cleaning Hallandale", "House cleaning Hallandale Beach", "Maid service Hallandale"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: [
      "Oceanfront High-Rises",
      "The Beach Club Towers",
      "Luxury Condos",
      "Single-Family Homes",
      "Seasonal Residences"
    ],
    landmarks: [
      "Gulfstream Park Racing & Casino",
      "Hallandale Beach",
      "The Village at Gulfstream Park",
      "Golden Isles"
    ],
    neighborhoods: [
      "Hallandale Beach Oceanfront",
      "Golden Isles",
      "Foster Road Area",
      "Three Islands"
    ],
    zipCodes: ["33009"],
    cleaningChallenges: [
      {
        title: "High-Rise Access Logistics",
        description: "We're familiar with building protocols, freight elevator schedules, and security requirements in Hallandale's many towers."
      },
      {
        title: "Oceanfront Salt & Humidity",
        description: "Beachfront properties face aggressive salt air and humidity. We protect and maintain surfaces accordingly."
      },
      {
        title: "Seasonal Resident Services",
        description: "Many Hallandale residents split time between homes. We provide pre-arrival cleans and regular maintenance on vacant units."
      },
      {
        title: "Urban Dust Control",
        description: "Hallandale's ongoing development means dust in the air. Our thorough cleaning methods help maintain clean indoor spaces."
      }
    ],
    propertyManagerContent: "Managing vacation rentals in Hallandale Beach's towers? We provide reliable turnover cleaning and seasonal preparation services. Consistent quality for your guests and peace of mind for you."
  },
  {
    name: "Pompano Beach",
    slug: "pompano-beach",
    type: "Gold Coast",
    description: "Vacation rental and residential cleaning for Pompano Beach.",
    tagline: "House cleaning in Pompano Beach, where classic beach town meets modern living.",
    detailedContent: `Metla House Cleaning revitalizes your home with the same energy transforming Pompano Beach. Once a quiet beach community, Pompano is now one of South Florida's most exciting destinations—with the iconic Fisher Family Pier, the historic Hillsboro Lighthouse, and new luxury developments changing the skyline.

Whether you live in one of the gleaming new oceanfront towers, a classic beach cottage near the pier, or a family home in the established neighborhoods west of A1A, your property deserves cleaning service that matches Pompano's evolution.

We transitioned from vacation rental managers to cleaning experts specifically to fill the gap for premium housekeeping in communities like Pompano Beach. Our team is equipped to handle the specific challenges of coastal living—from salt residue on windows overlooking the Atlantic to sand tracked in from the beach.

Whether you're enjoying a day fishing off the pier or dining at the new restaurants near the beach, come home to a sanctuary maintained by professionals who understand this market. We serve both the established Pompano Beach community and new residents drawn by the area's exciting transformation.`,
    keywords: ["Airbnb cleaning Pompano Beach", "House cleaning Pompano Beach", "Maid service Pompano Beach"],
    popularServiceIds: ["vacation-rental", "deep", "standard"],
    housingTypes: [
      "New Oceanfront Towers",
      "Classic Beach Cottages",
      "Single-Family Homes",
      "Vacation Rentals",
      "Condo Communities"
    ],
    landmarks: [
      "Fisher Family Pier",
      "Hillsboro Lighthouse",
      "Pompano Beach",
      "Isle Casino Racing Pompano Park",
      "Pompano Beach Cultural Center"
    ],
    neighborhoods: [
      "Pompano Beach Oceanfront",
      "Lighthouse Point",
      "Cypress Bend",
      "Palm Aire",
      "Pompano Isles"
    ],
    zipCodes: ["33060", "33062", "33064"],
    cleaningChallenges: [
      {
        title: "Coastal Salt & Sand",
        description: "Beach proximity means salt residue on windows and sand in every room. We specialize in coastal property maintenance."
      },
      {
        title: "New Construction Dust",
        description: "Pompano's redevelopment brings construction dust. Our thorough cleaning captures fine particles throughout your home."
      },
      {
        title: "Vacation Rental Standards",
        description: "Tourist destination means demanding guests. We deliver hotel-level cleanliness for vacation rentals."
      },
      {
        title: "Classic Home Care",
        description: "Older Pompano neighborhoods have vintage homes requiring appropriate cleaning products and techniques."
      }
    ],
    propertyManagerContent: "Pompano Beach is a growing vacation rental market. We provide reliable turnover cleaning with the attention to detail that earns great reviews. Flexible scheduling during peak season and quick response times."
  },
  {
    name: "Lauderdale-By-The-Sea",
    slug: "lauderdale-by-the-sea",
    type: "Gold Coast",
    description: "Vacation rental specialists for this seaside community.",
    tagline: "Village charm meets beach lifestyle—cleaning the Shore Diving Capital of South Florida.",
    detailedContent: `Keep your coastal cottage or condo clean and fresh with Metla House Cleaning, the trusted name in Lauderdale-By-The-Sea. Unlike the high-rise corridors to the north and south, this charming one-square-mile village maintains a low-rise, old-Florida character that residents and visitors treasure.

In a town known as the "Shore Diving Capital of South Florida," life near Anglin's Fishing Pier involves plenty of sun, sand, and saltwater. The beach is steps from everywhere, and that means sand tracks into every home. Salt air affects every surface. And the steady stream of vacationers means property owners need reliable cleaning service.

Our team's roots in vacation rental management make us uniquely qualified to manage the cleaning needs of this charming community. We provide rigorous turnover cleanings for the many vacation rentals that line Commercial Boulevard and the beach blocks, as well as consistent maid service for full-time residents.

We cherish the small-town feel of Lauderdale-By-The-Sea and build personal relationships with our clients. From the quirky shops on El Mar Drive to the dive sites just offshore, this is a community unlike any other on the Gold Coast—and we treat every home with the care it deserves.`,
    keywords: ["Rental cleaning Lauderdale-By-The-Sea", "Vacation rental cleaning LBTS", "House cleaning Lauderdale-By-The-Sea"],
    popularServiceIds: ["vacation-rental", "standard", "deep"],
    housingTypes: [
      "Beach Cottages",
      "Low-Rise Condos",
      "Vacation Rentals",
      "Duplex Units",
      "Beachside Apartments"
    ],
    landmarks: [
      "Anglin's Fishing Pier",
      "Commercial Boulevard Beach",
      "El Mar Drive",
      "Town Center Plaza",
      "Lauderdale-By-The-Sea Beach"
    ],
    neighborhoods: [
      "Beachside",
      "Commercial Boulevard Area",
      "Terra Mar Island"
    ],
    zipCodes: ["33308"],
    cleaningChallenges: [
      {
        title: "Beach Steps Away",
        description: "When the beach is steps from home, sand is constant. We specialize in removing sand from every surface and crevice."
      },
      {
        title: "High Vacation Rental Turnover",
        description: "This tourist destination needs fast, thorough turnovers. We deliver hotel-quality cleaning between every guest."
      },
      {
        title: "Salt Air on Everything",
        description: "Beachfront living means aggressive salt exposure. We protect and clean windows, fixtures, and outdoor areas."
      },
      {
        title: "Small-Town Relationships",
        description: "LBTS is a tight-knit community. We build lasting relationships and treat every home like our own."
      }
    ],
    propertyManagerContent: "Lauderdale-By-The-Sea runs on vacation rentals. We understand this market and deliver the reliable, high-quality turnover cleaning your guests expect. Fast response, flexible scheduling, and consistent five-star results."
  },
  {
    name: "Dania Beach",
    slug: "dania-beach",
    type: "Gold Coast",
    description: "Efficient cleaning services for Dania Beach homes and rentals.",
    tagline: "House cleaning in Dania Beach, Broward's first city.",
    detailedContent: `Metla House Cleaning brings modern efficiency to the historic charm of Dania Beach. As Broward County's first city, Dania Beach has evolved from a quiet town to an exciting destination—with the famous Antique Row, the new Dania Pointe shopping center, and beautiful access to Dr. Von D. Mizell-Eula Johnson State Park.

Whether you're browsing treasures on Federal Highway or enjoying the nature trails at John U. Lloyd Beach State Park, your home should be a spotless haven to return to. Dania Beach offers diverse housing—from charming classic bungalows to modern apartments in new developments—and each deserves professional cleaning care.

We founded Metla to provide a level of service that was missing in the market—one based on trust, reliability, and professional excellence. Our team knows the area and tailors our cleaning approach to match your home's needs and your lifestyle.

Don't let housekeeping keep you from enjoying everything Dania Beach offers—from the beach to the antique shops to the new restaurants at Dania Pointe. Let Metla handle the cleaning while you enjoy Broward's most up-and-coming community.`,
    keywords: ["Cleaning service Dania Beach", "House cleaning Dania Beach", "Maid service Dania Beach"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: [
      "Classic Bungalows",
      "Modern Apartments",
      "New Development Units",
      "Single-Family Homes",
      "Beach Area Properties"
    ],
    landmarks: [
      "Antique Row (Federal Highway)",
      "Dania Pointe",
      "Dr. Von D. Mizell-Eula Johnson State Park",
      "John U. Lloyd Beach State Park",
      "Dania Beach Casino"
    ],
    neighborhoods: [
      "Old Town Dania",
      "Dania Beach Oceanfront",
      "Federal Highway Corridor"
    ],
    zipCodes: ["33004"],
    cleaningChallenges: [
      {
        title: "Historic Home Maintenance",
        description: "Dania's older bungalows have character and charm—and specialized cleaning needs. We understand vintage homes."
      },
      {
        title: "Coastal Humidity",
        description: "Near-beach location means humidity challenges. We pay attention to moisture-prone areas and maintain clean air quality."
      },
      {
        title: "Mixed Development",
        description: "From classic homes to new construction, we adapt our approach to each property type in this evolving community."
      },
      {
        title: "State Park Proximity",
        description: "Near the state parks means outdoor debris. We handle the pine needles, sand, and nature that tracks inside."
      }
    ],
    propertyManagerContent: "Managing properties in Dania Beach? We provide reliable cleaning services for vacation rentals and permanent residences. Consistent quality as this community continues to grow and attract new residents."
  },
  {
    name: "Coral Gables",
    slug: "coral-gables",
    type: "Suburban",
    description: "Deep cleaning for historic family estates, with eco-friendly supplies on request.",
    tagline: "House cleaning in Coral Gables, 'The City Beautiful', where Mediterranean elegance meets modern cleanliness.",
    detailedContent: `Maintain the elegance of "The City Beautiful" with Metla House Cleaning, the premier provider of luxury housekeeping in Coral Gables. This isn't a neighborhood of cookie-cutter condos—it's a community of architectural treasures, from Mediterranean Revival masterpieces along Coral Way to the grand estates surrounding The Biltmore Hotel.

Coral Gables homes present unique challenges that require specialized expertise. High ceilings with exposed beams collect dust in hard-to-reach places. Coral stone floors and terrazzo surfaces need proper care to maintain their luster without damage. Historic windows with detailed muntins require careful cleaning. And those beloved banyan trees? They fill gutters and track organic debris that can stain your elegant entryways.

We founded Metla because we were tired of cleaning services that didn't appreciate the difference between a tract home and an architectural gem. Our technicians understand the craftsmanship in your 1920s estate or your renovated mid-century modern. We use safe all-purpose products on every clean; eco-friendly supplies and specialized care for historic finishes are available on request.

Whether you're in a waterfront estate in Gables Estates, a family home near the University of Miami, or a townhouse near Shops at Merrick Park, we deliver the white-glove service that The City Beautiful deserves. From recurring maintenance that keeps your home tour-ready to deep cleaning before your next dinner party at the country club, Metla is the trusted choice for discerning Coral Gables homeowners.`,
    keywords: ["Eco friendly cleaning Coral Gables", "House cleaning Coral Gables", "Maid service Coral Gables", "Estate cleaning Miami"],
    popularServiceIds: ["standard", "deep", "post-construction"],
    housingTypes: [
      "Mediterranean Revival Estates",
      "Historic Family Homes",
      "Gated Estate Properties",
      "Waterfront Mansions",
      "Mid-Century Modern Homes",
      "Luxury Townhouses"
    ],
    landmarks: [
      "Biltmore Hotel",
      "Miracle Mile",
      "Venetian Pool",
      "Shops at Merrick Park",
      "University of Miami",
      "Fairchild Tropical Botanic Garden",
      "Coral Gables Country Club",
      "Gables Estates"
    ],
    neighborhoods: [
      "Gables Estates",
      "Cocoplum",
      "Riviera",
      "Coral Gables Historic District",
      "South Gables",
      "North Gables",
      "Golden Triangle"
    ],
    zipCodes: ["33134", "33143", "33146", "33156"],
    cleaningChallenges: [
      {
        title: "High Ceilings & Exposed Beams",
        description: "Mediterranean Revival homes feature soaring ceilings and decorative beams that collect dust and cobwebs. We have the equipment and expertise to clean these safely."
      },
      {
        title: "Historic Floor Care",
        description: "Coral stone, terrazzo, and original tile require specialized products to clean without etching or damage. We know which techniques preserve your home's character."
      },
      {
        title: "Banyan Tree Debris",
        description: "Coral Gables' iconic banyan trees drop leaves, aerial roots, and sap. We address the organic debris that tracks into homes from landscaped yards."
      },
      {
        title: "Large Estate Logistics",
        description: "Multi-story estates with guest houses and pool areas require coordinated cleaning teams. We scale our service to match your property's needs."
      }
    ],
    propertyManagerContent: "Managing estate properties or helping families relocate? We handle move-in/move-out cleanings for some of Coral Gables' most prestigious addresses. Deep cleaning for real estate showings, post-renovation cleanup, and estate preparation—we understand the expectations in this market."
  },
  {
    name: "Weston",
    slug: "weston",
    type: "Suburban",
    description: "House cleaning for Weston's master-planned neighborhoods, gated communities and townhomes.",
    tagline: "House cleaning in Weston: master-planned living, kept clean week to week.",
    detailedContent: `Metla House Cleaning provides house cleaning in Weston, the master-planned city at the western edge of Broward County, where neighborhoods back onto the Everglades. We clean single-family homes, gated-community estates, townhomes and condos here, mostly on recurring schedules, along with deep cleans and move-in and move-out cleans. Standard cleaning runs $120 to $300 and deep cleaning $200 to $500, priced by the job, not by the hour. Request a quote in 60 seconds and we call you back with your price.

People also look for this as a maid service, a cleaning service, house cleaners or housekeeping in Weston. It is the same visit, by our technicians, with our tested cleaning checklists, and it is priced by the job.

Weston was planned from the start, and it shows. Neighborhoods such as Savanna, Weston Hills, The Ridges and Country Isles were laid out around lakes, parks and walking paths, with Bonaventure on the northern side holding some of the area's older homes and condos. Weston Town Center and Weston Regional Park are the community's gathering places. Sunrise lies to the north, Davie and Southwest Ranches to the east across Interstate 75, and Pembroke Pines to the south. ZIP codes 33326, 33327, 33331 and 33332 cover the city.

Many Weston homes are large and busy, built for families, with open kitchens, several bathrooms, tile floors in the living areas and pools out back. That means more surface to cover and a steady flow of footprints, sand and water from the patio. South Florida's humid air is part of life here most of the year, so mildew returns to shower grout and caulk, closets can feel damp in the summer, and dust collects on air-conditioning vents and ceiling fans.

Our standard visit is built for that. We dust reachable surfaces, wipe the kitchen counters, the outside of the appliances and the microwave inside and out, clean every bathroom from the toilet to the shower glass, make the beds, empty the trash, and vacuum and mop each floor. We allocate the time your home needs. A deep clean adds baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and buildup in tubs and showers. Inside the oven, the fridge and the cabinets, and interior windows, are add-ons you can choose when booking.

Gated communities have their own entry rules. Leave your gate and access instructions on your booking and we follow them on every visit. If you are selling or moving, a move-in or move-out clean adds appliance and cabinet interiors and interior windows to the full deep-clean list, following what agents and landlords check.

When family calendars are full of school runs, practices and weekend games, the cleaning has to fit around them. A recurring visit on the same weekday resets the house before the weekend, and you can add a deep clean before the winter holidays or a birthday party at home. During the summer rainy season, when the windows stay shut and the air conditioning runs all day, weekly or every-other-week visits keep dust and mildew from building up. You can move, pause or change visits whenever your schedule changes.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists and bring their own supplies and professional-grade vacuums. Most Weston homes are cleaned by one or two cleaners, we try to send the same cleaner each time, subject to availability, and eco-friendly supplies are available on request for homes with children and pets.`,
    extraFaqs: [
      { question: "Is Metla a maid service or a cleaning service in Weston?", answer: "Both names fit. Metla House Cleaning is a house cleaning service, and people also call it a maid service or housekeeping. Our technicians follow our tested cleaning checklists, and Metla is licensed, bonded and insured." },
      { question: "Do you clean inside gated communities in Weston?", answer: "Yes. Leave your gate and access instructions with your booking and we follow them on every visit." },
      { question: "How often do Weston homes book house cleaning?", answer: "Most book a recurring visit every week, every two weeks or once a month, and add a deep clean before the holidays or a family event. You can move, pause or change visits when your schedule changes." },
      { question: "What does a deep clean in Weston add?", answer: "Baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and buildup in tubs and showers. Deep cleaning runs $200-$500, priced by the job, not by the hour." }
    ],
    keywords: ["House cleaning Weston", "Maid service Weston", "Cleaning services Weston FL", "Weston deep cleaning", "Weston gated community cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Gated Community Homes", "Single-Family Estates", "Townhouse Communities", "Lakefront Properties", "Master-Planned Development Homes"],
    landmarks: ["Weston Town Center", "Weston Regional Park", "Bonaventure Town Center", "Emerald Estates Park", "Weston Commons"],
    neighborhoods: ["Savanna", "Weston Hills", "Bonaventure", "The Ridges", "Country Isles"],
    zipCodes: ["33326", "33327", "33331", "33332"],
    nearbySlugs: ["sunrise", "davie", "cooper-city", "plantation", "pembroke-pines", "miramar", "miami-lakes", "doral"],
    cleaningChallenges: [
      {
        title: "Large Family Homes",
        description: "Several bathrooms, open kitchens and big tile floors are a lot to cover. We allocate the time your home needs, so nothing is skipped."
      },
      {
        title: "Pool and Patio Traffic",
        description: "Water, sand and leaves come in from the pool deck. Back doors and the floors nearest them get extra attention."
      },
      {
        title: "Everglades Humidity",
        description: "Damp air brings mildew back to grout and caulk. Bathrooms are fully cleaned every visit, and buildup is handled in a deep clean."
      },
      {
        title: "Gate and Access Rules",
        description: "Gated communities have entry procedures. Leave your instructions on the booking and we follow them each time."
      }
    ],
    propertyManagerContent: "Managing rental properties in Weston? We clean homes, townhomes and condos between tenants across 33326, 33327, 33331 and 33332, with appliance and cabinet interiors and interior windows included in every move-out clean."
  },
  {
    name: "Pembroke Pines",
    slug: "pembroke-pines",
    type: "Suburban",
    description: "Recurring, deep and move-out cleaning for Pembroke Pines houses, townhomes and condos.",
    tagline: "Reliable house cleaning in Pembroke Pines, one of Broward's largest cities.",
    detailedContent: `Metla House Cleaning provides house cleaning in Pembroke Pines for the single-family homes, townhomes and condos that fill one of Broward County's largest cities. We clean here on recurring schedules every week, every two weeks or once a month, along with deep cleans before family visits and move-in and move-out cleans when a home is sold or a lease ends. Standard cleaning runs $120 to $300 and deep cleaning $200 to $500, priced by the job, not by the hour. Request a quote in 60 seconds and we call you back with your price.

People also look for this as a maid service, a cleaning service, house cleaners or housekeeping in Pembroke Pines. It is the same visit, by our technicians, with our tested cleaning checklists, and it is priced by the job.

Pembroke Pines stretches a long way from east to west. The eastern side, closer to Hollywood, has the city's older streets and smaller homes, while the west, out past Interstate 75 toward the Everglades, filled in with planned communities such as Silver Lakes, Chapel Trail, Pembroke Falls and Grand Palms. Century Village is here too, a large community for residents 55 and over. The city shares borders with Miramar to the south and Davie and Cooper City to the north, and its ZIP codes run from 33024 to 33029.

Everyday life centers on places like C.B. Smith Park, Pembroke Lakes Mall, The Shops at Pembroke Gardens and the Broward College South Campus, with Chapel Trail Nature Preserve on the western side. Many neighborhoods are built around lakes and canals, which is beautiful to look at and means the air carries moisture all year.

That humidity is the first thing a Pembroke Pines clean has to deal with. Bathrooms that never fully dry out grow mildew in grout lines and on caulk, closets can smell musty in the rainy season, and air-conditioning vents collect dust that settles back onto furniture. Tile floors, common in South Florida homes, show every footprint from the pool deck or the yard. On a standard visit we dust reachable surfaces, wipe the kitchen counters, the outside of the appliances and the microwave inside and out, clean the bathrooms from the toilet to the shower glass, make the beds, empty the trash, and vacuum and mop every floor.

A deep clean goes further, adding baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and buildup in tubs and showers. The inside of the oven, the inside of the fridge, cabinet interiors and interior windows are add-ons you can choose when booking, and they are included in every move-in and move-out clean.

Planning around the calendar helps. Before family arrives for the holidays or a long weekend, a deep clean resets the guest room, the bathrooms and the kitchen at the same time, and a standard visit afterwards puts the house back in order. During the summer rainy season, when the windows stay shut and the air conditioning runs all day, a visit every week or two keeps dust and mildew from building up. If your schedule changes, you can move a visit, pause it or change the frequency, and your notes on pets, entry and rooms to skip stay on file.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists, bring their own supplies and professional-grade vacuums, and work in teams of one or two. We try to send the same cleaner on each visit, subject to availability, and eco-friendly supplies are available on request for homes with children or pets.`,
    extraFaqs: [
      { question: "Is Metla a maid service or a cleaning service in Pembroke Pines?", answer: "Both names fit. Metla House Cleaning is a house cleaning service, and people also call it a maid service or housekeeping. Our technicians follow our tested cleaning checklists, and Metla is licensed, bonded and insured." },
      { question: "Do you offer weekly and every-other-week house cleaning in Pembroke Pines?", answer: "Yes. We clean in Pembroke Pines every week, every two weeks or once a month. Standard cleaning runs $120-$300, priced by the job, not by the hour." },
      { question: "Is there a fee for homes with pets in Pembroke Pines?", answer: "No. There is no pet fee. Eco-friendly supplies are available on request for homes with children and pets." },
      { question: "Do you clean condos and townhomes in Pembroke Pines?", answer: "Yes. We clean condos, townhomes and single-family homes across Pembroke Pines, from Century Village and Pembroke Lakes to Silver Lakes and Chapel Trail." }
    ],
    keywords: ["House cleaning Pembroke Pines", "Cleaning services Pembroke Pines", "Maid service Pembroke Pines FL", "Pembroke Pines deep cleaning", "Move out cleaning Pembroke Pines"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Single-Family Homes", "Townhouse Communities", "Gated Developments", "Lakefront Properties", "55+ Community Condos"],
    landmarks: ["C.B. Smith Park", "Pembroke Lakes Mall", "The Shops at Pembroke Gardens", "Chapel Trail Nature Preserve", "Broward College South Campus"],
    neighborhoods: ["Pembroke Lakes", "Chapel Trail", "Silver Lakes", "Pembroke Falls", "Grand Palms", "Century Village"],
    zipCodes: ["33024", "33025", "33026", "33027", "33028", "33029"],
    nearbySlugs: ["miramar", "cooper-city", "davie", "plantation", "sunrise", "weston", "miami-lakes", "doral"],
    cleaningChallenges: [
      {
        title: "Humidity and Mildew",
        description: "Lakes, canals and summer rain keep the air damp. We clean grout lines, caulk and shower glass on every visit so mildew does not get a head start."
      },
      {
        title: "Tile Floors and Pool Traffic",
        description: "Tile shows every wet footprint from the pool deck and the yard. Floors are vacuumed first, then mopped, with extra attention at the back door."
      },
      {
        title: "Pet Hair",
        description: "If you have dogs or cats, we vacuum floors and rugs around pet beds on every visit; upholstery vacuuming is available on request."
      },
      {
        title: "East and West Side Homes",
        description: "Older eastern homes and newer western communities have different layouts and finishes. The checklist stays the same; the products follow your surfaces."
      }
    ],
    propertyManagerContent: "Managing rentals in Pembroke Pines? We clean single-family homes, townhomes and condos between tenants across 33024 to 33029, with the inside of the oven, fridge and cabinets and the interior windows included in every move-out clean."
  },
  {
    name: "Wilton Manors",
    slug: "wilton-manors",
    type: "Urban Core",
    description: "Local, trusted cleaners for the Island City.",
    tagline: "House cleaning in Wilton Manors, the Island City.",
    detailedContent: `Celebrate the vibrant spirit of the "Island City" with a home that shines, thanks to Metla House Cleaning in Wilton Manors. This isn't just any neighborhood—it's a tight-knit, welcoming community known for its diversity, character, and pride. Your home should be a fresh, clean backdrop for the colorful, active lifestyle that makes Wilton Manors special.

Life on Wilton Drive is social and celebratory. Whether you're hosting friends, preparing for community events, or simply enjoying the charm of your waterfront bungalow, you deserve cleaning service that respects your space, your privacy, and your lifestyle.

Our background in luxury rental management taught us the importance of detail, reliability, and discretion—values we bring to every home in Wilton Manors. We handle the unique challenges of Middle River waterfront properties, including humidity control and the foot traffic of an active, social home.

Trust Metla to be your partner in maintaining a beautiful, welcoming environment. We provide non-judgmental, thorough cleaning services delivered by a diverse team that values inclusion as much as you do.`,
    keywords: ["House cleaning Wilton Manors", "Maid service Wilton Manors", "Cleaning services Wilton Manors FL"],
    popularServiceIds: ["vacation-rental", "standard", "deep"],
    housingTypes: [
      "Waterfront Bungalows",
      "Mid-Century Modern Homes",
      "Historic Cottages",
      "Townhouses",
      "Condos"
    ],
    landmarks: [
      "Wilton Drive",
      "Richardson Historic Park",
      "Middle River",
      "Island City Park Preserve",
      "Five Points"
    ],
    neighborhoods: [
      "Wilton Drive Corridor",
      "Manor Grove",
      "Central Wilton Manors",
      "Riverside"
    ],
    zipCodes: ["33305", "33311"],
    cleaningChallenges: [
      {
        title: "Waterfront Humidity",
        description: "Properties near the Middle River face humidity challenges. We pay attention to moisture-prone areas and maintain clean indoor environments."
      },
      {
        title: "Active Social Spaces",
        description: "Wilton Manors residents entertain frequently. We keep your home guest-ready with flexible scheduling."
      },
      {
        title: "Historic Home Expertise",
        description: "Many Wilton Manors homes have mid-century character. We know how to clean original materials with appropriate care."
      },
      {
        title: "Respectful, Inclusive Service",
        description: "We serve the diverse Wilton Manors community with respect, professionalism, and pride."
      }
    ],
    propertyManagerContent: "Managing vacation rentals in Wilton Manors? We provide reliable turnover cleaning with the attention to detail and discretion your guests expect. Professional service for this unique market."
  },
  {
    name: "Oakland Park",
    slug: "oakland-park",
    type: "Suburban",
    description: "Dependable house cleaning for Oakland Park residents.",
    tagline: "Fresh approach for a fresh neighborhood—cleaning for Oakland Park's revival.",
    detailedContent: `Experience a fresh approach to housekeeping with Metla House Cleaning in Oakland Park. This neighborhood is having a moment—the Culinary Arts District has become a dining destination, Funky Buddha Brewery draws crowds from across South Florida, and the renovated bungalows around Jaco Pastorius Park showcase the neighborhood's growing appeal.

As Oakland Park evolves into a hub for culture and cuisine, your home deserves cleaning service that keeps up with the times. We founded Metla to replace outdated, mediocre service with modern, reliable cleaning solutions.

Oakland Park offers great housing value—renovated mid-century homes with character, new townhouse developments, and established family neighborhoods. Whether you've just purchased a fixer-upper that needs post-construction cleanup or you're maintaining a home you've loved for years, our team tackles every challenge with professional equipment and attention to detail.

Whether you're a regular at Funky Buddha Brewery, hosting dinners featuring your latest farmer's market finds, or simply enjoying the quiet of your backyard, Metla ensures your home is always ready for what's next. We build personal relationships with our clients—because Oakland Park still feels like a neighborhood where people know each other.`,
    keywords: ["Maid service Oakland Park", "House cleaning Oakland Park", "Cleaning services Oakland Park FL"],
    popularServiceIds: ["post-construction", "standard", "deep"],
    housingTypes: [
      "Renovated Mid-Century Homes",
      "New Townhouse Developments",
      "Single-Family Homes",
      "Fixer-Uppers",
      "Established Family Homes"
    ],
    landmarks: [
      "Culinary Arts District",
      "Jaco Pastorius Park",
      "Funky Buddha Brewery",
      "Downtown Oakland Park",
      "Royal Palm Marketplace"
    ],
    neighborhoods: [
      "Downtown Oakland Park",
      "Central Oakland Park",
      "Lake Forest"
    ],
    zipCodes: ["33334"],
    cleaningChallenges: [
      {
        title: "Post-Renovation Cleanup",
        description: "Many Oakland Park homes are being renovated. We specialize in post-construction cleaning to make your home move-in ready."
      },
      {
        title: "Mid-Century Home Care",
        description: "Original terrazzo, vintage tile, and period details need appropriate cleaning products and techniques."
      },
      {
        title: "Growing Neighborhood Needs",
        description: "Oakland Park is attracting new residents. We help newcomers settle into clean, fresh spaces."
      },
      {
        title: "Active Lifestyle Support",
        description: "Oakland Park residents are busy and social. We provide flexible scheduling to fit your active life."
      }
    ],
    propertyManagerContent: "Managing rentals in Oakland Park? We provide reliable cleaning for this growing rental market. Move-in/move-out service and regular maintenance that helps your properties stand out."
  },
  // Focus areas added 11/24/2026 (LOCATIONS-PLAN.md): building outward from Pembroke Pines
  {
    name: "Miramar",
    slug: "miramar",
    type: "Suburban",
    description: "House cleaning for Miramar's older east-side homes and newer west-side communities.",
    tagline: "House cleaning in Miramar, from historic east Miramar to the newest western communities.",
    detailedContent: `Metla provides house cleaning in Miramar, the Broward County city that runs along the Miami-Dade line just south of Pembroke Pines. We clean single-family homes, townhomes and condos here on a recurring schedule, and we handle one-time deep cleans and move-in and move-out cleans when a home changes hands.

Miramar was founded in the mid-1950s, and the city still has two distinct halves. East Miramar, closer to Hollywood and Miami Gardens, holds the original neighborhoods of modest single-family homes, many of them updated over the decades. West Miramar, out toward Interstate 75 and beyond, grew much later and is made up of planned communities such as Silver Shores, Monarch Lakes and Sunset Lakes, with newer houses and townhomes set around lakes. Miramar Regional Park and the city's town center, with city hall, the cultural center and the library, serve both halves. ZIP codes 33023, 33025, 33027 and 33029 cover most homes.

The two halves need slightly different cleaning. Older east-side homes tend to have terrazzo or original tile, smaller bathrooms and kitchens that have been remodeled once or twice. Newer west-side homes are larger, with open kitchens, stainless appliances and big expanses of porcelain tile that show every streak. Both deal with the same South Florida humidity, which leaves mildew in shower grout, a film on bathroom mirrors and dust on air-conditioning vents.

A standard visit covers the whole home: reachable surfaces dusted, kitchen counters and appliance exteriors wiped, the microwave cleaned inside and out, bathrooms scrubbed from toilet to tub, beds made, trash emptied, and every floor vacuumed and then mopped. A deep clean adds the slower detail work, including baseboards, ceiling fans, light fixtures, blinds, window sills, door frames and cabinet fronts, along with the buildup in showers. Inside the oven, inside the fridge, cabinet interiors and interior windows can be added to either visit.

If you commute, you can book a recurring visit on the same weekday so the house is reset before the weekend, and move it when a holiday or a trip gets in the way. If you are moving, a move-out clean adds appliance and cabinet interiors and interior windows to the deep-clean list, built around what landlords and agents inspect.

Choosing how often to book depends on the household. Homes with children, pets or a pool usually look their best with a weekly visit, while couples and smaller households often find every two weeks is enough to keep the kitchen and bathrooms in order. You can start with a deep clean to reset the home and then switch to a recurring schedule, which is usually the easiest way to keep a Miramar house on track. Your notes on entry, pets and rooms to skip stay on file, so each visit starts the same way, and you can change the schedule whenever your routine changes.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists and bring their own supplies and professional-grade vacuums. One or two cleaners handle most Miramar homes, and you can ask for the same cleaner on every visit, subject to availability.`,
    keywords: ["House cleaning Miramar", "Miramar FL house cleaners", "Maid service Miramar", "Miramar deep cleaning", "Move out cleaning Miramar FL"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Older Single-Family Homes", "Planned-Community Houses", "Lakefront Townhomes", "Condos", "Rental Homes"],
    landmarks: ["Miramar Regional Park", "Miramar Town Center", "Miramar Cultural Center", "Interstate 75"],
    neighborhoods: ["East Miramar", "Silver Shores", "Monarch Lakes", "Sunset Lakes", "West Miramar"],
    zipCodes: ["33023", "33025", "33027", "33029"],
    nearbySlugs: ["pembroke-pines", "miami-lakes", "cooper-city", "davie", "doral", "hollywood"],
    cleaningChallenges: [
      {
        title: "Terrazzo and Original Tile",
        description: "Older east-side homes often keep terrazzo or original tile. We clean them with safe all-purpose products; specialty stone care is available on request."
      },
      {
        title: "Large Open Kitchens",
        description: "Newer west-side kitchens have long counters and stainless steel that show smudges. We wipe every reachable surface and the appliance exteriors on each visit."
      },
      {
        title: "Year-Round Humidity",
        description: "Damp air leaves mildew in grout and a film on mirrors. Bathrooms get a full clean every visit, and buildup is tackled in a deep clean."
      },
      {
        title: "Commuter Schedules",
        description: "Away all day? Leave entry instructions on your booking and we clean while you are at work."
      }
    ],
    propertyManagerContent: "Managing rentals in Miramar? We clean houses, townhomes and condos between tenants across 33023, 33025, 33027 and 33029. Send us the move-out date and we schedule the clean before the walk-through."
  },
  {
    name: "Cooper City",
    slug: "cooper-city",
    type: "Suburban",
    description: "House cleaning for Cooper City's single-family homes and quiet gated communities.",
    tagline: "House cleaning in Cooper City: someplace special, kept clean.",
    detailedContent: `Metla provides house cleaning in Cooper City, the small, mostly residential city in southwest Broward County that calls itself "Someplace Special." Most homes here are single-family houses, and most of our Cooper City work is recurring cleaning for families, plus deep cleans before the holidays and move-out cleans when a house is sold.

People also look for this as a maid service, a cleaning service, house cleaners or housekeeping in Cooper City. It is the same visit, by our technicians, with our tested cleaning checklists, and it is priced by the job.

Cooper City sits between Davie to the north, Pembroke Pines to the south, and Southwest Ranches to the west. Its ZIP codes are mainly 33026, 33328 and 33330. The city is known for quiet streets, well-kept yards and family life built around schools and parks, with Brian Piccolo Sports Park drawing ball games and weekend practices from across the area. Neighborhoods range from older subdivisions in the eastern part of the city to gated communities such as Embassy Lakes and the newer homes of Monterra on the west side.

Family homes here are busy homes. Kitchens see daily use from breakfast to late-night snacks, bathrooms are shared by kids, and backpacks, cleats and pool towels come through the door every afternoon. Many houses have tile throughout the main living areas and carpet in the bedrooms, and both collect sand and grass from the yard. South Florida humidity adds its own work: mildew in shower grout, a film on bathroom glass, and dust that collects on air-conditioning vents and ceiling fans.

Our standard visit takes care of the rooms you use every day. We dust reachable surfaces, wipe kitchen counters and appliance fronts, clean the microwave inside and out, scrub each bathroom, make the beds, empty the trash, and vacuum and mop the floors, carpets included. A deep clean adds the parts that build up slowly: baseboards, door frames, ceiling fan blades, light fixtures, blinds, window sills and cabinet fronts, plus soap scum in tubs and showers. Inside the oven, the fridge and the cabinets, and interior windows, are add-ons you can choose when booking.

When a Cooper City home is listed or a lease ends, a move-in or move-out clean covers everything in a deep clean plus the inside of the appliances, every cabinet and drawer, and the interior windows, following what agents and landlords look for at the walk-through.

The school calendar shapes a lot of Cooper City life, and it can shape the cleaning too. Some families book a deep clean in August before school starts and another before the winter holidays, with recurring visits in between. Others prefer a weekly visit during the school year, when the house is at its busiest, and a lighter schedule in summer when the family travels. Either way, your notes on pets, entry and rooms to skip stay on file, and you can change the frequency at any time.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists, bring their own supplies and professional-grade vacuums, and work in teams of one or two. We aim to send the same cleaner to your home each time, subject to availability, and eco-friendly supplies are available on request for homes with young children or pets.`,
    extraFaqs: [
      { question: "Is Metla a maid service or a cleaning service in Cooper City?", answer: "Both names fit. Metla House Cleaning is a house cleaning service, and people also call it a maid service or housekeeping. Our technicians follow our tested cleaning checklists, and Metla is licensed, bonded and insured." },
      { question: "How often do Cooper City families book house cleaning?", answer: "Most of our Cooper City work is a recurring visit every week, every two weeks or once a month, with a deep clean before school starts or before the winter holidays." },
      { question: "What does a deep clean in Cooper City add?", answer: "Baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and buildup in tubs and showers. Deep cleaning runs $200-$500, priced by the job, not by the hour." },
      { question: "Do you offer move-out cleaning in Cooper City?", answer: "Yes. A move-in or move-out clean covers everything in a deep clean plus the inside of the appliances, every cabinet and drawer, and the interior windows. It runs $250-$500, priced by the job, not by the hour." }
    ],
    keywords: ["House cleaning Cooper City", "Cooper City FL house cleaners", "Maid service Cooper City", "Cooper City deep cleaning", "Embassy Lakes house cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Single-Family Homes", "Gated Communities", "Newer Planned Communities", "Pool Homes", "Family Homes with Yards"],
    landmarks: ["Brian Piccolo Sports Park", "Embassy Lakes", "Monterra", "Southwest Ranches border"],
    neighborhoods: ["Embassy Lakes", "Monterra", "East Cooper City", "Cooper City center"],
    zipCodes: ["33026", "33328", "33330"],
    nearbySlugs: ["pembroke-pines", "davie", "weston", "plantation", "miramar"],
    cleaningChallenges: [
      {
        title: "Busy Family Kitchens",
        description: "Busy family kitchens need counters, appliance fronts and the microwave cleaned every visit, with floors mopped last."
      },
      {
        title: "Yard and Pool Traffic",
        description: "Grass, sand and wet footprints come in from the yard and the pool. Entries and back doors get extra attention on every visit."
      },
      {
        title: "Tile and Carpet Together",
        description: "Tile living areas and carpeted bedrooms are both vacuumed; tile is then mopped with safe all-purpose products."
      },
      {
        title: "Humidity in Bathrooms",
        description: "Shared kids' bathrooms and damp air mean mildew in grout. Every bathroom gets a full clean, and buildup is handled in a deep clean."
      }
    ],
    propertyManagerContent: "Managing a rental home in Cooper City? We clean single-family rentals between tenants in 33026, 33328 and 33330, with appliance interiors, cabinets and interior windows included in every move-out clean."
  },
  {
    name: "Davie",
    slug: "davie",
    type: "Suburban",
    description: "House cleaning for Davie's ranch properties, suburban homes and college-area rentals.",
    tagline: "House cleaning in Davie, from horse country to campus rentals.",
    detailedContent: `Metla House Cleaning provides house cleaning in Davie, the Broward County town known for its horse country, its western heritage and its college campuses. We clean ranch properties, suburban single-family homes, townhomes and apartments here, on a recurring schedule or as one-time deep and move-out cleans. Standard cleaning runs $120 to $300 and deep cleaning $200 to $500, priced by the job, not by the hour. Request a quote in 60 seconds and we call you back with your price.

People also look for this as a maid service, a cleaning service, house cleaners or housekeeping in Davie. It is the same visit, by our technicians, with our tested cleaning checklists, and it is priced by the job.

Davie covers a large area between Plantation and Fort Lauderdale to the north and northeast, Cooper City and Pembroke Pines to the south, and Southwest Ranches and Weston to the west. Interstate 595, Interstate 75 and Florida's Turnpike all cross the town, and its ZIP codes include 33314, 33324, 33325, 33328, 33330 and 33331. Nova Southeastern University and Broward College's Central Campus sit on the eastern side, the Bergeron Rodeo Grounds keep the western tradition alive, and Tree Tops Park and Flamingo Gardens are local favorites for a weekend outing.

That mix makes Davie one of the most varied places we clean. West of the Turnpike, many homes stand on larger lots, some with stables, long driveways and plenty of dust and dirt coming in from outdoors. Closer to the universities, apartments, townhomes and shared rentals turn over with the academic year. In between are suburban neighborhoods of single-family homes built from the 1970s onward, many with tile floors, screened pools and open kitchens.

On every standard visit our technicians dust reachable surfaces, clean the kitchen counters and the outside of the appliances, wipe the microwave inside and out, clean each bathroom from the toilet to the shower, make the beds, empty the trash, and vacuum and mop all floors. On larger properties, the entries, mudrooms and back doors get extra attention, since that is where dirt from the yard and the barn ends up. We do not use ladders taller than two steps or move heavy furniture.

A deep clean adds baseboards, door frames, blinds, window sills, ceiling fans, light fixtures and cabinet fronts, and works on soap scum and mildew in tubs and showers, which South Florida humidity keeps coming back. Inside the oven, inside the fridge, cabinet interiors and interior windows can be added to any visit, and they are part of every move-in and move-out clean, which suits student and family rentals between leases.

Davie's student rentals follow their own rhythm. If you manage several units near the universities, leases can end close together, so send us the unit list, addresses and move-out dates as early as you can and we will line up a move-out clean for each one. Tell us the unit list and dates in advance and we plan the visits around them. For family homes, the busy seasons are the winter holidays and the weeks before guests arrive; a deep clean then, followed by recurring visits, keeps the house ready without a last-minute scramble. On ranch properties we clean the main house; barns, tack rooms and outbuildings are not part of a visit.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists and bring their own supplies and professional-grade vacuums. Most Davie homes are cleaned by one or two cleaners, and you can request the same cleaner on each visit, subject to availability.`,
    extraFaqs: [
      { question: "Is Metla a maid service or a cleaning service in Davie?", answer: "Both names fit. Metla House Cleaning is a house cleaning service, and people also call it a maid service or housekeeping. Our technicians follow our tested cleaning checklists, and Metla is licensed, bonded and insured." },
      { question: "What does a deep clean in Davie add?", answer: "Baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and buildup in tubs and showers. Deep cleaning runs $200-$500, priced by the job, not by the hour." },
      { question: "Do you clean student rentals near Nova Southeastern between leases?", answer: "Yes. Send us the unit list, addresses and move-out dates as early as you can and we line up a move-out clean for each one. A move-out clean includes the inside of the oven and fridge, cabinet interiors and interior windows." },
      { question: "Do you clean ranch and large-lot homes in Davie?", answer: "Yes. We clean the main house, with extra attention to entries, mudrooms and back doors, where dirt from the yard comes in. Barns, tack rooms and outbuildings are not part of a visit." }
    ],
    keywords: ["House cleaning Davie", "Davie FL house cleaners", "Maid service Davie", "Davie move out cleaning", "Nova Southeastern area rental cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Ranch Properties", "Single-Family Homes", "Townhomes", "Student Apartments", "Pool Homes"],
    landmarks: ["Nova Southeastern University", "Broward College Central Campus", "Bergeron Rodeo Grounds", "Tree Tops Park", "Flamingo Gardens"],
    neighborhoods: ["West Davie ranch area", "University area", "Central Davie", "Southwest Ranches border"],
    zipCodes: ["33314", "33324", "33325", "33328", "33330", "33331"],
    nearbySlugs: ["cooper-city", "plantation", "pembroke-pines", "weston", "sunrise", "fort-lauderdale"],
    cleaningChallenges: [
      {
        title: "Dirt From Larger Lots",
        description: "Ranch and large-lot homes bring in more dirt and dust. Entries, mudrooms and back doors are vacuumed and mopped with extra care."
      },
      {
        title: "College-Area Turnovers",
        description: "Rentals near Nova Southeastern and Broward College change tenants with the academic year. Move-out cleans include appliance and cabinet interiors."
      },
      {
        title: "Humidity and Mildew",
        description: "Damp air means mildew returns to grout and caulk. Bathrooms get a full clean on every visit, and buildup is handled in a deep clean."
      },
      {
        title: "Screened Pools and Tile",
        description: "Pool homes track water and debris across tile. Floors are vacuumed first and mopped last so the house finishes clean."
      }
    ],
    propertyManagerContent: "Managing rentals in Davie? We clean student apartments, townhomes and single-family rentals between tenants, from the university area to the west side, with appliance and cabinet interiors and interior windows in every move-out clean."
  },
  {
    name: "Plantation",
    slug: "plantation",
    type: "Suburban",
    description: "House cleaning for Plantation's tree-lined neighborhoods, Jacaranda homes and townhomes.",
    tagline: "House cleaning in Plantation: under the trees, kept clean inside.",
    detailedContent: `Metla provides house cleaning in Plantation, the leafy central Broward city whose slogan is "The Grass is Greener." We clean single-family homes, townhomes and condos here, from recurring visits every week or two to deep cleans and move-in and move-out cleans.

Plantation was founded in the early 1950s, and its eastern neighborhoods still show it: ranch homes from the 1950s through the 1970s under a heavy tree canopy, many of them on canals. Farther west, Jacaranda adds golf-course homes and townhomes, and Plantation Acres keeps a rural feel with large lots and horse properties. Westfield Broward and the shopping along the central corridor serve the city, and Plantation Heritage Park and Central Park are where families spend their weekends. The city borders Fort Lauderdale to the east, Sunrise and Lauderhill to the north, and Davie to the south, and its ZIP codes include 33313, 33317, 33322, 33324 and 33325.

All those trees are why Plantation looks the way it does, and they shape the cleaning. Leaves, pollen and fine debris blow onto patios and come in on shoes, oak pollen settles on sills in spring, and shaded homes stay damp longer after a summer storm. Older homes have terrazzo or original tile and bathrooms that collect mildew in grout and caulk. Newer townhomes trade those for open kitchens and large porcelain floors that show every footprint.

A standard visit covers every room: dusting of reachable surfaces, kitchen counters, appliance fronts and the microwave inside and out, bathrooms from toilet to shower glass, beds made, trash out, and floors vacuumed and then mopped. A deep clean adds baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, along with buildup in showers and tubs. Inside the oven, inside the fridge, cabinet interiors and interior windows are add-ons you can pick when booking.

Moving into or out of a Plantation home? A move-in or move-out clean covers everything in a deep clean plus appliance and cabinet interiors and interior windows, following what landlords and agents check at the walk-through. If anything on the checklist was missed, contact us within 24 hours and we will come back to re-clean that area at no charge.

Plantation's seasons show up indoors. In late winter and spring, pollen from the oaks and flowering trees settles on sills, furniture and floors near the doors. In the summer rainy season, homes stay closed up with the air conditioning running, and dust and mildew build faster in bathrooms and closets. Booking a deep clean at the start of each season and recurring visits in between keeps both under control, and your notes on pets, entry and rooms to skip stay on file for every visit. Canal-front homes with docks and patios can ask us to give the back entry extra attention.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists and bring their own supplies and professional-grade vacuums. One or two cleaners handle most homes, we try to keep the same cleaner on your home, subject to availability, and eco-friendly supplies are available on request.`,
    keywords: ["House cleaning Plantation FL", "Plantation house cleaners", "Maid service Plantation", "Jacaranda house cleaning", "Plantation deep cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["1950s-1970s Ranch Homes", "Canal-Front Homes", "Golf-Course Homes", "Townhomes", "Large-Lot Properties"],
    landmarks: ["Plantation Heritage Park", "Plantation Central Park", "Westfield Broward", "Jacaranda", "Plantation Acres"],
    neighborhoods: ["East Plantation", "Jacaranda", "Plantation Acres", "Central Plantation"],
    zipCodes: ["33313", "33317", "33322", "33324", "33325"],
    nearbySlugs: ["sunrise", "davie", "weston", "fort-lauderdale", "cooper-city", "pembroke-pines"],
    cleaningChallenges: [
      {
        title: "Leaves and Pollen",
        description: "The tree canopy drops leaves and pollen that come inside on shoes and settle on sills. Entries and window sills get attention on every visit."
      },
      {
        title: "Older Tile and Terrazzo",
        description: "Original floors in east Plantation are cleaned with safe all-purpose products; specialty stone care is available on request."
      },
      {
        title: "Shade and Damp",
        description: "Shaded homes dry slowly after rain, so mildew finds grout and caulk. Bathrooms are fully cleaned each visit."
      },
      {
        title: "Townhome Stairs",
        description: "Multi-level townhomes get stairs, landings and railings dusted and vacuumed as part of the visit."
      }
    ],
    propertyManagerContent: "Managing rentals in Plantation? We clean houses, townhomes and condos between tenants across the city's ZIP codes, with the inside of the oven, fridge and cabinets and the interior windows included in every move-out clean."
  },
  {
    name: "Sunrise",
    slug: "sunrise",
    type: "Suburban",
    description: "House cleaning for Sunrise condos, 55+ communities and family homes near Sawgrass Mills.",
    tagline: "House cleaning in Sunrise, from the arena to Sawgrass.",
    detailedContent: `Metla provides house cleaning in Sunrise, the western Broward city best known for Sawgrass Mills and for the arena where the Florida Panthers play. We clean condos, villas, townhomes and single-family homes here, on recurring schedules and as one-time deep and move-out cleans.

Sunrise began in the early 1960s as a planned community of single-family homes, and the east side of the city still holds those original neighborhoods along with large condominium and 55-and-over communities. The west side, near the Sawgrass Expressway, grew later with gated subdivisions, newer townhomes and apartment communities around the Sawgrass Mills outlet mall and Amerant Bank Arena. Sunrise borders Plantation to the south, Lauderhill and Tamarac to the east and north, and Weston to the southwest, and its ZIP codes include 33313, 33322, 33323, 33325 and 33351.

Different parts of the city ask for different visits. In the eastern condo and villa communities, homes are often one level, with tile throughout, compact kitchens and bathrooms that need steady attention to stay fresh in the humidity. If you prefer help with the heavier tasks, such as bathrooms and floors, a visit every two weeks works well. In western Sunrise, family homes are larger, with open kitchens, more bathrooms and more floor to cover, and pool homes bring in water and debris from the patio.

On a standard visit we dust reachable surfaces, wipe the kitchen counters, the outside of the appliances and the microwave inside and out, scrub each bathroom, make the beds, empty the trash, and vacuum and mop all floors. A deep clean adds baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, plus soap scum and mildew in tubs and showers. Inside the oven, inside the fridge, cabinet interiors and interior windows are add-ons for either visit.

For condo associations and their residents, we follow building rules for parking, gate access and elevators, and you can leave entry instructions on your booking so every visit starts the same way. When a unit or house changes hands, a move-in or move-out clean adds appliance and cabinet interiors and interior windows to the full deep-clean list.

If you spend part of the year up north, we can clean before you arrive so the condo is fresh when you open the door, and again after you leave so it is ready for your return. During the months you are here, a recurring visit every week or two keeps the kitchen, the bathrooms and the floors in order, and we can pause the schedule while you are away and restart it the week you come back. Leave a note about the thermostat, the mail or plants you want watered around, and we will work around them. Your access instructions and notes stay on file, so each visit starts the same way.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists, bring their own supplies and professional-grade vacuums, and work in teams of one or two. You can ask for the same cleaner each time, subject to availability, and eco-friendly supplies are available on request.`,
    keywords: ["House cleaning Sunrise FL", "Sunrise house cleaners", "Maid service Sunrise", "Sunrise condo cleaning", "Sawgrass area house cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Condos", "55+ Community Villas", "Single-Family Homes", "Gated Communities", "Townhomes", "Apartments"],
    landmarks: ["Sawgrass Mills", "Amerant Bank Arena", "Sawgrass Expressway", "Interstate 75"],
    neighborhoods: ["East Sunrise", "Sunrise Lakes", "Sawgrass area", "West Sunrise"],
    zipCodes: ["33313", "33322", "33323", "33325", "33351"],
    nearbySlugs: ["plantation", "weston", "davie", "fort-lauderdale", "pembroke-pines"],
    cleaningChallenges: [
      {
        title: "One-Level Condos and Villas",
        description: "Single-level homes with tile throughout are vacuumed and mopped room by room, with bathrooms and kitchens cleaned in full."
      },
      {
        title: "Building and Gate Access",
        description: "Condo and gated communities have rules for parking and entry. Leave instructions on your booking and we follow them each visit."
      },
      {
        title: "Larger West-Side Homes",
        description: "More bathrooms and more floor mean more to cover. We allocate the time your home needs, so nothing is skipped."
      },
      {
        title: "Humidity",
        description: "Damp air brings mildew back to grout and caulk. Showers and tubs get a full clean every visit, and buildup is handled in a deep clean."
      }
    ],
    propertyManagerContent: "Managing condos or rental homes in Sunrise? We clean units and houses between tenants across the city's ZIP codes, following each community's access rules, with appliance and cabinet interiors and interior windows in every move-out clean."
  },
  {
    name: "Miami Lakes",
    slug: "miami-lakes",
    type: "Suburban",
    description: "House cleaning for Miami Lakes homes, townhomes and condos around its lakes and Main Street.",
    tagline: "House cleaning in Miami Lakes, a planned town on the water.",
    detailedContent: `Metla provides house cleaning in Miami Lakes, the planned town in northwest Miami-Dade County built around a chain of man-made lakes. We clean single-family homes, townhomes and condos here, on recurring schedules and as one-time deep and move-out cleans.

Miami Lakes was developed by the Graham family beginning in the early 1960s, laid out as a complete town with neighborhoods, parks, schools and a walkable town center now known as Main Street. It became an incorporated town in 2000. Homes from the 1960s through the 1980s line the lakes and the curving residential streets, with townhome and condo communities filling in around them. The town is bordered by Hialeah and Hialeah Gardens to the south and west, Miami Gardens to the east and the Broward County line to the north, with the Palmetto Expressway and Interstate 75 close by. ZIP codes 33014, 33016 and 33018 cover most homes.

Lakes and canals give Miami Lakes its character, and they also add moisture to the air all year. That humidity is behind the mildew in shower grout, the musty smell in closets during the rainy season, and the film that builds on bathroom mirrors and glass. Many older homes have terrazzo or tile floors, original bathrooms that have been updated over the years, and screened patios that bring leaves and debris to the back door.

A standard visit covers the whole home: dusting of reachable surfaces, kitchen counters and appliance exteriors, the microwave inside and out, bathrooms from toilet to tub, beds made, trash emptied, and floors vacuumed before they are mopped. A deep clean adds baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, and it works on soap scum and mildew in showers and tubs. Inside the oven, inside the fridge, cabinet interiors and interior windows are add-ons you can choose for either visit.

For townhome and condo communities, we follow association rules for parking and access, and you can leave entry instructions on your booking. When a home is sold or a lease ends, a move-in or move-out clean adds appliance and cabinet interiors and interior windows to the deep-clean list, following what landlords and agents check at the walk-through.

In a furnished home, we clean around what is in the room, and you can point out shelves, collections or fragile pieces you would rather we leave untouched. Our cleaners clean what can be reached safely, without moving heavy pieces or using ladders taller than two steps. If you are getting a family home ready to sell or to hand over to the next generation, a deep clean followed by a move-out clean once the furniture is gone covers each stage of the move, and you can tell us which rooms are still in use and which ones are already packed.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists, bring their own supplies and professional-grade vacuums, and work in teams of one or two. You can ask for the same cleaner on each visit, subject to availability, and eco-friendly supplies are available on request.`,
    keywords: ["House cleaning Miami Lakes", "Miami Lakes house cleaners", "Maid service Miami Lakes", "Miami Lakes deep cleaning", "Miami Lakes move out cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Lakefront Homes", "1960s-1980s Single-Family Homes", "Townhomes", "Condos", "Rental Homes"],
    landmarks: ["Main Street Miami Lakes", "The town's lakes and canals", "Palmetto Expressway", "Interstate 75"],
    neighborhoods: ["Main Street area", "Lakefront neighborhoods", "Townhome communities", "Condo communities"],
    zipCodes: ["33014", "33016", "33018"],
    nearbySlugs: ["doral", "miramar", "pembroke-pines", "miami"],
    cleaningChallenges: [
      {
        title: "Lakeside Humidity",
        description: "Lakes and canals keep the air damp. Grout, caulk and shower glass are cleaned every visit so mildew does not build up."
      },
      {
        title: "Terrazzo and Tile Floors",
        description: "Older homes often have terrazzo or tile. We vacuum first, then mop with safe all-purpose products; specialty stone care is on request."
      },
      {
        title: "Screened Patios",
        description: "Leaves and debris come in from screened patios. The back door and nearby floors get extra attention."
      },
      {
        title: "Association Rules",
        description: "Townhome and condo communities have access rules. Leave instructions on your booking and we follow them each visit."
      }
    ],
    propertyManagerContent: "Managing rentals in Miami Lakes? We clean houses, townhomes and condos between tenants across 33014, 33016 and 33018, with appliance and cabinet interiors and interior windows in every move-out clean."
  },
  {
    name: "Doral",
    slug: "doral",
    type: "Suburban",
    description: "House cleaning for Doral's newer condos, townhomes and gated single-family communities.",
    tagline: "House cleaning in Doral: a young city, cleaned on your schedule.",
    detailedContent: `Metla provides house cleaning in Doral, the fast-growing city in western Miami-Dade County next to Miami International Airport. We clean condos, townhomes, apartments and gated single-family homes here, on recurring schedules and as one-time deep and move-out cleans.

Doral incorporated as a city in 2003 and has grown quickly since, with new residential neighborhoods rising next to a large logistics and business district. Downtown Doral and CityPlace Doral bring shops, restaurants and newer condo and apartment buildings to the center of the city, while gated communities of single-family homes and townhomes fill much of the north and west. The airport sits to the east, Miami Springs lies to the east, Medley to the northeast, Miami Lakes is a short drive north, and Sweetwater is to the south. ZIP codes 33122, 33126, 33166, 33172 and 33178 cover the city.

Because so much of Doral is new, many homes have modern finishes: open kitchens with quartz counters and stainless appliances, large porcelain tile floors, glass shower doors and big windows. Those surfaces look sharp when clean and show every smudge, water spot and footprint when they are not. Building activity across the city adds fine dust that settles on sills and dark floors, and the year-round humidity brings mildew back to shower grout and caulk.

A standard visit covers the whole home: dusting of reachable surfaces, kitchen counters and appliance fronts, the microwave inside and out, bathrooms from toilet to shower glass, beds made, trash emptied, and every floor vacuumed and then mopped. A deep clean adds baseboards, door frames, ceiling fans, light fixtures, blinds, window sills and cabinet fronts, along with soap scum and buildup in showers and tubs. Inside the oven, inside the fridge, cabinet interiors and interior windows are add-ons you can choose when booking.

If you work long days or travel, access matters, and we plan every visit around how you want us to get in and out of the building. We follow building and community rules for parking, gates, elevators and key pickup, and you can leave entry instructions on your booking so each visit starts the same way. When a lease ends or a home is sold, a move-in or move-out clean adds appliance and cabinet interiors and interior windows to the deep-clean list.

Moving to Doral? A move-in clean before your furniture arrives means you unpack into a clean kitchen and bathrooms, with the inside of the appliances, cabinets and drawers already done. After you settle in, a recurring visit every week or two helps keep the quartz, glass and stainless steel looking their best, and a deep clean once or twice a year handles the baseboards, blinds and fans. Your access notes and preferences stay on file, and you can change the schedule as your routine changes.

Metla is licensed, bonded and insured. Our technicians follow our tested cleaning checklists, bring their own supplies and professional-grade vacuums, and work in teams of one or two. We try to send the same cleaner each visit, subject to availability, and eco-friendly supplies are available on request.`,
    keywords: ["House cleaning Doral", "Doral house cleaners", "Maid service Doral FL", "Doral condo cleaning", "Doral move out cleaning"],
    popularServiceIds: ["standard", "deep", "move-in-out"],
    housingTypes: ["Newer Condos", "Townhomes", "Apartments", "Gated Single-Family Homes", "Rental Units"],
    landmarks: ["Downtown Doral", "CityPlace Doral", "Miami International Airport"],
    neighborhoods: ["Downtown Doral", "North Doral", "West Doral", "CityPlace area"],
    zipCodes: ["33122", "33126", "33166", "33172", "33178"],
    nearbySlugs: ["miami-lakes", "miramar", "miami", "coral-gables", "pembroke-pines"],
    cleaningChallenges: [
      {
        title: "Modern Finishes",
        description: "Quartz, stainless steel, glass and porcelain show every smudge. We wipe each reachable surface and mop floors last."
      },
      {
        title: "Construction Dust",
        description: "New building across the city leaves fine dust on sills and dark floors. Sills are wiped and floors vacuumed before mopping."
      },
      {
        title: "Building and Gate Access",
        description: "Condos and gated communities have entry rules. Leave instructions on your booking and we follow them every visit."
      },
      {
        title: "Humidity",
        description: "Mildew returns to grout and caulk in the damp air. Bathrooms get a full clean each visit, and buildup is handled in a deep clean."
      }
    ],
    propertyManagerContent: "Managing condos or rentals in Doral? We clean units and homes between tenants across 33122 to 33178, following each building's access rules, with appliance and cabinet interiors and interior windows in every move-out clean."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Isabella R.",
    location: "Brickell Key",
    rating: 5,
    text: "I was hesitant to let strangers into my apartment, but Metla's vetting process put me at ease. The team was professional, uniformed, and the place looked better than when I moved in."
  },
  {
    name: "Marcus T.",
    location: "Fort Lauderdale (Airbnb Host)",
    rating: 5,
    text: "My previous cleaner missed a checkout and cost me a Superhost cycle. Metla hasn't missed a beat in 6 months. The photo verification is a game changer."
  },
  {
    name: "Sarah J.",
    location: "Coral Gables",
    rating: 5,
    text: "Finally, a company that understands 'clean'. They even did the baseboards and inside the oven without me asking. Worth every penny for the peace of mind."
  }
];