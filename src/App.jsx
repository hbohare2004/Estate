
import About from "./Components/About"
import Contact from "./Components/Contact"
import Header from "./Components/Header"
import Project from "./Components/Project"
import Testimonails from "./Components/Testimonails"
import Footer from "./Components/Footer"

function App() {


  return (
    <div className="w-full overflow-hidden">
     
      <Header />
      <About />
      <Project />
      <Testimonails />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
