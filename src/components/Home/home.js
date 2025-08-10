import { About } from "../about/about"
import { Banner } from "../Banner/Banner"
import { NavBar } from "../NavBar/navbar"
import { Testemonials } from "../testemonials/testemonials"
import { Work } from "../work/work"

export const Home = ()=>{
    return (
        <div className="home">

           <NavBar></NavBar>
           <Banner></Banner>
           <About></About>
           <Work></Work>
           <Testemonials></Testemonials>
           
           
        </div>
    )
}