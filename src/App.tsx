
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

function App() {
  return (
    <main className="min-h-screen bg-neutral-900">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio/>
      <About/>
      <Contact/>
      <Footer/>
    </main>
  );
}

export default App;
