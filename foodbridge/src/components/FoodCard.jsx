import { Clock3, MapPin, ArrowUpRight, Package } from "lucide-react";

export default function FoodCard({ item, onClaim }) {
  return (
    <article className="food-card">
      <div className={`food-card-art ${item.color}`}>
        <span className="food-tag">{item.tag}</span>
        <div className="food-art-symbol">
          <Package size={52} strokeWidth={1.15} />
        </div>
        <span className="food-art-caption">GOOD FOOD. GOOD PURPOSE.</span>
      </div>
      <div className="food-card-body">
        <div className="food-card-kicker">
          {item.category} <span>•</span> {item.quantity}
        </div>
        <h3>{item.title}</h3>
        <p className="food-donor">
          Shared by <strong>{item.donor}</strong>
        </p>
        <div className="food-meta">
          <span>
            <Clock3 size={15} />
            {item.time}
          </span>
          <span>
            <MapPin size={15} />
            {item.distance}
          </span>
        </div>
        <button className="text-button" onClick={() => onClaim(item)}>
          View food details <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
