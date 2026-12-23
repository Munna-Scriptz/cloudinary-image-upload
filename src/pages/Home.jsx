import Banner from "../components/home/Banner";
import Marquee from "../components/home/Marquee";
import Services from "../components/home/Services";
import GetStarted from "../components/home/GetStarted";
import MultiComponents from "../components/home/MultiComponent";

const Home = () => {
    return (
        <>
            <Banner />
            <Marquee />
            <Services />
            <GetStarted />
            <MultiComponents />
        </>
    )
}

export default Home