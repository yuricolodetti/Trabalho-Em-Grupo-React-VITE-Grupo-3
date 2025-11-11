import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { estaAutenticado, removerToken } from "../utils/auth";
import {
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaHome,
  FaCog,
} from "react-icons/fa";
import { toast } from "react-toastify";
import "./Cabecalho.css";

export default function Cabecalho() {
  const navigate = useNavigate();
  const logout = () => {
    removerToken();
    toast.success("Logout realizado com sucesso!");
    navigate("/login");
  };

  const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
  const quantidadeCarrinho = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo-link">
          <h1 className="logo">Canela De Velho</h1>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            <FaHome className="nav-icon" />
            <span>Início</span>
          </Link>
          <Link to="/carrinho" className="nav-link cart-link">
            <FaShoppingCart className="nav-icon" />
            <span>Carrinho</span>
            {quantidadeCarrinho > 0 && (
              <span className="cart-badge">{quantidadeCarrinho}</span>
            )}
          </Link>
          {estaAutenticado() ? (
            <>
              <Link to="/admin" className="nav-link">
                <FaCog className="nav-icon" />
                <span>Admin</span>
              </Link>
              <button className="button logout-btn" onClick={logout}>
                <FaSignOutAlt />
                <span>Sair</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link">
              <FaUser className="nav-icon" />
              <span>Login</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
