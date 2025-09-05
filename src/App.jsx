import Navbar from './features/shared/components/Navbar'
import HomePage from './features/index/pages/HomePage'
import Products from './features/index/components/Products'
import Nosotros from './features/index/components/Nosotros'
import Tarjeta from './features/index/components/Tarjeta'
import Footer from "./features/shared/components/Footer"

function App() {
  return (
    <>
      <Navbar />
      <HomePage id="inicio" />
      <Products />
      <Nosotros />
      <Tarjeta />
      <Footer />
    </>
  );
}

export default App;