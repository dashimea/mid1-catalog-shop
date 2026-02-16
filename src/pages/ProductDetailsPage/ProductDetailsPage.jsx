import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; 
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Failed to load product details.</p>;

  return (
    <div className="product-details-page">
      <button 
        className="product-details-page__back-btn" 
        onClick={() => navigate('/')} >← Back to Catalog
      </button>

      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} className="product-details-page__image" />
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>🏷️ Discount: {product.discountPercentage}%</p>
      <p>⭐ Rating: {product.rating}</p>
      <p>🛒 Stock: {product.stock}</p>
      <p>🎯 Brand: {product.brand}</p>
      <p>🗂️ Category: {product.category}</p>
      <p>⚖️ Weight: {product.weight || "N/A"}</p>
      <p>✅ Status: {product.stock > 0 ? "In Stock" : "Out of Stock"}</p>
    </div>
  );
}

export default ProductDetailsPage;