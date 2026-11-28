import Link from "next/link";
import type { ProjectDetail } from "@/lib/projects";
import { FloorPlans, ProjectGallery } from "./project-explorer";

const categories = [
  { id: "villa", name: "Villa", description: "Multi-level homes with private living spaces and an open terrace." },
  { id: "apartment", name: "Apartment", description: "Explore 2 BHK and 3 BHK homes across the residential blocks." },
  { id: "commercial", name: "Commercial Building", description: "A four-floor commercial building facing the main road." },
];

export function VatikaCategoryLinks() {
  return <div className="vatika-category-links" aria-label="Subas Vatika building categories">{categories.map(c => <Link key={c.id} href={`/projects/subas-vatika#${c.id}`}>{c.name}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.6"/></svg></Link>)}</div>;
}

export default function VatikaOfferings({ project }: { project: ProjectDetail }) {
  const villaGallery = project.gallery.filter(item => !item.image.includes("apartments-"));
  const apartmentGallery = project.gallery.filter(item => item.image.includes("apartments-"));
  return <>
    <section id="buildings" className="detail-section section-pad building-collection" aria-labelledby="buildings-title">
      <h2 id="buildings-title">Find the space for you.</h2>
      <p className="collection-intro">Three building categories. One connected community.</p>
      <div className="building-directory">{categories.map(c => <a key={c.id} href={`#${c.id}`}><h3>{c.name}<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="1.6"/></svg></h3><p>{c.description}</p></a>)}</div>
    </section>

    <section id="villa" className="detail-section detail-tint section-pad building-section" aria-labelledby="villa-title">
      <div className="overview-copy"><h2 id="villa-title">Villa.</h2><p>Room to live across three levels, with a covered portico, private bedrooms and an open terrace. Explore the villa exteriors, floor plans and specifications together.</p></div>
      <ProjectGallery gallery={villaGallery} />
      <div className="feature-columns">{project.features.slice(3).map(f => <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}</div>
      <div id="floor-plans" className="category-detail"><h3 className="category-heading">Villa floor plans.</h3><p>Ground, first and second floor layouts from the villa brochure.</p><FloorPlans plans={project.plans} brochure={project.brochure} /></div>
      <div className="category-detail"><h3 className="category-heading">Villa specifications.</h3><div className="specifications">{project.specifications.map(s => <details key={s.title}><summary>{s.title}<span aria-hidden="true">+</span></summary><p>{s.text}</p></details>)}</div></div>
      <p className="detail-note">Villa plans and specifications are reproduced from the supplied brochure and are subject to confirmation. Architectural illustrations are indicative.</p>
      <a className="text-link" href={project.brochure} download>Download villa brochure</a>
      <div><Link className="button" href="/?interest=Villa#enquire">Enquire about a villa</Link></div>
    </section>

    <section id="apartment" className="detail-section section-pad building-section" aria-labelledby="apartment-title">
      <div className="overview-copy"><h2 id="apartment-title">Apartment.</h2><p>Choose between 2 BHK and 3 BHK homes across Subas Vatika’s residential blocks. View the apartment exteriors and enquire about the configuration that suits you.</p></div>
      <ProjectGallery gallery={apartmentGallery} />
      <p className="detail-note">These exterior illustrations show the apartment buildings. Individual images are not assigned to a specific 2 BHK or 3 BHK layout.</p>
      <div className="apartment-configurations">{["2 BHK", "3 BHK"].map(type => <div key={type}><h3>{type} apartments.</h3><p>{type === "2 BHK" ? "A two-bedroom home within the Subas Vatika community." : "A three-bedroom home within the Subas Vatika community."}</p><h4>Layouts &amp; details</h4><p>Contact our team for the current {type} floor plans, areas, specifications and availability.</p><Link className="text-link" href={`/?interest=${encodeURIComponent(`${type} Apartment`)}#enquire`}>Request {type} apartment details</Link></div>)}</div>
      <p className="detail-note">Apartment floor plans have not yet been published. The plans in the Villa section apply to villas only.</p>
    </section>

    <section id="commercial" className="detail-section detail-tint section-pad building-section" aria-labelledby="commercial-title">
      <div className="overview-copy"><h2 id="commercial-title">Commercial<br />Building.</h2><p>A four-floor commercial building facing the main road, followed by two residential apartment blocks along the right-hand side of the development.</p></div>
      <ProjectGallery gallery={[{ image: "/projects/vatika/site-overview-commercial.png", caption: "Commercial building at the road frontage · indicative community illustration" }]} />
      <div className="feature-columns"><div><h3>A road-facing address.</h3><p>The commercial building sits at the front of the development with its frontage facing the main road.</p></div><div><h3>Four floors.</h3><p>Commercial accommodation across four floors. Ask our team about individual spaces and intended uses.</p></div><div><h3>Explore your options.</h3><p>Request commercial floor plans, unit areas, specifications and current availability directly from SUBAS Infra.</p></div></div>
      <p className="detail-note">Commercial floor plans and unit specifications have not yet been published. The illustration is indicative and is not a final approved site plan.</p>
      <Link className="button" href="/?interest=Commercial%20Building#enquire">Enquire about commercial space</Link>
    </section>
  </>;
}
