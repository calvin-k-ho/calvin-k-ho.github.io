import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";
import Highlight from "../../components/Highlight";
import Screenshot from "../../components/Screenshot";

import banner from "../../assets/images/stem-for-kids/banner.png";

// Design Artifacts
import personaOne from "../../assets/images/stem-for-kids/design artifacts/persona-1.png";
import personaTwo from "../../assets/images/stem-for-kids/design artifacts/persona-2.png";
import personaThree from "../../assets/images/stem-for-kids/design artifacts/persona-3.png";
import informationArchitecture from "../../assets/images/stem-for-kids/design artifacts/information-architecture.png";

// LoFi Designs
import onboardingLofi from "../../assets/images/stem-for-kids/lofi/onboarding-lofi.png";
import friendsLofi from "../../assets/images/stem-for-kids/lofi/friends-lofi.png";
import eventsLofi from "../../assets/images/stem-for-kids/lofi/events-lofi.png";
import challengesLofi from "../../assets/images/stem-for-kids/lofi/challenges-lofi.png";

// HiFi Designs
import onboardingHifi from "../../assets/images/stem-for-kids/hifi/onboarding-hifi.png";
import eventsHifi from "../../assets/images/stem-for-kids/hifi/events-hifi.png";
import prototypeHifi from "../../assets/images/stem-for-kids/hifi/prototype-hifi.png";

