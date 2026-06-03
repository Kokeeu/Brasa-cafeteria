import { useState } from "react";
import { Link } from "react-router-dom";
import { products, categories } from "../data/products.js";
import "./Menu.css";

function Menu() {
  const [active, setActive] = useState("Todo");
  const filtered = active === "Todo" ? products : products.filter(p => p.category === active);
  return (
    <section className="menu">
      <div className="menu__hero">
        <h1 className="menu__title">Menu</h1>
        <p className="menu__sub">El cafe que no necesita explicacion.</p>
      </div>
      <div className="menu__filters">
        {categories.map(cat => (
          <button key={cat} type="button" className={"menu__filter" + (active === cat ? " is-active" : "")} onClick={() => setActive(cat)}>{cat}</button>
        ))}
      </div>
      <div className="menu__grid">
        {filtered.map(product => (
          <Link key={product.id} to={"/product/" + product.id} className="menu__product">
            <div className="menu__product-image">
              <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <div className="menu__product-body">
              <span className="menu__product-category">{product.category}</span>
              <h2 className="menu__product-name">{product.name}</h2>
              <p className="menu__product-price">{product.price} eur</p>
              <p className="menu__product-desc">{product.description}</p>
              <div className="menu__product-notes">
                {product.notes.map(n => <span key={n} className="menu__note">{n}</span>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
export default Menu;