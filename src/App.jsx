import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import ServiceSummary from "./sections/ServiceSummary.jsx";
import Services from "./sections/Services.jsx";

const App = () => {
  return (
    <div className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services />
    </div>
  );
};

export default App;
