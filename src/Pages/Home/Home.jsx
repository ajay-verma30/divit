import React from 'react'
import Navigation from '../../Components/NavigationBar/Navigation'
import './Home.css'
import { Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap'
import Footer from '../../Components/Footer/Footer';

function Home() {
    const features = [
    {
      title: "JCI-accredited quality of care",
      firstResponse: true,
      traditional: true
    },
    {
      title: "Complete care along with consultation, investigation, and treatment",
      firstResponse: true,
      traditional: true
    },
    {
      title: "Quality healthcare without leaving your home",
      firstResponse: true,
      traditional: false
    },
    {
      title: "No waiting lines or next-day appointments",
      firstResponse: true,
      traditional: false
    },
    {
      title: "No exposure to sick people and lowered infection risk",
      firstResponse: true,
      traditional: false
    },
    {
      title: "Personalised 1:1 attention from expert doctor",
      firstResponse: true,
      traditional: false
    },
    {
      title: "24×7 available primary care",
      firstResponse: true,
      traditional: false
    }
  ];
  return (
   <>
  <Navigation />
  <div className="container-one">
    <Row>
      <Col
        xs={12}
        md={5}
        className="hero-container d-flex justify-content-center align-items-center"
      >
        <Container className="hero-content">
          <h1 style={{color:"grey"}}>Your health is,<br /> our priority</h1>
          <h1>Quick, Reliable and <br/> Custom Solutions</h1>
        </Container>
      </Col>
      <Col xs={12} md={7} className='hero-image-box'>
        <img
          src="Images/landing-page.png"
          alt="landing-image"
          className="landing-image"
        />
      </Col>
    </Row>
  </div>
  <div className="booking-box">
        <Container className='hero-booking-container'>
        <Form>
    <Row className="g-3 align-items-end"> 
        
        <Col xs={12} md={3}>
            <Form.Group controlId="formSymptoms">
                <Form.Control 
                    rows={1}
                    placeholder="Symptoms (e.g., Fever, Cough, Headache)"
                />
            </Form.Group>
        </Col>

        <Col xs={12} md={2}>
            <Form.Group controlId="formName">
                <Form.Control type="text" placeholder="Name" />
            </Form.Group>
        </Col>
        
        <Col xs={12} md={2}>
            <Form.Group controlId="formPhone">
                <Form.Control type="tel" placeholder="Phone Number" />
            </Form.Group>
        </Col>

        <Col xs={12} md={3}>
            <Form.Group controlId="formLocation">
                <Form.Control type="text" placeholder="Location/City" />
            </Form.Group>
        </Col>
        
        <Col xs={12} md={2}>
            <Button variant="primary" type="submit" className="w-100"> 
                Submit
            </Button>
        </Col>
    </Row>
</Form>
    </Container>
  </div>

  <div className="services">
    <Container className='services-container'>
        <h4 className='text-center'>
            Our Services
        </h4>
            <Row className="g-4">
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-100">
                    <Card.Img variant='top' src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=300&fit=crop" style={{objectFit: 'cover', height: '200px'}}/>
                    <Card.Body>
                        <Card.Title>Doctor On Call</Card.Title>
                        <Card.Text>Our DHA-licensed doctors provide complete care — from consultation to diagnosis and treatment — arriving at your home quickly whenever you need them.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-100">
                    <Card.Img variant='top' src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=500&h=300&fit=crop" style={{objectFit: 'cover', height: '200px'}}/>
                    <Card.Body>
                        <Card.Title>Pediatrician On Call & Childcare Services</Card.Title>
                        <Card.Text>Your child's health and happiness come first — our expert pediatricians provide gentle, professional care in the comfort of your home.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-100">
                    <Card.Img variant='top' src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=300&fit=crop" style={{objectFit: 'cover', height: '200px'}}/>
                    <Card.Body>
                        <Card.Title>Physiotherapy At Home</Card.Title>
                        <Card.Text>Get customized therapy sessions that fit your needs — recover and heal without ever leaving your couch.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-100">
                    <Card.Img variant='top' src="Images/ambulance.jpg"/>
                    <Card.Body>
                        <Card.Title>Preventive Health Checkups</Card.Title>
                        <Card.Text>Stay on top of your health with comprehensive home assessments — early detection and routine checks without the need to travel.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
        </Row>

        <br/>

        <Row className="g-4">
            
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-80">
                    <Card.Img variant='top' src="Images/dna.jpg"/>
                    <Card.Body>
                        <Card.Title>DNA Testing at Home</Card.Title>
                        <Card.Text>Obtain secure, professional DNA testing from the privacy of your home, delivering reliable insights without the need for clinic visits.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
            <Col xs={12} md={3} className="d-flex">
                <Card className="h-80">
                    <Card.Img variant='top' src="Images/medicine.jpg" style={{height:"170px", objectFit:"cover"}}/>
                    <Card.Body>
                        <Card.Title>Teleconsultation + Medicine Delivery</Card.Title>
                        <Card.Text>Access instant consultations with our doctors and have prescribed medications delivered to your home, ensuring timely care wherever you are.</Card.Text>
                    </Card.Body>
                    <Card.Footer className='text-center'>
                        <Button>Book Now</Button>
                    </Card.Footer>
                </Card>
            </Col>
        </Row>
    </Container>
  </div>

  <div className="speciality">
    <Container>
    <div className="text-center mb-5" style={{paddingTop:"30px"}}>
        <p className="text-muted text-uppercase mb-2">COMPARISON</p>
        <h1 className="fw-bold">
          Why Choose Healthcare <span className="text-danger">At Home</span>?
        </h1>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-4 shadow-sm p-3 overflow-auto">
        <Table responsive bordered hover className="mb-0 text-center">
          <thead className="table-light">
            <tr>
              <th className="text-start">Features</th>
              <th>
                <Row className="justify-content-center align-items-center">
                  <Col xs="auto">
                    <div className="fw-bold text-danger">FIRST</div>
                    <div className="fw-bold text-danger">RESPONSE</div>
                    <div className="text-muted small">HEALTHCARE</div>
                  </Col>
                  <Col xs="auto">
                    <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>
                      ✓
                    </div>
                  </Col>
                </Row>
              </th>
              <th>
                <h6 className="fw-semibold mb-0">Traditional</h6>
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, idx) => (
              <tr key={idx}>
                <td className="text-start">
                  {feature.title} <span className="text-muted small">ⓘ</span>
                </td>
                <td className={feature.firstResponse ? "text-danger fs-3" : "text-secondary fs-3"}>
                  {feature.firstResponse ? "✓" : "✕"}
                </td>
                <td className={feature.traditional ? "text-danger fs-3" : "text-secondary fs-3"}>
                  {feature.traditional ? "✓" : "✕"}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      </Container>
  </div>
  <div className="working-container">
  </div>

  <div className="how">
        <p className="text-muted text-uppercase mb-2 text-center">HOW IT WORKS</p>
        <br/>
        <h1 className="fw-bold text-center">
          You can receieve quality home care in <span className="text-danger">3 easy Steps:</span>?
        </h1>
        <br/>
        <Container>
            <Row>
            <Col xs={12} md={4} className='text-center'>
                <img src='Images/call.gif' alt='calling-gif'/>
                <h6>Call us/Book Appointment</h6>
            </Col>
            <Col xs={12} md={4} className='text-center'>
                <img src='Images/map.gif' alt='map-gif'/>
                <h6>Share Location</h6>
            </Col>
            <Col xs={12} md={4} className='text-center'>
                <img src='Images/doctor.gif' alt='doctor-gif'/>
                <h6>Done</h6>
            </Col>
        </Row>
        </Container>
  </div>
  <Footer/>
</>

  )
}

export default Home