export function Pricing() {
  return (
    <section id="pricing" className="wrap pricing">
      <h2>SaaS Pricing</h2>
      <div className="pricing-grid">
        <article className="price-card">
          <h3>Starter</h3>
          <p className="price">$39/mo</p>
          <p>Single-location businesses launching their first no-code web presence.</p>
        </article>
        <article className="price-card featured">
          <h3>Growth</h3>
          <p className="price">$99/mo</p>
          <p>Multi-page sites, editor permissions, and advanced integrations for teams.</p>
        </article>
        <article className="price-card">
          <h3>Scale</h3>
          <p className="price">Custom</p>
          <p>White-label control panel, multi-brand workspaces, and agency governance.</p>
        </article>
      </div>
    </section>
  );
}
