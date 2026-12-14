import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const featured = projects.find((project) => project.featured);
const rest = projects.filter((project) => project !== featured);
const selected = featured ? [featured, ...rest] : rest;

export default function Home() {
  return (
    <Page>
      <title>Calvin Ho | Design Portfolio</title>

      <section className="intro">
        <Container className="page-container">
          <h1 data-aos="fade-up">Hey there! <span className="wave" role="img" aria-label="Waving Hand Emoji">👋</span> I'm Calvin</h1>
          <p data-aos="fade-up" data-aos-delay="100">I'm a product designer and frontend developer who brings clarity to complexity, shaping thoughtful product experiences at the intersection of people, business, and technology. I enjoy turning ambiguous problems into intuitive, meaningful solutions.</p>
          <p data-aos="fade-up" data-aos-delay="200">Currently, I'm simplifying the complex one design at a time @<a href="https://www.pwc.com/us/en.html" className="links">PricewaterhouseCoopers</a>.</p>
        </Container>
      </section>

      <section className="work">
        <Container className="page-container">
          <div className="work-head" data-aos="fade-up">
            <h2>Selected Works</h2>
            <Link to="/all-projects" className="links">View more projects &#8594;</Link>
          </div>
          <Row className="g-4">
            {selected.map((project, index) => (
              <Col xs={12} key={project.path} data-aos="fade-up">
                <ProjectCard project={project} featured={project === featured} wide flip={index % 2 === 1} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </Page>
  );
}

const Page = styled.main`
  .intro {
    padding: 11rem 0 4rem;
  }

  .intro h1 {
    max-width: 1000px;
    font-size: 56px;
    font-weight: 700;
    line-height: 1.15;
  }

  .intro p {
    margin-top: 1.5rem;
    color: #1a1a1a;
  }

  .wave {
    display: inline-block;
    transform-origin: 70% 70%;
    animation: wave 2.5s infinite;
  }

  @keyframes wave {
    0%, 60%, 100% { transform: rotate(0deg); }
    10%, 30% { transform: rotate(14deg); }
    20% { transform: rotate(-8deg); }
    40% { transform: rotate(-4deg); }
    50% { transform: rotate(10deg); }
  }

  .work {
    padding: 4rem 0 6rem;
    border-top: 1px solid #e6e8ea;
  }

  .work-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 40px;
  }

  .work-head .links {
    white-space: nowrap;
  }

  .work h2 {
    margin: 0;
    font-size: 40px;
    font-weight: 700;
  }

  @media (max-width: 680px) {
    .intro {
      padding-top: 8rem;
    }

    .intro h1 {
      font-size: 34px;
    }

    .work h2 {
      font-size: 30px;
    }
  }
`;
