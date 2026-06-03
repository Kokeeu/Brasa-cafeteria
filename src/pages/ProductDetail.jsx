import { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products.js";
import GhostPillButton from "../components/GhostPillButton.jsx";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  if (!product) {
    return <section className="detail"><div className="detail__empty"><h1>Producto no encontrado</h1><GhostPillButton to="/menu" label="Volver al menu" /></div></section>;
  }
  return (
    <section className="detail">
      <div className="detail__grid">
        <div className="detail__gallery">
          <div className="detail__main">
            <img src={product.gallery[activeImage]} alt={product.name} />
          </div>
          <div className="detail__thumbs">
            {product.gallery.map((src, i) => (
              <button key={i} type="button" className={"detail__thumb" + (activeImage === i ? " is-active" : "")} onClick={() => setActiveImage(i)}><img src={src} alt="" /></button>
            ))}
          </div>
        </div>
        <div className="detail__info">
          <span className="detail__category">{product.category}</span>
          <h1 className="detail__name">{product.name}</h1>
          <p className="detail__price">{product.price} eur</p>
          <p className="detail__desc">{product.description}</p>
          <div className="detail__meta">
            <div className="detail__meta-row"><span className="detail__meta-label">Origen</span><span className="detail__meta-value">{product.origin}</span></div>
            <div className="detail__meta-row"><span className="detail__meta-label">Altitude</span><span className="detail__meta-value">{product.altitude}</span></div>
            <div className="detail__meta-row"><span className="detail__meta-label">Process</span><span className="detail__meta-value">{product.process}</span></div>
          </div>
          <div className="detail__notes">
            <span className="detail__notes-label">Notas</span>
            <div className="detail__notes-list">
              {product.notes.map(n => <span key={n} className="detail__note">{n}</span>)}
            </div>
          </div>
          <GhostPillButton to="/contacto" label="Pedirlo ahora" />
        </div>
      </div>
    </section>
  );
}
export default ProductDetail;