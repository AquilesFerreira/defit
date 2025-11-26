import ImgInicio from '../img/hero.jpg'

const InicioSection = () => {
  return (
    <main id="inicio">
      <section className="container hero">
        <div className="left">
          <span className="eyebrow">Saúde Preventiva para Todos</span>
          <h2>Sua saúde começa com escolhas melhores</h2>
          <p>Conecte-se com esportes, nutrição e profissionais que ajudam a transformar hábitos em qualidade de vida.</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="cta">Explorar Soluções</button>
            <button className="cta secondary">Como Funciona</button>
          </div>

          <div className="grid">
            <div className="card">
              <a href="#">
                <h3>Nutrição Personalizada</h3>
                <p>Planos alimentares alinhados às suas preferências.</p>
              </a>
            </div>
            <div className="card">
              <a href="#">
                <h3>Atividades & Esportes</h3>
                <p>Encontre modalidades que combinam com sua rotina.</p>
              </a>
            </div>
            <div className="card">
              <a href="#">
                <h3>Profissionais Locais</h3>
                <p>Foco em prevenção e bem-estar contínuo.</p>
              </a>
            </div>
          </div>
        </div>

        <div className="right">
          <img src={ImgInicio} alt="Pessoas praticando atividade física" />
        </div>
      </section>
    </main>
  )
}

export default InicioSection