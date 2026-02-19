import { CSSProperties } from "react";
import { EditorState } from "@/lib/types";

interface PreviewProps {
  state: EditorState;
}

export function PreviewCard({ state }: PreviewProps) {
  const visibleFeatures = state.features.filter((feature) => state.enabledFeatureMap[feature]);

  return (
    <article className="canvas-card premium-preview" style={{ ["--brand" as string]: state.primaryColor } as CSSProperties}>
      <img src={state.heroImage} alt={state.siteName} className="preview-image" loading="lazy" />
      <div className="canvas-top">
        <div>
          <p className="badge">{state.badge}</p>
          <h3>{state.headline}</h3>
          <p>{state.description}</p>
        </div>
        <div className="palette" aria-label="Brand palette">
          <span className="dot" style={{ background: state.primaryColor }} />
          <span className="dot" style={{ background: state.secondaryColor }} />
          <span className="dot" style={{ background: state.accentColor }} />
        </div>
      </div>

      <p className="preview-proof">{state.socialProof}</p>
      <ul className="feature-list">
        {visibleFeatures.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </article>
  );
}
