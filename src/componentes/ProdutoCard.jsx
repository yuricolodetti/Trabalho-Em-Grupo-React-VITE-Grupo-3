import React from 'react'
import { Link } from 'react-router-dom'

export default function ProdutoCard({ produto, aoAdicionar }){
  return (
    <div className="card">
      <h3>{produto.nome}</h3>
      <p>Categoria: {produto.categoria}</p>
      <p>Preço: R$ {produto.valor}</p>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <Link to={`/produto/${produto.id}`} className="button">Ver</Link>
        <button className="button" onClick={() => aoAdicionar(produto)}>Adicionar</button>
      </div>
    </div>
  )
}