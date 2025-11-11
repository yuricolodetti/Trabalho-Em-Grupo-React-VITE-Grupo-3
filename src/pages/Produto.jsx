import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { FaShoppingCart, FaArrowLeft, FaTag, FaLeaf } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Produto.css";

export default function Produto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        setIsLoading(true);
        const res = await api.get(`/produtos/${id}`);
        setProduto(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Erro ao carregar produto");
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [id]);

  const adicionarAoCarrinho = async () => {
    setIsAdding(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
    const encontrado = carrinho.find((i) => i.id === produto.id);
    if (encontrado) {
      encontrado.quantidade += 1;
    } else {
      carrinho.push({ ...produto, quantidade: 1 });
    }
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    toast.success(`${produto.nome} adicionado ao carrinho!`);
    setIsAdding(false);
  };

  if (isLoading) {
    return (
      <div className="produto-loading">
        <div className="loading-spinner-large"></div>
        <p>Carregando produto...</p>
      </div>
    );
  }

  if (!produto) {
    return (
      <div className="produto-error">
        <h2>Produto não encontrado</h2>
        <button className="button" onClick={() => navigate("/")}>
          <FaArrowLeft />
          Voltar para a loja
        </button>
      </div>
    );
  }

  return (
    <div className="produto-detalhes-container fade-in">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft />
        Voltar
      </button>

      <div className="produto-detalhes">
        <div className="produto-detalhes-header card">
          <div className="produto-categoria-badge">
            <FaTag />
            {produto.categoria}
          </div>
          <h1 className="produto-detalhes-nome">{produto.nome}</h1>
        </div>

        {produto.url && (
          <div className="produto-imagem-container card">
            <img
              src={produto.url}
              alt={produto.nome}
              className="produto-imagem"
              onError={(e) => {
                console.error("Erro ao carregar imagem:", produto.url);
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}

        <div className="produto-detalhes-content">
          <div className="produto-detalhes-info card">
            <div className="produto-detalhes-section">
              <h3 className="section-title">
                <FaLeaf />
                Descrição
              </h3>
              <p className="produto-descricao">
                {produto.descricao ||
                  "Este é um produto de qualidade, cuidadosamente selecionado para você."}
              </p>
            </div>

            <div className="produto-detalhes-section">
              <h3 className="section-title">Informações</h3>
              <div className="produto-info-grid">
                <div className="info-item">
                  <span className="info-label">Categoria:</span>
                  <span className="info-value">{produto.categoria}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Código:</span>
                  <span className="info-value">#{produto.id}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="produto-detalhes-compra card">
            <div className="produto-preco-section">
              <span className="preco-label">Preço</span>
              <span className="produto-preco-detalhes">
                R$ {Number(produto.valor).toFixed(2).replace(".", ",")}
              </span>
            </div>

            <button
              className="button comprar-btn"
              onClick={adicionarAoCarrinho}
              disabled={isAdding}
            >
              {isAdding ? (
                <>
                  <span className="loading-spinner"></span>
                  Adicionando...
                </>
              ) : (
                <>
                  <FaShoppingCart />
                  Adicionar ao Carrinho
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
