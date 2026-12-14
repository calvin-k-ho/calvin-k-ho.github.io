import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";
import Highlight from "../../components/Highlight";
import BeforeAfter from "../../components/BeforeAfter";
import Screenshot from "../../components/Screenshot";

import banner from "../../assets/images/book-of-business/banner.png";

// Design Artifacts
import callReasons from "../../assets/images/book-of-business/design artifacts/call-reasons.png";
import legacyAudit from "../../assets/images/book-of-business/design artifacts/legacy-list-audit.png";
import legacyList from "../../assets/images/book-of-business/design artifacts/legacy-list.png";

// LoFi Designs
import lofiWireframes from "../../assets/images/book-of-business/lofi/lofi-wireframes.png";
import tableLofi from "../../assets/images/book-of-business/lofi/table-lofi.png";
import filtersLofi from "../../assets/images/book-of-business/lofi/status-lofi.png";

// HiFi Designs
import tableHifi from "../../assets/images/book-of-business/hifi/table-hifi.png";
import filtersHiFi from "../../assets/images/book-of-business/hifi/filters-hifi.png";
import filteredHifi from "../../assets/images/book-of-business/hifi/filtered-hifi.png";
import rateCalculationHifi from "../../assets/images/book-of-business/hifi/rate-calculation-hifi.png";
import columnsStickyClip from "../../assets/images/book-of-business/hifi/columns-sticky.mp4";
import quickEditHifi from "../../assets/images/book-of-business/hifi/quick-edit-hifi.png";
import inlineEditHifi from "../../assets/images/book-of-business/hifi/inline-edit-hifi.png";
import inlineEditErrorHifi from "../../assets/images/book-of-business/hifi/inline-edit-error-hifi.png";
import quickEditApprovalHifi from "../../assets/images/book-of-business/hifi/quick-edit-errors-hifi.png";
import tabletCardsHifi from "../../assets/images/book-of-business/hifi/tablet-cards-hifi.png";
import tabletEditHifi from "../../assets/images/book-of-business/hifi/tablet-edit-hifi.png";

