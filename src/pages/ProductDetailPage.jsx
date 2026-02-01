import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById, addToCart } from "../api/productApi";
import ProductImage from "../components/ProductImage/ProductImage";
import ProductDescription from "../components/ProductDescription/ProductDescription";
import ProductActions from "../components/ProductActions/ProductActions";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      const data = await getProductById(id);
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Cargando producto...</p>;

  // función para añadir al carrito
  const handleAddToCart = async (selectedColor, selectedStorage) => {
    await addToCart(product.id, selectedColor, selectedStorage);
  };

  return (
    <div className="product-detail-page">
      <Link to="/" className="back-link">← Volver a productos</Link>

      <div className="product-detail-grid">
        <ProductImage image={product.imgUrl} />
        <div className="product-detail-info">
          <ProductDescription product={product} />
          <ProductActions product={product} handleAddToCart={handleAddToCart} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
