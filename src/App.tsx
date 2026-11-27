import About from './components/About'
import Amenities from './components/Amenities'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Nightlife from './components/Nightlife'
import Policies from './components/Policies'
import Rooms from './components/Rooms'
import ScrollProgress from './components/ScrollProgress'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Nightlife />
        <Gallery />
        <Policies />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
