import React from 'react'
import { Button } from 'react-bootstrap'


function HeroOg() {
  return (
    <>
        <div className='hero bg-black  d-flex flex-column align-items-center justify-content-center container-fluid'>
        <h1 className='text-center'>I'm <span className='name'>Jenny Wilson</span> a Professional <br /><span className='fs-2'>Photographer from New York City</span></h1>
        <p className='text-center'>Blanditiis praesentium aliquam illum tempore incidunt debitis dolorem magni <br /> est deserunt sed qui libero. Qui voluptas amet.</p>
        {/* <Button variant="success">Success</Button> */}
        <Button variant='success' className='py-2 px-5'>Available for Hire</Button>
      </div>
    </>
  )
}

export default HeroOg