import { EditorState } from "@/lib/types";

export interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

const esc = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const generateCodeFromState = (state: EditorState): GeneratedCode => {
  const features = state.features
    .filter((feature) => state.enabledFeatureMap[feature])
    .map((feature) => `<li>${esc(feature)}</li>`)
    .join("");

  const menu = state.menuItems
    .map(
      (item) =>
        `<article class="menu-item"><div><strong>${esc(item.name)}</strong><p>${esc(item.description)}</p></div><span>${esc(item.price)}</span></article>`
    )
    .join("");

  const collections = state.collectionItems
    .map(
      (item) => `
      <article class="collection-card">
        <img src="${esc(item.image)}" alt="${esc(item.name)}" />
        <div>
          <strong>${esc(item.name)}</strong>
          <p>${esc(item.price)}</p>
          <button class="add-to-cart" data-id="${esc(item.id)}" data-name="${esc(item.name)}" data-price="${esc(item.price)}">Add to Cart</button>
        </div>
      </article>
    `
    )
    .join("");

  const gallery = state.galleryImages
    .map((image, idx) => `<img src="${esc(image)}" alt="${esc(state.siteName)} ${idx + 1}" />`)
    .join("");

  const cartSection =
    state.businessType === "retail"
      ? `
      <section id="collections" class="collections">
        <div class="collections-head">
          <h3>Collections</h3>
          <div class="cart-badge"><span id="cartCount">0 item(s)</span><strong id="cartTotal">$0.00</strong></div>
        </div>
        <div class="collections-grid">${collections || "<p>Add collection items in the builder.</p>"}</div>
        <div class="cart-list-wrap">
          <h4>Cart</h4>
          <ul id="cartList"></ul>
          <button id="checkoutBtn">Proceed to Payment</button>
        </div>
      </section>
      `
      : "";

  const menuSection =
    state.businessType === "restaurant"
      ? `
      <section id="menu" class="menu">
        <h3>Menu</h3>
        <div class="menu-grid">${menu || "<p>Add menu items in the builder.</p>"}</div>
      </section>
      `
      : "";

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(state.siteName)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="top">
    <p>${esc(state.announcement)}</p>
  </header>
  <nav class="nav">
    <a href="#home">Home</a>
    <a href="#features">Features</a>
    ${state.businessType === "retail" ? `<a href="#collections">Collections</a>` : ""}
    ${state.businessType === "restaurant" ? `<a href="#menu">Menu</a>` : ""}
    ${state.showGallery ? `<a href="#gallery">Gallery</a>` : ""}
    <a href="#contact">Contact</a>
  </nav>
  <main>
    <section id="home" class="hero">
      <div>
        <p class="badge">${esc(state.badge)}</p>
        <h1>${esc(state.headline)}</h1>
        <p>${esc(state.description)}</p>
        <a class="cta" href="${state.businessType === "retail" ? "#collections" : "#contact"}">${esc(state.ctaText)}</a>
      </div>
      <img src="${esc(state.heroImage)}" alt="${esc(state.siteName)}" />
    </section>

    <section id="features" class="features">
      <h3>What You Offer</h3>
      <ul>${features || "<li>Enable features in the builder.</li>"}</ul>
    </section>

    ${cartSection}
    ${menuSection}

    ${
      state.showGallery
        ? `<section id="gallery" class="gallery"><h3>Gallery</h3><div class="gallery-grid">${gallery}</div></section>`
        : ""
    }

    <section id="contact" class="contact">
      <h3>Contact</h3>
      <p>${esc(state.phone)}</p>
      <p>${esc(state.contactEmail)}</p>
      <p>${esc(state.address)}</p>
    </section>
  </main>
  <script src="app.js"></script>
</body>
</html>`;

  const css = `:root {
  --primary: ${state.primaryColor};
  --secondary: ${state.secondaryColor};
  --accent: ${state.accentColor};
}
body { margin: 0; font-family: Arial, sans-serif; color: #1f1f1f; background: #f7f6f3; }
.top { background: var(--primary); color: #fff; padding: 10px 16px; text-align: center; }
.nav { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 16px; background: #fff; border-bottom: 1px solid #ddd; }
.nav a { text-decoration: none; color: #333; border: 1px solid #ddd; border-radius: 999px; padding: 4px 10px; font-size: 13px; }
main { max-width: 1100px; margin: 0 auto; padding: 16px; }
.hero { display: grid; grid-template-columns: 1.1fr 1fr; gap: 16px; align-items: center; background: linear-gradient(120deg, var(--secondary), #fff 60%); border: 1px solid #ddd; border-radius: 12px; padding: 16px; }
.hero img { width: 100%; height: 320px; object-fit: cover; border-radius: 10px; }
.badge { text-transform: uppercase; font-size: 12px; letter-spacing: .08em; color: var(--primary); font-weight: bold; }
.cta { display: inline-block; margin-top: 8px; background: var(--primary); color: #fff; text-decoration: none; padding: 8px 14px; border-radius: 999px; font-weight: bold; }
section { margin-top: 16px; background: #fff; border: 1px solid #ddd; border-radius: 12px; padding: 14px; }
.collections-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.cart-badge { border: 1px solid #ddd; border-radius: 999px; padding: 4px 10px; display: flex; gap: 10px; }
.collections-grid, .menu-grid, .gallery-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.collection-card, .menu-item { border: 1px solid #ddd; border-radius: 10px; overflow: hidden; background: #fff; }
.collection-card img, .gallery-grid img { width: 100%; height: 170px; object-fit: cover; }
.collection-card div { padding: 8px; }
.add-to-cart, #checkoutBtn { border: 0; background: var(--primary); color: #fff; border-radius: 999px; padding: 6px 10px; cursor: pointer; font-weight: bold; }
.menu-item { display: flex; justify-content: space-between; padding: 8px; }
.cart-list-wrap { margin-top: 10px; }
#cartList { list-style: none; margin: 0 0 10px; padding: 0; display: grid; gap: 6px; }
#cartList li { display: flex; justify-content: space-between; border: 1px dashed #ddd; padding: 6px; border-radius: 8px; }
@media (max-width: 900px) { .hero { grid-template-columns: 1fr; } .collections-grid, .menu-grid, .gallery-grid { grid-template-columns: 1fr; } }`;

  const js =
    state.businessType === "retail"
      ? `(() => {
  const cart = {};
  const toNumber = (value) => Number((value || '').replace(/[^\\d.]/g, '')) || 0;
  const list = document.getElementById('cartList');
  const count = document.getElementById('cartCount');
  const total = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const update = () => {
    const rows = Object.values(cart);
    const qty = rows.reduce((sum, item) => sum + item.qty, 0);
    const price = rows.reduce((sum, item) => sum + toNumber(item.price) * item.qty, 0);
    count.textContent = qty + ' item(s)';
    total.textContent = '$' + price.toFixed(2);
    list.innerHTML = rows.map((item) => '<li><span>' + item.name + '</span><span>' + item.qty + ' x ' + item.price + '</span></li>').join('') || '<li><span>No items in cart yet.</span><span></span></li>';
  };

  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (!id) return;
      const row = cart[id] || { id, name: btn.dataset.name || 'Item', price: btn.dataset.price || '$0', qty: 0 };
      row.qty += 1;
      cart[id] = row;
      update();
    });
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const items = Object.values(cart);
      if (!items.length) return;
      const params = new URLSearchParams();
      params.set('site', ${JSON.stringify(state.siteName)});
      params.set('items', JSON.stringify(items));
      window.location.href = '/checkout?' + params.toString();
    });
  }

  update();
})();`
      : `// Add your custom JavaScript here.\nconsole.log("Template ready");`;

  return { html, css, js };
};

