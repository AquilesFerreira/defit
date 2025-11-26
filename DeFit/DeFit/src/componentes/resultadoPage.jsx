import "../styles/resultado.sass";

const ResultadoPage = ({ data, onBack }) => {
  return (
    <div className="result-container">
      <div className="result-box">
        <h2>Seu Plano Personalizado</h2>

        <h3>🏋️ Recomendação de Atividade</h3>
        <p>
          Com base nas suas respostas, sugerimos:{" "}
          <strong>Aulas de musculação + funcional</strong> na academia
          <strong> SmartFit</strong> ou semelhantes.
        </p>

        <h3>🥗 Sugestão de Dieta</h3>
        <p>
          Dieta equilibrada com foco em proteínas magras, carboidratos
          complexos e vegetais. Exemplos:
        </p>
        <ul>
          <li>✔ Frango grelhado + arroz integral + legumes</li>
          <li>✔ Omelete com espinafre</li>
          <li>✔ Salada com atum e azeite</li>
        </ul>

        <button className="cta" onClick={onBack}>
          Voltar ao início
        </button>
      </div>
    </div>
  );
};

export default ResultadoPage;
