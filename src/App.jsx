import Navbar from "./Components/Navbar";
// import ParticlesBackground from "./Components/ParticlesBackground";
import About from "./Sections/About";
import Contact from "./Sections/Contact";
import Experience from "./Sections/Experience";
import Footer from "./Sections/Footer";
import Home from "./Sections/Home";
import Projects from "./Sections/Projects";
import Skills from "./Sections/Skills";
import Testimonials from "./Sections/Testimonials";
import CustomCursor from "./Components/CustomCursor";

export default function App() {
  return (
    <div className="relative gradient text-white" >
      <CustomCursor/>
      {/* <ParticlesBackground/> */}
      <Navbar />
      <Home/>
      <About />
      <Skills />
      <Projects />
      <Experience/>
      <Testimonials />
      <Contact />
      <Footer/>
    </div>
  )
}
