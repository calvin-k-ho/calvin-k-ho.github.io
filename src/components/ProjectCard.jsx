import { Link } from "react-router-dom";
import styled from "styled-components";

// wide: text and image side by side on large screens (Home)
// flip: puts the image on the left instead, so stacked wide cards alternate
export default function ProjectCard({ project, featured = false, wide = featured, flip = false }) {
  return (
    <Card
      to={`/case-studies/${project.path}`}
      className={[featured && "featured", wide && "wide", flip && "flip"].filter(Boolean).join(" ") || undefined}
      style={{ background: project.panel }}
    >
      <div className="text">
        <span className="client"><span className="dot" style={{ background: project.accent }} />{project.client}</span>
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
      </div>
      {project.cardFrame === "browser" ? (
        <div className="browser">
          <div className="browser-bar">
            <span className="dots">
              <span style={{ background: "#ff5f57" }} />
              <span style={{ background: "#febc2e" }} />
              <span style={{ background: "#28c840" }} />
            </span>
            <span className="address" />
          </div>
          {project.cardVideo ? (
            <video src={project.cardVideo} aria-label={project.cardImageAlt} autoPlay muted loop playsInline />
          ) : (
            <img src={project.cardImage} alt={project.cardImageAlt} />
          )}
        </div>
      ) : project.cardVideo ? (
        <div className="laptop">
          <div className="screen">
            <video src={project.cardVideo} aria-label={project.cardImageAlt} autoPlay muted loop playsInline />
          </div>
          <div className="base" />
        </div>
      ) : (
        <img className={project.cardPhone ? "phone" : undefined} src={project.cardImage} alt={project.cardImageAlt} />
      )}
    </Card>
  );
}

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 420px;
  padding: 30px 20px 0;
  border-radius: 10px;
  overflow: hidden;
  filter: grayscale(0.5);
  transition: all 0.4s ease;

  &:hover {
    filter: grayscale(0);
    border-radius: 0;
  }

  h3 {
    margin-bottom: 10px;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.2;
  }

  p {
    font-size: 15px;
    line-height: 1.55;
  }

  img {
    width: 90%;
    margin-top: auto;
    padding-top: 24px;
    align-self: center;
    transition: transform 0.4s ease;
  }

  img.phone {
    width: auto;
    height: 420px;
    max-width: 90%;
    object-fit: contain;
    filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.22));
  }

  &:hover img {
    transform: translateY(-4px);
  }

  .laptop {
    width: 82%;
    margin-top: auto;
    padding-top: 32px;
    align-self: center;
    transition: transform 0.4s ease;
  }

  &:hover .laptop {
    transform: translateY(-4px);
  }

  .screen {
    padding: 3.5% 3.5% 3%;
    background: #f4f4f4;
    border: 1px solid #dcdcdc;
    border-bottom: none;
    border-radius: 16px 16px 0 0;
  }

  .screen video {
    display: block;
    width: 100%;
    border: 1px solid #e2e2e2;
  }

  .base {
    position: relative;
    width: 116%;
    height: 14px;
    margin-left: -8%;
    background: linear-gradient(#fafafa, #d4d4d4);
    border-radius: 2px 2px 14px 14px;
  }

  .base::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    width: 16%;
    height: 5px;
    transform: translateX(-50%);
    background: #e0e0e0;
    border-radius: 0 0 6px 6px;
  }

  .browser {
    width: 88%;
    margin-top: auto;
    margin-bottom: -2px;
    padding-top: 32px;
    align-self: center;
    transition: transform 0.4s ease;
  }

  &:hover .browser {
    transform: translateY(-6px);
  }

  .browser-bar {
    display: flex;
    align-items: center;
    gap: 14px;
    height: 30px;
    padding: 0 12px;
    background: #ececec;
    border: 1px solid #d9d9d9;
    border-bottom: none;
    border-radius: 10px 10px 0 0;
  }

  .dots {
    display: flex;
    gap: 6px;
  }

  .dots span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }

  .address {
    flex: 1;
    max-width: 55%;
    height: 16px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 8px;
  }

  .browser video,
  .browser img {
    display: block;
    width: 100%;
    border: 1px solid #d9d9d9;
    border-top: none;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  }

  .browser img {
    margin: 0;
    padding: 0;
    transform: none;
  }

  .client {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b6b6b;
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }

  .featured-label {
    display: none;
  }

  @media (min-width: 992px) {
    &.wide {
      flex-direction: row;
      align-items: center;
      gap: 48px;
      min-height: 480px;
      padding: 48px 56px 0;
    }

    &.wide .text {
      flex: 0 0 34%;
      align-self: center;
      padding-bottom: 48px;
    }

    &.wide.flip {
      flex-direction: row-reverse;
    }

    &.wide h3 {
      font-size: 36px;
    }

    &.wide p {
      font-size: 17px;
    }

    &.featured .featured-label {
      display: inline-block;
      margin-bottom: 18px;
      padding: 4px 12px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      background: rgba(255, 255, 255, 0.7);
      border-radius: 999px;
      color: #1a1a1a;
    }

    &.wide .laptop,
    &.wide .browser,
    &.wide img {
      flex: 1;
      width: auto;
      align-self: flex-end;
      margin: 0;
      padding-top: 0;
    }

    /* a plain image (e.g. a device mockup) has to be allowed to shrink, or a large file overflows the card */
    &.wide > img {
      min-width: 0;
      align-self: center;
      padding-bottom: 48px;
    }
  }
`;
