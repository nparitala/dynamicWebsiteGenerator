import { notFound } from "next/navigation";
import { GeneratedWebsite } from "@/components/GeneratedWebsite";
import { decodeSharePayload } from "@/lib/share";

interface SitePageProps {
  searchParams: Promise<{ data?: string }>;
  params: Promise<{ slug: string }>;
}

export default async function SitePage({ searchParams, params }: SitePageProps) {
  const resolvedSearchParams = await searchParams;
  const resolvedParams = await params;

  if (!resolvedSearchParams.data) {
    notFound();
  }

  const payload = decodeSharePayload(resolvedSearchParams.data);

  if (!payload) {
    notFound();
  }

  return (
    <main>
      <section className="wrap public-site-shell">
        <p className="eyebrow">Published Website</p>
        <h1>{payload.state.siteName}</h1>
        <p className="public-site-meta">URL slug: {resolvedParams.slug}</p>
      </section>
      <section className="wrap generated-wrap public-generated-wrap">
        <GeneratedWebsite state={payload.state} />
      </section>
    </main>
  );
}
