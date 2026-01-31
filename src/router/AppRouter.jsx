import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductListPage from "../pages/ProductListPage";
import ProductDetailPage from "../pages/ProductDetailPage";

function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Ruta principal: listado de productos */}
        <Route path="/" element={<ProductListPage />} />

        {/* Ruta de detalle: se recibe el id del producto */}
        <Route path="/product/:id" element={<ProductDetailPage />} />
      </Routes>
    </Router>
  );
}

export default AppRouter;
