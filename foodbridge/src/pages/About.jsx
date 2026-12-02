import { ArrowUpRight, Sprout, Target, HandHeart, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="page-content inner-page">
      <section className="page-hero container">
        <span className="eyebrow">ABOUT FOODBRIDGE</span>
        <h1>
          Bridging the gap
          <br />
          between <em>food and need.</em>
        </h1>
        <p>
          FoodBridge is a frontend concept that explores how a simple digital
          platform could help communities reduce food waste and improve access
          to food.
        </p>
      </section>
      <section className="container about-story">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&q=85"
            alt="Fresh ingredients arranged on a table"
          />
          <span className="image-caption">FOOD IS A SHARED RESOURCE.</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">OUR BELIEF</span>
          <h2>
            Abundance should
            <br />
            never end in <em>waste.</em>
          </h2>
          <p>
            Across communities, edible food can go unused while people
            experience food insecurity. FoodBridge imagines a simple way for
            donors, volunteers and community organisations to find each other.
          </p>
          <p>
            This project is designed for awareness and demonstration. It is not
            a live food distribution service and does not process real
            donations.
          </p>
        </div>
      </section>
      <section className="sdg-section">
        <div className="container sdg-content">
          <div className="sdg-number">2</div>
          <div>
            <span className="eyebrow">UNITED NATIONS SDG 2</span>
            <h2>Zero Hunger</h2>
            <p>
              End hunger, achieve food security and improved nutrition, and
              promote sustainable agriculture. FoodBridge focuses on community
              food sharing as one small, local idea connected to this global
              goal.
            </p>
            <a
              className="text-button"
              href="https://sdgs.un.org/goals/goal2"
              target="_blank"
              rel="noreferrer"
            >
              Explore SDG 2 <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <section className="container values-section">
        <span className="eyebrow">WHAT GUIDES US</span>
        <div className="values-grid">
          <article>
            <Target />
            <h3>Purposeful</h3>
            <p>Design around a clear social and environmental challenge.</p>
          </article>
          <article>
            <HandHeart />
            <h3>Community-first</h3>
            <p>Make it easier for local people to support one another.</p>
          </article>
          <article>
            <Globe2 />
            <h3>Sustainable</h3>
            <p>Encourage responsible use of food and resources.</p>
          </article>
        </div>
      </section>
      <section className="container about-cta">
        <div>
          <Sprout size={30} />
          <h2>Be part of a better food future.</h2>
        </div>
        <Link to="/donate" className="button">
          Share food <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  );
}
