import React, { useState } from "react";
import { Navbar, Container, Button, Row, Col } from "react-bootstrap";
import { FaBars, FaTimes } from "react-icons/fa";
import Sidebar from "./Sidebar";

const Header = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <>
      <Navbar bg="dark" variant="dark" className="d-md-none px-3">
        <Container className="d-flex justify-content-between align-items-center">
          <Navbar.Brand className="fw-bold">JAY'S Metal</Navbar.Brand>
          <Button variant="outline-light" onClick={() => setShowSidebar(true)}>
            <FaBars />
          </Button>
        </Container>
      </Navbar>

      <Container>
        <Row>
          <Col
            md={2}
            className="d-none d-md-block p-0 "
            style={{
              width: "100%",
              overflow: "hidden",
              height: "100vh",
              backgroundColor: "#d8d8d8",
            }}
          >
            <Sidebar />
          </Col>
        </Row>
      </Container>

      <div
        className={`sidebar-overlay ${showSidebar ? "active" : ""}`}
        onClick={() => setShowSidebar(false)}
      />

      <div
        className={`sidebar-mobile ${showSidebar ? "open" : ""}`}
        style={{ background: "#d8d8d8" }}
      >
       
        <Sidebar closeSidebar={() => setShowSidebar(false)} />
      </div>
    </>
  );
};

export default Header;
