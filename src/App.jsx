import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="bg-[#242348] min-h-screen text-white selection:bg-accent selection:text-black">
      <Header />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
