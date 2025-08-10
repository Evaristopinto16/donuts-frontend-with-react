
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./workCss.css";
import { faHouseFloodWater, faTruck, faUtensils } from "@fortawesome/free-solid-svg-icons";

export const Work = ()=>{

    const workInfo = [
        {
            id: 1,
            imag: <FontAwesomeIcon icon={faHouseFloodWater}></FontAwesomeIcon>,
            title:"Feito com se fosse em casa",
            text: "Todos os nossos donuts sao preparados com carinho e atencao aos detalhes, como se fosse feito na cuzinha de sua casa. utilizandos receitas tradicionais e tecnicas artesanais para criar Donuts freescos e saborosos, que lembram os melhores momentos em familia"
        },
        {
            id: 2,
              imag: <FontAwesomeIcon icon={faUtensils}></FontAwesomeIcon>,
            title: "Ingredientes selecionados",
            text: "Escolhemos os melhores ingredientes para garantir que nossos Donuts sejam sempre frescos e deliciosos. usamos apenas produtos de alta qualidade, desde a farinha até os recheiros., para proporcionar a voce uma experiencia gustativa expecional.",

        },
        { id:3,
            imag: <FontAwesomeIcon icon={faTruck}></FontAwesomeIcon>,
            title: "Entrega em toda a cidade",
            text: "levamos nossos Donuts diretamente até voce, em qualquer lugar da cidade. nossa equipe de entregas garante que o seu pedido chegue rapido e em perfeitas condicoes. para que voce possa desfrutar de nossos Donuts fresquinhos e saborosos, onde quer que estejas"
        }
    ]
        return <>
      <div className="work">
        <div className="work-section-wrapper">
            <div className="work-section-top">
                <p className="primary-subheading">
                    Nosso Trabalho
                </p>
                <h1>Como Servimos voce</h1>
                <p   >
                    Nossa missão é Proporcionar a voce uma experiencia unica e deliciosa.
                    desde a seleção Cuidadosa dos ingredientes até a entrega no seu endereço, cada etapa do nosso processo é pensando
                    para garantir que voce receba os melhores Donuts da cidade. Estamos compremetido com a qualidade e a satisfação de nossos clientes 

                </p>

            </div>
            <div className="work-section-bottom">
                    {workInfo.map((infos)=><>
                    <div key={infos.id} className="work-section-info">
                        <div className="info-boxe-img-container">{infos.imag}</div>
                        <h2>{infos.title}</h2>
                        <p>
                            {infos.text}
                        </p>

                    </div>  
                
                </>)}

            </div>

        </div>

      </div>
        </>
}