export default function BoB() {
  return (
    <Page>
      <title>Calvin Ho | Book of Business</title>

      <section className="hero" style={{ background: "#fdf5d3" }}>
        <Container className="page-container">
          <Row>
            <Col xs={12} lg={8}>
              <p className="hero-label" data-aos="fade-up">Global and U.S. Surety Provider</p>
              <h1 data-aos="fade-up" data-aos-delay="100">Book of Business</h1>
              <p className="hero-text" data-aos="fade-up" data-aos-delay="200">A self-service experience that helps insurance agencies view, track, and manage client bonds with greater clarity and efficiency.</p>
            </Col>
          </Row>
          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Industry</p>
                <p className="fact-text">Insurance</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Software Engineer</p>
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
                <p className="fact-text">Figma, Angular, HTML/CSS</p>
              </div>
            </Col>
          </Row>
        </Container>
        <img
          className="hero-image"
          src={banner}
          alt="Book of Business bond list and bond details screens"
          data-aos="fade-up"
          data-aos-delay="400"
        />
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="summary">Building on an existing product concept, I owned the UX/UI design of a self-service bond management application. I worked across the design process, from analyzing service center data and auditing the existing experience to prototyping, refining workflows, and contributing to front-end development.</p>
              <p className="summary">The MVP launched in Q4 2020.</p>
              <p className="note">This case study has been anonymized to protect confidential company, product, and customer information in accordance with my NDA.</p>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">The problem</p>
              <h2>Making routine bond management less dependent on the service center</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Surety agencies relied on a service center to access routine bond information. This created delays for agencies, added operational costs, and placed unnecessary demand on support teams.</p>
                <p>The existing interface also made it difficult to navigate bond records, identify important statuses, and manage information across multiple clients.</p>
                <p>I saw an opportunity to make routine bond management more accessible by giving agencies a clearer view of their records and more control over everyday tasks.</p>
                <p>The goal was simple: <Highlight>give agencies the visibility and control they needed to manage their bonds independently</Highlight>.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Goals</p>
              <h2>Making bond management more accessible, transparent, and efficient</h2>
            </Col>
          </Row>
          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Enable independent access</h3>
                <p>Help agencies retrieve bond details without relying on the service center for routine inquiries.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Improve lifecycle visibility</h3>
                <p>Make bond statuses, key details, and next steps easier to identify across client portfolios.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Simplify everyday workflows</h3>
                <p>Create a more intuitive experience for searching, creating, updating, and managing bond records.</p>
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
              <h2>Finding the opportunity in service center data</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>To understand where self-service could make the biggest difference, I analyzed 23,239 service center inquiries and looked for the requests that created the greatest operational burden.</p>
                <p><Highlight>45.4% of inquiries were general bond lookups</Highlight>—routine questions agencies could potentially resolve independently if the information were easier to access.</p>
                <p>This finding reinforced the value of a centralized self-service experience. But access alone wasn't enough; the information also needed to be easy to navigate and act on.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={callReasons}
              alt="Bar chart of 23,239 bond service center inquiries: general bond inquiry 45.4%, other 17.3%, payment status or amount due 15.7%, reprint 13.7%, endorsement 3.4%, cancel 2.0%, reinstatement 1.6%, billing change 0.8%"
            />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">UX audit</p>
              <h2>Understanding where the existing experience fell short</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Rather than starting from scratch, I revisited the team's initial product concept and audited the bond list and editing views to understand where everyday tasks created friction.</p>
                <p>Three usability issues stood out:</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            <Col xs={12} md={4}>
              <div className="box">
                <span className="card-label">01</span>
                <h3>Cluttered information hierarchy</h3>
                <p>A dense table, extensive filter panel, and competing navigation elements made it difficult to focus on the information that mattered.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="box">
                <span className="card-label">02</span>
                <h3>Limited status visibility</h3>
                <p>Bond statuses appeared as plain text, requiring users to read individual records rather than scan the list at a glance.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="box">
                <span className="card-label">03</span>
                <h3>Inefficient filtering</h3>
                <p>A long, loosely organized filter panel made it difficult to locate and apply the right criteria.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={legacyAudit}
              alt="UX audit of the legacy bond list with annotated issues"
              caption="The original bond list, annotated with usability issues from the audit."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={{ span: 8, offset: 4 }}>
              <div className="text">
                <p>The audit helped translate the broader self-service opportunity into a focused design direction: <Highlight>simplify the interface, prioritize bond information, and make common actions easier to discover</Highlight>.</p>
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
              <h2>Simplifying a high-density bond management experience</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>With the key usability challenges identified, I focused the redesign on making bond information easier to scan and everyday workflows easier to complete.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Early ideation</p>
              <h3 className="feature-title">Exploring the experience in low fidelity</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Before introducing visual styling, I mapped the core workflows in grayscale wireframes. These included agent login and error states, the bond list in table and card views, filtering, bond creation, deletion and editing, and responsive tablet layouts.</p>
                <p>Reviewing the early designs with the team revealed that the filter panel competed with the bond list for space. I carried that feedback into the next iteration, exploring a more contextual way to filter records without sacrificing visibility.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={lofiWireframes}
              alt="Overview of the low-fidelity wireframes: login states, bond list, filters, card view, delete confirmation, bond details, and tablet layouts"
              caption="The full low-fidelity flow, from login to bond details, with tablet layouts on the bottom row."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4 artifact">
            <Col xs={12} md={6}>
              <Screenshot
                src={tableLofi}
                alt="Low-fidelity bond list with search, a card and table toggle, and a filters bar"
                caption="Early exploration of search, export, and table or card views."
              />
            </Col>
            <Col xs={12} md={6}>
              <Screenshot
                src={filtersLofi}
                alt="Low-fidelity filter panel sliding over the bond list"
                caption="The initial filter panel, which prompted a more contextual approach."
              />
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">A clearer bond list</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>I streamlined the table to surface the bond details agencies needed most, introduced search and export, and made bond numbers direct links to their records.</p>
                <p>Reducing unnecessary columns and clarifying the page hierarchy created a more focused starting point for browsing and locating bonds.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <BeforeAfter
              before={legacyList}
              beforeAlt="Original bond list with a long filter panel and a dense table"
              after={tableHifi}
              afterAlt="Bond list showing the redesigned information hierarchy and status navigation"
            />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={7}>
              <Screenshot src={filtersHiFi} alt="Redesigned bond list demonstrating contextual column filtering" />
            </Col>
            <Col xs={12} lg={5}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Filtering where the work happens</h3>
              <div className="text">
                <p>The original filter sidebar occupied nearly a third of the screen, leaving less room for the bond information agencies needed to scan.</p>
                <p>Through informal agent walkthroughs and design reviews, I explored a more contextual approach. I moved <Highlight>filters into the column headers, allowing users to narrow results directly from the data they were viewing</Highlight>.</p>
                <p>This reduced the need to open a separate panel and kept filtering closer to the task at hand, while giving the bond list more room.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={{ span: 7, order: 2 }}>
              <Screenshot src={filteredHifi} alt="Bond list filtered to cancelled bonds using the status tabs" />
            </Col>
            <Col xs={12} lg={5}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Status at a glance</h3>
              <div className="text">
                <p>I introduced status tabs with live counts and color-coded badges to help agencies quickly distinguish between open, pending, and cancelled bonds.</p>
                <p>Each badge retained its text label, ensuring status remained clear without relying on color alone.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={7}>
              <Screenshot src={rateCalculationHifi} alt="Rate calculation with a live line-by-line premium breakdown" />
            </Col>
            <Col xs={12} lg={5}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Transparent premium calculations</h3>
              <div className="text">
                <p>Bond premiums depend on several inputs, including bond amount, rate, minimum premium, commission, and state surcharges.</p>
                <p>I designed a <Highlight>line-by-line premium breakdown that updated as values changed</Highlight>, making the calculation easier to follow and helping agencies understand how each input contributed to the final amount.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Editing without leaving the table</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Managing bond records shouldn't require navigating away from the list for every update. I introduced two editing patterns to support different levels of interaction.</p>
                <p><Highlight>Quick Edit brought multiple bond fields into a single modal</Highlight>, allowing users to update information such as the obligee, bond amount, effective date, and license number without leaving the list.</p>
                <p>For simpler changes, <Highlight>inline editing let users update individual values directly within the table</Highlight>, with clear save and cancel actions.</p>
                <p>Together, these patterns made routine updates faster while keeping users anchored in their existing workflow.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={6}>
              <Screenshot src={quickEditHifi} alt="Quick Edit modal with obligee, cross reference, bond amount, dates, and license number" />
            </Col>
            <Col xs={12} lg={6}>
              <Screenshot src={inlineEditHifi} alt="Inline editing of a cross reference number in the bond table with save and cancel actions" />
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Validation within the workflow</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Editing bond information requires more than accepting new values. Users also need to understand when an entry is incomplete, incorrectly formatted, or requires additional approval.</p>
                <p>I designed <Highlight>contextual validation to surface feedback directly where users make changes</Highlight>. Formatting errors, such as an incorrectly entered cross-reference number, display clear guidance on the expected format. Business-rule warnings, such as a bond amount requiring underwriter approval, help users recognize when an update needs additional review.</p>
                <p>By placing feedback alongside the relevant fields, I made it easier to identify and address issues without disrupting the editing process.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={6}>
              <Screenshot src={inlineEditErrorHifi} alt="Inline cross reference edit showing the error: Use the format 000-000-000" />
            </Col>
            <Col xs={12} lg={6}>
              <Screenshot src={quickEditApprovalHifi} alt="Quick Edit bond amount with a Needs underwriter approval warning" />
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="align-items-center gy-4 gx-5">
            <Col xs={12} lg={{ span: 7, order: 2 }}>
              <video
                src={columnsStickyClip}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Adding columns from the Columns menu, then scrolling the bond list sideways with Bond # pinned"
              />
            </Col>
            <Col xs={12} lg={5}>
              <p className="label">Feature</p>
              <h3 className="feature-title">A more flexible table</h3>
              <div className="text">
                <p>As agencies worked with larger bond portfolios, they needed flexibility in how they viewed and navigated their records.</p>
                <p>I designed a <Highlight>sticky table experience that kept column headers accessible while scrolling</Highlight>, helping users maintain context as they moved through longer lists. I also introduced customizable columns, allowing agencies to add or remove information based on what mattered most to their workflow.</p>
                <p>This made the bond list more adaptable without sacrificing its overall structure.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Responsive design</p>
              <h2>Extending the experience to tablets</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The redesign also needed to work beyond a wide desktop screen. I adapted the experience with a responsive grid, collapsible navigation, and a card-based bond list.</p>
                <p>The tablet layouts preserved access to key bond information while making the dense desktop table more manageable on a narrower screen.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            <Col xs={12} md={6}>
              <Screenshot
                src={tabletCardsHifi}
                alt="Book of Business tablet card layout"
                caption="On tablet, the bond table becomes a list of cards."
              />
            </Col>
            <Col xs={12} md={6}>
              <Screenshot
                src={tabletEditHifi}
                alt="Responsive bond edit form on tablet"
                caption="The edit form keeps navigation one tap away on a narrower screen."
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Shipping it</p>
              <h2>Bringing the experience into production</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>After presenting the final mockups and design rationale, the proposed direction was approved for implementation.</p>
                <p>I developed the frontend using Angular and PrimeNG, translating the designs into a working application alongside the engineering team.</p>
                <p><Highlight>The MVP launched in Q4 2020</Highlight>, bringing the self-service bond management experience into production.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Results</p>
              <h2>A foundation for more efficient bond management</h2>
            </Col>
            <Col xs={12} lg={8}>
              <Row className="gy-4 mb-5">
                <Col xs={12} sm={4}>
                  <p className="big-number">23,239</p>
                  <p className="small-text">Service center inquiries analyzed</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number">~45%</p>
                  <p className="small-text">Were general bond lookups</p>
                </Col>
                <Col xs={12} sm={4}>
                  <p className="big-number">40%</p>
                  <p className="small-text">Projected reduction in call-center and mailing costs</p>
                </Col>
              </Row>
              <div className="text">
                <p>The inquiry analysis informed a business case projecting a potential <Highlight>40% reduction in call-center and mailing costs</Highlight>.</p>
                <p>The shipped MVP gave agencies a centralized place to view bond information and manage client records, creating a more accessible alternative to relying on the service center for routine tasks.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Reflection</p>
              <h2>Where product design clicked for me</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Book of Business was an important turning point in my career.</p>
                <p>I joined the project as a software engineer, but I found myself increasingly interested in the questions behind the implementation: understanding user needs, identifying friction, and deciding how an experience should work.</p>
                <p>Working across UX/UI design and front-end development showed me how thoughtful design could shape both a product and the way people worked.</p>
                <p>It was the project that helped me recognize <Highlight>product design as the path I wanted to pursue</Highlight>.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="book-of-business" />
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

    /* The banner has about 10% empty space on each side, so scale it up
       and shift it left to make the laptop and iPad fill the screen width */
    .hero-image {
      width: 124%;
      max-width: none;
      margin-top: 40px;
      margin-bottom: -40px;
      margin-left: -11.5%;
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
