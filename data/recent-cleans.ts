/**
 * Recent Cleans — one entry per job photo, shown on /recent-cleans, on the matching
 * focus-area page and on the matching service page. Built the same way as the San Diego site.
 *
 * THE OWNER'S GATE: every entry is approved by the owner — photo, words and area label
 * together — before it is published. Only entries with `approved: true` are ever returned
 * by the helpers below. `approved` is set from the owner's answer; never change it here.
 *
 * SAFETY SWITCH: the /recent-cleans page, every link to it, its sitemap entry and every
 * Recent Cleans block exist only when at least RECENT_CLEANS_MIN_TO_PUBLISH entries are approved.
 * Below that the route is not found and nothing links to it.
 *
 * OWNER'S RULE: Metla cleans in every focus area, and a photo is an example of the work,
 * not tied to where or when it was taken. Each entry sits on one focus-area page and its
 * words describe our cleans in that area in general — never which home the photo shows.
 * Captions are the owner's words, copied exactly: two paragraphs (the feeling, with no place
 * in it; then where the service is available). Month and year only; never the client, the
 * cleaner, the building, the street or the price; no promised outcomes; never how long a job took.
 * Photos: whole rooms, 16:9, saved without camera or location data; file names carry room,
 * type of clean and a number, no place name.
 * Alt text: "<room> after a <type> clean by Metla House Cleaning, serving <Area>".
 *
 * Local preview: RECENT_CLEANS_PREVIEW=1 (server-side env var) treats every entry
 * as approved so the page can be checked before the owner approves anything.
 * Never set it in production.
 */

export interface RecentCleanPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Optional CSS object-position for the 16:9 frame (e.g. 'center 70%') when the middle crop cuts the subject. */
  position?: string;
}

export interface RecentClean {
  /** Stable id; the number is what the owner approves by. */
  id: string;
  /** Year and month only, e.g. '2026-11'. */
  month: string;
  /** Focus-area page (constants.ts FOCUS_AREA_SLUGS) this entry sits on. */
  areaSlug?: string;
  /** Area name shown on the entry. */
  areaLabel: string;
  serviceSlug: string;
  serviceLabel: string;
  photos: RecentCleanPhoto[];
  /** The owner's two-part caption (paragraphs split by a blank line): the feeling, with no place in it;
   *  then where the service is available. */
  text: string;
  approved: boolean;
  /** ISO date the owner approved it (set together with approved: true). */
  approvedDate?: string;
  /** Photo-door ids, used to mark the photos as used on the web. */
  sourcePhotoIds: string[];
}

export const RECENT_CLEANS_MIN_TO_PUBLISH = 8;

const DIR = '/recent-cleans/2026-11';
const DIR_2026_12 = '/recent-cleans/2026-12';

