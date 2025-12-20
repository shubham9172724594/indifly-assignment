import { TopBar, Navbar, Footer } from './components/layout';
import {
  Hero,
  VentureCards,
  Mission,
  Sectors,
  Expertise,
  Journey,
  Blog,
  Contact,
} from './components/sections';

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <VentureCards />
        <Mission />
        <Sectors />
        <Expertise />
        <Journey />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
