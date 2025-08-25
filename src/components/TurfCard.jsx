// src/components/TurfCard.jsx
export default function TurfCard({ turf, onAdd }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{turf.title}</h5>
        <p className="card-text mb-1"><strong>Location:</strong> {turf.location}</p>
        <p className="card-text mb-1"><strong>Price:</strong> ₹{turf.price}</p>
        <p className="card-text">{turf.description}</p>
        {onAdd && (
          <button className="btn btn-primary mt-auto" onClick={() => onAdd(turf)}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