export const RECENT_CLEANS: RecentClean[] = [
  {
    id: 'rc-mia-2026-11-01',
    month: '2026-11',
    areaSlug: 'pembroke-pines',
    areaLabel: 'Pembroke Pines',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-01.jpg`, width: 960, height: 540, alt: 'Living room after a standard clean by Metla House Cleaning, serving Pembroke Pines' }],
    text: 'The living room is where the day ends. When it is already clean, you sit down sooner and stay longer.\n\nWe offer standard cleaning in Pembroke Pines and the cities around it, including Miramar, Cooper City and Davie, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwcrsr58000xl508pafgov5b'],
  },
  {
    id: 'rc-mia-2026-11-02',
    month: '2026-11',
    areaSlug: 'pembroke-pines',
    areaLabel: 'Pembroke Pines',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/kitchen-deep-clean-02.jpg`, width: 1280, height: 720, alt: 'Kitchen after a deep clean by Metla House Cleaning, serving Pembroke Pines' }],
    text: 'A kitchen this clean makes you want to cook something. People drift in, lean on the counter, and stay to talk.\n\nDeep cleaning is available in Pembroke Pines and across Broward County, as a one-time visit or as the first clean before a regular schedule.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwg1uzjo0033jg07vef22rrg'],
  },
  {
    id: 'rc-mia-2026-11-03',
    month: '2026-11',
    areaSlug: 'pembroke-pines',
    areaLabel: 'Pembroke Pines',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/kitchen-move-out-clean-03.jpg`, width: 960, height: 540, alt: 'Kitchen after a move-out clean by Metla House Cleaning, serving Pembroke Pines' }],
    text: 'Moving day goes better when the kitchen is clean before the boxes arrive. You put the first plate away and it already feels like yours.\n\nWe do move-in and move-out cleaning in Pembroke Pines, Miramar and the rest of South Florida, in houses, condos and apartments.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwjuc34y000ejk078sbnap6f'],
  },
  {
    id: 'rc-mia-2026-11-04',
    month: '2026-11',
    areaSlug: 'miramar',
    areaLabel: 'Miramar',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/dining-room-standard-clean-04.jpg`, width: 1280, height: 720, alt: 'Dining room after a standard clean by Metla House Cleaning, serving Miramar' }],
    text: 'You open the door and the house is already in order. The rest of the evening belongs to you.\n\nStandard cleaning is available in Miramar, Pembroke Pines and the rest of west Broward, weekly or every other week.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwgvr3i9009kjp08c771prsr'],
  },
  {
    id: 'rc-mia-2026-11-05',
    month: '2026-11',
    areaSlug: 'miramar',
    areaLabel: 'Miramar',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bedroom-move-out-clean-05.jpg`, width: 960, height: 540, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving Miramar' }],
    text: 'A clean, empty room is full of plans. You stand in the doorway and start deciding where the bed goes.\n\nWe do move-in and move-out cleaning in Miramar and all over Broward County, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwjucrhl000yjk07gdinezef'],
  },
  {
    id: 'rc-mia-2026-11-06',
    month: '2026-11',
    areaSlug: 'davie',
    areaLabel: 'Davie',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-06.jpg`, width: 960, height: 540, alt: 'Living room after a standard clean by Metla House Cleaning, serving Davie' }],
    text: 'Saturday morning feels longer when the house is already done. There is coffee, there is the couch, and there is nowhere you need to be.\n\nWe offer standard cleaning in Davie and nearby Cooper City, Plantation and Pembroke Pines, on a weekly, every-other-week or monthly schedule.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwcvpyin001ol608f48mwbm1'],
  },
  {
    id: 'rc-mia-2026-11-07',
    month: '2026-11',
    areaSlug: 'davie',
    areaLabel: 'Davie',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/living-room-deep-clean-07.jpg`, width: 1280, height: 720, alt: 'Living room after a deep clean by Metla House Cleaning, serving Davie' }],
    text: 'After a deep clean the whole house feels lighter. You notice it in the morning, and your guests notice it at the door.\n\nDeep cleaning is available in Davie and across South Florida, once or a few times a year.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwil8sp2003vlb08ducb66ij'],
  },
  {
    id: 'rc-mia-2026-11-08',
    month: '2026-11',
    areaSlug: 'cooper-city',
    areaLabel: 'Cooper City',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/bedroom-standard-clean-08.jpg`, width: 1280, height: 720, alt: 'Bedroom after a standard clean by Metla House Cleaning, serving Cooper City' }],
    text: 'A made bed in a fresh room is a small luxury on a weeknight. You turn in early and sleep well.\n\nStandard cleaning is available in Cooper City, Davie, Pembroke Pines and the rest of Broward County.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwgymmmf000dl608tbjaoter'],
  },
  {
    id: 'rc-mia-2026-11-09',
    month: '2026-11',
    areaSlug: 'cooper-city',
    areaLabel: 'Cooper City',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/living-room-deep-clean-09.jpg`, width: 1280, height: 720, alt: 'Living room after a deep clean by Metla House Cleaning, serving Cooper City' }],
    text: 'Having people over is easy when the house is ready before you are. The door opens, and you get to enjoy your own party.\n\nWe do deep cleaning in Cooper City and the neighborhoods around it, as a one-time visit or ahead of a busy season.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwgyl84u00d4jp082uq9m95t'],
  },
  {
    id: 'rc-mia-2026-11-10',
    month: '2026-11',
    areaSlug: 'plantation',
    areaLabel: 'Plantation',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/living-room-deep-clean-10.jpg`, width: 1280, height: 720, alt: 'Living room after a deep clean by Metla House Cleaning, serving Plantation' }],
    text: 'Some evenings the best plan is to stay in. A fresh living room makes that an easy choice.\n\nDeep cleaning is available in Plantation, Sunrise, Davie and across Broward County, as a one-time visit or before a regular schedule starts.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwil6sta0020lb08hh41t3hk'],
  },
  {
    id: 'rc-mia-2026-11-11',
    month: '2026-11',
    areaSlug: 'plantation',
    areaLabel: 'Plantation',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/living-room-move-out-clean-11.jpg`, width: 960, height: 540, alt: 'Living room after a move-out clean by Metla House Cleaning, serving Plantation' }],
    text: 'The last walk-through is a good moment when the floors shine. You take one more look and close the door proud of how you left it.\n\nWe do move-in and move-out cleaning in Plantation and all over South Florida, in houses, townhomes and apartments.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwb69uub0009jt08bghz7avu'],
  },
  {
    id: 'rc-mia-2026-11-12',
    month: '2026-11',
    areaSlug: 'sunrise',
    areaLabel: 'Sunrise',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/dining-room-standard-clean-12.jpg`, width: 960, height: 540, alt: 'Dining room after a standard clean by Metla House Cleaning, serving Sunrise' }],
    text: 'The dining table gets used more when the room around it feels good. Lunch runs into the afternoon, and nobody is in a hurry.\n\nWe offer standard cleaning in Sunrise, Plantation and Weston, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwlawics0022js087iqu2q2s'],
  },
  {
    id: 'rc-mia-2026-11-13',
    month: '2026-11',
    areaSlug: 'sunrise',
    areaLabel: 'Sunrise',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental cleaning',
    photos: [{ src: `${DIR}/sitting-room-vacation-rental-clean-13.jpg`, width: 960, height: 540, alt: 'Sitting room after a vacation rental clean by Metla House Cleaning, serving Sunrise' }],
    text: 'Guests remember the first five minutes. They set their bags down, look around, and decide they like it here.\n\nWe handle vacation rental turnovers between stays in Sunrise and across Broward and Miami-Dade, for owners and property managers.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwi9ggi2007tjn08ehxnyr6x'],
  },
  {
    id: 'rc-mia-2026-11-14',
    month: '2026-11',
    areaSlug: 'weston',
    areaLabel: 'Weston',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/kitchen-standard-clean-14.jpg`, width: 1280, height: 720, alt: 'Kitchen after a standard clean by Metla House Cleaning, serving Weston' }],
    text: 'The first coffee of the day is better in a clean kitchen. You stand at the counter a minute longer than you need to.\n\nStandard cleaning is available in Weston and nearby Sunrise, Davie and Pembroke Pines, on a weekly or every-other-week schedule.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwil9el7004jlb08ddtwyew0'],
  },
  {
    id: 'rc-mia-2026-11-15',
    month: '2026-11',
    areaSlug: 'weston',
    areaLabel: 'Weston',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/dining-room-deep-clean-15.jpg`, width: 960, height: 540, alt: 'Dining room after a deep clean by Metla House Cleaning, serving Weston' }],
    text: 'The holidays are easier to enjoy when the house is ready early. You set the table and wait for the doorbell.\n\nWe do deep cleaning in Weston and across Broward County, as a one-time visit before guests arrive or a few times a year.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwicf6wt0001ig08xkn98e9p'],
  },
  {
    id: 'rc-mia-2026-11-16',
    month: '2026-11',
    areaSlug: 'miami-lakes',
    areaLabel: 'Miami Lakes',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-16.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Miami Lakes' }],
    text: 'A clean home is easy to come back to. You walk in, the couch is waiting, and the workday is behind you.\n\nWe offer standard cleaning in Miami Lakes, Doral and the rest of northwest Miami-Dade, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwgylb1p00ddjp086na4hves'],
  },
  {
    id: 'rc-mia-2026-11-17',
    month: '2026-11',
    areaSlug: 'miami-lakes',
    areaLabel: 'Miami Lakes',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bedroom-move-out-clean-17.jpg`, width: 960, height: 540, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving Miami Lakes' }],
    text: 'The first night in a new place is better when it was cleaned before you arrived. You unpack one box, then another, and it starts to feel like home.\n\nMove-in and move-out cleaning is available in Miami Lakes and across Miami-Dade and Broward, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwiemlfe000ojs081gglhznr'],
  },
  {
    id: 'rc-mia-2026-11-18',
    month: '2026-11',
    areaSlug: 'doral',
    areaLabel: 'Doral',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental cleaning',
    photos: [{ src: `${DIR}/living-room-vacation-rental-clean-18.jpg`, width: 960, height: 540, alt: 'Living room after a vacation rental clean by Metla House Cleaning, serving Doral' }],
    text: 'A good stay starts at the front door. Your guests walk in, like what they see, and message you to say so.\n\nWe handle vacation rental turnovers in Doral and all over Miami, between every stay.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwiiejbq0005i6087olpr7ot'],
  },
  {
    id: 'rc-mia-2026-11-19',
    month: '2026-11',
    areaSlug: 'doral',
    areaLabel: 'Doral',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/bathroom-deep-clean-19.jpg`, width: 960, height: 540, alt: 'Bathroom after a deep clean by Metla House Cleaning, serving Doral' }],
    text: 'A fresh bathroom makes an ordinary morning feel a little like a hotel. You take your time, and the day starts well.\n\nDeep cleaning is available in Doral, Miami Lakes and across Miami-Dade, as a one-time visit or as the first clean before a regular schedule.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwlavw900011lf08aqwpaigj'],
  },
  {
    id: 'rc-mia-2026-11-20',
    month: '2026-11',
    areaSlug: 'miramar',
    areaLabel: 'Miramar',
    serviceSlug: 'post-construction-cleaning-miami',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/living-room-post-construction-clean-20.jpg`, width: 960, height: 540, alt: 'Living room after a post-construction clean by Metla House Cleaning, serving Miramar' }],
    text: 'A finished renovation is a good thing to walk through. You go from room to room and like every one of them.\n\nWe do post-construction cleaning in Miramar, Pembroke Pines and across Broward County, after a remodel or a renovation.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwed70vw0012l008ah2pfkch'],
  },
  {
    id: 'rc-mia-2026-11-21',
    month: '2026-11',
    areaSlug: 'weston',
    areaLabel: 'Weston',
    serviceSlug: 'post-construction-cleaning-miami',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/kitchen-post-construction-clean-21.jpg`, width: 960, height: 540, alt: 'Kitchen after a post-construction clean by Metla House Cleaning, serving Weston' }],
    text: 'A new kitchen is worth seeing at its best. You turn on the lights, and it looks the way you planned it.\n\nPost-construction cleaning is available in Weston, Sunrise, Davie and the rest of South Florida, once the work is finished.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwecyumz000ijm08t0lw0rq7'],
  },
  {
    id: 'rc-mia-2026-11-22',
    month: '2026-11',
    areaSlug: 'doral',
    areaLabel: 'Doral',
    serviceSlug: 'post-construction-cleaning-miami',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/bedroom-post-construction-clean-22.jpg`, width: 960, height: 540, alt: 'Bedroom after a post-construction clean by Metla House Cleaning, serving Doral' }],
    text: 'A freshly finished room is worth a minute before the furniture comes back. You stand in the middle of it and take it in.\n\nWe offer post-construction cleaning in Doral, Miami Lakes and across Miami-Dade, before you move back in.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwed58lm002al607iwnsnb2e'],
  },
  {
    id: 'rc-mia-2026-12-01',
    month: '2026-12',
    areaSlug: 'pembroke-pines',
    areaLabel: 'Pembroke Pines',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-standard-clean-01.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Pembroke Pines' }],
    text: 'The best seat in the house is easier to enjoy when nothing around it needs doing. You sit down and stay down.\n\nWe offer standard cleaning in Pembroke Pines, Miramar, Cooper City and across west Broward, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx3tenae000tl507t25icm88'],
  },
  {
    id: 'rc-mia-2026-12-02',
    month: '2026-12',
    areaSlug: 'miramar',
    areaLabel: 'Miramar',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/kitchen-standard-clean-02.jpg`, width: 1280, height: 720, alt: 'Kitchen after a standard clean by Metla House Cleaning, serving Miramar' }],
    text: 'Weeknight dinners are simpler in a kitchen that is ready for you. You walk in, start cooking, and nobody has to clear a space first.\n\nStandard cleaning is available in Miramar, Pembroke Pines and the rest of Broward County, on a weekly or every-other-week schedule.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwz7kaq10005l808rpu05erl'],
  },
  {
    id: 'rc-mia-2026-12-03',
    month: '2026-12',
    areaSlug: 'cooper-city',
    areaLabel: 'Cooper City',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/bedroom-standard-clean-03.jpg`, width: 1280, height: 720, alt: 'Bedroom after a standard clean by Metla House Cleaning, serving Cooper City' }],
    text: 'A calm bedroom makes the end of the day feel earned. You close the door and the day is over.\n\nWe do standard cleaning in Cooper City, Davie, Pembroke Pines and nearby, every week, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx6wuaw5000ajv07mrgxki7t'],
  },
  {
    id: 'rc-mia-2026-12-04',
    month: '2026-12',
    areaSlug: 'davie',
    areaLabel: 'Davie',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR_2026_12}/dining-room-deep-clean-04.jpg`, width: 1280, height: 720, alt: 'Dining room after a deep clean by Metla House Cleaning, serving Davie' }],
    text: 'Some dinners run long because nobody wants to leave the table. A fresh, bright room has a lot to do with it.\n\nDeep cleaning is available in Davie, Plantation, Cooper City and across South Florida, as a one-time visit or ahead of the holidays.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx5no1pu000dla08inikx5fo'],
  },
  {
    id: 'rc-mia-2026-12-05',
    month: '2026-12',
    areaSlug: 'plantation',
    areaLabel: 'Plantation',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-deep-clean-05.jpg`, width: 1280, height: 720, alt: 'Living room after a deep clean by Metla House Cleaning, serving Plantation' }],
    text: 'When family visits, the living room is where everyone ends up. It feels good to have it looking its best.\n\nWe do deep cleaning in Plantation, Sunrise and across Broward County, as a one-time visit or before a regular schedule starts.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwo15qvj0001js07v7vx2yzs'],
  },
  {
    id: 'rc-mia-2026-12-06',
    month: '2026-12',
    areaSlug: 'sunrise',
    areaLabel: 'Sunrise',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-standard-clean-06.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Sunrise' }],
    text: 'Company is more fun when you are not thinking about the house. You pour the coffee and enjoy the visit.\n\nStandard cleaning is available in Sunrise, Plantation, Weston and the rest of Broward County, weekly or every other week.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwpi24is002il5087pjmajms'],
  },
  {
    id: 'rc-mia-2026-12-07',
    month: '2026-12',
    areaSlug: 'weston',
    areaLabel: 'Weston',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/kitchen-standard-clean-07.jpg`, width: 1280, height: 720, alt: 'Kitchen after a standard clean by Metla House Cleaning, serving Weston' }],
    text: 'Everyone gathers in the kitchen sooner or later. When it looks like this, you are happy to let them.\n\nWe offer standard cleaning in Weston and nearby Sunrise, Davie and Pembroke Pines, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx3tg4yl003djy08hbtggbf0'],
  },
  {
    id: 'rc-mia-2026-12-08',
    month: '2026-12',
    areaSlug: 'miami-lakes',
    areaLabel: 'Miami Lakes',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR_2026_12}/bedroom-move-out-clean-08.jpg`, width: 1280, height: 720, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving Miami Lakes' }],
    text: 'An empty room is full of plans. It is a good feeling to start them in a place that is ready for you.\n\nMove-in and move-out cleaning is available in Miami Lakes, Doral and across Miami-Dade and Broward, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx6co0ln002iku08fg8efn1r'],
  },
  {
    id: 'rc-mia-2026-12-09',
    month: '2026-12',
    areaSlug: 'doral',
    areaLabel: 'Doral',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/bathroom-standard-clean-09.jpg`, width: 1280, height: 720, alt: 'Bathroom after a standard clean by Metla House Cleaning, serving Doral' }],
    text: 'A fresh bathroom is a small treat you get every day. It makes early mornings a little kinder.\n\nWe do standard cleaning in Doral, Miami Lakes and the rest of northwest Miami-Dade, every week or every other week.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx3tayym0019ky0774937v5i'],
  },
  {
    id: 'rc-mia-2026-12-10',
    month: '2026-12',
    areaSlug: 'weston',
    areaLabel: 'Weston',
    serviceSlug: 'post-construction-cleaning-miami',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR_2026_12}/bathroom-post-construction-clean-10.jpg`, width: 1280, height: 720, alt: 'Bathroom after a post-construction clean by Metla House Cleaning, serving Weston' }],
    text: 'New tile and new fixtures look their best once the dust is gone. You turn on the light and see it the way you pictured it.\n\nPost-construction cleaning is available in Weston, Davie, Sunrise and the rest of South Florida, once the work is finished.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxtbyrvm001di908i0mltvpn'],
  },
  {
    id: 'rc-mia-2026-12-11',
    month: '2026-12',
    areaSlug: 'pembroke-pines',
    areaLabel: 'Pembroke Pines',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/bathroom-standard-clean-11.jpg`, width: 1280, height: 720, alt: 'Bathroom after a standard clean by Metla House Cleaning, serving Pembroke Pines' }],
    text: 'Getting ready is quicker in a bathroom that is already clean. You are out the door on time and in a good mood.\n\nWe offer standard cleaning in Pembroke Pines, Miramar, Cooper City and across west Broward, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxteneiw000ojq08eptsljey'],
  },
  {
    id: 'rc-mia-2026-12-12',
    month: '2026-12',
    areaSlug: 'davie',
    areaLabel: 'Davie',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/bedroom-standard-clean-12.jpg`, width: 1280, height: 720, alt: 'Bedroom after a standard clean by Metla House Cleaning, serving Davie' }],
    text: 'A clean bedroom is the easy part of the day. You lie down and there is nothing left to think about.\n\nStandard cleaning is available in Davie, Cooper City, Plantation and across Broward County, weekly or every other week.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxwgmtb2000ujm07iapju2yl'],
  },
  {
    id: 'rc-mia-2026-12-13',
    month: '2026-12',
    areaSlug: 'cooper-city',
    areaLabel: 'Cooper City',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-standard-clean-13.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Cooper City' }],
    text: 'Movie night starts sooner when the living room is ready. Everyone picks a seat and the evening is on.\n\nWe do standard cleaning in Cooper City, Davie, Pembroke Pines and nearby, every week, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxzb4f7l000ala08oq0full2'],
  },
  {
    id: 'rc-mia-2026-12-14',
    month: '2026-12',
    areaSlug: 'miramar',
    areaLabel: 'Miramar',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-standard-clean-14.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Miramar' }],
    text: 'December is easier in a house that is already clean. You have time for the people who come by.\n\nStandard cleaning is available in Miramar, Pembroke Pines and the rest of Broward County, on a weekly or every-other-week schedule.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxwgyaw50003l608dni27mts'],
  },
  {
    id: 'rc-mia-2026-12-15',
    month: '2026-12',
    areaSlug: 'plantation',
    areaLabel: 'Plantation',
    serviceSlug: 'deep-cleaning-miami',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR_2026_12}/dining-room-deep-clean-15.jpg`, width: 1280, height: 720, alt: 'Dining room after a deep clean by Metla House Cleaning, serving Plantation' }],
    text: 'Big dinners are more fun when the house is ready first. You pour the drinks and let the evening run long.\n\nDeep cleaning is available in Plantation, Sunrise, Davie and across South Florida, as a one-time visit or before a regular schedule.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxs6v2fq001il908jcyyifea'],
  },
  {
    id: 'rc-mia-2026-12-16',
    month: '2026-12',
    areaSlug: 'sunrise',
    areaLabel: 'Sunrise',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental cleaning',
    photos: [{ src: `${DIR_2026_12}/bedroom-vacation-rental-clean-16.jpg`, width: 1280, height: 720, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Sunrise' }],
    text: 'Guests sleep well in a room that feels fresh. They wake up rested and glad they booked it.\n\nWe handle vacation rental turnovers between stays in Sunrise, Plantation and across Broward and Miami-Dade, for owners and property managers.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmy3ezlwu001ojk08v6h5oor3'],
  },
  {
    id: 'rc-mia-2026-12-17',
    month: '2026-12',
    areaSlug: 'miami-lakes',
    areaLabel: 'Miami Lakes',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-move-out-clean-17.jpg`, width: 1280, height: 720, alt: 'Living room after a move-out clean by Metla House Cleaning, serving Miami Lakes' }],
    text: 'New keys feel better when the place is clean. You walk in, open the blinds, and start making it yours.\n\nMove-in and move-out cleaning is available in Miami Lakes, Doral and across Miami-Dade and Broward, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmx6cm37b001uku0840dmdys2'],
  },
  {
    id: 'rc-mia-2026-12-18',
    month: '2026-12',
    areaSlug: 'doral',
    areaLabel: 'Doral',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/dining-room-standard-clean-18.jpg`, width: 1280, height: 720, alt: 'Dining room after a standard clean by Metla House Cleaning, serving Doral' }],
    text: 'A bright room is a good place for a slow morning. You sit down with breakfast and the day can wait.\n\nWe do standard cleaning in Doral, Miami Lakes and the rest of northwest Miami-Dade, every week or every other week.',
    approved: true,
    approvedDate: '2026-12-28',
    sourcePhotoIds: ['cmxy2exma0012ju086ukm00kc'],
  },
];

