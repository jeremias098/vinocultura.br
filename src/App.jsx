import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/about";
import Experiences from "./components/Experiences/Experiences";
import PrivateEvents from "./components/PrivateEvents/PrivateEvents";
import Location from "./components/Location/Location";
import FinalCTA from "./components/FinalCTA/FinalCTA";
import Footer from "./components/Footer/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp/FloatingWhatsApp";




export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About/>
        <Experiences/>
        <PrivateEvents/>
        <Location/>
        <FinalCTA/>
      </main>
      <Footer/>
      <FloatingWhatsApp/>
    </>
  );
}
