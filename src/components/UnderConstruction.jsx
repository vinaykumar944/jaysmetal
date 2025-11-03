import React from "react";
import { Container } from "react-bootstrap";

const UnderConstruction = () => {
  return (
    <div className="jays_undercontruction">
      <div className="overlay"></div>
      <Container>
        <img
          src="https://www.jaysmetal.com/wp-content/uploads/2023/01/PPD_Brand_Identity_Wordmarks_Jays-Metal_Medium.png"
          className="jays_under_img"
          alt=""
        />

        <h1 className="jays_under_head">
          UNDER CONSTRUCTION
          <br />
          COMMING SOON...
        </h1>
      </Container>
    </div>
  );
};

export default UnderConstruction;