function previewOn(): boolean {
  return process.env.RECENT_CLEANS_PREVIEW === '1';
}

const byNewest = (a: RecentClean, b: RecentClean) =>
  b.month.localeCompare(a.month) || b.id.localeCompare(a.id);

const isPostConstruction = (e: RecentClean) => e.serviceSlug.startsWith('post-construction');

/** Approved entries only, newest first. (Local preview: every entry.) */
export function getApprovedRecentCleans(): RecentClean[] {
  const preview = previewOn();
  return RECENT_CLEANS.filter((e) => e.approved || preview).sort(byNewest);
}

/** True when the public page, its links and its sitemap entry may exist. */
export function isRecentCleansPublic(): boolean {
  return getApprovedRecentCleans().length >= RECENT_CLEANS_MIN_TO_PUBLISH;
}

/** Approved entries for one location page (empty unless the page is public): the newest `limit`,
 *  with the area's post-construction entry among them when it has one. */
export function getRecentCleansForArea(areaSlug: string, limit = 3): RecentClean[] {
  if (!isRecentCleansPublic()) return [];
  const all = getApprovedRecentCleans().filter((e) => e.areaSlug === areaSlug);
  const top = all.slice(0, limit);
  const pc = all.find(isPostConstruction);
  if (pc && !top.some(isPostConstruction) && limit > 0) top[top.length - 1] = pc;
  return top;
}

/** Approved entries for one service page (empty unless the page is public): newest first,
 *  one per area while there are areas left, then the next newest to fill up to `limit`. */
export function getRecentCleansForService(serviceSlug: string, limit = 4): RecentClean[] {
  if (!isRecentCleansPublic()) return [];
  const all = getApprovedRecentCleans().filter((e) => e.serviceSlug === serviceSlug);
  const picked: RecentClean[] = [];
  const areas = new Set<string>();
  for (const e of all) {
    if (picked.length >= limit) break;
    const area = e.areaSlug ?? e.areaLabel;
    if (!areas.has(area)) {
      areas.add(area);
      picked.push(e);
    }
  }
  for (const e of all) {
    if (picked.length >= limit) break;
    if (!picked.includes(e)) picked.push(e);
  }
  return picked;
}

/** Newest approval date, for the sitemap. */
export function getRecentCleansLastModified(): Date | undefined {
  const dates = getApprovedRecentCleans()
    .map((e) => e.approvedDate)
    .filter((d): d is string => Boolean(d))
    .sort();
  return dates.length ? new Date(dates[dates.length - 1]) : undefined;
}

/** "November 2026" from "2026-11". */
export function formatMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
