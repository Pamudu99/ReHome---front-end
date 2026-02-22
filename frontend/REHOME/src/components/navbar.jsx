
import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import logo from '/assets/logo.png'

export default function AppNavbar() {
	return (
		<Navbar bg="light" expand="lg" className="shadow-sm py-1">
			<Container>
				<Navbar.Brand as={Link} to="/" className="py-0">
					<img src={logo} alt="ReHome" height={80} className="d-inline-block align-top" style={{objectFit: 'contain'}} />
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="ms-auto">
						<Nav.Link as={Link} to="/">Home</Nav.Link>
						<Nav.Link as={Link} to="/about">About</Nav.Link>
						<Nav.Link as={Link} to="/services">Services</Nav.Link>
						<Nav.Link as={Link} to="/contact">Contact</Nav.Link>
						<Nav.Link as={Link} to="/login">Login</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	)
}

