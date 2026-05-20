import './globals.css';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import SignatureDishes from '@/components/sections/SignatureDishes';
import AquariumExperience from '@/components/sections/AquariumExperience';
import Reviews from '@/components/sections/Reviews';
import Reservation from '@/components/sections/Reservation';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-luxury-black min-h-screen selection:bg-luxury-gold selection:text-luxury-black">
      <Navbar />
      <Hero />
      <About />
      <SignatureDishes />
      <AquariumExperience />
      <Reviews />
      <Reservation />
      <Contact />
      <Footer />
    </main>
  );
}
