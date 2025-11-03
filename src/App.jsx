import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import "./App.css";
import Architectural from "./components/Architectural";
import UnderConstruction from "./components/UnderConstruction";
const App = () => {
  return (
    <>
      <Container fluid>
        <Row>
          <Col md={2} className="p-0" style={{ overflow: "hidden" }}>
            <Header />
          </Col>

          <Col md={10} className="p-0 bg-light">
            <Routes>
              <Route path="/Architectural" element={<Architectural />} />
              <Route
                path="/human-resource"
                element={<UnderConstruction title="Human Resource" />}
              />
              <Route
                path="/steel-framing"
                element={<UnderConstruction title="Steel Framing" />}
              />
              <Route
                path="/structural"
                element={<UnderConstruction title="Structural" />}
              />
              <Route path="/crm" element={<UnderConstruction title="CRM" />} />
              <Route path="*" element={<Architectural />} />
            </Routes>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;
