import { useMemo, useState } from "react";
import { Search, MapPin, Clock3, X, PackageCheck } from "lucide-react";
import FoodCard from "../components/FoodCard";
import { foodListings } from "../data/mockData";

export default function Food() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [claimed, setClaimed] = useState([]);
  const categories = ["All", "Prepared meals", "Fresh produce", "Bakery"];
  const filtered = useMemo(
    () =>
      foodListings.filter(
        (item) =>
          (category === "All" || item.category === category) &&
          `${item.title} ${item.donor} ${item.location}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category],
  );
  return (
    <main className="page-content inner-page">
      <section className="page-hero container">
        <span className="eyebrow">FOOD RESCUE / COMMUNITY LISTINGS</span>
        <h1>
          Good food is
          <br />
          <em>up for sharing.</em>
        </h1>
        <p>
          Explore surplus food shared by local donors. Browse what's available
          and find a pickup that works for you.
        </p>
        <div className="page-hero-note">
          <span className="eyebrow-dot" /> Sample listings for demonstration
        </div>
      </section>
      <section className="container listing-section">
        <div className="listing-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search food, donor or area..."
            />
          </div>
          <div className="filter-pills">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={
                  category === c ? "filter-pill selected" : "filter-pill"
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="results-line">
          <span>{filtered.length} listings found</span>
          <span>Sorted by latest</span>
        </div>
        {filtered.length ? (
          <div className="food-grid">
            {filtered.map((item) => (
              <FoodCard key={item.id} item={item} onClaim={setSelected} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <PackageCheck size={34} />
            <h3>No listings found</h3>
            <p>Try another search term or category.</p>
          </div>
        )}
      </section>
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <X />
            </button>
            <span className="eyebrow">FOOD LISTING DETAILS</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <div className="detail-list">
              <span>
                <strong>Donor</strong>
                {selected.donor}
              </span>
              <span>
                <strong>Quantity</strong>
                {selected.quantity}
              </span>
              <span>
                <strong>Pickup time</strong>
                {selected.time}
              </span>
              <span>
                <strong>Location</strong>
                {selected.location}
              </span>
            </div>
            {claimed.includes(selected.id) ? (
              <div className="success-message">
                You're interested! Please contact the donor directly for this
                demo listing.
              </div>
            ) : (
              <button
                className="button full-button"
                onClick={() => setClaimed([...claimed, selected.id])}
              >
                I'm interested <PackageCheck size={17} />
              </button>
            )}
            <small className="demo-note">
              Demo only — no real reservation or collection is created.
            </small>
          </div>
        </div>
      )}
    </main>
  );
}
