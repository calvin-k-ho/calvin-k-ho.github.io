import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";
import Highlight from "../../components/Highlight";
import BeforeAfter from "../../components/BeforeAfter";
import Screenshot from "../../components/Screenshot";

import banner from "../../assets/images/sales-compensation/banner.png";
// Design Artifacts
import excelWorkbook from "../../assets/images/sales-compensation/design artifacts/excel-workbook.png";
import personaPlanner from "../../assets/images/sales-compensation/design artifacts/persona-planner.png";
import personaRegional from "../../assets/images/sales-compensation/design artifacts/persona-regional.png";
import personaFinance from "../../assets/images/sales-compensation/design artifacts/persona-finance.png";
import agenticBlueprint from "../../assets/images/sales-compensation/design artifacts/agentic-blueprint.png";
// LoFi Designs
import rateTableLofi from "../../assets/images/sales-compensation/lofi/rate-table-lofi.png";
import scenariosLofiA from "../../assets/images/sales-compensation/lofi/scenarios-lofi-a.png";
import scenariosLofiB from "../../assets/images/sales-compensation/lofi/scenarios-lofi-b.png";
// HiFi Designs
import rateTable from "../../assets/images/sales-compensation/hifi/rate-table.png";
import agentProposed from "../../assets/images/sales-compensation/hifi/agent-proposed.png";
import agentReasoning from "../../assets/images/sales-compensation/hifi/agent-reasoning.png";
import scenarios from "../../assets/images/sales-compensation/hifi/scenarios.png";

