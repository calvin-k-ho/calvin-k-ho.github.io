import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { allProjects } from "../data/projects";

// Walks every case study in one order: Home's selected works, then the
// "View more projects" ones, wrapping around at either end.
export default function KeepReading({ currentPath }) {
  const index = allProjects.findIndex((project) => project.path === currentPath);
  const count = allProjects.length;
  const previous = allProjects[(index - 1 + count) % count];
  const next = allProjects[(index + 1) % count];

  let neighbors = [
    { label: "Previous", project: previous },
    { label: "Next", project: next },
  ];

  if (previous.path === next.path) {
    neighbors = [{ label: "Next", project: next }];
  }

  neighbors = neighbors.filter(({ project }) => project.path !== currentPath);

  return (
    <Wrapper>
      <Container className="page-container">
        <p className="heading" data-aos="fade-up">Keep Reading</p>
        <Row className="g-4">
          {neighbors.map(({ label, project }, i) => (
            <Col xs={12} md={6} key={label} data-aos="fade-up" data-aos-delay={i * 150}>
              <Link to={`/case-studies/${project.path}`} className="card-link">
                <div className="image-box" style={{ background: project.panel }}>
                  {project.cardVideo ? (
                    <video src={project.cardVideo} autoPlay muted loop playsInline />
                  ) : (
                    <img src={project.cardImage} alt="" />
                  )}
                  <span className="overlay-label">{label}</span>
                </div>
                <span className="client">{project.client}</span>
                <h3>{project.title}</h3>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: 88px 0 112px;
  border-top: 1px solid #e6e8ea;

  .heading {
    margin-bottom: 16px;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b6b6b;
  }

  .card-link {
    display: block;
  }

  .image-box {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 10px;
  }

  .image-box img,
  .image-box video {
    width: 85%;
    height: 85%;
    object-fit: contain;
    transition: transform 0.6s ease;
  }

  .image-box::after {
    content: "";
    position: absolute;
    inset: 0;
    background: #ffffff;
    opacity: 0.8;
    transition: opacity 0.6s ease;
  }

  .overlay-label {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #1a1a1a;
    transition: opacity 0.6s ease;
  }

  .card-link:hover .image-box::after,
  .card-link:hover .overlay-label {
    opacity: 0;
  }

  .card-link:hover img,
  .card-link:hover video {
    transform: scale(1.03);
  }

  .client {
    display: block;
    margin-top: 14px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b6b6b;
  }

  h3 {
    display: inline;
    border-bottom: 2px solid transparent;
    font-size: 22px;
    font-weight: 400;
    color: #1a1a1a;
    transition: border-color 0.3s ease;
  }

  .card-link:hover h3 {
    border-bottom-color: #f8d335;
  }

  @media (hover: none) {
    .image-box::after {
      opacity: 0.45;
    }
  }
`;
