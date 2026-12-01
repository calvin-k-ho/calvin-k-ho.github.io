import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import Highlight from "../components/Highlight";
import PolaroidStack from "../components/PolaroidStack";
import Testimonials from "../components/Testimonials";

export default function About() {
  return (
    <Page>
      <title>Calvin Ho | About</title>
      <meta name="description" content="Calvin Ho is a DMV-based product designer working on enterprise and AI products in PwC's Commercial Technology & Innovation practice" />

      <Container className="page-container">
        <Row className="intro align-items-center gy-5 gx-5">
          <Col xs={12} lg={5} data-aos="fade-up">
            <PolaroidStack />
          </Col>
          <Col xs={12} lg={7} data-aos="fade-up" data-aos-delay="150">
            <h1>A curious mind, a wholehearted approach</h1>
            <p>I believe everyone has something that makes their heart sing. For me, it’s <Highlight>designing thoughtful experiences that make everyday moments feel a little more magical</Highlight>. I love the feeling of <Highlight>turning an idea into something tangible</Highlight>, <Highlight>finding the little details that make an experience feel effortless</Highlight>, and <Highlight>creating products that leave people feeling understood</Highlight>.</p>
            <p>With roots in software engineering and experience in technology consulting, I’ve learned to connect the dots between people, business, and technology. Today, I bring that perspective to product design at <a href="https://www.pwc.com/us/en.html" className="links">PricewaterhouseCoopers</a>.</p>
            <p>Outside of work, you can find me curled up with a <a href="https://www.goodreads.com/user/show/181754193-calvin" className="links">good ol' book</a>, <a href="https://strava.app.link/DpnVQrcxt7b" className="links">clocking miles in</a>, rock climbing, or trying (with mixed success) to keep my plants alive.</p>
          </Col>
        </Row>
      </Container>

      <Testimonials />
    </Page>
  );
}

const Page = styled.main`
  .intro {
    padding: 168px 0 112px;
  }

  h1 {
    margin-bottom: 28px;
    font-size: 48px;
    font-weight: 700;
    line-height: 1.15;
  }

  h1 em {
    font-style: italic;
    color: #3b6ef6;
  }

  p {
    color: #4a4a4a;
  }

  p + p {
    margin-top: 1.1em;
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

  @media (max-width: 680px) {
    .intro {
      padding: 120px 0 64px;
    }

    h1 {
      font-size: 34px;
    }
  }
`;
