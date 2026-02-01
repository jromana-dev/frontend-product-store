import React, { useContext, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import MiniCart from "../MiniCart/MiniCart";
import "./Header.css";

function Header() {
  const { cartCount } = useContext(CartContext);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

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
        <Link to="/">Product Store</Link>
      </div>

      <div className="breadcrumbs">
        <span>Home</span>
      </div>

      <div className="cart-wrapper" ref={wrapperRef}>
        <button
          className="cart-button"
          onClick={() => setOpen((prev) => !prev)}
        >
          🛒 <span>{cartCount}</span>
        </button>

        {open && <MiniCart />}
      </div>
    </header>
  );
}

export default Header;
