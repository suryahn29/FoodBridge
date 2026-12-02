import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Leaf,
  Utensils,
  Users,
  Sprout,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import FoodCard from "../components/FoodCard";
import { foodListings, impactStats } from "../data/mockData";

export default function Home() {
  const featured = foodListings.slice(0, 2);
  return (
    <main className="page-content">
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow reveal">
            <span className="eyebrow-dot" /> A little less waste. A lot more
            hope.
          </div>
          <h1 className="reveal">
            Good food
            <br />
            should <span>feed people,</span>
            <br />
            not landfills.
          </h1>
          <p className="hero-description reveal">
            We connect surplus food with people and communities who need it. One
            simple bridge between food that is available and plates that need
            filling.
          </p>
          <div className="hero-actions reveal">
            <Link to="/donate" className="button">
              Share your surplus <ArrowUpRight size={17} />
            </Link>
            <Link to="/food" className="button button-outline">
              Find food <ArrowRight size={17} />
            </Link>
          </div>
          <div className="hero-footnote reveal">
            <span className="mini-avatars">
              <i>F</i>
              <i>♥</i>
              <i>+</i>
            </span>
            <span>Small actions create meaningful change.</span>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
              alt="A colourful bowl of fresh, healthy food"
            />
            <div className="image-sticker">
              <Sprout size={22} />
              <span>
                Share
                <br />
                the good.
              </span>
            </div>
          </div>
          <div className="hero-stat-float">
            <span className="float-icon">
              <Utensils size={17} />
            </span>
            <div>
              <strong>1,280+</strong>
              <small>meals rescued</small>
            </div>
            <span className="float-up">↗</span>
          </div>
          <span className="hero-side-note">
            NOURISHING OUR NEIGHBOURHOODS · EST. 2026
          </span>
        </div>
        <a className="scroll-cue" href="#mission">
          <span>
            <ArrowDown size={15} />
          </span>{" "}
          SCROLL TO EXPLORE
        </a>
      </section>

      <section className="mission-section" id="mission">
        <div className="container mission-grid">
          <div className="mission-left reveal">
            <span className="eyebrow">01 / THE WHY</span>
            <p className="mission-big">
              The world grows enough food. <em>Getting it to everyone</em> is
              the challenge.
            </p>
          </div>
          <div className="mission-right reveal">
            <p>
              Food insecurity and food waste can exist side by side. FoodBridge
              is a student-led concept inspired by the United Nations
              Sustainable Development Goal 2: Zero Hunger.
            </p>
            <Link to="/about" className="text-button">
              Learn about our mission <ArrowUpRight size={16} />
            </Link>
            <div className="sdg-chip">
              <span>2</span>
              <div>
                <strong>ZERO HUNGER</strong>
                <small>United Nations Sustainable Development Goals</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad container">
        <div className="section-row">
          <SectionHeading
            eyebrow="02 / HOW IT WORKS"
            title={
              <>
                A simple bridge.
                <br />
                <em>A bigger impact.</em>
              </>
            }
            text="A small set of actions can help good food reach the right place."
          />
          <Link to="/about" className="text-button desktop-only">
            See how it works <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="steps-grid">
          <div className="step-card reveal">
            <span className="step-number">01</span>
            <div className="step-icon green">
              <HeartHandshake size={25} />
            </div>
            <h3>Share surplus</h3>
            <p>
              Restaurants, stores and individuals list safe, surplus food they
              can share.
            </p>
            <span className="step-arrow">↗</span>
          </div>
          <div className="step-card reveal">
            <span className="step-number">02</span>
            <div className="step-icon yellow">
              <Users size={25} />
            </div>
            <h3>Find nearby</h3>
            <p>
              Community groups and people discover available food and pickup
              details.
            </p>
            <span className="step-arrow">↗</span>
          </div>
          <div className="step-card reveal">
            <span className="step-number">03</span>
            <div className="step-icon peach">
              <Leaf size={25} />
            </div>
            <h3>Make it count</h3>
            <p>
              Food gets collected, shared and turned into meals instead of
              waste.
            </p>
            <span className="step-arrow">↗</span>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow="03 / FOOD AVAILABLE"
              title={
                <>
                  Good food, ready
                  <br />
                  for a <em>new home.</em>
                </>
              }
              text="A sample of food shared by our local community."
            />
            <Link to="/food" className="button button-outline">
              Explore listings <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="food-grid">
            {featured.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onClaim={() => (window.location.href = "/food")}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="impact-strip">
        <div className="container impact-strip-inner">
          <div className="impact-intro">
            <span className="eyebrow">04 / THE DIFFERENCE</span>
            <h2>
              Every plate
              <br />
              has a <em>story.</em>
            </h2>
            <Link to="/impact" className="text-button">
              Explore our impact <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="impact-mini-grid">
            {impactStats.map((stat, i) => (
              <div className="impact-mini reveal" key={stat.label}>
                <span className="impact-index">0{i + 1}</span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section container reveal-on-scroll">
        <div className="cta-content">
          <span className="eyebrow">BE PART OF THE CHANGE</span>
          <h2>
            Have a little extra?
            <br />
            <em>Share a lot of hope.</em>
          </h2>
          <p>
            Whether you have food to share or time to give, there is a place for
            you in the FoodBridge community.
          </p>
          <Link to="/donate" className="button button-light">
            Make a difference <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="cta-decoration">
          <Sprout size={180} strokeWidth={0.7} />
        </div>
      </section>
    </main>
  );
}
