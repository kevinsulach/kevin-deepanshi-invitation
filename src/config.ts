export type ScheduleItem = {
  time: string;
  title: string;
  mapUrl?: string;
};

export type ScheduleVenue = {
  name: string;
  address?: string;
  mapUrl?: string;
};

export type ScheduleDay = {
  date: string; // YYYY-MM-DD
  title: string;
  subtitle?: string;
  tagline?: string;
  items?: ScheduleItem[];
  note?: string; // Shown when no times are listed yet.
  venue?: ScheduleVenue;
};

export type ScheduleSide = {
  id: string;
  label: string;
  family?: string;
  days: ScheduleDay[];
};

const VENUE_ADDRESS = "24 Najafgarh Rd, Block C, Najafgarh Road Industrial Area, New Delhi 110015";
const VENUE_MAP =
  "https://www.google.com/maps/search/?api=1&query=Majestic%20Crown%20Banquet%20Najafgarh%20Road%20New%20Delhi";
const HOME_ADDRESS = "WZ-85, Gali No. 7A, Virender Nagar, Janakpuri, New Delhi";
const HOME_MAP =
  "https://www.google.com/maps/search/?api=1&query=WZ-85%2C%20Gali%20No.%207A%2C%20Virender%20Nagar%2C%20Janakpuri%2C%20New%20Delhi";
const GURUDWARA_MAP =
  "https://www.google.com/maps/search/?api=1&query=Bali%20Nagar%20Gurudwara%2C%20New%20Delhi";
const DEEPANSHI_HOME_ADDRESS = "House No. 17A, Ground Floor, Pocket E, Block F, Sector 27, Noida 201301";
const DEEPANSHI_HOME_MAP =
  "https://www.google.com/maps/search/?api=1&query=17A%2C%20Pocket%20E%2C%20Block%20F%2C%20Sector%2027%2C%20Noida%20201301";

// Wedding details. Edit these to personalize the card.
export const WEDDING = {
  groom: "Kevin",
  bride: "Deepanshi",

  // Include the UTC offset so the countdown is the same in every time zone.
  dateISO: "2027-01-22T12:00:00+05:30" as string | null,
  endISO: "2027-01-22T17:30:00+05:30" as string | null, // Used for the calendar entry.
  timeZone: "Asia/Kolkata",
  ceremonyLabel: "Marriage Ceremony",
  ceremonyTime: "12:00 noon",
  venue: "Majestic Crown Banquet",
  address: VENUE_ADDRESS,
  city: "New Delhi",
  headline: "We're getting married!",
  note: "Formal invitation to follow",

  // Invitation section revealed below the countdown.
  onkar: "ੴ",
  blessing: "With the blessings of Waheguru",
  familiesIntro: "Together with their families",
  families: [
    "Mrs. Kamaljeet Kaur & Mr. Ajaypal Singh",
    "Mrs. Anita Thakur & Mr. Ajay Thakur",
  ],
  familiesRequest: "request the pleasure of your company at the wedding of their children",
  celebrationsLabel: "Three days of celebration",
  celebrations: "20 · 21 · 22 January 2027",
  closingNote: "Your presence is our blessing",

  // Celebrations section with a tab for each side of the family.
  // Each day lists its functions, times and venue; a day with no items shows
  // its note (or "Time & venue to be announced").
  schedule: {
    title: "The Celebrations",
    intro: "Three days of love, prayer & togetherness",
    closing: "With love, the Singh & Thakur families",
    sides: [
      {
        id: "deepanshi",
        label: "Deepanshi's side",
        family: "Thakur family",
        days: [
          {
            date: "2027-01-20",
            title: "Mehndi & Sangeet Night",
            tagline: "Followed by dinner",
            items: [{ time: "4:00 PM", title: "Mehndi, sangeet & dancing" }],
            venue: { name: "At Deepanshi's home", address: DEEPANSHI_HOME_ADDRESS, mapUrl: DEEPANSHI_HOME_MAP },
          },
          {
            date: "2027-01-21",
            title: "Haldi",
            tagline: "Followed by lunch",
            items: [{ time: "12:00 PM", title: "Haldi ceremony" }],
            venue: { name: "At Deepanshi's home", address: DEEPANSHI_HOME_ADDRESS, mapUrl: DEEPANSHI_HOME_MAP },
          },
          {
            date: "2027-01-22",
            title: "The Wedding",
            subtitle: "Choora Ceremony · Laavan Phere · Anand Karaj · Vidai",
            items: [
              { time: "5:00 AM", title: "Choora Ceremony at Deepanshi's home", mapUrl: DEEPANSHI_HOME_MAP },
              { time: "9:30 AM", title: "Laavan Phere at Bali Nagar Gurudwara", mapUrl: GURUDWARA_MAP },
              { time: "12:00 PM", title: "Marriage Ceremony at Majestic Crown" },
              { time: "5:00 PM", title: "Doli / Vidai" },
            ],
            venue: { name: "Majestic Crown Banquet", address: VENUE_ADDRESS, mapUrl: VENUE_MAP },
          },
        ],
      },
      {
        id: "kevin",
        label: "Kevin's side",
        family: "Singh family",
        days: [
          {
            date: "2027-01-20",
            title: "Paath Day",
            subtitle: "Sukhmani Sahib Path · Guru ka Langar · Jaggo",
            items: [
              { time: "11:30 AM", title: "Sukhmani Sahib Path" },
              { time: "1:00 PM", title: "Guru ka Langar" },
              { time: "8:00 PM", title: "Jaggo Night" },
            ],
            venue: { name: "At the family home", address: HOME_ADDRESS, mapUrl: HOME_MAP },
          },
          {
            date: "2027-01-21",
            title: "Haldi Ceremony & Lunch",
            tagline: "A morning of turmeric, laughter & a shared meal",
            items: [{ time: "12:00 PM", title: "Haldi followed by lunch" }],
            venue: { name: "At the family home", address: HOME_ADDRESS, mapUrl: HOME_MAP },
          },
          {
            date: "2027-01-22",
            title: "The Wedding",
            subtitle: "Sehra Bandi · Laavan Phere · Anand Karaj · Vidai",
            items: [
              { time: "8:00 AM", title: "Sehra Bandi at home" },
              { time: "9:30 AM", title: "Laavan Phere at Bali Nagar Gurudwara", mapUrl: GURUDWARA_MAP },
              { time: "12:00 PM", title: "Marriage Ceremony at Majestic Crown" },
              { time: "5:00 PM", title: "Doli / Vidai" },
            ],
            venue: { name: "Majestic Crown Banquet", address: VENUE_ADDRESS, mapUrl: VENUE_MAP },
          },
        ],
      },
    ] as ScheduleSide[],
  },

  // Relative paths work on GitHub Pages, including repository subpaths.
  // Square photos (640 × 640 JPG or larger) work best.
  photos: [
    "./images/strip-1.jpg",
    "./images/strip-2.jpg", // The middle photo is visible through the pocket.
    "./images/strip-3.jpg",
  ] as const,

  // Background music. Set music to "" to hide the music button.
  music: "./music/wedding.mp3",
  musicVolume: 0.55,

  mapUrl: VENUE_MAP,
  // Used by the WhatsApp share button. Update this if the site moves to a new address.
  siteUrl: "https://kevinsulach.github.io/kevin-deepanshi-invitation/",
  replyUrl: "", // Optional guest address or RSVP form link.
  contactEmail: "",
};
