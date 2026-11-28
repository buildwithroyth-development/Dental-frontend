import type { StaticImageData } from "next/image";
import about1 from "@/public/images/about-1.jpg";
import about2 from "@/public/images/about-2.jpg";
import clinicEgl from "@/public/images/clinic-egl.jpg";
import clinicMagrath from "@/public/images/clinic-magrath.jpg";
import doctorAmitAsudani from "@/public/images/doctor-amit-asudani.png";
import doctorBobbyThomas from "@/public/images/doctor-bobby-thomas.png";
import doctorPranav from "@/public/images/doctor-pranav.png";
import doctorSaadAhmed from "@/public/images/doctor-saad-ahmed.png";
import galleryCosmetic01 from "@/public/images/gallery/cosmetic-01.jpg";
import galleryOrtho02 from "@/public/images/gallery/ortho-02.jpg";
import galleryOrtho08 from "@/public/images/gallery/ortho-08.jpg";
import preWedding from "@/public/images/pre-wedding.jpg";
import treatCosmeticDentistry from "@/public/images/treat-cosmetic-dentistry.jpg";
import treatCrownsBridges from "@/public/images/treat-crowns-bridges.jpg";
import treatDentalImplants from "@/public/images/treat-dental-implants.jpg";
import treatDentofacialCare from "@/public/images/treat-dentofacial-care.jpg";
import treatGeneralDentistry from "@/public/images/treat-general-dentistry.jpg";
import treatGumPeriodontal from "@/public/images/treat-gum-periodontal.jpg";
import treatOrthodontics from "@/public/images/treat-orthodontics.jpg";
import treatPediatricDentistry from "@/public/images/treat-pediatric-dentistry.jpg";
import treatRootCanal from "@/public/images/treat-root-canal.jpg";
import treatTeethCleaning from "@/public/images/treat-teeth-cleaning.jpg";
import treatTmjFacialPain from "@/public/images/treat-tmj-facial-pain.jpg";

/* Looked up by the file's path under public/images, without the extension. */
export const images: Record<string, StaticImageData> = {
  "about-1": about1,
  "about-2": about2,
  "clinic-egl": clinicEgl,
  "clinic-magrath": clinicMagrath,
  "doctor-amit-asudani": doctorAmitAsudani,
  "doctor-bobby-thomas": doctorBobbyThomas,
  "doctor-pranav": doctorPranav,
  "doctor-saad-ahmed": doctorSaadAhmed,
  "gallery/cosmetic-01": galleryCosmetic01,
  "gallery/ortho-02": galleryOrtho02,
  "gallery/ortho-08": galleryOrtho08,
  "pre-wedding": preWedding,
  "treat-cosmetic-dentistry": treatCosmeticDentistry,
  "treat-crowns-bridges": treatCrownsBridges,
  "treat-dental-implants": treatDentalImplants,
  "treat-dentofacial-care": treatDentofacialCare,
  "treat-general-dentistry": treatGeneralDentistry,
  "treat-gum-periodontal": treatGumPeriodontal,
  "treat-orthodontics": treatOrthodontics,
  "treat-pediatric-dentistry": treatPediatricDentistry,
  "treat-root-canal": treatRootCanal,
  "treat-teeth-cleaning": treatTeethCleaning,
  "treat-tmj-facial-pain": treatTmjFacialPain,
};
