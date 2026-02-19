"use client";

import { useEffect, useMemo, useState } from "react";
import { EditorPanel } from "@/components/EditorPanel";
import { GeneratedWebsite } from "@/components/GeneratedWebsite";
import { PreviewCard } from "@/components/PreviewCard";
import { SiteHeader } from "@/components/SiteHeader";
import { CodeWorkspace } from "@/components/CodeWorkspace";
import { GeneratedCode, generateCodeFromState } from "@/lib/codegen";
import { toEditorState } from "@/lib/editor";
import { createSiteSlug, encodeSharePayload } from "@/lib/share";
import { getTemplate, getTemplatesForBusiness } from "@/lib/templates";
import {
  BusinessType,
  CollectionItem,
  DisplayOptionField,
  EditableField,
  EditorState,
  MenuItem,
  StyleField
} from "@/lib/types";

const BUSINESS_TYPES: BusinessType[] = ["restaurant", "retail", "realestate", "salon"];

const createUniqueId = (prefix: string): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
};

export default function StudioPage() {
  const defaultTemplates = getTemplatesForBusiness("restaurant");
  const [state, setState] = useState<EditorState>(toEditorState(defaultTemplates[0]));
  const [publishedUrl, setPublishedUrl] = useState<string>("");
  const [code, setCode] = useState<GeneratedCode>(() => generateCodeFromState(toEditorState(defaultTemplates[0])));
  const [codeTouched, setCodeTouched] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const business = params.get("business");
    const template = params.get("template");

    if (!business || !BUSINESS_TYPES.includes(business as BusinessType)) return;

    const businessType = business as BusinessType;
    const selectedTemplate = template ? getTemplate(businessType, template) : getTemplatesForBusiness(businessType)[0];
    const nextState = toEditorState(selectedTemplate);
    setState(nextState);
    setCode(generateCodeFromState(nextState));
    setCodeTouched(false);
    setPublishedUrl("");
  }, []);

  useEffect(() => {
    if (codeTouched) return;
    setCode(generateCodeFromState(state));
  }, [state, codeTouched]);

  const templates = useMemo(() => getTemplatesForBusiness(state.businessType), [state.businessType]);
  const activeBusinessLabel = useMemo(() => templates[0].industryLabel, [templates]);

  const onBusinessChange = (businessType: BusinessType) => {
    const nextTemplate = getTemplatesForBusiness(businessType)[0];
    setState(toEditorState(nextTemplate));
    setPublishedUrl("");
  };

  const onTemplateChange = (templateId: string) => {
    setState(toEditorState(getTemplate(state.businessType, templateId)));
    setPublishedUrl("");
  };

  const onFieldChange = (key: EditableField, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
    setPublishedUrl("");
  };

  const onStyleChange = (key: StyleField, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
    setPublishedUrl("");
  };

  const onDisplayToggle = (key: DisplayOptionField) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
    setPublishedUrl("");
  };

  const onToggleFeature = (feature: string) => {
    setState((prev) => ({
      ...prev,
      enabledFeatureMap: {
        ...prev.enabledFeatureMap,
        [feature]: !prev.enabledFeatureMap[feature]
      }
    }));
    setPublishedUrl("");
  };

  const onGalleryImageChange = (index: number, value: string) => {
    setState((prev) => {
      const next = [...prev.galleryImages];
      next[index] = value;
      return { ...prev, galleryImages: next };
    });
    setPublishedUrl("");
  };

  const onAddGalleryImage = () => {
    setState((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"]
    }));
    setPublishedUrl("");
  };

  const onRemoveGalleryImage = (index: number) => {
    setState((prev) => ({ ...prev, galleryImages: prev.galleryImages.filter((_, i) => i !== index) }));
    setPublishedUrl("");
  };

  const onMenuItemChange = (id: string, key: keyof MenuItem, value: string) => {
    setState((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
    setPublishedUrl("");
  };

  const onAddMenuItem = () => {
    setState((prev) => ({
      ...prev,
      menuItems: [
        ...prev.menuItems,
        {
          id: createUniqueId("menu"),
          name: "New Dish",
          price: "$0",
          description: "Add dish description"
        }
      ]
    }));
    setPublishedUrl("");
  };

  const onRemoveMenuItem = (id: string) => {
    setState((prev) => ({ ...prev, menuItems: prev.menuItems.filter((item) => item.id !== id) }));
    setPublishedUrl("");
  };

  const onCollectionItemChange = (id: string, key: keyof CollectionItem, value: string) => {
    setState((prev) => ({
      ...prev,
      collectionItems: prev.collectionItems.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
    setPublishedUrl("");
  };

  const onAddCollectionItem = () => {
    setState((prev) => ({
      ...prev,
      collectionItems: [
        ...prev.collectionItems,
        {
          id: createUniqueId("collection"),
          name: "New Collection Item",
          price: "$0",
          image: prev.galleryImages[0] ?? "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
        }
      ]
    }));
    setPublishedUrl("");
  };

  const onRemoveCollectionItem = (id: string) => {
    setState((prev) => ({ ...prev, collectionItems: prev.collectionItems.filter((item) => item.id !== id) }));
    setPublishedUrl("");
  };

  const onResetTemplate = () => {
    const nextState = toEditorState(getTemplate(state.businessType, state.templateId));
    setState(nextState);
    setCode(generateCodeFromState(nextState));
    setCodeTouched(false);
    setPublishedUrl("");
  };

  const onPublish = () => {
    const payload = encodeSharePayload({
      version: 1,
      createdAt: new Date().toISOString(),
      state
    });
    const slug = createSiteSlug(state.siteName);
    const url = `${window.location.origin}/site/${slug}?data=${payload}`;
    setPublishedUrl(url);
  };

  const onCopyUrl = async () => {
    if (!publishedUrl) return;
    await navigator.clipboard.writeText(publishedUrl);
  };

  return (
    <main>
      <SiteHeader />
      <section className="wrap studio-intro">
        <p className="eyebrow">Studio</p>
        <h1>Build a premium {activeBusinessLabel.toLowerCase()} website with clickable template options.</h1>
        <p>Select from the home page list, customize photos and menu options, then publish with a unique link.</p>
      </section>

      <section className="wrap studio-grid">
        <PreviewCard state={state} />
        <EditorPanel
          state={state}
          templates={templates}
          onBusinessChange={onBusinessChange}
          onTemplateChange={onTemplateChange}
          onFieldChange={onFieldChange}
          onStyleChange={onStyleChange}
          onDisplayToggle={onDisplayToggle}
          onToggleFeature={onToggleFeature}
          onGalleryImageChange={onGalleryImageChange}
          onAddGalleryImage={onAddGalleryImage}
          onRemoveGalleryImage={onRemoveGalleryImage}
          onMenuItemChange={onMenuItemChange}
          onAddMenuItem={onAddMenuItem}
          onRemoveMenuItem={onRemoveMenuItem}
          onCollectionItemChange={onCollectionItemChange}
          onAddCollectionItem={onAddCollectionItem}
          onRemoveCollectionItem={onRemoveCollectionItem}
          onResetTemplate={onResetTemplate}
        />
      </section>

      <section className="wrap generated-wrap">
        <div className="publish-row">
          <div>
            <h2>Your Generated Website</h2>
            <p className="generated-subtitle">Navigation and sections update as clickable selections from your form.</p>
          </div>
          <button type="button" className="primary-btn" onClick={onPublish}>
            Generate Public URL
          </button>
        </div>

        {publishedUrl ? (
          <div className="publish-output">
            <input type="text" readOnly value={publishedUrl} aria-label="Published website URL" />
            <button type="button" className="ghost-btn" onClick={onCopyUrl}>
              Copy URL
            </button>
          </div>
        ) : null}

        <GeneratedWebsite state={state} />
      </section>

      <CodeWorkspace
        code={code}
        onChange={(next) => {
          setCode(next);
          setCodeTouched(true);
        }}
        onRegenerate={() => {
          setCode(generateCodeFromState(state));
          setCodeTouched(false);
        }}
      />
    </main>
  );
}
