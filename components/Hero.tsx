import Link from "next/link";

export function Hero() {
  return (
    <section className="hero wrap">
      <p className="eyebrow">No-Code Website SaaS</p>
      <h1>Sell websites your clients can fully customize without developer support.</h1>
      <p>
        FlexForge Studio is a white-label platform for agencies and product teams. Business owners can safely edit
        content, design, and modules by themselves, whether they run restaurants, retail shops, real estate teams, or
        service businesses.
      </p>
      <div className="hero-cta">
        <Link className="primary-btn cta-link" href="/studio?business=restaurant&template=restaurant-modern">
          Start With Restaurant Template
        </Link>
        <Link className="ghost-btn cta-link" href="#template-list">
          View Template List
        </Link>
      </div>
    </section>
  );
}
