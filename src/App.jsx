import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyNavbar from './components/navbar'
import { Button } from 'react-bootstrap'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'
import About from './components/About'
import { Route, Routes } from 'react-router-dom'
import HeroOg from './components/HeroOg'
import HomePage from './components/HomePage'
import GalleryPage from './components/GalleryPage'
import ServicesPage from './components/ServicesPage'
import ContactPage from './components/ContactPage'



function App() {
  const [count, setCount] = useState(0)
  const [showGallery, setShowGallery] = useState(false);
  const [showDeep, setShowDeep] = useState(false);

  return (
    <>
      
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/gallery' element={<GalleryPage/>}></Route>
        <Route path='/services' element={<ServicesPage/>}></Route>
        <Route path='/contact' element={<ContactPage/>}></Route>
      </Routes>
    </>
  )
}

export default App
