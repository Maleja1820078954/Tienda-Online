import products from './products.json'
import './Products.css'
import ProductCard from './ProductCard'

function Products() {
  return (
    <section className="productos" id="productos">
      <h2>Catálogo de Productos</h2>
      <div className="productos-grid">
        {products.map((producto) => (
          <ProductCard
            key={producto.id}
            title={producto.title}
            price={producto.price}
            description={producto.description}
            category={producto.category}
            image={producto.image}
            rating={producto.rating.rate}
            count={producto.rating.count}
          />
        ))}
      </div>
    </section>
    
  );
}

export default Products

