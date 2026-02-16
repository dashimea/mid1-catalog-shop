import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <img src={product.thumbnail} alt={product.title} className="product-card__image" />
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__price">${product.price}</p>
      <p className="product-card__category">{product.category}</p>
      <p className="product-card__rating">⭐{product.rating}</p>
    </div>
  );
}

export default ProductCard;