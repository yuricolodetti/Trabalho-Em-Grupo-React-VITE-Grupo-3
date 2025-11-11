import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import api from '../api/axios'
import { salvarToken } from '../utils/auth'
import { toast } from 'react-toastify'

export default function Login(){
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()

  const onSubmit = async (dados) => {
    try{
      const res = await api.post('/auth/login', dados)
      const token = res.data.token
      salvarToken(token)
      toast.success('Login feito com sucesso')
      navigate('/admin')
    }catch(err){
      console.error(err)
      toast.error('Erro no login - verifique credenciais')
    }
  }

  return (
    <div style={{maxWidth:420, margin:'0 auto'}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="card" style={{display:'grid',gap:8}}>
        <label>Email</label>
        <input className="input" {...register('email', { required: true })} />
        <label>Senha</label>
        <input type="password" className="input" {...register('senha', { required: true })} />
        <div style={{marginTop:8}}>
          <button className="button" type="submit">Entrar</button>
        </div>
      </form>
    </div>
  )
}