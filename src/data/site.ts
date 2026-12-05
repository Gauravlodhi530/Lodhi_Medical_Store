export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lodhimedicalstore.com"
).replace(/\/+$/, "");

export const BUSINESS_NAME = "Lodhi Medical Store";
export const STREET_ADDRESS =
  "Sanjay Enclave, Plot No. 1334, Chacha Chowk Rd, Parvatiya Colony, Sector 52";
export const BUSINESS_ADDRESS = `${STREET_ADDRESS}, Faridabad, Haryana 121005, India`;
export const GOOGLE_MAPS_URL =
  "https://maps.app.goo.gl/NAdTty8zaDkchELa6";
export const BUSINESS_HOURS = {
  opens: "07:00",
  closes: "23:00",
};

export function formatPhoneNumber(phone: string) {
  const localNumber = phone.replace(/^91/, "");
  return `+91 ${localNumber.slice(0, 5)} ${localNumber.slice(5)}`;
}
