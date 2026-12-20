import styled from "styled-components";
import { brandingColors, breakingPoints } from "../styles/customStyles";

const StyleContainer = styled.section`
  max-width: 42rem;
  margin: 2.5rem auto 10rem;
  text-align: center;
  color: ${(props) =>
    props.theme.mode === "light" ? brandingColors.dark : brandingColors.light};

  p {
    margin: 0;
    font-family: "Graphik", sans-serif;
    font-size: 1.25rem;
    line-height: 1.5;
  }

  @media (max-width: ${breakingPoints.mobile}) {
    margin-top: 64px;
    padding: 0 24px;

    p {
      font-size: 1rem;
    }
  }
`;

const Intro = () => {
  return (
    <StyleContainer>
      <p>
        Enrique Gomez-Salas (Kike Gomez) is a software developer who bridges the
        gap between creative industries (art, fashion, film) and business
        (finance, compliance, business operations). The aesthetic sense from his
        design background and creative projects carries into the UI of financial
        and business products. In the other direction, the logical and pragmatic
        experience from business products carries into the structure and
        robustness of creative projects.
      </p>
    </StyleContainer>
  );
};

export default Intro;
