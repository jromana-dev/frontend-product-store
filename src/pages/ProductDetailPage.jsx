import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById, addToCart } from "../api/productApi";
import { CartContext } from "../context/CartContext";
import ProductImage from "../components/ProductImage/ProductImage";
import ProductDescription from "../components/ProductDescription/ProductDescription";
import ProductActions from "../components/ProductActions/ProductActions";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { updateCart } = useContext(CartContext);

  useEffect(() => {
    async function fetchProduct() {
      const data = await getProductById(id);
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Cargando producto...</p>;

  // función para añadir al carrito
  const handleAddToCart = async () => {
    const response = await addToCart(product.id, selectedColor, selectedStorage);
    updateCartCount(response.count); // actualizar contador en header
  };

  return (
    <div className="product-detail-page">
      <Link to="/" className="back-link">← Volver a productos</Link>

      <div className="product-detail-grid">
        <ProductImage image={product.imgUrl} />
        <div className="product-detail-info">
          <ProductDescription product={product} />
          <ProductActions product={product} />
          {/* <ProductActions product={product} updateCart={updateCart} /> */}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
