import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./router/AppRouter";
import { CartProvider } from "./context/CartContext";
import "./index.css"; // opcional reset global

ReactDOM.createRoot(document.getElementById("root")).render(
  <CartProvider>
    <AppRouter />
  </CartProvider>
);
