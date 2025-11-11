import React, { useEffect, useState } from "react";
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
  } = useForm();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [usernameText, setUsernameText] = useState("");
  //sempre que a tela carrega é executado
  useEffect(() => {
    fetch("http://localhost:8080/usuarios")
      .then(response => response.json())
      .then(data => { console.log(data) })
  }, []);



  const onSubmit = async (dados) => {
    setIsLoading(true);
    try {
      if (isLogin) {
        console.log(usernameText)
        fetch("http://localhost:8080/usuarios")
          .then(response => response.json())
          .then(data => {
            console.log(data)
            const valido = data.some((usuario) => usernameText === usuario.email)
            console.log(valido)
            if (valido) {
              toast.success("Login realizado com sucesso!");
              navigate("/home");
            }else{
              toast.error("Email ou senha incorretos, verifique e tente novamente!")
            }
          })

        // const res = await api.post("/usuarios", dados);
        // const token = res.data.token;
        // salvarToken(token);
        // toast.success("Login realizado com sucesso!");
        // navigate("/admin");
      } else {
        console.log("Dados sendo enviados para cadastro:", dados);

        try {
          const res = await api.post("/usuarios", dados);
          console.log("Resposta do cadastro:", res.data);
          toast.success(
            "Cadastro realizado com sucesso! Faça login para continuar."
          );
          setIsLogin(true);
        } catch (cadastroError) {
          console.error("Erro no cadastro:", cadastroError);
          throw cadastroError; // Re-lança o erro para ser capturado no catch externo
        }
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
          <h1 className="login-title">Canela de velho</h1>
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
              onChange={(event) => {
                setUsernameText(event.target.value)

              }}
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
                    value: 4,
                    message: "Senha deve ter pelo menos 4 caracteres",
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
