import React from 'react'
import MyNavbar from './navbar'
import Contact from './Contact'
import Details from './Details'
import Footer from './Footer'

function ContactPage() {
  return (
    <>
        <MyNavbar/>

        <div className='hero1 bg-black  d-flex flex-column align-items-center justify-content-center container-fluid'>
        <h1 className='text-center fs-1'>Contact</h1>
        <p className='text-center'>Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio<br></br> voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.</p>
      </div>

      <div className='container-fluid bg-secondary py-4'>
        <div className='bg-secondary container d-flex gap-2 align-items-center '>
            <a href="/" className='aofa text-black'>Home</a>
            <a href="#" className='aofa'> / Contact</a>
        </div>
      </div>

      <Details/>

      <Contact/>

      <Footer/>
    </>
  )
}

export default ContactPage