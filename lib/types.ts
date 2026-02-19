export type BusinessType = "restaurant" | "retail" | "realestate" | "salon";
export type FontTheme = "modern" | "editorial" | "elegant";
export type HeroLayout = "split" | "centered";
export type CardStyle = "soft" | "glass" | "outline";

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

export interface TemplateProfile {
  id: string;
  templateName: string;
  businessType: BusinessType;
  industryLabel: string;
  siteName: string;
  badge: string;
  headline: string;
  description: string;
  ctaText: string;
  note: string;
  announcement: string;
  socialProof: string;
  contactEmail: string;
  phone: string;
  address: string;
  heroImage: string;
  galleryImages: string[];
  menuItems: MenuItem[];
  collectionItems: CollectionItem[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontTheme: FontTheme;
  heroLayout: HeroLayout;
  cardStyle: CardStyle;
  showGallery: boolean;
  showTestimonials: boolean;
  features: string[];
}

export interface EditorState {
  businessType: BusinessType;
  templateId: string;
  siteName: string;
  badge: string;
  headline: string;
  description: string;
  ctaText: string;
  note: string;
  announcement: string;
  socialProof: string;
  contactEmail: string;
  phone: string;
  address: string;
  heroImage: string;
  galleryImages: string[];
  menuItems: MenuItem[];
  collectionItems: CollectionItem[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontTheme: FontTheme;
  heroLayout: HeroLayout;
  cardStyle: CardStyle;
  showGallery: boolean;
  showTestimonials: boolean;
  features: string[];
  enabledFeatureMap: Record<string, boolean>;
}

export type EditableField =
  | "siteName"
  | "badge"
  | "headline"
  | "description"
  | "ctaText"
  | "note"
  | "announcement"
  | "socialProof"
  | "contactEmail"
  | "phone"
  | "address"
  | "heroImage"
  | "primaryColor"
  | "secondaryColor"
  | "accentColor";

export type StyleField = "fontTheme" | "heroLayout" | "cardStyle";
export type DisplayOptionField = "showGallery" | "showTestimonials";
