/* Neighbourhood pages ("dentist near ..."). Each area points to the clinic that serves it; the wording
   about who each clinic serves comes from the client's FAQ document. */
export type Area = { id: string; name: string; clinic: "egl" | "magrath"; line: string };

export const areas: Area[] = [
  { id: "domlur", name: "Domlur", clinic: "egl", line: "Our EGL clinic is in Domlur itself, on the first floor above Pyramid Food Court in EGL Embassy Golf Links." },
  { id: "indiranagar", name: "Indiranagar", clinic: "egl", line: "Our EGL clinic in Domlur serves patients from Indiranagar." },
  { id: "old-airport-road", name: "Old Airport Road", clinic: "egl", line: "Our EGL clinic in Domlur serves patients from Old Airport Road." },
  { id: "mg-road", name: "MG Road", clinic: "magrath", line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is a few minutes from MG Road." },
  { id: "brigade-road", name: "Brigade Road", clinic: "magrath", line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is a few minutes from Brigade Road." },
  { id: "richmond-road", name: "Richmond Road", clinic: "magrath", line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is a few minutes from Richmond Road." },
  { id: "ashok-nagar", name: "Ashok Nagar", clinic: "magrath", line: "Our Magrath Road clinic is in Ashok Nagar, on the 3rd floor of Sadat Court, opposite Garuda Mall." },
];
