import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Admin from './pages/Admin'
import Produto from './pages/Produto'
import Carrinho from './pages/Carrinho'
import Cabecalho from './componentes/Cabecalho'
import Rodape from './componentes/Rodape'
import RotaProtegida from './componentes/RotaProtegida'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function App(){
  return (
    <div>
      <Cabecalho />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/produto/:id" element={<Produto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/admin" element={
            <RotaProtegida>
              <Admin />
            </RotaProtegida>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Rodape />
      <ToastContainer position="top-right" />
    </div>
  )
}