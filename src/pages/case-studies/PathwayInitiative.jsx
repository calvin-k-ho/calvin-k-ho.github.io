import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import KeepReading from "../../components/KeepReading";
import Highlight from "../../components/Highlight";
import BeforeAfter from "../../components/BeforeAfter";
import Screenshot from "../../components/Screenshot";

import banner from "../../assets/images/pathway-initiative/banner.png";
import competitiveAnalysis from "../../assets/images/pathway-initiative/competitive-analysis.png";
import sitemaps from "../../assets/images/pathway-initiative/sitemaps.png";
import styleGuide from "../../assets/images/pathway-initiative/style-guide.png";
import mobileIterations from "../../assets/images/pathway-initiative/mobile-iterations.png";
import missionLofi from "../../assets/images/pathway-initiative/mission-lofi.png";
import missionHifi from "../../assets/images/pathway-initiative/mission-hifi.png";
import donateImpact from "../../assets/images/pathway-initiative/donate-impact.png";
import home from "../../assets/images/pathway-initiative/home.png";
import pageApproach from "../../assets/images/pathway-initiative/page-approach.png";
import pageTeam from "../../assets/images/pathway-initiative/page-team.png";
import pageResources from "../../assets/images/pathway-initiative/page-resources.png";
import pagePartner from "../../assets/images/pathway-initiative/page-partner.png";
import pageGifts from "../../assets/images/pathway-initiative/page-gifts.png";
import pageVolunteer from "../../assets/images/pathway-initiative/page-volunteer.png";
import pageJobs from "../../assets/images/pathway-initiative/page-jobs.png";
import pageReports from "../../assets/images/pathway-initiative/page-reports.png";

const findings = [
  ["Credibility", "Broken functionality across the site quietly chipped away at the nonprofit's credibility."],
  ["Donations", "The donate button, which should have been the primary action, got lost among everything else."],
  ["Trust", "There was too little content to reassure visitors that a donation would be used well."],
  ["Story", "TPI's biggest differentiator, a mentorship program from high school to residency, wasn't on the site."],
];
const finalPages = [
  { name: "Our Approach", image: pageApproach },
  { name: "Our Team", image: pageTeam },
  { name: "Student Resources", image: pageResources },
  { name: "Partner With Us", image: pagePartner },
];
const futurePages = [
  { name: "Matching Gifts Fundraiser", image: pageGifts },
  { name: "Volunteer", image: pageVolunteer },
  { name: "Job Opportunities", image: pageJobs },
  { name: "Annual Reports", image: pageReports },
];

