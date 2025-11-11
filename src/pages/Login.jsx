import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { salvarToken } from "../utils/auth";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash, FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import "./Login.css";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const password = watch("senha");

  const onSubmit = async (dados) => {
    setIsLoading(true);
    try {
      if (isLogin) {
        const res = await api.post("/auth/login", dados);
        const token = res.data.token;
        salvarToken(token);
        toast.success("Login realizado com sucesso!");
        navigate("/admin");
      } else {
        // Cadastro - remove confirmarSenha antes de enviar
        const { confirmarSenha, ...dadosCadastro } = dados;

        console.log("Dados sendo enviados para cadastro:", dadosCadastro);

        const res = await api.post("/auth/cadastro", dadosCadastro);

        console.log("Resposta do cadastro:", res.data);

        toast.success(
          "Cadastro realizado com sucesso! Faça login para continuar."
        );
        setIsLogin(true);
      }
    } catch (err) {
      console.error("Erro completo:", err);
      console.error("Resposta do servidor:", err.response?.data);

      let errorMessage = "Erro desconhecido";

      if (err.response) {
        // Erro com resposta do servidor
        errorMessage =
          err.response.data?.message ||
          err.response.data?.error ||
          `Erro ${err.response.status}: ${err.response.statusText}`;
      } else if (err.request) {
        // Erro de rede - servidor não respondeu
        errorMessage =
          "Não foi possível conectar ao servidor. Verifique sua conexão.";
      } else {
        // Outro tipo de erro
        errorMessage = err.message || "Ocorreu um erro inesperado";
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card fade-in">
        <div className="login-header">
          <h1 className="login-title">Canela De Velho</h1>
          <p className="login-subtitle">
            {isLogin ? "Bem-vindo de volta!" : "Crie sua conta"}
          </p>
        </div>

        <div className="login-toggle">
          <button
            className={`toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`toggle-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Cadastro
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">
                <FaUser className="form-icon" />
                Nome Completo
              </label>
              <input
                className={`input ${errors.nome ? "error" : ""}`}
                {...register("nome", {
                  required: !isLogin && "Nome é obrigatório",
                  minLength: !isLogin && {
                    value: 3,
                    message: "Nome deve ter pelo menos 3 caracteres",
                  },
                })}
                placeholder="Digite seu nome completo"
              />
              {errors.nome && (
                <span className="error-message">{errors.nome.message}</span>
              )}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">
              <FaEnvelope className="form-icon" />
              Email
            </label>
            <input
              type="email"
              className={`input ${errors.email ? "error" : ""}`}
              {...register("email", {
                required: "Email é obrigatório",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Email inválido",
                },
              })}
              placeholder="seu@email.com"
            />
            {errors.email && (
              <span className="error-message">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock className="form-icon" />
              Senha
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className={`input ${errors.senha ? "error" : ""}`}
                {...register("senha", {
                  required: "Senha é obrigatória",
                  minLength: {
                    value: 6,
                    message: "Senha deve ter pelo menos 6 caracteres",
                  },
                })}
                placeholder="Digite sua senha"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.senha && (
              <span className="error-message">{errors.senha.message}</span>
            )}
          </div>

          {!isLogin && (
            <div className="form-group">
              <label className="form-label">
                <FaLock className="form-icon" />
                Confirmar Senha
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className={`input ${errors.confirmarSenha ? "error" : ""}`}
                  {...register("confirmarSenha", {
                    required: !isLogin && "Confirmação de senha é obrigatória",
                    validate: (value) =>
                      value === password || "As senhas não coincidem",
                  })}
                  placeholder="Confirme sua senha"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmarSenha && (
                <span className="error-message">
                  {errors.confirmarSenha.message}
                </span>
              )}
            </div>
          )}

          <button
            type="submit"
            className="button login-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading-spinner"></span>
            ) : isLogin ? (
              "Entrar"
            ) : (
              "Cadastrar"
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isLogin ? (
              <>
                Não tem uma conta?{" "}
                <button
                  className="link-button"
                  onClick={() => setIsLogin(false)}
                >
                  Cadastre-se
                </button>
              </>
            ) : (
              <>
                Já tem uma conta?{" "}
                <button
                  className="link-button"
                  onClick={() => setIsLogin(true)}
                >
                  Faça login
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
