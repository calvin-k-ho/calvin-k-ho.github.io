import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import hogwarts from "../assets/images/about/hogwarts.jpg";
import marathon from "../assets/images/about/marathon.jpg";
import glory from "../assets/images/about/glory.mp4";

const photos = [
  { type: "image", src: hogwarts, caption: "In another life, I'm a Ravenclaw 🪄" },
  { type: "image", src: marathon, caption: "1st marathon down 🏃" },
  { type: "video", src: glory, caption: "For the Glory of Old State 🎓" },
];

const pilePositions = [
  "rotate(-2deg)",
  "rotate(5deg) translate(18px, 8px)",
  "rotate(-8deg) translate(-20px, 12px)",
];

export default function PolaroidStack() {
  const [front, setFront] = useState(0);
  const videoRef = useRef(null);

  const next = () => setFront((i) => (i + 1) % photos.length);

  useEffect(() => {
    const video = videoRef.current;
    if (photos[front].type === "video") {
      video.currentTime = 0;
      video.play().catch(() => {});
      return;
    }
    if (video) video.pause();
    const timer = setTimeout(next, 4500);
    return () => clearTimeout(timer);
  }, [front]);

  return (
    <Wrapper>
      <button type="button" className="pile" onClick={next} aria-label="Show the next photo">
        {photos.map((photo, i) => {
          const position = (i - front + photos.length) % photos.length;
          return (
            <figure
              key={photo.caption}
              className="polaroid"
              style={{ transform: pilePositions[position], zIndex: photos.length - position }}
              aria-hidden={position !== 0}
            >
              {photo.type === "video" ? (
                <video ref={videoRef} src={photo.src} muted playsInline onEnded={next} />
              ) : (
                <img src={photo.src} alt={photo.caption} />
              )}
              <figcaption>{photo.caption}</figcaption>
            </figure>
          );
        })}
      </button>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  max-width: min(400px, calc(100% - 64px));
  margin: 0 auto;

  .pile {
    display: grid;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .polaroid {
    grid-area: 1 / 1;
    margin: 0;
    padding: 14px 14px 0;
    background: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08), 0 12px 28px rgba(0, 0, 0, 0.14);
    transition: transform 0.6s ease;
  }

  .polaroid img,
  .polaroid video {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
  }

  figcaption {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 64px;
    padding: 6px 8px;
    font-family: "Google Sans", "Helvetica Neue", Arial, sans-serif;
    font-size: 18px;
    line-height: 1.1;
    text-align: center;
    color: #2b2b2b;
  }

  .hint {
    margin-top: 44px;
    font-size: 13px;
    text-align: center;
    color: #8a8a8a;
  }

  @media (prefers-reduced-motion: reduce) {
    .polaroid {
      transition: none;
    }
  }
`;