export default function PathwayInitiative() {
  return (
    <Page>
      <title>Calvin Ho | The Pathway Initiative</title>

      <section className="hero" style={{ background: "#ececf4" }}>
        <Container className="page-container">
          <p className="hero-label" data-aos="fade-up">Nonprofit · Develop for Good</p>
          <h1 data-aos="fade-up" data-aos-delay="100">The Pathway Initiative</h1>
          <p className="hero-text" data-aos="fade-up" data-aos-delay="200">Redesigning a nonprofit's website to turn visitors into donors and mentors.</p>

          <Row className="facts g-4" data-aos="fade-up" data-aos-delay="300">
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Role</p>
                <p className="fact-text">Product Designer</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Team</p>
                <p className="fact-text">Develop for Good (pro bono)</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Scope</p>
                <p className="fact-text">Research, design system, build</p>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="fact">
                <p className="fact-label">Tools</p>
                <p className="fact-text">Figma, Django, Wagtail</p>
              </div>
            </Col>
          </Row>
        </Container>
        <img className="hero-banner" src={banner} alt="The redesigned Pathway Initiative site on phones, a tablet, and a laptop" data-aos="fade-up" data-aos-delay="400" />
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="summary">The Pathway Initiative's website wasn't helping it earn donations, volunteers, or sponsors. We redesigned the site and created a brand system that leads with its story, makes the next step clear, and can grow with the organization.</p>
              <p className="note">Develop for Good pairs student designers and engineers with mission-driven organizations for pro bono product work.</p>
            </Col>
          </Row>

          <div className="space" />

          <hr />

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Context</p>
              <h2>A nonprofit entering its early funding stages</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The Pathway Initiative (TPI) is a nonprofit bridging the gap between minority communities and medicine through an end-to-end mentorship program, supporting disadvantaged students from high school all the way through medical residency.</p>
                <p>As TPI entered its early funding stages, it partnered with Develop for Good to redesign its website. I was a product designer on the team.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">The problem</p>
              <h2>A site that couldn't ask for what TPI needed</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The existing site didn't support TPI's actual goal: getting visitors to donate, volunteer, and sponsor. After feedback sessions with the client and our own research, the gaps were clear.</p>
              </div>
            </Col>
          </Row>

          <Row data-aos="fade-up" className="goal-cards g-4">
            {findings.map(([title, text]) => (
              <Col xs={12} md={6} lg={3} key={title}>
                <div className="goal-card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="space" />

          <Row data-aos="fade-up">
            <Col xs={12} lg={8}>
              <p className="label">Goals</p>
              <h2>Three goals for the redesign</h2>
            </Col>
          </Row>
          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Earn trust</h3>
                <p>Fix what was broken and show where donations go, so the site feels credible enough to act on.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Make the next step obvious</h3>
                <p>Donating, volunteering, and sponsoring should each be one clear action away.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Stay simple to run</h3>
                <p>The client wasn't sure he could staff a full development team, so the site had to be easy to maintain and able to grow.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Research</p>
              <h2>Learning how others ask for donations</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>We started with a competitive analysis of sites that both inform and collect donations: where the donate button lives, how often visitors are prompted, and how sensitive payment information is handled. The goal was a familiar, comfortable donation flow, something visitors had seen a hundred times.</p>
                <p>The strongest sites put a single, obvious donate action in the header and repeated it down the page. They used a predictable donation form, so handing over payment details felt routine. And the best of them <Highlight>led with a story before ever making the ask</Highlight>, something almost no nonprofit homepage did.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={competitiveAnalysis}
              alt="Competitive analysis of a nonprofit's mobile site, screen by screen, from the issue to the call to donate"
              caption="One of the sites we studied, screen by screen: state the problem, share the mission, show the impact, then ask."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Information architecture</p>
              <h2>Restructuring the site</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The original site buried careers, resources, and every program under a single "Careers &amp; Resources" menu, with the mission scattered across the top. I restructured it so About, Student Programs, Get Involved, and Donate each stand on their own, keeping the path from the mission to the donate button short.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={sitemaps}
              alt="Sitemap before and after: the old site crowded nine pages under Careers and Resources; the new one has clear top-level sections"
              caption={'Before: nearly everything sat under "Careers & Resources." After: each way to get involved has its own place.'}
            />
          </div>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Design system</p>
              <h2>A brand to grow into</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Because TPI was early-stage, we didn't just design pages. We built a full brand platform and style guide, with color, type, and reusable components, so the site stays consistent and a small team can extend it later.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={styleGuide}
              alt="TPI style guide: deep purple and blue colors, Hind and Lato type, and rounded button styles"
              caption="The style guide: color, type, and the button styles every page reuses."
            />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Design</p>
              <h2>Leading with the story</h2>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Early exploration</p>
              <h3 className="feature-title">From lo-fi to hi-fi</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Key pages moved from grayscale wireframes to mid-fidelity iterations to final designs, on both mobile and web. Our Mission and Donate carried the most weight, so they went through the most rounds.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div className="artifact" data-aos="fade-up">
            <Screenshot
              src={mobileIterations}
              alt="Our Mission and Donate on mobile, each in lo-fi, mid-fi, and hi-fi"
              caption="Our Mission, then Donate, on mobile: lo-fi, mid-fi, and hi-fi."
            />
          </div>

          <div className="space" />

          <div data-aos="fade-up">
            <BeforeAfter
              before={missionLofi}
              beforeAlt="Our Mission page on web as a grayscale wireframe"
              beforeLabel="Lo-fi"
              after={missionHifi}
              afterAlt="Our Mission page on web in the final design"
              afterLabel="Hi-fi"
              caption="Drag to compare. Our Mission on web, from wireframe to final design."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Feature</p>
              <h3 className="feature-title">Designing for the donation</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The homepage walks a visitor through the problem, why it persists, what TPI does about it, and how to help, so people understand the mission before they're ever asked to give.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <h3 className="feature-title">Where does the donate button go?</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>Front and center, and repeated at each decision point in a familiar donation pattern, rather than buried in the navigation like on the old site. The ask follows the story instead of interrupting it.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Testing</p>
              <h2>Testing, then cutting</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>We kept wireframing short so we could get a prototype in front of people fast. In moderated sessions, people who fit TPI's audience looked for the mission, the team, and ways to help. The donate button stood out right away, and participants navigated the site without confusion.</p>
              </div>
            </Col>
          </Row>

          <Row data-aos="fade-up" className="goal-cards g-4">
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Added</h3>
                <p>An impact section on the Donate page that shows what each gift pays for, after one participant asked exactly how donations reach students.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Removed</h3>
                <p>The search bar, and a "Message" box that looked too much like one.</p>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="goal-card">
                <h3>Moved</h3>
                <p>Long forms to external links, instead of putting every input field on the page.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <div data-aos="fade-up">
            <Screenshot
              src={donateImpact}
              alt="Donate page impact section showing what $200, $1,000, $2,800, and $3,000 gifts support"
              caption="Added after testing: what each gift pays for."
            />
          </div>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <h3 className="feature-title">Keep the search bar, or cut it?</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>We cut it. One participant wanted search, but the others didn't use it and found what they needed through the navigation.</p>
              </div>
              <p className="note">Testing was small and qualitative: enough to catch friction, not a measured study.</p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Solution</p>
              <h2>The redesigned site</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>The result is a modern, credible site that leads with TPI's story and makes donating, volunteering, and sponsoring the obvious next step. It's built in Django with Wagtail CMS so a small team can keep it updated, and it's responsive from the start.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            <Col xs={12} md={5}>
              <Screenshot src={home} alt="The redesigned TPI homepage, leading with the problem, the mission, and student programs" caption="The homepage opens with the problem before it asks for anything." />
            </Col>
            <Col xs={12} md={7}>
              <Row className="g-4">
                {finalPages.map((page) => (
                  <Col xs={6} key={page.name}>
                    <Screenshot src={page.image} alt={`${page.name} page`} caption={page.name} />
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Future</p>
              <h3 className="feature-title">Designed for what's next</h3>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>We also designed features for TPI to grow into as funding comes in: a matching-gifts fundraiser, a fuller volunteer flow, job postings, and annual reports, so the site has room to expand without another redesign.</p>
              </div>
            </Col>
          </Row>

          <div className="space" />

          <Row data-aos="fade-up" className="g-4">
            {futurePages.map((page) => (
              <Col xs={6} md={3} key={page.name}>
                <Screenshot src={page.image} alt={`${page.name} page`} caption={page.name} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="section gray">
        <Container className="page-container">
          <Row data-aos="fade-up" className="gy-4 gx-5">
            <Col xs={12} lg={4}>
              <p className="label">Reflection</p>
              <h2>Impact and takeaways</h2>
            </Col>
            <Col xs={12} lg={8}>
              <div className="text">
                <p>We hope the redesign lifts donations and volunteer and sponsorship applications, and in the long run supports TPI's vision of a more diverse field of medicine.</p>
                <p>For me, TPI was a lesson in designing for trust. A nonprofit lives or dies on credibility, so most of the work was <Highlight>making the site feel trustworthy enough to act on</Highlight>.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <KeepReading currentPath="pathway-initiative" />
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

  .hero-banner {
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
