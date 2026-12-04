import { clinics, type Clinic } from "@/lib/site";

/* The same place the Directions link searches for, shown on the page. No API key is needed. */
const embed = (c: Clinic) => `https://www.google.com/maps?q=${encodeURIComponent(new URL(c.map).searchParams.get("query")!)}&z=16&output=embed`;

export function ClinicMap({ clinic }: { clinic: Clinic }) {
  return (
    <figure className="cmap">
      <iframe src={embed(clinic)} title={`Map showing the ${clinic.name} clinic`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <figcaption>
        <span><b>{clinic.name}</b>{clinic.address}</span>
        <a className="btn btn-sm" href={clinic.map} target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a>
      </figcaption>
    </figure>
  );
}

export function ClinicMaps() {
  return (
    <div className="cmaps">
      {clinics.map((c) => <ClinicMap clinic={c} key={c.id} />)}
    </div>
  );
}
