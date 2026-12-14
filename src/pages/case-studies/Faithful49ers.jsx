import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";
import Highlight from "../../components/Highlight";
import Quote from "../../components/Quote";
import Screenshot from "../../components/Screenshot";

import banner from "../../assets/images/49ers/banner.png";

// Design Artifacts
import personasOverview from "../../assets/images/49ers/personas-overview.png";
import personaBrad from "../../assets/images/49ers/persona-brad.png";

// HiFi Designs
import ticketCenter from "../../assets/images/49ers/designs/ticket-center-list.png";
import aiChat from "../../assets/images/49ers/designs/ai-chat-prompts.png";
import liveGame from "../../assets/images/49ers/designs/live-game-score.png";
import fantasy from "../../assets/images/49ers/designs/fantasy-football-roster.png";
import kingdom from "../../assets/images/49ers/designs/faithful-kingdom-community.png";

const personas = [
  ["Single-game ticketed fan", "Brad", "A Bay Area native who can't make every game, so every visit has to count."],
  ["Season-ticket holder", "Sofia", "The 2024 Fan of the Year, who watches every game live and engages daily."],
  ["Non-ticketed domestic fan", "Nancy", "Lives 2,800 miles from Levi's Stadium and still never misses a game."],
  ["Fantasy football fan", "Fred", "Roots for a rival team, but still drafts 49ers players onto his roster."],
  ["International fan", "Huw", "Wakes up in the middle of the night to watch every game live."],
  ["Live entertainment fan", "Chloe", "Comes for the concerts, not the football, and needs the app to work anyway."],
];

const journey = [
  ["01", "Traveling to the stadium", "No timely alerts on when to leave for real-time traffic, risking a late arrival.", "Smart navigation"],
  ["02", "Managing tickets and passes", "Tickets and parking passes lived in separate apps, causing confusion at the gate.", "One digital ticket and wallet"],
  ["03", "Finding his seat", "Unclear wayfinding inside the stadium made finding his section frustrating.", "Wayfinding and AR"],
  ["04", "Ordering concessions", "Unclear options and deals at the stand meant missed game action.", "AI concierge"],
];

