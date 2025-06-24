import React from "react";
import "./style.css";
import image from "../../assets/images/team1.jpg";
import BasicBlue from "../../components/Card/BasicBlue";

const Card = (props) => {
  return (
    <div className="mycard my-4">
      <div className="cardcontent">
        <div className="back">
          <img width="300" height="100" src={props.image || image} />
        </div>
        <div className="front">
          <BasicBlue>
            <div className="front-content">{props.children}</div>
          </BasicBlue>
        </div>
      </div>
    </div>
  );
};

export default Card;
