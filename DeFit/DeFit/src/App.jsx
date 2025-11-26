import { useState } from 'react';

import MenuHeader from './componentes/menuHeader.jsx';
import InicioSection from './componentes/inicioSection.jsx';
import Rodape from './componentes/rodape.jsx';
import CarrosselSection from './componentes/carrosselSection.jsx';
import PlanosSection from './componentes/planosSection.jsx';

import LoginPage from './componentes/boxLogin/loginPage.jsx';
import FormPage from './componentes/formPage.jsx';
import ResultadoPage from './componentes/resultadoPage.jsx';

function App() {
  // etapas: 'home' | 'login' | 'form' | 'result'
  const [step, setStep] = useState('home');
  const [formData, setFormData] = useState({});

  // clique no "Comece agora"
  const handleStart = () => {
    setStep('login');
  };

  // clique em "Entrar" no login (não valida nada, só avança)
  const handleLogin = () => {
    setStep('form');
  };

  // envio do formulário
  const handleFormSubmit = (data) => {
    setFormData(data);
    setStep('result');
  };

  // botão "Voltar ao início" na página de resultado
  const backToHome = () => {
    setStep('home');
  };

  // RENDERIZAÇÃO POR ETAPA
  if (step === 'login') {
    return <LoginPage onSubmit={handleLogin} />;
  }

  if (step === 'form') {
    return <FormPage onSubmit={handleFormSubmit} />;
  }

  if (step === 'result') {
    return <ResultadoPage data={formData} onBack={backToHome} />;
  }

  // HOME (página inicial que você já estilizou)
  return (
    <>
      <MenuHeader onStartClick={handleStart} />
      <InicioSection />
      <CarrosselSection />
      <PlanosSection />
      <Rodape />
    </>
  );
}

export default App;

