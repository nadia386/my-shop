import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProductList from "./components/ProductList/ProductList";
import CartIcon from "./components/CartIcon/CartIcon";
import CartSidebar from "./components/CartSidebar/CartSidebar";
import styles from "./App.module.scss";
import logo from "./assets/00890d3371a5895d93e3bc697129eefe.jpg";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className={styles.appContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <div className={styles.headerLogo}>
                <img src={logo} alt="Логотип" />
              </div>
              <div className={styles.headerText}>
                <h1>У Нади</h1>
                <p>Смешные цены</p>
              </div>
            </div>
            <CartIcon />
          </div>

          <CartSidebar />

          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductList />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;