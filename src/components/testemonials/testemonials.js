import profilepic from "../../Assets/john-doe-image.png"
import "./testemonialsCss.css"

export const Testemonials = ()=>{
    return <>
        <div className="Testemunias">
            <div className="work-section-wrapper">
                   <div className="work-section-top">
                <p className="primary-subheading">Avaliação</p>
                <h1  className="primary-heading">
                    O que disse sobre nós
                </h1>

                <p className="primary-text">
                    Nossos clientes adoram a qualidade e o sabor dos nossos Donuts.
                    cada mordida e uma exploração do sabor que trazem alegria e satisfação.
                    estamos sempre recebendo elogios pela variedade de sabores que oferecemos

                </p>


            </div>
        <div>
            <img src={profilepic}></img>
            <p>
                Descubrir essa loja, foi uma das melhores coisas que aconteceram, os Donuts são sempre frescos. macios e incrivelmente saborosos. o atendimento é excelente, e a entrega é sempre pontual. recomendo para todos que queira uma experiencia deliciosa
            </p>

        </div>

            </div>
           

        </div>
    </>
}