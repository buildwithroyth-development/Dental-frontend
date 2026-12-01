/* Country codes for the phone field. The visitor's country is read from the device's time zone,
   so nothing about them is sent to a location service. */

export type Country = {
  id: string;
  name: string;
  /** Calling code without the "+"; empty for "Other", where the visitor types it. */
  dial: string;
  /** Shortest and longest number after the calling code, without a leading 0. */
  digits: [min: number, max: number];
  /** Time zones that point to this country. A trailing "/" matches the whole group. */
  zones: string[];
};

const country = (id: string, name: string, dial: string, min: number, max: number, ...zones: string[]): Country =>
  ({ id, name, dial, digits: [min, max], zones });

export const india = country("IN", "India", "91", 10, 10, "Asia/Kolkata", "Asia/Calcutta");

export const countries: Country[] = [
  india,
  country("AE", "United Arab Emirates", "971", 8, 9, "Asia/Dubai"),
  country("SA", "Saudi Arabia", "966", 9, 9, "Asia/Riyadh"),
  country("QA", "Qatar", "974", 8, 8, "Asia/Qatar"),
  country("OM", "Oman", "968", 8, 8, "Asia/Muscat"),
  country("KW", "Kuwait", "965", 8, 8, "Asia/Kuwait"),
  country("BH", "Bahrain", "973", 8, 8, "Asia/Bahrain"),
  country("US", "United States", "1", 10, 10, "America/New_York", "America/Detroit", "America/Chicago", "America/Denver", "America/Phoenix", "America/Los_Angeles", "America/Anchorage", "Pacific/Honolulu"),
  country("CA", "Canada", "1", 10, 10, "America/Toronto", "America/Montreal", "America/Halifax", "America/Winnipeg", "America/Edmonton", "America/Vancouver", "America/St_Johns", "America/Regina"),
  country("GB", "United Kingdom", "44", 9, 10, "Europe/London"),
  country("IE", "Ireland", "353", 7, 9, "Europe/Dublin"),
  country("DE", "Germany", "49", 7, 11, "Europe/Berlin"),
  country("FR", "France", "33", 9, 9, "Europe/Paris"),
  country("NL", "Netherlands", "31", 9, 9, "Europe/Amsterdam"),
  country("IT", "Italy", "39", 8, 11, "Europe/Rome"),
  country("ES", "Spain", "34", 9, 9, "Europe/Madrid"),
  country("CH", "Switzerland", "41", 9, 9, "Europe/Zurich"),
  country("SE", "Sweden", "46", 7, 10, "Europe/Stockholm"),
  country("AU", "Australia", "61", 9, 9, "Australia/"),
  country("NZ", "New Zealand", "64", 8, 10, "Pacific/Auckland"),
  country("SG", "Singapore", "65", 8, 8, "Asia/Singapore"),
  country("MY", "Malaysia", "60", 8, 10, "Asia/Kuala_Lumpur", "Asia/Kuching"),
  country("HK", "Hong Kong", "852", 8, 8, "Asia/Hong_Kong"),
  country("JP", "Japan", "81", 9, 10, "Asia/Tokyo"),
  country("LK", "Sri Lanka", "94", 9, 9, "Asia/Colombo"),
  country("NP", "Nepal", "977", 8, 10, "Asia/Kathmandu", "Asia/Katmandu"),
  country("BD", "Bangladesh", "880", 10, 10, "Asia/Dhaka"),
  country("MV", "Maldives", "960", 7, 7, "Indian/Maldives"),
  country("KE", "Kenya", "254", 9, 9, "Africa/Nairobi"),
  country("TZ", "Tanzania", "255", 9, 9, "Africa/Dar_es_Salaam"),
  country("NG", "Nigeria", "234", 8, 10, "Africa/Lagos"),
  country("ZA", "South Africa", "27", 9, 9, "Africa/Johannesburg"),
  country("OTHER", "Other country", "", 8, 15),
];

export const byId = (id: string) => countries.find((c) => c.id === id) ?? india;

/** The visitor's likely country. India when the time zone is not in the list. */
export function detectCountry() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  const found = countries.find((c) => c.zones.some((z) => (z.endsWith("/") ? zone.startsWith(z) : zone === z)));
  return (found ?? india).id;
}

/** What the phone box should hold after typing, pasting or autofill: digits only.
    A number starting with "+" (or "00") also says which country it belongs to: the country changes
    as soon as its code is typed, and the code then moves out of the box. */
export function readPhone(value: string, current: Country): { country: Country; digits: string } {
  let country = current;
  let digits = value.replace(/\D/g, "");
  const typed = value.trim();
  if (typed.startsWith("+") || typed.startsWith("00")) {
    if (!typed.startsWith("+")) digits = digits.slice(2);
    /* no code begins with another, so the first match is the only one; countries sharing a code keep the one already chosen */
    const match = [current, ...countries].find((c) => c.dial && digits.startsWith(c.dial));
    /* the code is still being typed, so keep the "+" */
    if (!match && countries.some((c) => c.dial.startsWith(digits))) return { country, digits: `+${digits}` };
    country = match ?? byId("OTHER");
    digits = digits.slice(country.dial.length);
  } else if (country === india) {
    /* a pasted number may carry 91 or 0 in front */
    if (digits.length === 12) digits = digits.replace(/^91/, "");
    else if (digits.length === 11) digits = digits.replace(/^0/, "");
  }
  /* one spare place for the leading 0 many people type */
  const spare = country !== india && digits.startsWith("0") ? 1 : 0;
  return { country, digits: digits.slice(0, country.digits[1] + spare) };
}

/** The number as the clinic should read it, with its country code. */
export function fullNumber(digits: string, { id, dial }: Country) {
  /* Italian numbers keep their leading 0 after the country code */
  const national = id === "IT" || id === "OTHER" ? digits : digits.replace(/^0/, "");
  return dial ? `+${dial} ${national}` : `+${national}`;
}

export function phoneError(digits: string, country: Country) {
  if (!digits) return "Enter your phone number.";
  if (digits.startsWith("+")) return "Finish the country code, or choose it from the list.";
  if (country === india) return /^[6-9]\d{9}$/.test(digits) ? "" : "Enter a valid 10-digit mobile number.";
  const [min, max] = country.digits;
  const length = (country.id === "IT" ? digits : digits.replace(/^0/, "")).length;
  if (length >= min && length <= max) return "";
  if (!country.dial) return "Enter your country code and number.";
  return `Enter a number with ${min === max ? min : `${min} to ${max}`} digits.`;
}
