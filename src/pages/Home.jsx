import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ProdutoCard from "../componentes/ProdutoCard";
import { FaSearch, FaLeaf } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Home.css";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        setIsLoading(true);
        const res = await api.get("/produtos");
        setProdutos(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Erro ao carregar produtos");
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  const produtosFiltrados = produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
      p.categoria.toLowerCase().includes(filtro.toLowerCase())
  );

  const adicionarAoCarrinho = (produto) => {
    const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
    const encontrado = carrinho.find((i) => i.id === produto.id);
    if (encontrado) {
      encontrado.quantidade += 1;
    } else {
      carrinho.push({ ...produto, quantidade: 1 });
    }
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  };

  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="hero-content">
          <FaLeaf className="hero-icon" />
          <h1 className="home-title">Canela De Velho</h1>
          <p className="home-subtitle">Produtos naturais para seu bem-estar</p>
        </div>
      </div>

      <div className="home-search-section">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input
            className="input search-input"
            placeholder="Buscar produtos por nome ou categoria..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
        </div>
        {filtro && (
          <p className="search-results">
            {produtosFiltrados.length}{" "}
            {produtosFiltrados.length === 1
              ? "produto encontrado"
              : "produtos encontrados"}
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="loading-container">
          <div className="loading-spinner-large"></div>
          <p>Carregando produtos...</p>
        </div>
      ) : produtosFiltrados.length === 0 ? (
        <div className="empty-state">
          <FaSearch className="empty-icon" />
          <h3>Nenhum produto encontrado</h3>
          <p>Tente buscar com outros termos</p>
        </div>
      ) : (
        <div className="grid produtos-grid">
          {produtosFiltrados.map((p) => (
            <ProdutoCard
              key={p.id}
              produto={p}
              aoAdicionar={adicionarAoCarrinho}
            />
          ))}
        </div>
      )}
    </div>
  );
}