export default function STEMForKids() {
  return (
    <Page>
      <title>Calvin Ho | STEM For Kids</title>

      <section className="hero" style={{ background: "#ecebf5" }}>
        <Container className="page-container">
          <Row>
            <Col xs={12} lg={8}>
              <p className="hero-label" data-aos="fade-up">Academic Project</p>
              <h1 data-aos="fade-up" data-aos-delay="100">STEM For Kids</h1>
              <p className="hero-text" data-aos="fade-up" data-aos-delay="200">Creating a more personal way for students to discover STEM, explore their interests, and connect what they learn to activities and opportunities beyond the classroom.</p>
            </Col>
          </Row>
          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Product Designer</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">My focus</p>
                <p className="fact-text">Information architecture, wireframes, high-fidelity design, and student testing</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Timeline</p>
                <p className="fact-text">10 weeks</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Tools</p>
                <p className="fact-text">Balsamiq, Figma</p>
              </div>
            </Col>
          </Row>
        </Container>

        <img
          className="hero-image"
          src={banner}
          alt="STEM For Kids Onboarding Quiz and Home page screens"
          data-aos="fade-up"
          data-aos-delay="400"
        />

      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="summary">STEM For Kids is a mobile app concept that helps K–12 students explore STEM through personalized recommendations, hands-on challenges, and local events. As part of a three-person academic HCI team, I developed the information architecture and wireframes, designed the high-fidelity screens, and tested key flows with students to refine onboarding and event discovery.</p>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">The problem</p>
              <h2>Helping students find their own connection to STEM</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Students have different interests, confidence levels, and ways of engaging with STEM. A learning experience built around the same content for everyone can make it harder for students to connect classroom concepts to things they genuinely enjoy.</p>
                <p>I reviewed platforms like Khan Academy Kids and BrainPOP Jr. to understand how existing products presented educational content and encouraged engagement. I also developed student personas around different interests and motivations.</p>
              </div>
            </Col>
          </Row>

          <div className="personas" data-aos="fade-up">
            <Row className="g-4">
              <Col xs={12} md={4}>
                <Screenshot src={personaOne} alt="Student persona 1" />
              </Col>
              <Col xs={12} md={4}>
                <Screenshot src={personaTwo} alt="Student persona 2" />
              </Col>
              <Col xs={12} md={4}>
                <Screenshot src={personaThree} alt="Student persona 3" />
              </Col>
            </Row>
            <p className="note">The personas helped frame a simple design principle: start with what each student enjoys.</p>
          </div>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Goals</p>
              <h2>Three goals for the experience</h2>
            </Col>
          </Row>
          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Start with their interests</h3>
                <p>Recommend topics and activities based on what each student enjoys.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Learn by doing</h3>
                <p>Make room for hands-on challenges, not just watching educational content.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Take learning beyond the classroom</h3>
                <p>Help students discover STEM events, clubs, and opportunities in their community.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Design</p>
              <h2>From information architecture to interaction</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I organized the application around three parts of the experience: discovering interests, learning through activities, and connecting with the STEM community. I translated that structure into low-fidelity wireframes in Balsamiq before developing the high-fidelity screens in Figma.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={informationArchitecture}
              alt="Information architecture for STEM For Kids"
              caption="The app is organized around three ideas: discover, learn, and connect."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">An interest quiz to start</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>A short onboarding quiz asks students what they enjoy and where they feel less confident, then shapes their <Highlight>recommended videos, activities, and challenges</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={onboardingLofi}
              alt="Wireframes of the quiz and onboarding flow"
              caption="Low-fidelity onboarding and interest quiz."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">STEM events nearby</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>An events experience helps students find clubs, fairs, and competitions in their community, connecting what they learn on screen to real-world opportunities.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={eventsLofi}
              alt="Wireframes of STEM event discovery"
              caption="Exploring list and calendar layouts for local STEM events."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Challenges with friends</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Students can connect with friends and take on challenges together, adding a social, hands-on reason to keep exploring.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4 artifact">
            <Col xs={12} md={6}>
              <Screenshot
                src={friendsLofi}
                alt="Wireframes of adding friends and joining groups"
                caption="Adding friends and joining groups."
              />
            </Col>
            <Col xs={12} md={6}>
              <Screenshot
                src={challengesLofi}
                alt="Wireframes of open challenges"
                caption="Open challenges students can take on together."
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Testing</p>
              <h2>Learning from younger users</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I tested the prototype with around a dozen students, ages 8–12, to understand how they navigated the experience and interpreted its content. Their feedback helped me identify two areas to refine: the language used during onboarding and the way event details were presented.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-3 gx-5">
            <Col xs={12} lg={4}>
              <h3 className="feature-title">Simpler quiz language</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Some students struggled with abstract questions, such as whether they enjoyed continually learning. I rewrote the questions in <Highlight>plainer language and added visual cues to make the quiz easier to follow</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={onboardingHifi}
              alt="High-fidelity quiz and onboarding screens"
              caption="The revised quiz, with simpler questions and illustrations."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-3 gx-5">
            <Col xs={12} lg={4}>
              <h3 className="feature-title">Making event details easier to scan</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Students also needed a clearer way to understand the practical details of an event. I refined the information hierarchy to make details like when, where, and who more prominent, helping students see what they needed to know before deciding to explore an event.</p>
                <p>These changes reinforced an important lesson: <Highlight>designing for younger users means considering not only what information is available, but how they understand it and decide what to do next</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={eventsHifi}
              alt="High-fidelity event details screens with a clearer content hierarchy"
              caption="Event details, reorganized around what students need first."
            />
          </div>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Outcome</p>
              <h2>A clickable prototype</h2>
            </Col>
            <Col xs={12} lg={8}>
              <Row className="gy-4 mb-5">
                <Col xs={12} sm={4}>
                  <p className="big-number">10 weeks</p>
                  <p className="small-text">Three-person academic HCI team</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number">All hi-fi</p>
                  <p className="small-text">Screens designed by me</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number">4 core experiences</p>
                  <p className="small-text">Onboarding, recommendations, challenges and events in one prototype</p>
                </Col>
              </Row>
              <div className="text">
                <p>The project resulted in a clickable Figma prototype connecting the core experience across onboarding, personalized discovery, challenges, and community events.</p>
                <p>Testing gave us a way to evaluate the concept with its intended audience and refine key interactions before any potential development.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={prototypeHifi}
              alt="Select high-fidelity screens from the STEM For Kids prototype"
              caption="The prototype connects onboarding, recommendations, challenges, and events in one flow."
            />
          </div>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Reflection</p>
              <h2>What I learned</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>This project taught me to look beyond whether an interface feels intuitive to me as a designer. Younger students brought different expectations and interpretations to the experience, and their feedback exposed moments I might otherwise have overlooked.</p>
                <p>It reinforced the value of testing early, listening carefully, and using those insights to make an experience more approachable.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="stem-for-kids" />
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
    font-weight: 700;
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

  .hero-image {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 72px;
    margin-bottom: -56px;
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

  .box {
    height: 100%;
    max-width: 820px;
    padding: 28px;
    border: 1px solid #e6e8ea;
    border-radius: 10px;
    background: #ffffff;
  }

  .box h3 {
    margin-bottom: 8px;
    font-size: 22px;
    font-weight: 400;
    line-height: 1.3;
  }

  video {
    display: block;
    width: 100%;
    height: auto;
  }

  .big-number {
    font-size: 44px;
    line-height: 1.1;
    color: #1a1a1a;
  }

  .small-text {
    margin-top: 6px;
    font-size: 15px;
    line-height: 1.5;
    color: #6b6b6b;
  }

  .artifact {
    mix-blend-mode: multiply;
  }

  .personas {
    max-width: 1000px;
    margin: 56px auto 0;
  }

  .personas .note {
    margin-top: 20px;
    text-align: center;
  }

  .goals {
    margin-top: 32px;
  }

  .quote {
    margin: 32px 0;
    padding-left: 24px;
    border-left: 3px solid #3b6ef6;
  }

  .quote p {
    font-size: 22px;
    line-height: 1.4;
    color: #1a1a1a;
  }

  .quote cite {
    display: block;
    margin-top: 12px;
    font-size: 13px;
    font-style: normal;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b6b6b;
  }

  .big-number.small {
    font-size: 28px;
  }

  @media (max-width: 680px) {
    .hero {
      padding: 120px 0 40px;
    }

    .hero h1 {
      font-size: 38px;
    }

    .hero-image {
      margin-top: 40px;
      margin-bottom: -40px;
    }

    .facts {
      margin-top: 40px;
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
