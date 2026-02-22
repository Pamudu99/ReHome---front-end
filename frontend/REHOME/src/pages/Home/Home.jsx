import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import landing from '/assets/landing image.png'

export default function Home() {
  return (
    <>
      <main>
        <Container className="py-5">
          <Row className="align-items-center">
            <Col md={6} className="order-2 order-md-1">
              <h1 className="display-4">ReHome — Sustainable Reuse Marketplace</h1>
              <p className="lead">Buy and sell quality second‑hand home goods — reduce waste, earn extra income, and support a circular economy.</p>
              <div className="mt-4">
                <Button variant="primary" size="lg" className="me-3">Browse Items</Button>
                <Button variant="outline-primary" size="lg">List an Item</Button>
              </div>
              <div className="mt-4">
                <small className="text-muted">Trusted community for eco‑friendly rehoming — AI condition checks, auctions, and secure chats.</small>
              </div>
            </Col>
            <Col md={6} className="text-center order-1 order-md-2 mb-4 mb-md-0">
              <img src={landing} alt="Landing" className="img-fluid rounded shadow" style={{maxHeight: 420}} />
            </Col>
          </Row>

          <hr className="my-5" />

          <Row className="text-center">
            <Col md={4} className="mb-4">
              <h5>AI Condition Assessment</h5>
              <p className="text-muted">Automated photo and video analysis flags item condition to help buyers and sellers list accurately.</p>
            </Col>
            <Col md={4} className="mb-4">
              <h5>Real‑Time Auctions</h5>
              <p className="text-muted">Host and join live bidding to discover fair market prices quickly and transparently.</p>
            </Col>
            <Col md={4} className="mb-4">
              <h5>Local Pickup & Secure Chat</h5>
              <p className="text-muted">Share approximate locations to find nearby offers and negotiate safely with in‑app messaging.</p>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  )
}