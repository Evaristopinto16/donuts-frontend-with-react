import { FiArrowRight } from "react-icons/fi"
import BannerImage from "../../Assets/home-banner-image.png"
import bannerBackground from "../../Assets/home-banner-background.png"
import "./Banner.css"

export const Banner = ()=>{
    return <>
    <div className="banner">
        <div className="banner-container">
            <div className="home-bannerImage-container">
                <img className="img-do-fundo" alt="img-do-fundo" src={bannerBackground}></img>
            </div>
            <div className="banner-text">
                    <h1 className="primary-heading">
                        Seu Donuts Favorito entregue em sua Casa
                    </h1>
                    <p className="primary-text">
                        Diversos sabores deliciosos para adocar seus melhores momentos.
                         Peça já o seu e receba um mimo surpresa

                    </p>

                    <button className="sencodary-button">
                        Faça seu Pedido <FiArrowRight></FiArrowRight>
                    </button>
                    <p className="primary-text">
                        Ou venha comer connosco em um ambiente climatizado e aconchegante com varias opçoes para seu pedido

                    </p>

            </div>

            <div className="home-image-section">
                <div className="home-primary-image">
                    <img src={BannerImage} className="img">
                    </img>
                </div>
            </div>
            

        </div>
        

    </div>
    </>
}