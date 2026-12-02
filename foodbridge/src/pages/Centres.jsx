import { useState } from "react";
import { MapPin, Clock3, Phone, Search, Navigation } from "lucide-react";
import { centres } from "../data/mockData";

export default function Centres() {
  const [query, setQuery] = useState("");
  const filtered = centres.filter((c) =>
    `${c.name} ${c.address} ${c.type}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <main className="page-content inner-page">
      <section className="page-hero container">
        <span className="eyebrow">COMMUNITY NETWORK</span>
        <h1>
          Good things
          <br />
          happen <em>locally.</em>
        </h1>
        <p>
          Discover example community kitchens, food distribution points and
          neighbourhood pantries.
        </p>
        <div className="page-hero-note">
          <span className="eyebrow-dot" /> Illustrative locations — not verified
          service listings
        </div>
      </section>
      <section className="container centres-section">
        <div className="centres-intro">
          <div className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by centre or area..."
            />
          </div>
          <span>{filtered.length} community points</span>
        </div>
        <div className="centres-layout">
          <div className="centre-list">
            {filtered.map((centre, i) => (
              <article className="centre-card" key={centre.id}>
                <div className="centre-number">0{i + 1}</div>
                <div className="centre-content">
                  <span className="centre-type">{centre.type}</span>
                  <h3>{centre.name}</h3>
                  <p>
                    <MapPin size={15} />
                    {centre.address}
                  </p>
                  <p>
                    <Clock3 size={15} />
                    {centre.hours}
                  </p>
                  <p>
                    <Phone size={15} />
                    {centre.phone}
                  </p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centre.address + ", Bengaluru")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="centre-map-link"
                  aria-label="Open map"
                >
                  <Navigation size={17} />
                </a>
              </article>
            ))}
          </div>
          <div className="map-placeholder">
            <div className="map-grid-pattern"></div>
            <div className="map-pin pin-one">
              <MapPin />
            </div>
            <div className="map-pin pin-two">
              <MapPin />
            </div>
            <div className="map-pin pin-three">
              <MapPin />
            </div>
            <div className="map-center-card">
              <span className="eyebrow">BENGALURU, INDIA</span>
              <strong>
                Neighbourhoods
                <br />
                helping neighbours.
              </strong>
              <small>Illustrative map view</small>
            </div>
            <span className="map-caption">SAMPLE COMMUNITY LOCATIONS</span>
          </div>
        </div>
      </section>
    </main>
  );
}
