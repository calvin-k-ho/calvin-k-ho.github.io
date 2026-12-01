import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import { FiMail, FiFileText, FiArrowUp } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";

const links = [
  { label: "calvin.kinto.ho@gmail.com", href: "mailto:calvin.kinto.ho@gmail.com", icon: FiMail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/calvin-k-ho/", icon: FaLinkedinIn, newTab: true },
];

export default function Footer() {
  return (
    <Wrapper>
      <Container className="page-container">
        <Row className="gy-5 align-items-start">
          <Col xs={12} lg={7}>
            <p className="eyebrow">Product Designer</p>
            <p className="name">Calvin Ho</p>
          </Col>
          <Col xs={12} lg={5}>
            <p className="eyebrow">Contact</p>
            <ul className="links">
              {links.map(({ label, href, icon: Icon, newTab }) => (
                <li key={label}>
                  <a href={href} target={newTab ? "_blank" : undefined} rel={newTab ? "noreferrer" : undefined}>
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        <div className="bottom">
          <p>© Designed &amp; coded with React.js by Calvin Ho {new Date().getFullYear()}</p>
          <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
            <FiArrowUp aria-hidden="true" />
          </button>
        </div>
      </Container>
    </Wrapper>
  );
}

const Wrapper = styled.footer`
  padding: 88px 0 32px;
  background: #161616;
  color: #ffffff;

  .eyebrow {
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #a3a3a3;
  }

  .name {
    font-size: 64px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .links {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .links a {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 18px;
    color: #ffffff;
  }

  .links svg {
    flex-shrink: 0;
    font-size: 18px;
    color: #7c9cff;
  }

  .links span {
    border-bottom: 2px solid transparent;
    transition: border-color 0.3s ease;
  }

  .links a:hover span {
    border-bottom-color: #f8d335;
  }

  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 72px;
    padding-top: 24px;
    border-top: 1px solid #2e2e2e;
  }

  .bottom p {
    font-size: 14px;
    color: #8a8a8a;
  }

  .to-top {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid #3a3a3a;
    border-radius: 50%;
    background: none;
    font-size: 18px;
    color: #ffffff;
    transition: background 0.3s ease, border-color 0.3s ease;
  }

  .to-top:hover {
    border-color: #3b6ef6;
    background: #3b6ef6;
  }

  @media (max-width: 680px) {
    padding: 64px 0 24px;

    .name {
      font-size: 44px;
    }

    .bottom {
      margin-top: 48px;
    }
  }
`;
