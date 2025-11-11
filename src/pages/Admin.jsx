import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import FormProduto from '../componentes/FormProduto'
import { toast } from 'react-toastify'

export default function Admin(){
  const [produtos, setProdutos] = useState([])
  const [selecionado, setSelecionado] = useState(null)

  useEffect(()=>{
    const fetch = async () => {
      try{
        const res = await api.get('/produtos')
        setProdutos(res.data)
      }catch(err){ console.error(err) }
    }
    fetch()
  }, [])

  const criar = async (dados) => {
    try{
      const res = await api.post('/produtos', dados)
      setProdutos(prev => [...prev, res.data])
      toast.success('Produto criado')
    }catch(err){ toast.error('Erro ao criar') }
  }

  const atualizar = async (dados) => {
    try{
      const res = await api.put(`/produtos/${dados.id}`, dados)
      setProdutos(prev => prev.map(p => p.id === res.data.id ? res.data : p))
      setSelecionado(null)
      toast.success('Atualizado')
    }catch(err){ toast.error('Erro ao atualizar') }
  }

  const deletar = async (id) => {
    if(!confirm('Deseja excluir?')) return
    try{
      await api.delete(`/produtos/${id}`)
      setProdutos(prev => prev.filter(p => p.id !== id))
      toast.success('Deletado')
    }catch(err){ toast.error('Erro ao deletar') }
  }

  return (
    <div>
      <h2>Painel Admin</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:16}}>
        <div>
          <h3>Lista</h3>
          <div style={{display:'grid',gap:8}}>
            {produtos.map(p => (
              <div key={p.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}} className="card">
                <div>
                  <strong>{p.nome}</strong>
                  <p>R$ {p.preco}</p>
                </div>
                <div style={{display:'flex',gap:8}}>
                  <button onClick={()=>setSelecionado(p)} className="button">Editar</button>
                  <button onClick={()=>deletar(p.id)} className="button">Excluir</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>{selecionado ? 'Editar produto' : 'Novo produto'}</h3>
          <FormProduto onSubmit={selecionado ? atualizar : criar} produtoInicial={selecionado} />
        </div>
      </div>
    </div>
  )
}