export default function Faithful49ers() {
  return (
    <Page>
      <title>Calvin Ho | Faithful to the Bay</title>

      <section className="hero" style={{ background: "#f5ece8" }}>
        <Container className="page-container">
          <Row>
            <Col xs={12} lg={8}>
              <p className="hero-label" data-aos="fade-up">San Francisco 49ers</p>
              <h1 data-aos="fade-up" data-aos-delay="100">Faithful to the Bay</h1>
              <p className="hero-text" data-aos="fade-up" data-aos-delay="200">A stadium app concept that serves six very different kinds of fans, on game day and all year round.</p>
            </Col>
          </Row>
          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Industry</p>
                <p className="fact-text">Sports and Entertainment</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Product Designer</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Timeline</p>
                <p className="fact-text">3 weeks</p>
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
        <img
          className="hero-image"
          src={banner}
          alt="Faithful to the Bay app screens: Ticket Center, pregame, player card, and splash screen"
          data-aos="fade-up"
          data-aos-delay="400"
        />
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="summary">For PwC's pitch to the San Francisco 49ers, I designed Faithful to the Bay, a stadium companion app built around six fan personas. I led the persona research and journey mapping and designed the high-fidelity prototype at the center of the pitch.</p>
              <p className="summary">PwC won the RFP and became the 49ers' first-ever Official Digital Consulting Partner.</p>
              <p className="note">This case study covers the app's features at a high level. The full design walkthrough can't be shared publicly, but it's available to view on request.</p>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">The problem</p>
              <h2>Designing one app for fans who want very different things</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Levi's Stadium isn't only for season-ticket holders. On any given day it serves once-a-year visitors who want every game to count, fans watching from 2,800 miles away, fantasy players rooting for another team, and concertgoers who don't follow football at all.</p>
                <p>In a competitive RFP, several firms propose their approach and the client picks one. The 49ers were choosing the team that understood their fans best, so the prototype had to prove we did.</p>
                <p>Designing for a "generic fan" would have meant designing for nobody. The goal was clear: <Highlight>one app that serves six very different kinds of fans, with every feature tied to a real fan need</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Goals</p>
              <h2>Making game day easier and the rest of the year worth showing up for</h2>
            </Col>
          </Row>
          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Serve every kind of fan</h3>
                <p>Design for ticket holders, remote fans, fantasy players, and concertgoers, not one average fan.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Remove game-day friction</h3>
                <p>Make getting there, getting in, and getting around the stadium feel effortless.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Give fans a reason to return</h3>
                <p>Keep fans engaged between games through community, rewards, and play.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Research</p>
              <h2>Starting with the fans, not the features</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I built six personas across ticket status, geography, and motivation, drawing on fan segmentation data, input from the 49ers fans on our team, and conversations with fans I knew.</p>
                <p>From the start, I held one rule: <Highlight>every feature had to trace back to at least one of these fans</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            {personas.map(([type, name, note]) => (
              <Col xs={12} md={6} lg={4} key={name}>
                <div className="box">
                  <span className="card-label">{type}</span>
                  <h3>{name}</h3>
                  <p>{note}</p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot src={personasOverview} alt="Persona deck showing all six 49ers fan personas" caption="The persona deck presented to the 49ers." />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Journey mapping</p>
              <h2>Following one fan through game day</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I mapped a full game day for each persona. Brad, a Bay Area native who makes only a few games a year, showed most clearly how a frustration could become a feature.</p>
                <p>Four moments in his day stood out:</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            {journey.map(([num, title, pain, feature]) => (
              <Col xs={12} md={6} lg={3} key={num}>
                <div className="box">
                  <span className="card-label">{num}</span>
                  <h3>{title}</h3>
                  <p>{pain}</p>
                  <p className="arrow">→ {feature}</p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot src={personaBrad} alt="Brad's persona: a Bay Area native who attends a few games each year" caption="Brad, a single-game ticketed fan, anchored the core game-day features." />
          </div>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={{ span: 8, offset: 4 }}>
              <div className="text">
                <p>The journey maps turned six personas into a focused design direction: <Highlight>solve the moments that cost fans the game, then give them reasons to come back</Highlight>.</p>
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
              <h2>Building the app around real fan moments</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The core features came straight from Brad's game day. The rest answered fans who weren't in the stadium at all. Each one solves a moment where fans were losing time, getting lost, or missing the action.</p>
                <p>To protect client confidentiality, this page shows five of the app's eight features, one screen each, chosen so every persona is represented. The app also included wayfinding with an AR view inside the stadium, Gold Rush Rewards for loyal fans like Sofia, and games and trivia for casual fans like Chloe.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={5}>
              <div className="phone"><img src={ticketCenter} alt="Ticket Center showing the next game with tickets and passes" /></div>
            </Col>
            <Col xs={12} lg={7}>
              <p className="label">Feature</p>
              <h3 className="feature-title">One ticket, one wallet</h3>
              <div className="text">
                <p>Brad's tickets lived in one app and his parking pass in another, which meant switching apps right at the gate.</p>
                <p>I brought <Highlight>tickets, parking, and season-ticket management into one place</Highlight>, with a rotating QR code for entry and one-tap Apple Wallet support.</p>
              </div>
            </Col>
          </Row>
          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={{ span: 5, order: 2 }}>
              <div className="phone"><img src={aiChat} alt="AI concierge with suggested game-day questions" /></div>
            </Col>
            <Col xs={12} lg={7}>
              <p className="label">Feature</p>
              <h3 className="feature-title">A concierge built for a loud stadium</h3>
              <div className="text">
                <p>Mapping the journeys, I noticed most game-day questions were simple ones. Any deals today? Where's the new jersey? Where's the nearest restroom?</p>
                <p>I designed an AI concierge that answers with <Highlight>tappable quick replies instead of an open text box</Highlight>. A 70,000-seat stadium is loud, and typing a full question one-handed while holding a drink isn't realistic.</p>
              </div>
            </Col>
          </Row>
          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={5}>
              <div className="phone"><img src={liveGame} alt="Game Day Live screen with the live score, game clock, and team leaders" /></div>
            </Col>
            <Col xs={12} lg={7}>
              <p className="label">Feature</p>
              <h3 className="feature-title">The game, wherever fans are</h3>
              <div className="text">
                <p>Not every fan is in the stadium. Nancy watches from 2,800 miles away, and Huw wakes up in the middle of the night to catch every game.</p>
                <p>Game Day Live brings <Highlight>live scores, plays, and drive charts</Highlight> into one view, so the game feels the same whether a fan is in Section 144 or across the world.</p>
              </div>
            </Col>
          </Row>
          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={{ span: 5, order: 2 }}>
              <div className="phone"><img src={fantasy} alt="Fantasy Football roster with live player stats and scores" /></div>
            </Col>
            <Col xs={12} lg={7}>
              <p className="label">Feature</p>
              <h3 className="feature-title">A reason for rival fans to stay</h3>
              <div className="text">
                <p>Fred roots for another team, but he still drafts 49ers players onto his fantasy roster.</p>
                <p>Fantasy Football shows <Highlight>real-time stats for the players on a fan's own roster</Highlight>, giving fans like Fred a reason to open the 49ers app every week.</p>
              </div>
            </Col>
          </Row>
          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={5}>
              <div className="phone"><img src={kingdom} alt="Faithful Kingdom community hub with fan forums and watch parties" /></div>
            </Col>
            <Col xs={12} lg={7}>
              <p className="label">Feature</p>
              <h3 className="feature-title">A home for fans far from home</h3>
              <div className="text">
                <p>For international and non-ticketed fans, the real need wasn't more content. It was finding each other.</p>
                <p>Faithful Kingdom is a community hub with fan forums and <Highlight>a map of nearby watch parties</Highlight>, so fans like Nancy and Huw can find the Faithful wherever they live.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section walkthrough-section">
        <Container className="page-container">
          <div className="walkthrough" data-aos="fade-up">
            <div>
              <p className="label">Full design walkthrough</p>
              <h2>Available to view, but not publicly</h2>
              <p>The complete walkthrough, including every flow and the decisions behind it, can't be displayed publicly. Please contact me directly to view it.</p>
            </div>
            <a className="walkthrough-button" href="mailto:calvin.kinto.ho@gmail.com?subject=Faithful%20to%20the%20Bay%20walkthrough">Request a walkthrough</a>
          </div>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Results</p>
              <h2>A prototype that won the pitch</h2>
            </Col>
            <Col xs={12} lg={8}>
              <Row className="gy-5 mb-5">
                <Col xs={12} sm={6}>
                  <p className="big-number">$5M</p>
                  <p className="small-text">Client contract secured with the high-fidelity prototype demo</p>
                </Col>
                <Col xs={12} sm={6}>
                  <p className="big-number">+15%</p>
                  <p className="small-text">User growth driven by exclusive app-only features and personalized notifications</p>
                </Col>
                <Col xs={12} sm={6}>
                  <p className="big-number small">Real-time navigation</p>
                  <p className="small-text">Gameday navigation that helped fans optimize their stadium experience with AI-powered alerts and AR</p>
                </Col>
                <Col xs={12} sm={6}>
                  <p className="big-number small">360° fan ecosystem</p>
                  <p className="small-text">E-commerce, content, gamification, and VR experiences for non-local fans</p>
                </Col>
              </Row>
              <div className="text">
                <p>When the 49ers' team pushed on navigation and feature depth in the review, the prototype held up: every feature traced back to a real fan and a real moment in their day.</p>
                <p>PwC was <Highlight>awarded the contract</Highlight> and <Highlight>named the 49ers' first-ever Official Digital Consulting Partner, a multi-year partnership</Highlight>.</p>
              </div>
              <div className="feedback">
                <Quote name="Cody Dalton, Director, PwC" size="large">Amazing job on the 49ers RFP and winning a large contract. A great example of UX leadership and how it impacts future work.</Quote>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Reflection</p>
              <h2>What a prototype can and can't prove</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Faithful to the Bay taught me how much focus personas can bring to a big product.</p>
                <p>With eight features and six very different fans, the app could easily have become a collection of ideas. It stayed coherent because every feature had to answer to a specific person and a specific moment in their day.</p>
                <p>It also taught me the limits of a pitch. A prototype can win a contract, but it can't tell you whether fans will use it. Now that the partnership is signed, the next step is to <Highlight>validate each feature with real fans at Levi's Stadium</Highlight>.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="49ers" />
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

  .summary + .summary {
    margin-top: 1em;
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
    padding: 24px;
    border: 1px solid #ece8e1;
    border-radius: 10px;
    background: #ffffff;
    transition: box-shadow 0.4s ease;
  }

  .box:hover {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.075);
  }

  .card-label {
    display: block;
    margin-bottom: 10px;
    font-size: 13px;
    color: #9a9a9a;
  }

  .box h3 {
    margin-bottom: 10px;
    font-size: 22px;
    font-weight: 400;
    line-height: 1.25;
  }

  .box p {
    font-size: 15px;
    line-height: 1.6;
    color: #4a4a4a;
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
    max-width: 560px;
    margin-top: 32px;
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
      overflow-x: clip;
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

  .phone {
    max-width: 320px;
    margin: 0 auto;
  }

  .phone img,
  .module img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid #ece8e1;
  }

  .module h3 {
    margin: 16px 0 6px;
    font-size: 19px;
    font-weight: 500;
  }

  .module p {
    font-size: 15px;
    line-height: 1.55;
    color: #4a4a4a;
  }

  .for {
    display: block;
    margin-top: 10px;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: #aa0000;
  }

  .box .arrow {
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    color: #aa0000;
  }

  .feedback {
    margin: 40px 0 32px 16px;
  }

  .walkthrough {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    padding: 40px 44px;
    border-left: 4px solid #aa0000;
    background: #f5ece8;
  }

  .walkthrough h2 {
    font-weight: 700;
    margin-bottom: 12px;
  }

  .walkthrough p:not(.label) {
    max-width: 640px;
    font-size: 17px;
    line-height: 1.6;
    color: #3d4246;
  }

  .walkthrough-button {
    font-size: 16px;
    font-weight: 200;
    letter-spacing: 1px;
    padding: 13px 20px 13px;
    outline: 0;
    border: 1px solid black;
    box-shadow: 0 0 0 3px #000;
    cursor: pointer;
    position: relative;
    background-color: #aa0000;
    color: #ffffff;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
  }

  .walkthrough-button:after {
    content: "";
    background-color: #0000;
    box-shadow: 0 0 0 3px #000;
    width: 100%;
    z-index: -1;
    position: absolute;
    height: 100%;
    top: 7px;
    left: 7px;
    transition: all 0.3s ease;
  }

  .walkthrough-button:hover:after {
    top: 0px;
    left: 0px;
  }

  @media (max-width: 680px) {
    .walkthrough {
      flex-direction: column;
      align-items: flex-start;
      gap: 24px;
      padding: 28px 24px;
    }
  }

`;
