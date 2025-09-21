import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';
import { Card } from "react-bootstrap";

function Sliders() {
  return (
    <>
    <div className='container-fluid bg-black'>    <div className='container d-flex justify-content-center overflow-hidden'>
    <Carousel className='carou w-75'>
      <Carousel.Item interval={1500}>
        <div className="d-flex flex-column justify-content-center align-items-center bg-black text-white" style={{ height: "400px" }}>
          <div>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
          </div>
          <p className='pt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi cupiditate <br /> eligendi laborum modi quia! Quis iste, repellendus esse pariatur expedita deleniti <br /> ducimus alias cumque. Adipisci vel modi numquam autem velit? </p>
          <img src="src\assets\img\testimonials-4.jpg" alt="imgage" className='img-fluid rounded-circle border border-black border-4 border-opacity-50' style={{height: "100px"}} />
          <h3>Matt Brandon</h3>
          <h6>Freelancer</h6>
        </div>
      </Carousel.Item>

      <Carousel.Item interval={1500}>
        <div className="d-flex flex-column justify-content-center align-items-center bg-black text-white" style={{ height: "400px" }}>
          <div>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
          </div>
          <p className='pt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi cupiditate <br /> eligendi laborum modi quia! Quis iste, repellendus esse pariatur expedita deleniti <br /> ducimus alias cumque. Adipisci vel modi numquam autem velit? </p>
          <img src="src\assets\img\testimonials-4.jpg" alt="imgage" className='img-fluid rounded-circle border border-black border-4 border-opacity-50' style={{height: "100px"}} />
          <h3>Matt Brandon</h3>
          <h6>Freelancer</h6>
        </div>
      </Carousel.Item>

      <Carousel.Item interval={1500}>
        <div className="d-flex flex-column justify-content-center align-items-center bg-black text-white" style={{ height: "400px" }}>
          <div>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B"}}></i>
          </div>
          <p className='pt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi cupiditate <br /> eligendi laborum modi quia! Quis iste, repellendus esse pariatur expedita deleniti <br /> ducimus alias cumque. Adipisci vel modi numquam autem velit? </p>
          <img src="src\assets\img\testimonials-4.jpg" alt="imgage" className='img-fluid rounded-circle border border-black border-4 border-opacity-50' style={{height: "100px"}} />
          <h3>Matt Brandon</h3>
          <h6>Freelancer</h6>
        </div>
      </Carousel.Item>
    </Carousel>
    </div>
    </div>

    </>
  )
}

export default Sliders