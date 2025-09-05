import './ProductCard.css'

function ProductCard({ title, price, description, category, image, rating, count }) {
  return (
    <div className="producto-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p className="categoria">{category}</p>
      <p className="descripcion">{description}</p>
      <p className="precio">${price}</p>
      <p className="valoracion">⭐ {rating} ({count} opiniones)</p>
    </div>
  );
}

export default ProductCard;
