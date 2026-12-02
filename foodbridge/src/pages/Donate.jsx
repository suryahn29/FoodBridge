import { useState } from "react";
import { CheckCircle2, ArrowUpRight, HeartHandshake } from "lucide-react";

export default function Donate() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    food: "",
    quantity: "",
    pickup: "",
    location: "",
    notes: "",
  });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <main className="page-content inner-page">
      <section className="page-hero container">
        <span className="eyebrow">SHARE THE GOOD</span>
        <h1>
          Your surplus can
          <br />
          <em>fill a plate.</em>
        </h1>
        <p>
          Have safe, good-quality food to share? Add a few details below and
          help it find a new home.
        </p>
      </section>
      <section className="container form-layout">
        <div className="form-aside">
          <div className="aside-icon">
            <HeartHandshake size={30} />
          </div>
          <span className="eyebrow">A NOTE FOR DONORS</span>
          <h2>Food is too valuable to waste.</h2>
          <p>
            Share food that has been stored safely and is suitable for
            consumption. Include clear pickup details so a community partner can
            coordinate collection.
          </p>
          <div className="aside-tip">
            <strong>Before you submit</strong>
            <span>
              Check food freshness, pack items securely and provide an accurate
              quantity.
            </span>
          </div>
        </div>
        <div className="form-panel">
          {submitted ? (
            <div className="form-success">
              <CheckCircle2 size={48} />
              <span className="eyebrow">THANK YOU FOR SHARING</span>
              <h2>Your donation details are ready.</h2>
              <p>
                This is a frontend demonstration. Your form was validated
                locally, but no real donation has been submitted to an
                organisation.
              </p>
              <button
                className="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    food: "",
                    quantity: "",
                    pickup: "",
                    location: "",
                    notes: "",
                  });
                }}
              >
                Add another donation
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-heading">
                <span className="eyebrow">DONATION FORM</span>
                <span className="required-note">* Required fields</span>
              </div>
              <div className="form-grid">
                <label>
                  Your name *
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="e.g. Ananya Rao"
                  />
                </label>
                <label>
                  Email address *
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Type of food *
                  <select
                    required
                    name="food"
                    value={form.food}
                    onChange={update}
                  >
                    <option value="">Select food type</option>
                    <option>Prepared meals</option>
                    <option>Fresh produce</option>
                    <option>Bakery items</option>
                    <option>Packaged food</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Approximate quantity *
                  <input
                    required
                    name="quantity"
                    value={form.quantity}
                    onChange={update}
                    placeholder="e.g. 20 meal boxes"
                  />
                </label>
                <label>
                  Preferred pickup time *
                  <input
                    required
                    type="datetime-local"
                    name="pickup"
                    value={form.pickup}
                    onChange={update}
                  />
                </label>
                <label>
                  Pickup location *
                  <input
                    required
                    name="location"
                    value={form.location}
                    onChange={update}
                    placeholder="Area, city"
                  />
                </label>
                <label className="full-field">
                  Additional details
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={update}
                    rows="3"
                    placeholder="Food description, storage details or pickup instructions..."
                  />
                </label>
              </div>
              <button className="button submit-button" type="submit">
                Review donation <ArrowUpRight size={17} />
              </button>
              <p className="privacy-note">
                Demo form only. Please don't enter sensitive personal
                information.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
