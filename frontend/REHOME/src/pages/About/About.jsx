import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

export default function About() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={10}>
          <h1 className="mb-4">About ReHome</h1>

          <p>
            ReHome promotes sustainable consumerism and waste minimization by providing a
            marketplace for rehoming household items like furniture, glassware, and books.
            Sellers earn extra income and buyers find quality second‑hand goods at prices
            below retail — reducing waste and supporting a circular economy.
          </p>

          <h4 className="mt-4">Key Features</h4>
          <Row className="mt-3">
            <Col md={6} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>AI Condition Assessment</Card.Title>
                  <Card.Text>
                    An AI model analyzes uploaded photos and videos to identify item condition
                    (good, worn, or damaged) and help standardize listings.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>Real‑Time Auctions</Card.Title>
                  <Card.Text>
                    Sellers can open bidding windows with price ranges so buyers compete fairly
                    and market value is discovered quickly.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>Location Sharing</Card.Title>
                  <Card.Text>
                    Share approximate locations to find nearby buyers or sellers for fast,
                    secure, in‑person pickups.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>In‑App Communication & Trust</Card.Title>
                  <Card.Text>
                    Secure real‑time chat for negotiation, plus a review/rating system to build
                    accountability in the community.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <h4 className="mt-4">Technical Implementation</h4>
          <p>
            The frontend is built with React. The backend will use Express.js on Node.js with
            MongoDB for persistent storage. AI/ML components (condition detection) are
            implemented in Python. The system emphasizes secure authentication, data
            encryption, and privacy controls for location sharing.
          </p>

          <h4 className="mt-4">Risks & Mitigation</h4>
          <ul>
            <li>
              <strong>AI accuracy:</strong> mitigate via higher‑quality datasets and frequent
              retraining.
            </li>
            <li>
              <strong>Security:</strong> use robust authentication and regular security testing.
            </li>
            <li>
              <strong>Latency for video analysis:</strong> optimize models and use asynchronous
              processing or background jobs.
            </li>
            <li>
              <strong>Data integrity:</strong> regular backups and reliable cloud hosting.
            </li>
          </ul>

        </Col>
      </Row>
    </Container>
  )
}
