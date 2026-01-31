import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../api/productApi";
import ProductImage from "../components/ProductImage/ProductImage";
import ProductDescription from "../components/ProductDescription/ProductDescription";
import ProductActions from "../components/ProductActions/ProductActions";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getProductById(id);
      setProduct(data);
    }
    fetchData();
  }, [id]);

  if (!product) return <p>Cargando producto...</p>;

  return (
    <div className="product-detail-page">
      <Link to="/">← Volver a la lista</Link>
      <div className="product-detail-container">
        <ProductImage imgUrl={product.imgUrl} model={product.model} />
        <div>
          <ProductDescription product={product} />
          <ProductActions product={product} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
