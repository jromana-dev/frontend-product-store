import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./MiniCart.css";

function MiniCart() {
  const { cart, changeItemQuantity, removeItem, clearCart } = useContext(CartContext);
  const total = cart.items.reduce((sum, it) => sum + (Number(it.price || 0) * it.quantity), 0);

  if (!cart.items.length) {
    return (
      <div className="mini-cart">
        <p>El carrito está vacío</p>
      </div>
    );
  }

  return (
    <div className="mini-cart">
      {cart.items.map((item, index) => (
        <div key={index} className="mini-cart-item">
          {(item.image || item.imgUrl) && (
            <img src={item.image || item.imgUrl} alt={`${item.brand || item.name} ${item.model || ''}`} />
          )}
          <div>
            <p>{item.brand ? `${item.brand} ${item.model || ''}` : item.name}</p>
            <small>
              Almacenamiento: {item.storageName || item.storageCode || "-"} · Color: {item.colorName || item.colorCode || "-"}
            </small>
          </div>
          <div className="mini-cart-controls">
            <div className="qty-controls">
              <button
                className="qty-btn"
                aria-label="Disminuir"
                onClick={() => changeItemQuantity({ id: item.id, colorCode: item.colorCode, storageCode: item.storageCode }, -1)}
              >
                −
              </button>

              <span className="qty">{item.quantity}</span>

              <button
                className="qty-btn"
                aria-label="Aumentar"
                onClick={() => changeItemQuantity({ id: item.id, colorCode: item.colorCode, storageCode: item.storageCode }, 1)}
              >
                +
              </button>
            </div>

            <div className="line-price">{(Number(item.price || 0) * item.quantity).toFixed(2)} €</div>
          </div>
        </div>
      ))}

      <div className="mini-cart-footer">
        <div className="mini-cart-total">
          <span>Total</span>
          <span>{total.toFixed(2)} €</span>
        </div>
        <button className="mini-cart-clear" onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>
    </div>
  );
}

export default MiniCart;
