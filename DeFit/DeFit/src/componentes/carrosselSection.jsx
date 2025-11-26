// Importa logos (substitua pelos caminhos reais)
import logo1 from "../img/logos-parceiras/crossfit.png";
import logo2 from "../img/logos-parceiras/growth.png";
import logo3 from "../img/logos-parceiras/moinhos-vento.png";
import logo4 from "../img/logos-parceiras/mySportScience.png";
import logo5 from "../img/logos-parceiras/psg.png";
import logo6 from "../img/logos-parceiras/renato-cariani.png";
import logo7 from "../img/logos-parceiras/roland-garros.png";
import logo8 from "../img/logos-parceiras/smart-fit.png";
import logo9 from "../img/logos-parceiras/spaulding.png";
import logo10 from "../img/logos-parceiras/uk-sports.png";

const logos = [
    logo1, logo2, logo3, logo4, logo5,
    logo6, logo7, logo8, logo9, logo10,
];


const carrosselSection = () => {
    return (
        <section className="carrossel-container">
            <h2 className="titulo-apresentacao">Clientes que promovem qualidade de vida:</h2>
            <div className="carrossel">
                <div className="carrossel-track">
                    {logos.concat(logos).map((logo) => (
                        <div className="carrossel-item">
                            <img src={logo} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default carrosselSection;