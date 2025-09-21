import React from 'react'

function Footer() {
  return (
    <>
    <div className='container-fluid bg-dark text-white pt-2 border-top'>
        <div className='d-flex flex-column align-items-center pt-3'>
            <div className=''><p>© Copyright <strong>PhotoFolio</strong> All Rights Reserved</p></div>
            <div className='d-flex gap-2 mb-2'>
                <i className="fa-brands fa-x-twitter border rounded-circle p-2"></i>
                <i className="fa-brands fa-facebook border rounded-circle p-2"></i>
                <i className="fa-brands fa-instagram border rounded-circle p-2"></i>
                <i className="fa-brands fa-linkedin border rounded-circle p-2"></i>
            </div>
            <div>
                <p>Designed by <strong className='text-success'>Adil Surendran</strong></p>
            </div>
        </div>
    </div>
    </>
  )
}

export default Footer