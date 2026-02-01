import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import ProductItem from "../components/ProductItem/ProductItem";
import SearchBar from "../components/SearchBar/SearchBar";
import "./ProductListPage.css";

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setProducts(data);
    }
    fetchData();
  }, []);

  const filteredProducts = products.filter((p) =>
    `${p.brand} ${p.model}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="product-list-page">
      <div className="product-list-content">
        <SearchBar value={search} onChange={setSearch} />

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductListPage;
