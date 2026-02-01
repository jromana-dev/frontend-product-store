import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import ProductItem from "../components/ProductItem/ProductItem";
import SearchBar from "../components/SearchBar/SearchBar";
import ScrollToTop from "../components/ScrollToTop/ScrollToTop";
import "./ProductListPage.css";

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ brand: "", minPrice: "", maxPrice: "" });

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setProducts(data);
    }
    fetchData();
  }, []);

  const brands = Array.from(
    new Set(products.map((p) => p.brand).filter(Boolean))
  ).sort();

  const prices = products
    .map((p) => Number(p.price))
    .filter((p) => !Number.isNaN(p) && p > 0);

  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;

  const filteredProducts = products.filter((p) => {
    const matchesSearch = `${p.brand} ${p.model}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand = filters.brand ? p.brand === filters.brand : true;

    const price = Number(p.price);
    const hasPrice = !Number.isNaN(price) && price > 0;

    const minOk = filters.minPrice !== "" ? hasPrice && price >= Number(filters.minPrice) : true;
    const maxOk = filters.maxPrice !== "" ? hasPrice && price <= Number(filters.maxPrice) : true;

    return matchesSearch && matchesBrand && minOk && maxOk;
  });

  return (
    <div className="product-list-page">
      <div className="product-list-content">
        <SearchBar
          value={search}
          onChange={setSearch}
          brands={brands}
          filters={filters}
          onFiltersChange={setFilters}
          priceMin={priceMin}
          priceMax={priceMax}
        />

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      </div>
      <ScrollToTop />
    </div>
  );
}

export default ProductListPage;