export default function SalesCompensation() {
  return (
    <Page>
      <title>Calvin Ho | AI-Assisted Compensation Planning</title>

      <section className="hero" style={{ background: "#e6f1f8" }}>
        <Container className="page-container">
          <p className="hero-label" data-aos="fade-up">Enterprise Telecommunications</p>
          <h1 data-aos="fade-up" data-aos-delay="100">AI-Assisted Compensation Planning</h1>
          <p className="hero-text" data-aos="fade-up" data-aos-delay="200">An AI-assisted planning experience that proposes compensation rates and scenarios, with planners reviewing and adjusting every suggestion.</p>

          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Product Designer (independently initiated)</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Collaborators</p>
                <p className="fact-text">Compensation Planning Lead</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Timeline</p>
                <p className="fact-text">2 months</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Tools</p>
                <p className="fact-text">Figma, Claude Code</p>
              </div>
            </Col>
          </Row>
        </Container>
        <img
          className="hero-image"
          src={banner}
          alt="Sales Compensation AI Suggestions and Scenario Comparison Screens"
          data-aos="fade-up"
          data-aos-delay="400"
        />
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="summary">Compensation planning ran on spreadsheets passed between people. Outside the engagement's formal scope, I conceived and designed an AI-assisted planning experience that keeps people in control of every decision, and co-developed an interactive prototype with Claude Code.</p>
              <p className="note">This is a real client project. Visuals have been recreated with fictional data and generalized workflows to protect client confidentiality.</p>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Challenge</p>
              <h2>A process held together by spreadsheets</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Compensation planning teams set pay rates, model financial scenarios, and route decisions for approval. The work involved interconnected calculations, regional inputs, and several layers of review, and most of it lived in workbooks passed between people. It was hard to know which version was current, what was still outstanding, or how a change affected the budget.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={excelWorkbook}
              alt="Spreadsheet-based compensation model used before the redesign"
              caption='An illustrative recreation. Note the two "final" versions, status kept in a color key, and scenarios copied into separate tabs.'
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Users</p>
              <h2>Three roles, one plan</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The planner owns the cycle, but regional leads feed in local overrides and finance approves the result. Each role touched the same workbook for a different reason, so I designed around what each one needed to see and decide.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            <Col xs={12} md={4}>
              <Screenshot src={personaPlanner} alt="Persona: Jordan Ellis, Compensation Planner" />
            </Col>
            <Col xs={12} md={4}>
              <Screenshot src={personaRegional} alt="Persona: Taylor Reyes, Regional Lead" />
            </Col>
            <Col xs={12} md={4}>
              <Screenshot src={personaFinance} alt="Persona: Sam Ortiz, Finance Partner" />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Direction</p>
              <h2>Turning a better process into a product</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>As part of the broader engagement, I contributed to process discovery. In working sessions with the Compensation Planning Lead, I mapped the workflow: what could be automated, where AI could help, and where human judgment had to stay central.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={agenticBlueprint}
              alt="Service blueprint separating automated, AI-assisted, and human steps across six stages of the planning cycle"
              caption="The blueprint sorted each step into human decision, AI-assisted, or automated. The AI agent assists, but never decides."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Product goals</p>
              <h2>Three goals for the product</h2>
              <div className="text mt-3">
                <p>The blueprint described a better process, but not how it should come together as a product. So I independently developed a product concept around three goals:</p>
              </div>
            </Col>
          </Row>
          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Make every change's impact visible</h3>
                <p>Show the financial effect of a rate change as planners make it.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Catch problems before they move forward</h3>
                <p>Validation checks run on the plan, so blanks and budget misses are fixed before review, not after.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>AI proposes, people decide</h3>
                <p>Recommendations with clear explanations, with every decision in human hands.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Design</p>
              <h2>Three moments that matter in a planning cycle</h2>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Exploration</p>
              <h3 className="feature-title">Comparing layouts in low fidelity</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I used low-fidelity wireframes in Figma to look at layout on its own for two jobs from discovery: managing rates and comparing scenarios.</p>
                <p>For scenarios, I compared two directions. Option A leads with one number and an AI insight, so it's quick to scan. Option B puts the inputs and results on each card, so planners can adjust an option and see what changes. The high-fidelity design keeps Option B's inputs and results, and moves the AI explanation into one summary above the cards.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            <Col xs={12} md={6}>
              <Screenshot
                src={scenariosLofiA}
                alt="Option A wireframe: three scenario cards, each with one large number and an AI insight, above a comparison table"
                caption="Option A: scan and pick."
              />
            </Col>
            <Col xs={12} md={6}>
              <Screenshot
                src={scenariosLofiB}
                alt="Option B wireframe: three scenario cards, each with inputs and a results panel, above a comparison table"
                caption="Option B: adjust and compare."
              />
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <BeforeAfter
              before={rateTableLofi}
              beforeAlt="Low-fidelity rate table with a plain grid and placeholder summary"
              beforeLabel="Lo-fi"
              after={rateTable}
              afterAlt="High-fidelity rate table with live financial metrics and a validation checklist"
              afterLabel="Hi-fi"
              caption="Drag to compare. The lo-fi shows the structure: the rate grid beside a summary panel. The hi-fi adds live impact, validation, and room for AI proposals."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Rate management with live impact</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>In the spreadsheet, seeing the effect of a rate change meant recalculating values elsewhere. I put an editable rate table beside a <Highlight>live financial impact panel</Highlight>, with a validation checklist that has to pass before the plan can move forward.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={rateTable}
              alt="Editable rate table beside a live financial impact panel showing the plan off target"
              caption="The impact panel flags the plan as off target the moment cost per rep passes the range, and the checklist shows what still blocks the next step."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">AI recommendations in context</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The obvious move was a chatbot off to the side. I put the AI's proposed rates directly in the rate table instead, next to current values, because that's where the decision happens. Planners turn suggestions on, then accept, adjust, or dismiss each one.</p>
                <p>Every proposal carries its reasoning with it, so planners judge why a rate was suggested instead of trusting the output. <Highlight>Nothing is applied automatically.</Highlight></p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <BeforeAfter
              before={rateTable}
              beforeAlt="Rate table with the planner's rates, off target"
              beforeLabel="Planner's rates"
              after={agentProposed}
              afterAlt="Rate table with AI-proposed rates shown beside the current values, back on target"
              afterLabel="AI suggestions on"
              caption="Drag to compare. Proposed rates sit beside the current ones, and the impact panel shows the plan back on target before anything is accepted."
            />
          </div>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={agentReasoning}
              alt="AI suggestion explanation open over a proposed rate in the rate table"
              caption="Each suggestion explains itself in place: what changed, why, and what it saves."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Scenario comparison</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Comparing options used to mean duplicating spreadsheet tabs and copying values by hand. Scenarios now sit side by side with cost, attainment, and budget margin, plus an AI summary of the tradeoffs. The summary is labeled as AI, and choosing a scenario stays with the planner.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={scenarios}
              alt="Three compensation scenarios compared side by side with an AI summary"
              caption="Conservative, balanced, and aggressive options, each with its tradeoffs visible at a glance."
            />
          </div>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Review</p>
              <h2>Explainability became the design principle</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I walked stakeholders through the interactive prototype in a series of review sessions. The most important feedback was about explainability: before trusting an AI suggestion, the Compensation Planning Lead wanted to see the reasoning behind it.</p>
                <p>That became a central principle: <Highlight>recommendations carry their explanations with them</Highlight>, right where the decision is made.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Outcome</p>
              <h2>From independent concept to a planned build</h2>
            </Col>
            <Col xs={12} lg={8}>
              <Row className="gy-4 mb-5">
                <Col xs={12} sm={4}>
                  <p className="big-number small">Self-initiated</p>
                  <p className="small-text">Outside the engagement's formal scope</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number small">Reviewed</p>
                  <p className="small-text">Interactive prototype, walked through with stakeholders</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number small">Next phase</p>
                  <p className="small-text">Planned for development</p>
                </Col>
              </Row>
              <div className="text">
                <p>What began as an idea outside the engagement's formal scope became a stakeholder-reviewed interactive prototype showing how the future-state process could work as a product. It's <Highlight>planned for development in the next phase</Highlight> of the engagement.</p>
              </div>
            </Col>
          </Row>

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
                <p>Designing for AI starts with the decisions people need to make, not with the AI itself. The most valuable part wasn't the recommendations alone, but the context and transparency that let people evaluate them with confidence.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="sales-compensation" />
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

  video {
    display: block;
    width: 100%;
    height: auto;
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

    .facts {
      margin-top: 40px;
    }

    .hero-image {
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
