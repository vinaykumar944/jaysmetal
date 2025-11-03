import React from "react";
import { Container, Row, Col, Table, Form, Button } from "react-bootstrap";
import { CiExport } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import { HiArrowDownTray } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { LuFilter } from "react-icons/lu";
import { TbEdit } from "react-icons/tb";

const Production = () => {
  const data = [
    {
      id: 1,
      partId: "F-337",
      parts: "Brackets",
      profile: "W10X40",
      qty: 57,
      weight: "500 kg",

      cut: "14 mins",
      fit: "10 mins",

      erection: "12 mins",
    },
    {
      id: 2,
      partId: "F-338",
      parts: "Joints",
      profile: "W8X02",
      qty: 62,
      weight: "600 kg",

      cut: "9 mins",
      fit: "11 mins",

      erection: "7 mins",
    },
    {
      id: 3,
      partId: "F-339",
      parts: "Stairs",
      profile: "W20X30",
      qty: 75,
      weight: "700 kg",

      cut: "6 mins",
      fit: "7 mins",

      erection: "19 mins",
    },
    {
      id: 4,
      partId: "F-340",
      parts: "Brackets",
      profile: "W25X35",
      qty: 84,
      weight: "800 kg",

      cut: "18 mins",
      fit: "8 mins",

      erection: "2 mins",
    },
    // {
    //   id: 5,
    //   partId: "F-341",
    //   parts: "Joints",
    //   profile: "W25X15",
    //   qty: 91,
    //   weight: "900 kg",

    //   cut: "20 mins",
    //   fit: "4 mins",

    //   erection: "15 mins",
    // },
    // {
    //   id: 6,
    //   partId: "F-342",
    //   parts: "Qirt",
    //   profile: "W30X12",
    //   qty: 100,
    //   weight: "1000 kg",

    //   cut: "12 mins",
    //   fit: "5 mins",
    //   erection: "14 mins",
    // },
  ];

  return (
    <Container>
      <Row className="mb-3 align-items-center">
        <Col xs={12} md={4}>
          <div className="d-flex">
            <input
              type="text"
              placeholder="Search..."
              className="jays_search_input"
            />
            <span className="jays_search_icon">
              {" "}
              <IoIosSearch className="jays_icons" />
            </span>
          </div>
        </Col>
        <Col xs={12} md={2}>
          <button className="jays_cat_btn">
            <span>Catogary</span>
            <LuFilter className="jays_icons" />
          </button>
        </Col>
        <Col xs={12} md={6}>
          <div className="Jays_cat_topdiv">
            <button className="jays_cat_btn">
              <span>Export</span>
              <CiExport className="jays_icons" />
            </button>
            <button className="jays_cat_btn">
              <span>Upload</span>
              <HiArrowDownTray className="jays_icons" />
            </button>
            <button className="jays_cat_btn">
              <span>Add</span>
              <GoPlus className="jays_icons" />
            </button>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <Table bordered hover responsive>
            <thead className="table-light jays_table">
              <tr>
                <th> </th>
                <th></th>
                <th>
                  <div className="jays_thead">
                    <div
                      className="jays_thead_inner"
                      style={{
                        alignItems: "start",
                        justifyContent: "space-between",
                      }}
                    >
                      <small>Name</small>
                      <h6>Part Id</h6>
                      <h6
                        className=""
                        style={{
                          fontSize: "12px",
                          color: "#797979",
                          fontWeight: "600",
                        }}
                      >
                        Category
                      </h6>
                    </div>
                    <div
                      className="jays_thead_inner end"
                      style={{ justifyContent: "end" }}
                    >
                      <h6
                        className="bold-num"
                        style={{
                          fontSize: "12px",
                          color: "#797979",
                          fontWeight: "600",
                        }}
                      >
                        ID
                      </h6>
                    </div>
                  </div>
                </th>

                <th>
                  <div className="jays_thead">
                    <div className="jays_thead_inner">
                      <small>Qty</small>
                      <div>{""}</div>
                      <h6 className="bold-num">789</h6>
                    </div>
                    <div
                      className="jays_thead_inner end"
                      style={{ justifyContent: "start", gap: "20px" }}
                    >
                      <small>Weight</small>
                      <h6 className="bold-num">5000 Kg</h6>
                    </div>
                  </div>
                </th>

                <th>
                  <div className="jays_thead">
                    <div className="jays_thead_inner">
                      <small>Clerk</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">24</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>Shop</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">91</h6>
                    </div>
                  </div>
                </th>

                <th>
                  <div className="jays_thead">
                    <div className="jays_thead_inner">
                      <small>Cut</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">83</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>Fit</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">57</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>Weld</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">42</h6>
                    </div>
                  </div>
                </th>

                <th>
                  <div className="jays_thead">
                    <div className="jays_thead_inner">
                      <small>Delivery</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">91</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>3p Delivery</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">66</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>Erection</small>
                      <h6>10kg</h6>
                      <h6 className="bold-num">35</h6>
                    </div>
                    <div className="jays_thead_inner">
                      <small>Edit</small>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>
                    <Form.Check type="checkbox" />
                  </td>
                  <td>{item.id}</td>

                  <td>
                    <div className="jays_thead">
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <strong>{item.partId}</strong>
                        <small
                          style={{
                            fontSize: "10px",
                            color: "#797979",
                            fontWeight: "600",
                          }}
                        >
                          {item.parts}
                        </small>
                      </div>
                      <div className="jays_thead_inner end">
                        <small
                          style={{
                            fontSize: "10px",
                            color: "#797979",
                            fontWeight: "600",
                            marginTop: "20px",
                          }}
                        >
                          {item.profile}
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="jays_thead">
                      <div className="jays_thead_inner">
                        <strong>{item.qty}</strong>
                      </div>
                      <div className="jays_thead_inner end">
                        <small>{item.weight}</small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="jays_thead ">
                      <div className="jays_thead_inner">
                        <Form.Check type="checkbox" />
                      </div>
                      <div className="jays_thead_inner">
                        <Form.Check type="checkbox" />
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="jays_thead ">
                      <div className="jays_thead_inner">
                        <Form.Check type="checkbox" />
                      </div>
                      <div className="jays_thead_inner" style={{ gap: "0px" }}>
                        <Form.Check type="checkbox" />
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: "500",
                            color: "#888888",
                          }}
                        >
                          {" "}
                          {item.cut}
                        </div>
                      </div>
                      <div className="jays_thead_inner" style={{ gap: "0px" }}>
                        <Form.Check type="checkbox" />
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: "500",
                            color: "#888888",
                          }}
                        >
                          {" "}
                          {item.fit}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="jays_thead ">
                      <div className="jays_thead_inner">
                        <Form.Check type="checkbox" />
                      </div>
                      <div className="jays_thead_inner">
                        <Form.Check type="checkbox" />
                      </div>
                      <div className="jays_thead_inner" style={{ gap: "0px" }}>
                        <Form.Check type="checkbox" />
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: "500",
                            color: "#888888",
                          }}
                        >
                          {item.erection}
                        </div>
                      </div>
                      <div
                        className="jays_thead_inner"
                        style={{ cursor: "pointer" }}
                      >
                        <TbEdit size={25} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default Production;
