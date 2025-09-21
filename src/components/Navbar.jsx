import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';

function MyNavbar() {
  const [showGallery, setShowGallery] = useState(false);
  const [showDeep, setShowDeep] = useState(false);

  return (
    <Navbar collapseOnSelect expand="lg" bg="black" data-bs-theme="dark" className='position-sticky top-0 z-3'>
      <Container fluid>
        <div className="d-flex justify-content-between align-items-center w-100 flex-nowrap">
          <div>
            <Link to={'/'}>
            <Navbar.Brand  className="order-lg-1">
              <p className="d-inline">
                <FontAwesomeIcon icon={faCamera} className="text-success" />
              </p>
              PhotoFolio
            </Navbar.Brand></Link>
          </div>

          <div className="order-lg-3">
            <Nav className="d-flex justify-content-center flex-row gap-2">
              <Nav.Link href="#x"><i className="fa-brands fa-x-twitter"></i></Nav.Link>
              <Nav.Link href="#x"><i className="fa-brands fa-facebook"></i></Nav.Link>
              <Nav.Link href="#x"><i className="fa-brands fa-instagram"></i></Nav.Link>
              <Nav.Link href="#x"><i className="fa-brands fa-linkedin"></i></Nav.Link>
            </Nav>
          </div>

          <div className="d-flex justify-content-center order-lg-2">
            <Navbar.Toggle aria-controls="responsive-navbar-nav" />
            <Navbar.Collapse id="responsive-navbar-nav">
              <Nav className="me-auto">
                <Link to={'/'}>
                <Nav.Link href="#home">Home</Nav.Link></Link>
                <Link to={'/about'}>
                <Nav.Link href="#about">About</Nav.Link>
                </Link>
                <Link to={'/gallery'}>
                <NavDropdown
                  title="Gallery"
                  id="collapsible-nav-dropdown"
                  show={showGallery}
                  onMouseEnter={() => setShowGallery(true)}
                  onMouseLeave={() => setShowGallery(false)}
                  onClick={() => setShowGallery(true)}
                >
                  <NavDropdown.Item href="#action/3.1">Nature</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">People</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown
                    title="Deepdropdown"
                    drop="end"
                    show={showDeep}
                    onMouseEnter={() => setShowDeep(true)}
                    onMouseLeave={() => setShowDeep(false)}
                    onClick={() => setShowDeep(true)}
                  >
                    <NavDropdown.Item href="#nature2">Nature</NavDropdown.Item>
                    <NavDropdown.Item href="#people2">People</NavDropdown.Item>
                    <NavDropdown.Item href="#something2">Something</NavDropdown.Item>
                  </NavDropdown>
                </NavDropdown>
                </Link>
                <Link to={'/services'}>
                <Nav.Link href="#services">Services</Nav.Link></Link>
                <Link to={'/contact'}>
                <Nav.Link href="#contact">Contact</Nav.Link></Link>
              </Nav>
            </Navbar.Collapse>
          </div>
        </div>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
