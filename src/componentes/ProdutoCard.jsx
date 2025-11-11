import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaEye, FaTag } from "react-icons/fa";
import { toast } from "react-toastify";
import "./ProdutoCard.css";

export default function ProdutoCard({ produto, aoAdicionar }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = async () => {
    setIsAdding(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    aoAdicionar(produto);
    toast.success(`${produto.nome} adicionado ao carrinho!`);
    setIsAdding(false);
  };

  return (
    <div
      className={`produto-card card ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="produto-card-header">
        <span className="produto-categoria">
          <FaTag />
          {produto.categoria}
        </span>
      </div>

      <div className="produto-card-body">
        <h3 className="produto-nome">{produto.nome}</h3>
        <div className="produto-preco">
          <span className="produto-preco-valor">
            R$ {Number(produto.valor).toFixed(2).replace(".", ",")}
          </span>
        </div>
      </div>

      <div className="produto-card-actions">
        <Link
          to={`/produto/${produto.id}`}
          className="button secondary produto-btn"
        >
          <FaEye />
          <span>Ver Detalhes</span>
        </Link>
        <button
          className={`button produto-btn ${isAdding ? "adding" : ""}`}
          onClick={handleAdd}
          disabled={isAdding}
        >
          <FaShoppingCart />
          <span>{isAdding ? "Adicionando..." : "Adicionar"}</span>
        </button>
      </div>
    </div>
  );
}
