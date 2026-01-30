import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function StoreNavbar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary"   style={{
    background: "linear-gradient(90deg, #e3dcdc, #d3cdcc, #bab6ba)",
  }} >
      <Container fluid>
        <Navbar.Brand href="#" ><h1 style={{      fontFamily: "'Pacifico', cursive",
      fontWeight: "400",
      color: "#ff4d4d",
      letterSpacing: "1px"}}>The Lake Store</h1></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StoreNavbar;