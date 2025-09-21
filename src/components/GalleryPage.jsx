import React from 'react'
import MyNavbar from './navbar'
import { Button } from 'react-bootstrap'
import HeroSection from './HeroSection'
import Footer from './Footer'

function GalleryPage() {
  return (
    <>
    <MyNavbar/>

        <div className='hero1 bg-black  d-flex flex-column align-items-center justify-content-center container-fluid'>
        <h1 className='text-center fs-1'>Gallery</h1>
        <p className='text-center'>Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio<br></br> voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.</p>
        {/* <Button variant="success">Success</Button> */}
        <Button variant='success' className='py-2 px-5'>Available for Hire</Button>
      </div>

      <div className='container-fluid bg-secondary py-4'>
        <div className='bg-secondary container d-flex gap-2 align-items-center '>
            <a href="/" className='aofa text-black'>Home</a>
            <a href="#" className='aofa'> / Gallery</a>
        </div>
      </div>

      <HeroSection/>

      <Footer/>
    </>
  )
}

export default GalleryPage