import React from "https://esm.sh/react";

export default function ProductCard() {
  return (
    <article className="product-card">
      <img
        src="https://images.pexels.com/photos/6311579/pexels-photo-6311579.jpeg"
        alt="Audífonos inalámbricos negros"
        className="product-image"
      />

      <div className="product-body">
        <h2 className="product-title">Audífonos Wireless Pro</h2>

        <p className="product-description">
          Audífonos inalámbricos con cancelación de ruido, batería de 24h y
          estuche de carga rápida. Ideales para trabajo y estudio.
        </p>

        <div className="product-tags">
          <span className="tag">Envío gratis</span>
          <span className="tag tag-secondary">Nuevo</span>
        </div>

        <div className="product-footer">
          <div className="product-price-group">
            <span className="price-current">$199.900</span>
            <span className="price-old">$249.900</span>
          </div>

          <button className="product-button">Agregar al carrito</button>
        </div>
      </div>
    </article>
  );
}
