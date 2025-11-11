import React from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import "./Rodape.css";

export default function Rodape() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <div className="footer-brand">
            <FaLeaf className="footer-icon" />
            <h3>Canela De Velho</h3>
            <p>Produtos naturais para seu bem-estar</p>
          </div>
        </div>

        <div className="footer-section">
          <h4>Links Rápidos</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/carrinho">Carrinho</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Redes Sociais</h4>
          <div className="footer-social">
            <a href="#" aria-label="Instagram" className="social-link">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Facebook" className="social-link">
              <FaFacebook />
            </a>
            <a href="#" aria-label="WhatsApp" className="social-link">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Canela De Velho. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
