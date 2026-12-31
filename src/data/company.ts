/** Single source of truth for business/contact details (not translated). */
export const company = {
  name: "Hack N Klick Tech",
  badge: "HK Tech",
  /** Brand domain listed in the business brief. */
  brandDomain: "https://hk.myanmardev.com",
  /** Host actually served by GitHub Pages (see public/CNAME). */
  siteUrl: "https://hacknklick.myanmardev.com",
  addressLines: [
    "Building 20, Tharyaraye 3 Street",
    "Mayangone Township, Yangon, Myanmar",
  ],
  addressOneLine: "Building 20, Tharyaraye 3 Street, Mayangone Township, Yangon, Myanmar",
  /** Display format */
  phone: "09786579514",
  phoneHref: "tel:+959786579514",
  email: "hktech@myanmardev.com",
  emailHref: "mailto:hktech@myanmardev.com",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Mayangone+Township,+Yangon,+Myanmar",
  mapsEmbed:
    "https://www.google.com/maps?q=Mayangone+Township,+Yangon,+Myanmar&z=14&output=embed",
} as const;
