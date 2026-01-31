import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import "./Header.css";

function Header() {
  const { cartCount } = useContext(CartContext);

  return (
    <header className="app-header">
      <div className="logo">
        <Link to="/">Product Store</Link>
      </div>
      <div className="breadcrumbs">
        {/* Aquí podrías añadir breadcrumbs dinámicos si quieres */}
        <span>Home</span>
      </div>
      <div className="cart">
        {cartCount}
      </div>
    </header>
  );
}

export default Header;
