interface CheckoutPageProps {
  searchParams: Promise<{ items?: string; site?: string }>;
}

interface CheckoutItem {
  id: string;
  name: string;
  price: string;
  qty: number;
}

const parseItems = (raw?: string): CheckoutItem[] => {
  if (!raw) return [];
  try {
    const decoded = JSON.parse(raw) as CheckoutItem[];
    return Array.isArray(decoded) ? decoded : [];
  } catch {
    try {
      const fallback = JSON.parse(decodeURIComponent(raw)) as CheckoutItem[];
      return Array.isArray(fallback) ? fallback : [];
    } catch {
      return [];
    }
  }
};

const toNumber = (value: string): number => {
  const numeric = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams;
  const items = parseItems(params.items);
  const site = params.site ?? "Store";

  const total = items.reduce((sum, item) => sum + toNumber(item.price) * item.qty, 0);

  return (
    <main className="wrap checkout-page">
      <section className="checkout-card">
        <h1>Checkout</h1>
        <p>Website: {site}</p>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="checkout-list">
            {items.map((item) => (
              <article key={item.id}>
                <strong>{item.name}</strong>
                <span>{item.qty} x {item.price}</span>
              </article>
            ))}
          </div>
        )}

        <h3>Total: ${total.toFixed(2)}</h3>
        <button type="button" className="primary-btn">Pay and Place Order</button>
      </section>
    </main>
  );
}
