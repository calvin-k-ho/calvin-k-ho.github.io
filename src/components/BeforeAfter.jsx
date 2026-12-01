import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import styled from "styled-components";

export default function BeforeAfter({ before, beforeAlt, beforeLabel = "Before", after, afterAlt, afterLabel = "After", caption }) {
  return (
    <Wrapper>
      <div className="frame">
        <ReactCompareSlider
          style={{ aspectRatio: "16 / 10" }}
          itemOne={<ReactCompareSliderImage src={before} alt={beforeAlt} style={{ objectPosition: "top left" }} />}
          itemTwo={<ReactCompareSliderImage src={after} alt={afterAlt} style={{ objectPosition: "top left" }} />}
        />
        <span className="tag left">{beforeLabel}</span>
        <span className="tag right">{afterLabel}</span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </Wrapper>
  );
}

const Wrapper = styled.figure`
  .frame {
    position: relative;
  }

  .tag {
    position: absolute;
    z-index: 2;
    bottom: 16px;
    padding: 4px 10px;
    border-radius: 4px;
    background: rgba(26, 26, 26, 0.75);
    font-size: 13px;
    color: #ffffff;
    pointer-events: none;
  }

  .left {
    left: 16px;
  }

  .right {
    right: 16px;
  }

  figcaption {
    margin-top: 12px;
    font-size: 14px;
    line-height: 1.5;
    color: #6b6b6b;
  }
`;
