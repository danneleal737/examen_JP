import Navbar from "./componentes/Navbar";
import About from "./componentes/about";
import Home from "./componentes/home";
import Aside from "./componentes/aside";
import Section1 from "./componentes/section1";
import Section2 from "./componentes/section2";
import Section3 from "./componentes/section3";
import Footer from "./componentes/footer";
import "./App.css";

const App = () => {
  return (
    <div className="container">
      <Navbar />

      <div className="main">
        <Aside />

        <div className="content">
          <Section1 />
          <Section2 />
          <Section3 />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;