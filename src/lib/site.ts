// Single source of truth for business details. Import from here everywhere;
// never hard-code the domain, phone or email in components.
export const SITE = {
  name: "Zentric Technologies",
  shortName: "Zentric",
  url: "https://zentrictechnologies.in",
  description:
    "Zentric Technologies is a website development, mobile app development and digital marketing company in Ahmedabad, serving businesses across India and worldwide.",
  phone: "+91-9925990550",
  phoneDisplay: "+91 99259 90550",
  phoneHref: "tel:+919925990550",
  whatsapp: "https://wa.me/919925990550",
  // TODO: switch to hello@zentrictechnologies.in once domain email exists
  email: "zentrictechnologies@gmail.com",
  city: "Ahmedabad",
  region: "Gujarat",
  country: "IN",
  countryName: "India",
  locationLine: "Based in Ahmedabad, Gujarat.",
  responseTime: "We reply within 24 hours.",
  social: {
    instagram: "https://www.instagram.com/zentrictechnologies/",
    linkedin: "https://www.linkedin.com/company/zentric-technologies",
    // TODO: update if the X handle changes (audit suggests @zentrictech)
    x: "https://x.com/zentrictec29692",
  },
} as const;

export const SOCIAL_LINKS = Object.values(SITE.social);
