import Link from "next/link";
import { Hero } from "@/components/Hero";
import { HomeTemplateList } from "@/components/HomeTemplateList";
import { ModuleGrid } from "@/components/ModuleGrid";
import { Pricing } from "@/components/Pricing";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <HomeTemplateList />
      <section className="wrap highlight-card">
        <h2>Studio Experience</h2>
        <p>Give clients direct edit rights while your SaaS platform keeps design consistency, security, and speed.</p>
        <Link className="primary-btn cta-link" href="/studio">
          Open Live Studio
        </Link>
      </section>
      <ModuleGrid />
      <Pricing />
      <footer className="wrap footer-card">
        <div>
          <h3>Ship a scalable, multi-industry website platform.</h3>
          <p>Production-ready architecture, and extension points for auth + tenancy.</p>
        </div>
        <Link className="ghost-btn cta-link" href="/studio">
          Start Building
        </Link>
      </footer>
    </main>
  );
}
