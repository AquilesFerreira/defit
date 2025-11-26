import { useState } from "react";
import "../../styles/login.sass";

const LoginPage = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Não valida nada, só avança de etapa
    onSubmit({ email, senha });
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Entrar na DeFit</h2>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="seuemail@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <button type="submit" className="cta">
            Entrar
          </button>

          <div className="login-links">
            <button type="button" className="link-btn">
              Criar conta
            </button>
            <button type="button" className="link-btn">
              Esqueci minha senha
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;


