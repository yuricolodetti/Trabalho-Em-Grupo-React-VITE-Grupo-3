import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'

export default function Produto(){
  const { id } = useParams()
  const [produto, setProduto] = useState(null)

  useEffect(()=>{
    const fetch = async () => {
      try{
        const res = await api.get(`/produtos/${id}`)
        setProduto(res.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  },[id])

  if(!produto) return <p>Carregando...</p>
  return (
    <div className="card">
      <h2>{produto.nome}</h2>
      <p>Categoria: {produto.categoria}</p>
      <p>Preço: R$ {produto.valor}</p>
      <p>{produto.descricao}</p>
    </div>
  )
}