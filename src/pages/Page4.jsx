import React, { useState } from "react";

const ZONES = [
  { zone: "Central Tashkent (Mirzo Ulugbek, Yunusabad, Shayxontoxur)", fee: "35,000 UZS (Free 500k+)" },
  { zone: "Outer Districts (Chilonzor, Yakkasaroy, Sergeli)", fee: "45,000 UZS" },
  { zone: "Express 90-Minute Concierge", fee: "65,000 UZS" },
];

const FAQS = [
  { q: "How are bouquets hydrated?", a: "Every arrangement ships in a botanical water wrap inside a climate-controlled van." },
  { q: "Can I order without an account?", a: "Yes. Guest checkout saves orders via our server-side RPC and notifies Telegram." },
  { q: "How do I track or adjust my order?", a: "Message @floristicmagazin_bot with your order number." },
];

export default function Page4({ t, onToast }) {
  const [contact, setContact] = useState({ name: "", phone: "", message: "" });

  const submitContact = (e) => {
    e.preventDefault();
    setContact({ name: "", phone: "", message: "" });
    onToast("Inquiry sent to our florists");
  };

  return (
    <div>
      <section className="fm-section fm-section-green">
        <div className="fm-container fm-grid-2" style={{ alignItems: "center" }}>
          <div>
            <h1>{t.navAbout}</h1>
            <p>
              FLORISTIC MAGAZIN combines architectural stem selection, warm editorial wrapping, and
              punctual courier logistics for weddings, birthdays, and daily rituals.
            </p>
            <p>
              <strong>How bouquets are created:</strong> Morning stem grading, hydration conditioning,
              spiral hand-tying, and linen or hatbox finishing.
            </p>
          </div>
          <img
            src="https://images.floritta.uk/files/shop_products/648/img/img_8373.webp"
            alt="Master florists arrangement"
            className="fm-card"
            style={{ width: "100%", height: 340, objectFit: "cover" }}
          />
        </div>
      </section>

      <section className="fm-section fm-section-yellow">
        <div className="fm-container">
          <h2>Delivery Zones & Pricing</h2>
          <div className="fm-table-wrap">
            <table className="fm-table">
              <thead>
                <tr>
                  <th>Zone</th>
                  <th>Pricing</th>
                </tr>
              </thead>
              <tbody>
                {ZONES.map((z) => (
                  <tr key={z.zone}>
                    <td>{z.zone}</td>
                    <td>{z.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="fm-section fm-section-pink">
        <div className="fm-container fm-grid-2">
          <div>
            <h2>FAQ</h2>
            {FAQS.map((f) => (
              <div key={f.q} className="fm-card" style={{ padding: 16, marginBottom: 12 }}>
                <strong>{f.q}</strong>
                <p style={{ margin: "6px 0 0" }}>{f.a}</p>
              </div>
            ))}
          </div>

          <div className="fm-card" style={{ padding: 22 }}>
            <h2 style={{ marginTop: 0 }}>Contact Our Studio</h2>
            <form onSubmit={submitContact} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                className="fm-input"
                required
                placeholder="Your name"
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
              />
              <input
                className="fm-input"
                required
                placeholder="Phone"
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              />
              <textarea
                className="fm-input"
                rows={4}
                required
                placeholder="Event date, palette, or question"
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
              />
              <button className="fm-btn-primary" type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}