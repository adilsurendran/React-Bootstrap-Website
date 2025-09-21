import React from 'react'
import MyNavbar from './navbar'
import { Button } from 'react-bootstrap'
import Cards from './Cards'
import Pricing from './Pricing'
import Sliders from './Sliders'
import Footer from './Footer'

function ServicesPage() {
  return (
    <>
        <MyNavbar/>

        <div className='hero1 bg-black  d-flex flex-column align-items-center justify-content-center container-fluid'>
        <h1 className='text-center fs-1'>Services</h1>
        <p className='text-center'>Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio<br></br> voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.</p>
        {/* <Button variant="success">Success</Button> */}
        <Button variant='success' className='py-2 px-5'>Available for Hire</Button>
      </div>

      <div className='container-fluid bg-secondary py-4'>
        <div className='bg-secondary container d-flex gap-2 align-items-center '>
            <a href="/" className='aofa text-black'>Home</a>
            <a href="#" className='aofa'> / Services</a>
        </div>
      </div>

      <Cards/>

      <div className='bg-black container-fluid'>
        <div className='container'>
          <p className='text-secondary m-0 fs-4 name1'>Pricing</p>
          <h1 className='text-white m-0' style={{fontFamily:"cardo"}}>Check my adorable pricing</h1>
        </div>
      </div>

      <Pricing/>

      <div className='bg-black container-fluid pt-4'>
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

export default ServicesPage