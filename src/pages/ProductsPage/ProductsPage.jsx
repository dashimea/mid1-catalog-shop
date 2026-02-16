import React, { useState, useEffect } from "react";
import ProductList from "../../components/ProductList/ProductList";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(
          `https://dummyjson.com/products${search ? `/search?q=${search}` : ""}`
        );
        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return (
    <div className="products-page">
      <h1>Product Catalog</h1>
      <input
        type="text"
        className="products-page__search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p>Failed to load products.</p>}
      {!loading && !error && <ProductList products={products} />}
    </div>
  );
}

export default ProductsPage;