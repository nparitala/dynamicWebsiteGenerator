import {
  BusinessType,
  CollectionItem,
  DisplayOptionField,
  EditableField,
  EditorState,
  MenuItem,
  StyleField,
  TemplateProfile
} from "@/lib/types";

interface EditorPanelProps {
  state: EditorState;
  templates: TemplateProfile[];
  onBusinessChange: (type: BusinessType) => void;
  onTemplateChange: (templateId: string) => void;
  onFieldChange: (key: EditableField, value: string) => void;
  onStyleChange: (key: StyleField, value: string) => void;
  onDisplayToggle: (key: DisplayOptionField) => void;
  onToggleFeature: (feature: string) => void;
  onGalleryImageChange: (index: number, value: string) => void;
  onAddGalleryImage: () => void;
  onRemoveGalleryImage: (index: number) => void;
  onMenuItemChange: (id: string, key: keyof MenuItem, value: string) => void;
  onAddMenuItem: () => void;
  onRemoveMenuItem: (id: string) => void;
  onCollectionItemChange: (id: string, key: keyof CollectionItem, value: string) => void;
  onAddCollectionItem: () => void;
  onRemoveCollectionItem: (id: string) => void;
  onResetTemplate: () => void;
}

export function EditorPanel({
  state,
  templates,
  onBusinessChange,
  onTemplateChange,
  onFieldChange,
  onStyleChange,
  onDisplayToggle,
  onToggleFeature,
  onGalleryImageChange,
  onAddGalleryImage,
  onRemoveGalleryImage,
  onMenuItemChange,
  onAddMenuItem,
  onRemoveMenuItem,
  onCollectionItemChange,
  onAddCollectionItem,
  onRemoveCollectionItem,
  onResetTemplate
}: EditorPanelProps) {
  const isRestaurant = state.businessType === "restaurant";
  const isRetail = state.businessType === "retail";

  return (
    <aside className="editor-card premium-editor">
      <h3>No-Code Editor</h3>
      <p className="muted">Select options with clicks and customize your template instantly.</p>

      <label className="field-label" htmlFor="businessType">
        Store Type
      </label>
      <select id="businessType" value={state.businessType} onChange={(e) => onBusinessChange(e.target.value as BusinessType)}>
        <option value="restaurant">Restaurant</option>
        <option value="retail">Retail Store</option>
        <option value="realestate">Real Estate</option>
        <option value="salon">Salon & Wellness</option>
      </select>

      <p className="field-label">Select Template</p>
      <div className="template-card-grid">
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            className={`template-choice ${state.templateId === template.id ? "active" : ""}`}
            onClick={() => onTemplateChange(template.id)}
          >
            <img src={template.heroImage} alt={template.templateName} loading="lazy" />
            <span>{template.templateName}</span>
          </button>
        ))}
      </div>

      <label className="field-label" htmlFor="siteName">
        Website Name
      </label>
      <input id="siteName" value={state.siteName} onChange={(e) => onFieldChange("siteName", e.target.value)} />

      <label className="field-label" htmlFor="announcement">
        Announcement Bar
      </label>
      <input id="announcement" value={state.announcement} onChange={(e) => onFieldChange("announcement", e.target.value)} />

      <label className="field-label" htmlFor="headline">
        Headline
      </label>
      <input id="headline" value={state.headline} onChange={(e) => onFieldChange("headline", e.target.value)} />

      <label className="field-label" htmlFor="description">
        Description
      </label>
      <textarea id="description" value={state.description} onChange={(e) => onFieldChange("description", e.target.value)} />

      <label className="field-label" htmlFor="socialProof">
        Social Proof
      </label>
      <input id="socialProof" value={state.socialProof} onChange={(e) => onFieldChange("socialProof", e.target.value)} />

      <label className="field-label" htmlFor="ctaText">
        CTA Button Text
      </label>
      <input id="ctaText" value={state.ctaText} onChange={(e) => onFieldChange("ctaText", e.target.value)} />

      <label className="field-label" htmlFor="heroImage">
        Hero Image URL
      </label>
      <input id="heroImage" value={state.heroImage} onChange={(e) => onFieldChange("heroImage", e.target.value)} />

      <p className="field-label">Personal Photos (Gallery)</p>
      <div className="list-editor">
        {state.galleryImages.map((image, index) => (
          <div key={`${image}-${index}`} className="list-row">
            <input
              value={image}
              onChange={(e) => onGalleryImageChange(index, e.target.value)}
              placeholder="https://..."
              aria-label={`Gallery image ${index + 1}`}
            />
            <button type="button" className="ghost-btn mini-btn" onClick={() => onRemoveGalleryImage(index)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" className="ghost-btn mini-btn" onClick={onAddGalleryImage}>
          Add Photo
        </button>
      </div>

      {isRestaurant ? (
        <>
          <p className="field-label">Restaurant Menu Options</p>
          <p className="muted">Use Add Menu Item to create as many dishes as you need.</p>
          <div className="menu-editor">
            {state.menuItems.map((item) => (
              <div key={item.id} className="menu-card">
                <input
                  value={item.name}
                  onChange={(e) => onMenuItemChange(item.id, "name", e.target.value)}
                  placeholder="Dish name"
                  aria-label="Menu item name"
                />
                <input
                  value={item.price}
                  onChange={(e) => onMenuItemChange(item.id, "price", e.target.value)}
                  placeholder="$12"
                  aria-label="Menu item price"
                />
                <textarea
                  value={item.description}
                  onChange={(e) => onMenuItemChange(item.id, "description", e.target.value)}
                  placeholder="Description"
                  aria-label="Menu item description"
                />
                <button type="button" className="ghost-btn mini-btn" onClick={() => onRemoveMenuItem(item.id)}>
                  Remove Item
                </button>
              </div>
            ))}
            <button type="button" className="ghost-btn mini-btn" onClick={onAddMenuItem}>
              Add Menu Item
            </button>
          </div>
        </>
      ) : null}

      {isRetail ? (
        <>
          <p className="field-label">Collection List (Explore Collections)</p>
          <div className="menu-editor">
            {state.collectionItems.map((item) => (
              <div key={item.id} className="menu-card">
                <input
                  value={item.name}
                  onChange={(e) => onCollectionItemChange(item.id, "name", e.target.value)}
                  placeholder="Collection/Product name"
                  aria-label="Collection item name"
                />
                <input
                  value={item.price}
                  onChange={(e) => onCollectionItemChange(item.id, "price", e.target.value)}
                  placeholder="$99"
                  aria-label="Collection item price"
                />
                <input
                  value={item.image}
                  onChange={(e) => onCollectionItemChange(item.id, "image", e.target.value)}
                  placeholder="https://image-url"
                  aria-label="Collection item image"
                />
                <button type="button" className="ghost-btn mini-btn" onClick={() => onRemoveCollectionItem(item.id)}>
                  Remove Item
                </button>
              </div>
            ))}
            <button type="button" className="ghost-btn mini-btn" onClick={onAddCollectionItem}>
              Add Collection Item
            </button>
          </div>
        </>
      ) : null}

      <label className="field-label" htmlFor="note">
        Brand Story
      </label>
      <textarea id="note" value={state.note} onChange={(e) => onFieldChange("note", e.target.value)} />

      <label className="field-label" htmlFor="contactEmail">
        Contact Email
      </label>
      <input id="contactEmail" value={state.contactEmail} onChange={(e) => onFieldChange("contactEmail", e.target.value)} />

      <label className="field-label" htmlFor="phone">
        Phone
      </label>
      <input id="phone" value={state.phone} onChange={(e) => onFieldChange("phone", e.target.value)} />

      <label className="field-label" htmlFor="address">
        Address
      </label>
      <input id="address" value={state.address} onChange={(e) => onFieldChange("address", e.target.value)} />

      <p className="field-label">Visual Options</p>
      <div className="style-grid">
        <div>
          <label className="field-label" htmlFor="fontTheme">
            Typography
          </label>
          <select id="fontTheme" value={state.fontTheme} onChange={(e) => onStyleChange("fontTheme", e.target.value)}>
            <option value="modern">Modern Sans</option>
            <option value="editorial">Editorial Serif</option>
            <option value="elegant">Elegant Blend</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="heroLayout">
            Hero Layout
          </label>
          <select id="heroLayout" value={state.heroLayout} onChange={(e) => onStyleChange("heroLayout", e.target.value)}>
            <option value="split">Split</option>
            <option value="centered">Centered</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="cardStyle">
            Card Style
          </label>
          <select id="cardStyle" value={state.cardStyle} onChange={(e) => onStyleChange("cardStyle", e.target.value)}>
            <option value="soft">Soft</option>
            <option value="glass">Glass</option>
            <option value="outline">Outline</option>
          </select>
        </div>
      </div>

      <p className="field-label">Display Options</p>
      <div className="toggle-grid">
        <label className="toggle-item">
          <input type="checkbox" checked={state.showGallery} onChange={() => onDisplayToggle("showGallery")} />
          <span>Show Gallery Section</span>
        </label>
        <label className="toggle-item">
          <input type="checkbox" checked={state.showTestimonials} onChange={() => onDisplayToggle("showTestimonials")} />
          <span>Show Testimonials</span>
        </label>
      </div>

      <div className="color-grid">
        <div>
          <label className="field-label" htmlFor="primaryColor">
            Primary
          </label>
          <input id="primaryColor" type="color" value={state.primaryColor} onChange={(e) => onFieldChange("primaryColor", e.target.value)} />
        </div>
        <div>
          <label className="field-label" htmlFor="secondaryColor">
            Secondary
          </label>
          <input id="secondaryColor" type="color" value={state.secondaryColor} onChange={(e) => onFieldChange("secondaryColor", e.target.value)} />
        </div>
        <div>
          <label className="field-label" htmlFor="accentColor">
            Accent
          </label>
          <input id="accentColor" type="color" value={state.accentColor} onChange={(e) => onFieldChange("accentColor", e.target.value)} />
        </div>
      </div>

      <p className="field-label">Feature Toggles</p>
      <div className="toggle-grid">
        {state.features.map((feature) => (
          <label key={feature} className="toggle-item">
            <input type="checkbox" checked={state.enabledFeatureMap[feature]} onChange={() => onToggleFeature(feature)} />
            <span>{feature}</span>
          </label>
        ))}
      </div>

      <button type="button" className="ghost-btn reset-btn" onClick={onResetTemplate}>
        Reset to Selected Template
      </button>
    </aside>
  );
}
