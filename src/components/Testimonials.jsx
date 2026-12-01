import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import Quote from "./Quote";
import testimonials from "../data/testimonials";

export default function Testimonials() {
  return (
    <Wrapper aria-labelledby="testimonials-heading">
      <Container className="page-container">
        <p className="eyebrow" data-aos="fade-up">Testimonials</p>
        <h2 id="testimonials-heading" data-aos="fade-up">Kind words from <em>people I've worked with</em></h2>
        <Row className="g-0">
          {testimonials.map((t, i) => (
            <Col xs={12} lg={4} key={t.name} className="column" data-aos="fade-up" data-aos-delay={i * 100}>
              <Quote name={t.name} title={t.title}>{t.quote}</Quote>
            </Col>
          ))}
        </Row>
      </Container>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: 96px 0 112px;
  background: #f3f3f3;

  .eyebrow {
    margin-bottom: 12px;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b6b6b;
  }

  h2 {
    margin-bottom: 56px;
    font-size: 40px;
    font-weight: 400;
    line-height: 1.2;
  }

  h2 em {
    font-style: italic;
    color: #3b6ef6;
  }

  .column {
    padding: 0 32px;
  }

  .column:first-child {
    padding-left: 0;
  }

  .column:last-child {
    padding-right: 0;
  }

  .column + .column {
    border-left: 1px solid #dcdcdc;
  }

  @media (max-width: 991px) {
    .column {
      padding: 0;
    }

    .column + .column {
      margin-top: 32px;
      padding-top: 40px;
      border-left: 0;
      border-top: 1px solid #dcdcdc;
    }
  }

  @media (max-width: 680px) {
    padding: 64px 0 80px;

    h2 {
      font-size: 30px;
    }
  }
`;
