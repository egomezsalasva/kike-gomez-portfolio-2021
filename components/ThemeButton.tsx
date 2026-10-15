import styled from "styled-components";
import { brandingColors, breakingPoints } from "../styles/customStyles";
import { FunctionComponent } from "react";

const StyleContainer = styled.div`
  .themeButtonShadow {
    width: 24px;
    height: 24px;
    background: ${(props) =>
      props.theme.mode === "light"
        ? brandingColors.light
        : brandingColors.dark};
    border-radius: 50%;
    position: absolute;
    top: 40px;
    right: 40px;
    transform: translate(2px, -2px);
    cursor: pointer;
    @media (max-width: ${breakingPoints.mobile}) {
      top: 24px;
      right: 24px;
    }
  }
  .themeButton {
    width: 24px;
    height: 24px;
    background: ${(props) =>
      props.theme.mode === "light"
        ? brandingColors.dark
        : brandingColors.light};
    border-radius: 50%;
    position: absolute;
    top: 40px;
    right: 40px;
    transform: translate(2px, -2px);
    cursor: pointer;
    @media (max-width: ${breakingPoints.mobile}) {
      top: 24px;
      right: 24px;
    }
  }
`;

type Props = {
  themeButtonRefProp: (element: HTMLDivElement | null) => void;
  themeButtonMobileRefProp?: (element: HTMLDivElement | null) => void;
  toggleClickProp: () => void;
};

const ThemeButton: FunctionComponent<Props> = ({
  themeButtonRefProp,
  toggleClickProp,
}) => {
  return (
    <StyleContainer>
      <div className="themeButtonShadow"></div>
      <div
        className="themeButton"
        ref={themeButtonRefProp}
        onClick={toggleClickProp}
      ></div>
    </StyleContainer>
  );
};

export default ThemeButton;
