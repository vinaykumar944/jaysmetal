import React, { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { IoMdArrowBack } from "react-icons/io";
import Production from "./Production";

const Architectural = () => {
  const [openSection, setOpenSection] = useState(3);

  const handleToggle = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const sections = [
    { title: "Product details", content: "Placeholder for Product details..." },
    { title: "Images", content: "Placeholder for Images..." },
    { title: "Task / Issue", content: "Placeholder for Task / Issue..." },
    { title: "Production", content: <Production /> },
  ];

  return (
    <Container className="jays_architect">
      <Row>
        <Col>
          <div
            style={{
              display: "flex",
              gap: "25px",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <IoMdArrowBack
              style={{ background: "#D8202B", padding: "8px" }}
              size={40}
              color="#fff"
            />
            <h3 className="fw-bold">001 Homestead 012</h3>
          </div>

          {sections.map((sec, i) => (
            <Card
              key={i}
              className="shadow-sm border-0"
              style={{ borderRadius: "0px" }}
            >
              <Card.Header
                onClick={() => handleToggle(i)}
                className="d-flex justify-content-between align-items-center cursor-pointer"
                style={{
                  cursor: "pointer",
                  background: "#D8202B",
                  color: "#fff",
                  borderRadius: "0px",
                  padding: "15px",
                  marginBottom: "1px",
                  transition: "0.5s ease-in" 
                }}
              >
                <span className="fw-semibold">{sec.title}</span>
                {openSection === i ? <FaChevronUp /> : <FaChevronDown />}
              </Card.Header>

              {openSection === i && (
                <Card.Body
                  className="border-top"
                  style={{ transition: "0.35s ease-in" }}
                >
                  {sec.content}
                </Card.Body>
              )}
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default Architectural;
