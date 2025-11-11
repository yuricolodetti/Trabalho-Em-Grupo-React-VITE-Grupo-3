export const salvarToken = (token) => localStorage.setItem('token', token)
export const removerToken = () => localStorage.removeItem('token')
export const estaAutenticado = () => Boolean(localStorage.getItem('token'))