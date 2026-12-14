import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import ProjectCard from "../components/ProjectCard";
import { allProjects } from "../data/projects";

export default function AllProjects() {
  return (
    <Page>
      <title>Calvin Ho | All Projects</title>

      <section className="intro">
        <Container className="page-container">
          <h1 data-aos="fade-up">All Projects</h1>
          <p data-aos="fade-up" data-aos-delay="100">Client work, internal products, and selected projects across enterprise software, AI-powered experiences, and consumer products.</p>
        </Container>
      </section>

      <section className="work">
        <Container className="page-container">
          <Row className="g-4">
            {allProjects.map((project, index) => (
              <Col xs={12} md={6} key={project.path} data-aos="fade-up" data-aos-delay={(index % 2) * 150}>
                <ProjectCard project={project} />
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
    padding: 11rem 0 3rem;
  }

  .intro h1 {
    font-size: 56px;
    font-weight: 700;
    line-height: 1.15;
  }

  .intro p {
    margin-top: 1.5rem;
    color: #1a1a1a;
  }

  .work {
    padding: 3rem 0 6rem;
  }

  @media (max-width: 680px) {
    .intro {
      padding-top: 8rem;
    }

    .intro h1 {
      font-size: 38px;
    }
  }
`;
