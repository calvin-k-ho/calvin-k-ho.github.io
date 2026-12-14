import styled from "styled-components";

export default function Quote({ children, name, title, size = "small" }) {
  return (
    <Figure className={size}>
      <blockquote>
        <span className="quote-mark" aria-hidden="true">“</span>
        <p>{children}</p>
      </blockquote>
      <figcaption>
        <span className="name">{name}</span>
        {title && <span className="title">{title}</span>}
      </figcaption>
    </Figure>
  );
}

const Figure = styled.figure`
  margin: 0;

  blockquote {
    position: relative;
    margin: 0 0 20px;
  }

  .quote-mark {
    position: absolute;
    top: -14px;
    left: -16px;
    font-family: "Newsreader", Georgia, serif;
    font-size: 64px;
    line-height: 1;
    color: rgba(20, 20, 20, 0.12);
  }

  blockquote p {
    position: relative;
    font-family: "Newsreader", Georgia, serif;
    font-size: 18px;
    line-height: 1.45;
    color: #141414;
  }

  &.large blockquote p {
    font-size: 28px;
    line-height: 1.3;
  }

  &.large .quote-mark {
    top: -20px;
    left: -20px;
    font-size: 88px;
  }

  figcaption {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .name {
    font-size: 15px;
    font-weight: 500;
    color: #141414;
  }

  .title {
    font-size: 15px;
    color: #6b6b6b;
  }
`;
