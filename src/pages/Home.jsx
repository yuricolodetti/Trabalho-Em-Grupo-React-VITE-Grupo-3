import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import ProdutoCard from '../componentes/ProdutoCard'

export default function Home(){
  const [produtos, setProdutos] = useState([])
  const [filtro, setFiltro] = useState('')

  useEffect(() => {
    const fetch = async () => {
      try{
        const res = await api.get('/produtos')
        setProdutos(res.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  }, [])

  const produtosFiltrados = produtos.filter(p => p.nome.toLowerCase().includes(filtro.toLowerCase()) || p.categoria.toLowerCase().includes(filtro.toLowerCase()))

  const adicionarAoCarrinho = (produto) => {
    const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]')
    const encontrado = carrinho.find(i => i.id === produto.id)
    if(encontrado){ encontrado.quantidade += 1 } else { carrinho.push({...produto, quantidade:1}) }
    localStorage.setItem('carrinho', JSON.stringify(carrinho))
    alert('Produto adicionado ao carrinho')
  }

  return (
    <div>
      <h2>Produtos</h2>
      <input className="input" placeholder="Buscar por nome ou categoria" value={filtro} onChange={(e)=>setFiltro(e.target.value)} />
      <div style={{height:12}} />
      <div className="grid">
        {produtosFiltrados.map(p => (
          <ProdutoCard key={p.id} produto={p} aoAdicionar={adicionarAoCarrinho} />
        ))}
      </div>
    </div>
  )
}