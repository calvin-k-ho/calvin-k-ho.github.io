import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import styled from "styled-components";

export default function Screenshot({ src, alt, caption }) {
  return (
    <Figure>
      <Zoom>
        <img src={src} alt={alt} />
      </Zoom>
      {caption && <figcaption>{caption}</figcaption>}
    </Figure>
  );
}

const Figure = styled.figure`
  img {
    display: block;
    width: 100%;
    height: auto;
  }

  figcaption {
    margin-top: 12px;
    font-size: 14px;
    line-height: 1.5;
    color: #6b6b6b;
  }
`;
