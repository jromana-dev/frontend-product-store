import { Link } from "react-router-dom";
import "./ProductItem.css";

function ProductItem({ product }) {
  return (
    <div className="product-item">
      <Link to={`/product/${product.id}`}>
        <img src={product.imgUrl} alt={product.model} />
        <h3>{product.brand}</h3>
        <p>{product.model}</p>
        {product.price ? (
          <p className="price">{product.price} €</p>
        ) : (
          <p className="out-of-stock">Agotado</p>
        )}
      </Link>
    </div>
  );
} 

export default ProductItem;