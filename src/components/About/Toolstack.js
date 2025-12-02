import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiLinux,
  SiVisualstudiocode,
  SiPostman,
  SiHeroku,
  SiVercel,
  SiSublimetext,
} from "react-icons/si";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      
      {/* <Col xs={4} md={2} className="tech-icons">
        // Removed: "../../Assets/TechIcons/Apple MacOSX.svg"
        <SiApple /> 
        <div className="tech-icons-text">Mac OS</div>
      </Col> */}

      <Col xs={4} md={2} className="tech-icons">
        <SiVisualstudiocode />
        <div className="tech-icons-text">VS Code</div>
      </Col>
      
      {/* <Col xs={4} md={2} className="tech-icons">
        // Removed: "../../Assets/TechIcons/intellij-idea.svg"
        <SiIntelliJIdea /> 
        <div className="tech-icons-text">IntelliJ</div>
      </Col> */}
      
      <Col xs={4} md={2} className="tech-icons">
        <SiPostman />
        <div className="tech-icons-text">Postman</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <SiVercel />
        <div className="tech-icons-text">Vercel</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <SiLinux />
        <div className="tech-icons-text">Linux</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <SiSublimetext />
        <div className="tech-icons-text">Sublime Text</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <SiHeroku />
        <div className="tech-icons-text">Heroku</div>
      </Col>
    </Row>
  );
}

export default Toolstack;