import Header from './header/Header.jsx'
import Card from './card/Card.jsx'
import Ambon from './assets/ambon.jpg'
import Bali from './assets/bali.jpg'
import Balikpapan from './assets/balikpapan.jpg'
import Banjarmasin from './assets/banjarmasin.jpg'
import Gorontalo from './assets/gorontalo.jpg'
import Jakarta from './assets/jakarta.webp'
import Kendari from './assets/kendari.jpg'
import Lombok from './assets/lombok.webp'
import Makassar from './assets/makassar.png'
import Manado from './assets/manado.png'
import Medan from './assets/medan.jpg'
import Palembang from './assets/palembang.jpg'
import Pontianak from './assets/pontianak.jpeg'
import Solo from './assets/solo.webp'
import Surabaya from './assets/surabaya.jpg'
import Sintang from './assets/sintang.jpg'
import Yogyakarta from './assets/yogyakarta.jpg'

function App() {
  return (
    <>
      <Header></Header>
      <Card image={Ambon} city="Ambon" price="Rp1.670.000"></Card>
      <Card image={Bali} city="Bali" price="Rp1.370.000"></Card>
      <Card image={Balikpapan} city="Balikpapan" price="Rp1.720.000"></Card>
      <Card image={Banjarmasin} city="Banjarmasin" price="Rp1.580.000"></Card>
      <Card image={Gorontalo} city="Gorontalo" price="Rp2.430.000"></Card>
      <Card image={Jakarta} city="Jakarta" price="Your Current Location"></Card>
      <Card image={Kendari} city="Kendari" price="Rp2.270.000"></Card>
      <Card image={Lombok} city="Lombok" price="Rp1.510.000"></Card>
      <Card image={Makassar} city="Makassar" price="Rp1.950.000"></Card>
      <Card image={Manado} city="Manado" price="Rp2.750.000"></Card>
      <Card image={Medan} city="Medan" price="Rp1.820.000"></Card>
      <Card image={Palembang} city="Palembang" price="Rp950.000"></Card>
      <Card image={Pontianak} city="Pontianak" price="Rp1.530.000"></Card>
      <Card image={Solo} city="Solo" price="Rp1.030.000"></Card>
      <Card image={Surabaya} city="Surabaya" price="Rp1.1600.000"></Card>
      <Card image={Sintang} city="Sintang" price="Rp2.500.000"></Card>
      <Card image={Yogyakarta} city="Yogyakarta" price="Rp990.000"></Card>
    </>
  )
}

export default App
