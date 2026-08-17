import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Story from './components/Story';
import Chef from './components/Chef';
import Ingredients from './components/Ingredients';
import Menu from './components/Menu';
import Wine from './components/Wine';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Journal from './components/Journal';
import Reservation from './components/Reservation';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Story />
        <Chef />
        <Ingredients />
        <Menu />
        <Wine />
        <Gallery />
        <Testimonials />
        <Journal />
        <Reservation />
      </main>
    </>
  );
}
