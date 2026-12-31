import React from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Row } from "react-bootstrap";

const shades = ["#2f2940", "#c084f5"];

function Github() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h1>
      <GitHubCalendar
        username="amintai"
        blockSize={15}
        blockMargin={5}
        theme={{ dark: shades }}
        colorScheme="dark"
        fontSize={16}
        errorMessage="GitHub contributions could not be loaded right now."
        style={{ color: "white" }}
      />
    </Row>
  );
}

export default Github;
