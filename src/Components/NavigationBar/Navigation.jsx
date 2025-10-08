import React from 'react'
import {Navbar, Nav, Container,NavDropdown } from 'react-bootstrap';
import './Navigation.css'

function Navigation() {
  return (
    <>
            <Navbar expand="lg" className="custom-navbar-background" fixed='top'>
      <Container>
        <Navbar.Brand href="/">DIVIT</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#link">About</Nav.Link>
            <NavDropdown title="Services" id="basic-nav-dropdown">
                <NavDropdown.Item href="">Doctor Visits</NavDropdown.Item>
                <NavDropdown.Item href="">Physiotherapy</NavDropdown.Item>
                <NavDropdown.Item href="">Home Nursing Services</NavDropdown.Item>
                <NavDropdown.Item href="">Doctor Visits</NavDropdown.Item>
                <NavDropdown.Item href="">New Born Child Care</NavDropdown.Item>
                <NavDropdown.Item href="">Travel Medical Assistance</NavDropdown.Item>
                <NavDropdown.Item href="">Elderly Care</NavDropdown.Item>
                <NavDropdown.Item href="">Lab Investigations</NavDropdown.Item>
                <NavDropdown.Item href="">Chronic Disease Management</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#link">Contact</Nav.Link>
            <Nav.Link href="#link">Book </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Navigation