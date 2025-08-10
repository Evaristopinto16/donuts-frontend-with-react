import aboutImage from "../../Assets/about-image.png"
import  aboutBackground  from "../../Assets/about-background1.jpg"

import "./aboutCss.css"
import { BsFillPlayCircleFill } from "react-icons/bs"

export const About = ()=>{


 return <>
    <div className="about">
        <div className="about-section-container">
            <div className="about-background-image-container">
                <img src={aboutBackground}></img>

            </div>
            <div className="about-section-img-container">
                <img src={aboutImage}>
                </img>
            </div>
            <div className="about-section-text-container">
                <p className="primary-subheading">
                    Sobre Nós
                </p>
                <h1 className="primary-heading">É importante Conhecer quem alimenta voce</h1>
                <p className="primar-text">
                    Somos uma doceria local dedicada a trazer a voce os donuts mas deliciosos da cidade
                </p>
                <p className="primary-text">
                    Nossa Historia comecou com uma paixão e desejo de criar um espaço onde amigos e familiares possa se reunir e desfrutar de momentos doces juntos.
                </p>

                <div className="about-buttons-container">
                    <button className="sencodary-button">Leia Mais </button>
                    <button className="watch-video-button">
                        <BsFillPlayCircleFill></BsFillPlayCircleFill> Assistir nossos videos 
                    </button>

                </div>


            </div>

        </div>

    </div>
 </>
    
}