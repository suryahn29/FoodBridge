import {
  ArrowUpRight,
  Leaf,
  Users,
  Utensils,
  PackageCheck,
} from "lucide-react";
import { impactStats } from "../data/mockData";
import SectionHeading from "../components/SectionHeading";

const bars = [
  { month: "Jul", value: 35 },
  { month: "Aug", value: 48 },
  { month: "Sep", value: 43 },
  { month: "Oct", value: 64 },
  { month: "Nov", value: 76 },
  { month: "Dec", value: 92 },
];
export default function Impact() {
  return (
    <main className="page-content inner-page">
      <section className="page-hero container">
        <span className="eyebrow">OUR IMPACT / SMALL STEPS, BIG CHANGE</span>
        <h1>
          Progress looks
          <br />
          like <em>people helping.</em>
        </h1>
        <p>
          Every shared meal is a reminder that local action can help build a
          more food-secure community.
        </p>
      </section>
      <section className="container impact-page-section">
        <SectionHeading
          eyebrow="THE NUMBERS"
          title={
            <>
              A community effort
              <br />
              you can <em>count on.</em>
            </>
          }
          text="Illustrative project metrics used to demonstrate the impact dashboard."
        />
        <div className="stats-grid">
          {impactStats.map((s, i) => (
            <article className="stat-card reveal" key={s.label}>
              <span className="stat-index">0{i + 1}</span>
              <strong>{s.value}</strong>
              <h3>{s.label}</h3>
              <small>{s.change}</small>
            </article>
          ))}
        </div>
      </section>
      <section className="container chart-section">
        <div className="chart-copy">
          <span className="eyebrow">MONTHLY FOOD RESCUE</span>
          <h2>
            More food saved.
            <br />
            <em>More hope shared.</em>
          </h2>
          <p>
            A sample visualisation of monthly food rescue activity. The values
            are mock data, not verified results.
          </p>
          <div className="chart-legend">
            <i></i> Food rescued index
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-top">
            <span>Food rescue activity</span>
            <span className="chart-period">JUL – DEC 2026</span>
          </div>
          <div className="bar-chart">
            {bars.map((b) => (
              <div className="bar-column" key={b.month}>
                <div className="bar-value">{b.value}</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ height: `${b.value}%` }}
                  ></div>
                </div>
                <span>{b.month}</span>
              </div>
            ))}
          </div>
          <div className="chart-foot">
            Illustrative index · For project demonstration only
          </div>
        </div>
      </section>
      <section className="container impact-pillars">
        <div className="pillar reveal">
          <div className="pillar-icon">
            <Utensils />
          </div>
          <h3>Food access</h3>
          <p>Make surplus food easier to discover and collect.</p>
        </div>
        <div className="pillar reveal">
          <div className="pillar-icon">
            <Leaf />
          </div>
          <h3>Less waste</h3>
          <p>Keep safe, edible food out of the waste stream.</p>
        </div>
        <div className="pillar reveal">
          <div className="pillar-icon">
            <Users />
          </div>
          <h3>Local action</h3>
          <p>Encourage neighbours and organisations to work together.</p>
        </div>
        <div className="pillar reveal">
          <div className="pillar-icon">
            <PackageCheck />
          </div>
          <h3>Shared impact</h3>
          <p>Show how small contributions can add up over time.</p>
        </div>
      </section>
    </main>
  );
}
