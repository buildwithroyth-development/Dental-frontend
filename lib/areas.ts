/* Neighbourhood pages ("dentist near ..."). Each area points to the clinic that serves it, with the
   landmark to look for and how to get there from that neighbourhood. */
export type Area = { id: string; name: string; clinic: "egl" | "magrath"; line: string; landmark: string; route: string };

export const areas: Area[] = [
  {
    id: "domlur", name: "Domlur", clinic: "egl",
    line: "Our EGL clinic is in Domlur itself, on the first floor above Pyramid Food Court in Embassy Golf Links.",
    landmark: "Embassy Golf Links business park and, inside it, Pyramid Food Court. The clinic is on the first floor, above the food court.",
    route: "From the Domlur flyover, take the Intermediate Ring Road towards Koramangala. Embassy Golf Links is just off this road; once inside, ask for Pyramid Food Court.",
  },
  {
    id: "indiranagar", name: "Indiranagar", clinic: "egl",
    line: "Our EGL clinic in Embassy Golf Links, Domlur, is the nearer of our two clinics to Indiranagar.",
    landmark: "Embassy Golf Links business park and Pyramid Food Court. The clinic is on the first floor, above the food court.",
    route: "From 100 Feet Road, head south through Domlur and continue on the Intermediate Ring Road to Embassy Golf Links. By metro, get down at Indiranagar on the Purple Line and take an auto or cab.",
  },
  {
    id: "old-airport-road", name: "Old Airport Road", clinic: "egl",
    line: "Our EGL clinic in Embassy Golf Links, Domlur, is a short drive from Old Airport Road.",
    landmark: "The Domlur flyover is where you turn off Old Airport Road. The clinic itself is above Pyramid Food Court in Embassy Golf Links.",
    route: "From Old Airport Road, turn onto the Intermediate Ring Road at the Domlur flyover and head towards Koramangala until you reach Embassy Golf Links.",
  },
  {
    id: "mg-road", name: "MG Road", clinic: "magrath",
    line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is close to MG Road.",
    landmark: "Garuda Mall on Magrath Road. The clinic is on the 3rd floor of Sadat Court, directly opposite.",
    route: "MG Road station on the Purple Line is the metro stop to use. From there, take a short auto ride to Garuda Mall, then cross to Sadat Court.",
  },
  {
    id: "brigade-road", name: "Brigade Road", clinic: "magrath",
    line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is a short trip from Brigade Road.",
    landmark: "Garuda Mall, east of Brigade Road. Sadat Court is across Magrath Road from the mall, and we are on the 3rd floor.",
    route: "From Brigade Road, head east to Magrath Road and look for Garuda Mall. An auto is the easiest option; ask for Garuda Mall.",
  },
  {
    id: "richmond-road", name: "Richmond Road", clinic: "magrath",
    line: "Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is close to Richmond Road.",
    landmark: "Garuda Mall. The clinic is on the 3rd floor of Sadat Court, opposite the mall.",
    route: "From Richmond Road, head towards Garuda Mall and turn onto Magrath Road. If you are taking an auto or cab, ask for Sadat Court, opposite Garuda Mall.",
  },
  {
    id: "ashok-nagar", name: "Ashok Nagar", clinic: "magrath",
    line: "Our Magrath Road clinic is in Ashok Nagar itself, on the 3rd floor of Sadat Court, opposite Garuda Mall.",
    landmark: "Sadat Court, directly opposite Garuda Mall on Magrath Road, PIN code 560025.",
    route: "Within Ashok Nagar, make your way to Magrath Road and use Garuda Mall as your marker. Sadat Court is across the road from it.",
  },
];
