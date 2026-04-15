export const BUSINESS = {
  name: "Ciao Mein",
  tagline: "Fresh Cantonese food, made to order.",
  phone: "403-331-3363",
  phoneHref: "tel:+14033313363",
  address: {
    street: "680 Columbia Blvd W",
    city: "Lethbridge",
    region: "AB",
    postal: "T1K 5J9",
    country: "CA",
  },
  hours: [
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: null, close: null },
    { day: "Wednesday", open: "16:00", close: "20:00" },
    { day: "Thursday", open: "16:00", close: "20:00" },
    { day: "Friday", open: "16:00", close: "20:00" },
    { day: "Saturday", open: "16:00", close: "20:00" },
    { day: "Sunday", open: "16:00", close: "20:00" },
  ],
  rating: 4.2,
  facebook: "https://www.facebook.com/CiaoMeinLethbridge",
  siteUrl: "https://ciaomein.ca",
  // REVIEW: Replace with the owner's actual Formspree form IDs
  formspreeContact: "https://formspree.io/f/your-contact-id",
  formspreeCatering: "https://formspree.io/f/your-catering-id",
  // REVIEW: Paste Google Maps embed src from share → embed
  mapsEmbedSrc:
    "https://www.google.com/maps?q=680+Columbia+Blvd+W,+Lethbridge,+AB+T1K+5J9&output=embed",
  mapsLinkHref:
    "https://www.google.com/maps/dir/?api=1&destination=680+Columbia+Blvd+W+Lethbridge+AB+T1K+5J9",
};

export function formattedAddress(): string {
  const a = BUSINESS.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postal}`;
}

export function formatPrice(value: number, currency = "CAD"): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(value);
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type HoursSummary = {
  label: string;
  range: string;
};

export function summarizedHours(): HoursSummary[] {
  // Wed–Sun 4:00 PM – 8:00 PM; Mon–Tue closed
  return [
    { label: "Monday – Tuesday", range: "Closed" },
    { label: "Wednesday – Sunday", range: "4:00 PM – 8:00 PM" },
  ];
}
