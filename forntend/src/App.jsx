import './App.css'
import Home from './Components/Home'
import Footer from './Elements/Footer'
import Navbar from './Elements/Navbar'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Training from './Components/Training'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Training" element={<Training />} />
      </Routes>
          <Footer />
    </BrowserRouter>
  )
}

export default App



// training_Programme