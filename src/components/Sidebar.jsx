import React from "react";
import { ListGroup } from "react-bootstrap";
import { FaRegBell } from "react-icons/fa";
import { LuSettings, LuUser } from "react-icons/lu";
import { useNavigate, useLocation } from "react-router-dom";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Sidebar = ({ closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Human Resource", path: "/human-resource" },
    { name: "Architectural", path: "/Architectural" },
    { name: "Steel Framing",   path: "/steel-framing" },
    { name: "Structural", path: "/structural" },
    { name: "CRM", path: "/crm" },
  ];

  return (
    <div className="sidebar text-white p-3 vh-100 d-flex flex-column justify-content-between">
      <ListGroup variant="flush">
        <img
          src="https://www.jaysmetal.com/wp-content/uploads/2023/01/PPD_Brand_Identity_Wordmarks_Jays-Metal_Medium.png"
          alt="Logo"
          className="pb-2 mb-4"
          style={{
            height: "70px",
            width: "100%",
            objectFit: "contain",
            borderBottom: "2px solid #000",
          }}
        />

        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListGroup.Item
              key={item.name}
              className={`sidebar-item d-flex justify-content-between align-items-center ${
                isActive ? "active" : ""
              }`}
               onClick={() => {
                navigate(item.path);
                if (closeSidebar) closeSidebar();
              }}
              style={{ cursor: "pointer" }}
            >
              <span>{item.name}</span>
              {isActive ? (
                <IoIosArrowUp size={18} />
              ) : (
                <IoIosArrowDown size={18} />
              )}
            </ListGroup.Item>
          );
        })}
      </ListGroup>
      <div>
        <div className="d-flex justify-content-between align-items-center mt-4 p-2">
          <div className="d-flex gap-3 align-items-center">
            <LuUser
              style={{
                background: "#fff",
                padding: "5px",
                borderRadius: "50%",
              }}
              size={35}
              color="#D8202B"
            />

            <div className="jays_user">
              <h5
                style={{
                  marginBottom: "2px",
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#000",
                }}
              >
                Katrina
              </h5>
              <h6
                style={{
                  marginBottom: "0px",
                  fontSize: "15px",
                  color: "#636363",
                }}
              >
                Altenwerth
              </h6>
            </div>
          </div>
          <FaRegBell size={25} color="#000" />
        </div>

        <div
          className="d-flex justify-content-between align-items-center p-3 mt-3"
          style={{ background: "#011129", borderRadius: "8px" }}
        >
          <h5 style={{ fontSize: "14px", marginBottom: "0px" }}>Setting</h5>
          <LuSettings size={18} />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
