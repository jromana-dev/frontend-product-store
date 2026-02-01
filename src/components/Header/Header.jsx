import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import MiniCart from "../MiniCart/MiniCart";
import "./Header.css";

function Header() {
  const { cartCount } = useContext(CartContext);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const location = useLocation();

  const isProductDetail = location.pathname.startsWith("/product/");
  const currentLabel = isProductDetail ? "Detalle" : "Productos";

  // Cerrar mini carrito al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  return (
    <header className="app-header">
      <div className="logo">
        <svg className="logo-icon" width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:"#667eea",stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:"#764ba2",stopOpacity:1}} />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#grad)"/>
          <text x="32" y="36" fontFamily="Arial, sans-serif" fontSize="36" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="central">PS</text>
        </svg>
        <Link to="/">Product Store</Link>
      </div>

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {isProductDetail ? (
          <>
            <Link to="/">Productos</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Detalle</span>
          </>
        ) : (
          <span className="breadcrumb-current">Productos</span>
        )}
      </nav>

      <div className="cart-wrapper" ref={wrapperRef}>
        <button
          className="cart-button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Carrito de compras"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span className="cart-badge">{cartCount}</span>
        </button>

        {open && <MiniCart />}
      </div>
    </header>
  );
}

export default Header;
