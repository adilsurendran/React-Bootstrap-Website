import React from 'react'
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap'


function Contact() {
  return (
    <>
    <div className="container-fluid bg-black">
  <div className="container py-3">
    <div className="row">
      <div className="col-12 col-md-6 mb-3 pt-3">
        <Form.Control
          type="text"
          placeholder="Your Name"
          className="bg-dark text-light custom-placeholder"
        />
      </div>
      <div className="col-12 col-md-6 mb-3 pt-0 pt-md-3">
        <Form.Control
          type="text"
          placeholder="Your Name"
          className="bg-dark text-light custom-placeholder"
        />
      </div>
    </div>
    <div>
      <Form.Control
          type="text"
          placeholder="Your Name"
          className="bg-dark text-light custom-placeholder mb-3"
        />
    </div>
    <div>
      
        <Form.Control
          as="textarea"
          placeholder="Leave a comment here"
          className='bg-dark text-light custom-placeholder mb-3'
          style={{ height: '100px' }}
        />
      
    </div>
            <div className='d-flex justify-content-center py-2'>
            <Button variant='success' className='py-2 px-5'>Send Message</Button>
            </div>
  </div>
</div>

    </>
  )
}

export default Contact