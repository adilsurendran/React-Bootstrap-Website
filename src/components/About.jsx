import React from 'react'
import MyNavbar from './navbar'
import { Button } from 'react-bootstrap'
import AboutDetails from './AboutDetails'
import Sliders from './Sliders'
import Footer from './Footer'



function About() {
  return (
    <>
    <MyNavbar/>

    <div className='hero1 bg-black  d-flex flex-column align-items-center justify-content-center container-fluid'>
        <h1 className='text-center fs-1'>About</h1>
        <p className='text-center'>Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio<br></br> voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.</p>
        <Button variant='success' className='py-2 px-5'>Available for Hire</Button>
      </div>
      <div className='container-fluid bg-secondary py-3'>
        <div className='bg-secondary container d-flex gap-2'>
            <a href="/" className='aofa text-black'>Home</a>
            <a href="#" className='aofa'> / About</a>
        </div>
      </div>

      <AboutDetails/>

      <div className='bg-black container-fluid'>
        <div className='container'>
          <p className='text-secondary m-0 fs-4 name1'>Testimonials</p>
          <h1 className='text-white m-0' style={{fontFamily:"cardo"}}>What they are saying</h1>
        </div>
      </div>

      <Sliders/>
      <Footer/>
    </>
  )
}

export default About