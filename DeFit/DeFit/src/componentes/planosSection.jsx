import CardPlanos from "./cardPlanos";
import img1 from "../img/hero.jpg";
import img2 from "../img/hero.jpg";
import img3 from "../img/hero.jpg";

import imgIcon1 from "../img/logos-parceiras/psg.png"

const planosSection = () => {
    return (
        <section className="plans-container">
            <h2>Plano mensal que da acesso a diversas funcionalidades:</h2>

            <div className="plans-grid">
                <CardPlanos
                    image={img1}
                    tag="LIFE"
                    color="#C8102E"
                    title="DeFit LIFE"
                    description="Saúde e bem-estar completos para usuários."
                    icons={[imgIcon1, imgIcon1, imgIcon1]}
                />

                <CardPlanos
                    image={img2}
                    tag="CORPORATE"
                    color="#008F8C"
                    title="DeFit CORPORATE"
                    description="Para empresas e clínicas que querem cuidar dos colaboradores."
                    icons={[imgIcon1, imgIcon1, imgIcon1]}
                />

                <CardPlanos
                    image={img3}
                    tag="PRO"
                    color="#6A0DAD"
                    title="DeFit PRO"
                    description="Para profissionais da saúde expandirem seus atendimentos."
                    icons={imgIcon1}
                />
            </div>
        </section>
    );
}


export default planosSection;