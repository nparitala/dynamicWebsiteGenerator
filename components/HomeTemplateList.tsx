import Link from "next/link";
import { TEMPLATE_LIBRARY } from "@/lib/templates";

export function HomeTemplateList() {
  return (
    <section className="wrap home-template-list" id="template-list">
      <h2>Choose a Business and Template</h2>
      <p>Click any option below to start the customization form with that template preselected.</p>
      <div className="home-template-grid">
        {Object.entries(TEMPLATE_LIBRARY).map(([business, templates]) => (
          <article key={business} className="home-template-column">
            <h3>{templates[0].industryLabel}</h3>
            <div className="home-template-buttons">
              {templates.map((template) => (
                <Link
                  key={template.id}
                  className="template-launch-link"
                  href={`/studio?business=${business}&template=${template.id}`}
                >
                  <img src={template.heroImage} alt={template.templateName} loading="lazy" />
                  <span>{template.templateName}</span>
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
