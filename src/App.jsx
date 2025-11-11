import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Produto from "./pages/Produto";
import Carrinho from "./pages/Carrinho";
import Cabecalho from "./componentes/Cabecalho";
import Rodape from "./componentes/Rodape";
import RotaProtegida from "./componentes/RotaProtegida";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="app">
      {!isLoginPage && <Cabecalho />}
      {isLoginPage ? (
        <Login />
      ) : (
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produto/:id" element={<Produto />} />
            <Route path="/carrinho" element={<Carrinho />} />
            <Route
              path="/admin"
              element={
                <RotaProtegida>
                  <Admin />
                </RotaProtegida>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      )}
      {!isLoginPage && <Rodape />}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
