import React, { useState, useEffect } from 'react'

export default function Carrinho(){
  const [carrinho, setCarrinho] = useState([])

  useEffect(()=>{
    setCarrinho(JSON.parse(localStorage.getItem('carrinho') || '[]'))
  }, [])

  const atualizarQuantidade = (id, q) => {
    const novo = carrinho.map(i => i.id === id ? {...i, quantidade: q} : i)
    setCarrinho(novo)
    localStorage.setItem('carrinho', JSON.stringify(novo))
  }

  const remover = (id) => {
    const novo = carrinho.filter(i => i.id !== id)
    setCarrinho(novo)
    localStorage.setItem('carrinho', JSON.stringify(novo))
  }

  const total = carrinho.reduce((s, i) => s + (i.valor * i.quantidade), 0)

  return (
    <div>
      <h2>Carrinho</h2>
      {carrinho.length === 0 ? <p>Vazio</p> : (
        <div>
          {carrinho.map(i => (
            <div key={i.id} className="card" style={{marginBottom:8}}>
              <h4>{i.nome}</h4>
              <p>Preço: R$ {i.valor}</p>
              <label>Quantidade</label>
              <input type="number" className="input" value={i.quantidade} onChange={(e)=>atualizarQuantidade(i.id, Number(e.target.value))} />
              <button className="button" onClick={()=>remover(i.id)}>Remover</button>
            </div>
          ))}
          <h3>Total: R$ {total}</h3>
          <button className="button" onClick={()=>{ alert('Simulação de compra concluída'); localStorage.removeItem('carrinho'); setCarrinho([])}}>Finalizar Compra</button>
        </div>
      )}
    </div>
  )
}