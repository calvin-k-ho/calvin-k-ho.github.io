import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";

import banner from "../../assets/images/student-engagement/banner.png";

export default function StudentEngagement() {
  return (
    <Page>
      <title>Calvin Ho | Student Engagement Network</title>

      <section className="hero" style={{ background: "#E3F1F3" }}>
        <Container className="page-container">
          <p className="hero-label" data-aos="fade-up">Penn State - IST 440W Capstone</p>
          <h1 data-aos="fade-up" data-aos-delay="100">Student Engagement Network</h1>
          <p className="hero-text" data-aos="fade-up" data-aos-delay="200">For my IST 440 senior capstone at Penn State, my team designed a portal to help students discover organizations, events, and campus opportunities. I designed a mobile and web experience for Student Affairs IT to use as a foundation for future development.</p>

          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Product Designer</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Client</p>
                <p className="fact-text">Mike Zeman, Student Engagement Network Director</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Timeline</p>
                <p className="fact-text">4 months</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Tools</p>
                <p className="fact-text">Figma</p>
              </div>
            </Col>
          </Row>
        </Container>
        <img className="hero-image" src={banner} alt="The Student Engagement Network home screen on web" data-aos="fade-up" data-aos-delay="400" />
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Coming soon</p>
              <h2>Case study in progress</h2>
              <p className="summary" style={{ marginTop: 20 }}>The full case study is being written and will be here soon.</p>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="student-engagement" />
    </Page>
  );
}

const Page = styled.main`
  .hero {
    padding: 168px 0 56px;
  }

  .hero-label {
    margin-bottom: 16px;
    font-size: 15px;
    color: #5c5a4f;
  }

  .hero h1 {
    max-width: 760px;
    margin-bottom: 24px;
    font-size: 60px;
    font-weight: 400;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  .hero-text {
    max-width: 560px;
    font-size: 18px;
    line-height: 1.6;
    color: #3d4246;
  }

  .facts {
    margin-top: 64px;
  }

  .hero-image {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 72px;
    margin-bottom: -56px;
  }

  .fact {
    height: 100%;
    padding-top: 16px;
    border-top: 3px solid #1a1a1a;
  }

  .fact-label {
    margin-bottom: 6px;
    font-size: 14px;
    color: #5c5a4f;
  }

  .fact-text {
    font-size: 17px;
    font-weight: 500;
    line-height: 1.4;
    color: #1a1a1a;
  }

  .section {
    padding: 104px 0;
  }

  .gray {
    background: #f5f6f8;
  }

  .space {
    height: 72px;
  }

  hr {
    border: 0;
    border-top: 1px solid #e6e8ea;
    opacity: 1;
  }

  .summary {
    font-size: 19px;
    line-height: 1.6;
    color: #1a1a1a;
  }

  .note {
    margin-top: 14px;
    font-size: 14px;
    font-style: italic;
    color: #6b6b6b;
  }

  .label {
    margin-bottom: 8px;
    font-size: 15px;
    color: #6b6b6b;
  }

  h2 {
    font-size: 32px;
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  .feature-title {
    margin-bottom: 14px;
    font-size: 30px;
    font-weight: 400;
    line-height: 1.2;
  }

  .text {
    max-width: 680px;
  }

  .text p + p {
    margin-top: 1.1em;
  }

  .goal-cards {
    margin-top: 32px;
  }

  .goal-card {
    height: 100%;
    padding-top: 20px;
    border-top: 3px solid #1a1a1a;
  }

  .goal-card h3 {
    margin-bottom: 8px;
    font-size: 20px;
    font-weight: 500;
    line-height: 1.3;
  }

  .goal-card p {
    font-size: 15px;
    line-height: 1.55;
    color: #4a4a4a;
  }

  .artifact {
    mix-blend-mode: multiply;
  }

  video {
    display: block;
    width: 100%;
    height: auto;
  }

  .borrow {
    width: 100%;
    margin-top: 8px;
    border-collapse: collapse;
    font-size: 15px;
  }

  .borrow th,
  .borrow td {
    padding: 14px 12px 14px 0;
    border-bottom: 1px solid #e6e8ea;
    text-align: left;
    vertical-align: top;
    line-height: 1.45;
    color: #4a4a4a;
  }

  .borrow th {
    font-size: 13px;
    font-weight: 500;
    color: #1a1a1a;
    border-bottom: 2px solid #1a1a1a;
  }

  .borrow td:first-child {
    font-weight: 500;
    color: #1a1a1a;
  }

  .text ul,
  .text ol {
    margin: 1.1em 0 0;
    padding-left: 1.3em;
  }

  .text li {
    margin-top: 0.55em;
    line-height: 1.6;
  }

  .text ul + p,
  .text ol + p {
    margin-top: 1.1em;
  }

  .text li::marker {
    color: #6b6b6b;
  }

  .page-card {
    margin-top: 16px;
  }

  .page-card h3 {
    margin-bottom: 6px;
    font-size: 17px;
    font-weight: 500;
    line-height: 1.3;
  }

  .page-card p {
    font-size: 15px;
    line-height: 1.55;
    color: #4a4a4a;
  }

  .phone-shot img {
    border: 6px solid #1a1a1a;
    border-radius: 28px;
  }

  @media (max-width: 680px) {
    .hero {
      padding: 120px 0 40px;
      overflow-x: clip;
    }

    .hero h1 {
      font-size: 38px;
    }

    .facts {
      margin-top: 40px;
    }

    .hero-banner {
      margin-top: 40px;
      margin-bottom: -40px;
    }

    .section {
      padding: 64px 0;
    }

    .space {
      height: 48px;
    }

    h2 {
      font-size: 26px;
    }

    .feature-title {
      font-size: 24px;
    }
  }
`;
