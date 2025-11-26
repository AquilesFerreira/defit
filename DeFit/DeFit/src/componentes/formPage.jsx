import { useState } from "react";
import "../styles/form.sass";

const FormPage = ({ onSubmit }) => {
  const [answers, setAnswers] = useState({
    objetivo: "",
    nivel: "",
    preferencia: "",
    restricao: "",
  });

  const handleChange = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const handleSend = (e) => {
    e.preventDefault();
    onSubmit(answers);
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Questionário DeFit</h2>

        <form onSubmit={handleSend}>
          <label>1. Qual é seu principal objetivo?</label>
          <select onChange={(e) => handleChange("objetivo", e.target.value)}>
            <option value="">Selecione</option>
            <option>Perder peso</option>
            <option>Ganhar massa muscular</option>
            <option>Melhorar disposição</option>
          </select>

          <label>2. Qual seu nível atual?</label>
          <select onChange={(e) => handleChange("nivel", e.target.value)}>
            <option value="">Selecione</option>
            <option>Iniciante</option>
            <option>Intermediário</option>
            <option>Avançado</option>
          </select>

          <label>3. Qual tipo de atividade você prefere?</label>
          <select
            onChange={(e) => handleChange("preferencia", e.target.value)}
          >
            <option value="">Selecione</option>
            <option>Academia</option>
            <option>Esportes</option>
            <option>Aulas coletivas</option>
          </select>

          <label>4. Possui alguma restrição alimentar?</label>
          <select
            onChange={(e) => handleChange("restricao", e.target.value)}
          >
            <option value="">Selecione</option>
            <option>Nenhuma</option>
            <option>Intolerância à lactose</option>
            <option>Glúten</option>
            <option>Vegano/Vegetariano</option>
          </select>

          <button type="submit" className="cta">
            Enviar Respostas
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormPage;

