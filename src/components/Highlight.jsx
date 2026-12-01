import styled from "styled-components";

export default function Highlight({ children }) {
  return <Marker data-aos="highlight">{children}</Marker>;
}

const Marker = styled.mark`
  font-weight: 500;
  color: #1a1a1a;
  background-color: transparent;
  background-image: linear-gradient(#fbe08a, #fbe08a);
  background-repeat: no-repeat;
  background-position: 0 88%;
  background-size: 0% 45%;
  transition: background-size 1s ease;

  &.aos-animate {
    background-size: 100% 45%;
  }
`;
