// ==================== WEBSITE CONFIG ====================

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://lodhimedicalstore.vercel.app"
).replace(/\/+$/, "");

export const BUSINESS_NAME = "Lodhi Medical Store";

export const BUSINESS_DESCRIPTION =
  "Lodhi Medical Store is a trusted pharmacy near Chacha Chowk, Faridabad, offering genuine medicines, Ayurvedic products, surgical products, healthcare essentials, BP checkups, blood sugar tests and medicine home delivery.";

export const SITE_TITLE =
  "Lodhi Medical Store | Pharmacy Near Chacha Chowk, Faridabad";

export const SITE_LOCALE = "en_IN";
export const SITE_LANGUAGE = "en-IN";
export const BUSINESS_TIMEZONE = "Asia/Kolkata";

// ==================== BUSINESS ADDRESS ====================

export const STREET_ADDRESS =
  "Sanjay Enclave, Plot No. 1334, Chacha Chowk Rd, Parvatiya Colony, Sector 52";

export const BUSINESS_CITY = "Faridabad";
export const BUSINESS_STATE = "Haryana";
export const BUSINESS_POSTAL_CODE = "121005";
export const BUSINESS_COUNTRY = "India";
export const COUNTRY_CODE = "IN";

export const BUSINESS_ADDRESS =
  `${STREET_ADDRESS}, ${BUSINESS_CITY}, ${BUSINESS_STATE} ${BUSINESS_POSTAL_CODE}, ${BUSINESS_COUNTRY}`;

export const GOOGLE_MAPS_URL =
  "https://maps.app.goo.gl/NAdTty8zaDkchELa6";

// ==================== BUSINESS HOURS ====================

export const BUSINESS_HOURS = {
  opens: "07:00",
  closes: "23:00",
};

export const BUSINESS_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const BUSINESS_HOURS_LABEL =
  "Monday - Sunday, 7:00 AM - 11:00 PM";

// ==================== LOCAL SEO ====================

export const BUSINESS_TYPE = "Pharmacy";

export const SERVICE_AREAS = [
  "Faridabad",
  "Chacha Chowk",
  "Sanjay Enclave",
  "Parvatiya Colony",
  "Sector 52 Faridabad",
];

export const BUSINESS_SERVICES = [
  "Prescription Medicines",
  "OTC Medicines",
  "Ayurvedic Medicines",
  "Surgical Products",
  "Baby Care Products",
  "Personal Care Products",
  "Blood Pressure Checkup",
  "Blood Sugar Test",
  "Medicine Home Delivery",
];

// ==================== SEO URLS ====================

export const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
export const ROBOTS_URL = `${SITE_URL}/robots.txt`;

export function getCanonicalUrl(path: string = "/") {
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");

  return normalizedPath
    ? `${SITE_URL}/${normalizedPath}`
    : `${SITE_URL}/`;
}

// ==================== PHONE UTILITIES ====================

export function normalizePhoneNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (/^91\d{10}$/.test(digits)) {
    return digits.slice(2);
  }

  if (/^0\d{10}$/.test(digits)) {
    return digits.slice(1);
  }

  return digits;
}

export function formatPhoneNumber(phone: string) {
  const localNumber = normalizePhoneNumber(phone);

  if (!/^\d{10}$/.test(localNumber)) return phone;

  return `+91 ${localNumber.slice(0, 5)} ${localNumber.slice(5)}`;
}

export function getPhoneLink(phone: string) {
  const number = normalizePhoneNumber(phone);

  return /^\d{10}$/.test(number) ? `tel:+91${number}` : "";
}

export function getWhatsAppLink(
  phone: string,
  message: string = ""
) {
  const number = normalizePhoneNumber(phone);

  if (!/^\d{10}$/.test(number)) return "";

  const url = `https://wa.me/91${number}`;

  return message
    ? `${url}?text=${encodeURIComponent(message)}`
    : url;
}