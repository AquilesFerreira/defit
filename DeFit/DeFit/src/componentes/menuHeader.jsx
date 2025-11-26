const menuHeader = ({ onStartClick }) => {
  return (
    <header>
      <div className="nav-inner">
        <div className="brand">
          <div className="logo">DF</div>
          <div>
            <h1>DeFit</h1>
            <small className="subtitle">Saúde que Conecta</small>
          </div>
        </div>

        <nav>
          <a href="#">Início</a>
          <a href="#">Planos e preços</a>
          <a href="#">Para usuários</a>
          <a href="#">Para profissionais</a>
          <a href="#">Quem somos?</a>
        </nav>

        <div>
          <button className="cta" onClick={onStartClick}>
            <span className="material-symbols-outlined">
              account_circle
            </span>
            Comece Agora
          </button>
        </div>
      </div>
    </header>
  );
}

export default menuHeader;