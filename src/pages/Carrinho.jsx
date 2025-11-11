import React, { useState, useEffect } from "react";
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaCheckCircle,
} from "react-icons/fa";
import { toast } from "react-toastify";
import "./Carrinho.css";

export default function Carrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [isFinalizing, setIsFinalizing] = useState(false);

  useEffect(() => {
    const carrinhoData = JSON.parse(localStorage.getItem("carrinho") || "[]");
    setCarrinho(carrinhoData);
  }, []);

  const atualizarQuantidade = (id, q) => {
    if (q < 1) {
      remover(id);
      return;
    }
    const novo = carrinho.map((i) =>
      i.id === id ? { ...i, quantidade: q } : i
    );
    setCarrinho(novo);
    localStorage.setItem("carrinho", JSON.stringify(novo));
    toast.success("Quantidade atualizada");
  };

  const remover = (id) => {
    const produto = carrinho.find((i) => i.id === id);
    const novo = carrinho.filter((i) => i.id !== id);
    setCarrinho(novo);
    localStorage.setItem("carrinho", JSON.stringify(novo));
    toast.success(`${produto?.nome} removido do carrinho`);
  };

  const incrementar = (id) => {
    const item = carrinho.find((i) => i.id === id);
    if (item) {
      atualizarQuantidade(id, item.quantidade + 1);
    }
  };

  const decrementar = (id) => {
    const item = carrinho.find((i) => i.id === id);
    if (item && item.quantidade > 1) {
      atualizarQuantidade(id, item.quantidade - 1);
    }
  };

  const total = carrinho.reduce(
    (s, i) => s + Number(i.valor) * i.quantidade,
    0
  );

  const finalizarCompra = async () => {
    setIsFinalizing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("Compra finalizada com sucesso! Obrigado pela preferência.");
    localStorage.removeItem("carrinho");
    setCarrinho([]);
    setIsFinalizing(false);
  };

  return (
    <div className="carrinho-container fade-in">
      <div className="carrinho-header">
        <h1 className="carrinho-title">
          <FaShoppingBag />
          Meu Carrinho
        </h1>
      </div>

      {carrinho.length === 0 ? (
        <div className="carrinho-vazio">
          <FaShoppingBag className="carrinho-vazio-icon" />
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione produtos para começar suas compras</p>
        </div>
      ) : (
        <div className="carrinho-content">
          <div className="carrinho-items">
            {carrinho.map((i) => (
              <div key={i.id} className="carrinho-item card">
                <div className="carrinho-item-info">
                  <h3 className="carrinho-item-nome">{i.nome}</h3>
                  <p className="carrinho-item-categoria">{i.categoria}</p>
                  <p className="carrinho-item-preco">
                    R$ {Number(i.valor).toFixed(2).replace(".", ",")} cada
                  </p>
                </div>

                <div className="carrinho-item-controls">
                  <div className="quantidade-control">
                    <button
                      className="quantidade-btn"
                      onClick={() => decrementar(i.id)}
                      disabled={i.quantidade <= 1}
                    >
                      <FaMinus />
                    </button>
                    <span className="quantidade-value">{i.quantidade}</span>
                    <button
                      className="quantidade-btn"
                      onClick={() => incrementar(i.id)}
                    >
                      <FaPlus />
                    </button>
                  </div>

                  <div className="carrinho-item-total">
                    <span className="carrinho-item-total-label">Subtotal:</span>
                    <span className="carrinho-item-total-value">
                      R${" "}
                      {(Number(i.valor) * i.quantidade)
                        .toFixed(2)
                        .replace(".", ",")}
                    </span>
                  </div>

                  <button
                    className="button secondary remover-btn"
                    onClick={() => remover(i.id)}
                  >
                    <FaTrash />
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="carrinho-resumo card">
            <h2 className="resumo-title">Resumo do Pedido</h2>
            <div className="resumo-linha">
              <span>
                Subtotal ({carrinho.reduce((s, i) => s + i.quantidade, 0)}{" "}
                itens):
              </span>
              <span>R$ {total.toFixed(2).replace(".", ",")}</span>
            </div>
            <div className="resumo-divider"></div>
            <div className="resumo-total">
              <span>Total:</span>
              <span className="resumo-total-value">
                R$ {total.toFixed(2).replace(".", ",")}
              </span>
            </div>
            <button
              className="button finalizar-btn"
              onClick={finalizarCompra}
              disabled={isFinalizing}
            >
              {isFinalizing ? (
                <>
                  <span className="loading-spinner"></span>
                  Processando...
                </>
              ) : (
                <>
                  <FaCheckCircle />
                  Finalizar Compra
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
