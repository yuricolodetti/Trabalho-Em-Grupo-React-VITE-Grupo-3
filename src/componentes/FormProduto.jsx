import React from 'react'
import { useForm } from 'react-hook-form'

export default function FormProduto({ onSubmit, produtoInicial = {} }){
  const { register, handleSubmit, formState:{errors} } = useForm({ defaultValues: produtoInicial })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card" style={{display:'grid',gap:8}}>
      <label>Nome</label>
      <input className="input" {...register('nome', { required: 'Nome obrigatório' })} />
      {errors.nome && <small>{errors.nome.message}</small>}

      <label>Categoria</label>
      <input className="input" {...register('categoria', { required: 'Categoria obrigatória' })} />

      <label>Preço</label>
      <input type="number" className="input" {...register('preco', { valueAsNumber: true, required: 'Preço obrigatório' })} />

      <label>Descrição</label>
      <textarea className="input" {...register('descricao')} />

      <div style={{marginTop:8}}>
        <button className="button" type="submit">Salvar</button>
      </div>
    </form>
  )
}