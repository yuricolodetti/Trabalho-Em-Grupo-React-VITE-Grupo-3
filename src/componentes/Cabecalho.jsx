import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { estaAutenticado, removerToken } from '../utils/auth'

export default function Cabecalho(){
  const navigate = useNavigate()
  const logout = () => { removerToken(); navigate('/login') }

  return (
    <header className="container header">
      <h1><Link to="/">Loja Exemplo</Link></h1>
      <nav>
        <Link to="/">Produtos</Link> {' | '}
        <Link to="/carrinho">Carrinho</Link> {' | '}
        {estaAutenticado() ? (
          <><Link to="/admin">Admin</Link> {' | '}<button className="button" onClick={logout}>Sair</button></>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  )
}