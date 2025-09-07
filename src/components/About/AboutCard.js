import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone, I am <span className="purple">Shreyas M N </span>
            from <span className="purple"> Bangalore, India</span>
            <br />
            I am currently in my final year of Engineering at BNMIT! 
            <br />
            I am an aspiring Software Engineer interested in problem solving and tech!
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
            Hiking
            </li>
            <li className="about-activity">
            Writing Blogs & Articles
            </li>
            <li className="about-activity">
            Watching Movies & TV Shows
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Can a man be brave if he's afraid? That's the only time he can be brave!"
            {" "}
          </p>
          <footer className="blockquote-footer"></footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
