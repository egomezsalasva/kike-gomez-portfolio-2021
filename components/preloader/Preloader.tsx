import { useRef, useEffect, FunctionComponent } from "react";
import { TopIntroStyle, BottomIntroStyle } from "./@styles";
import { preloaderAnimation } from "./@animation";

type Props = {
  introTopBlockRefProp: (element: HTMLDivElement | null) => void;
  introTopLoadingBarRefProp: (element: HTMLDivElement | null) => void;
  introBottomBlockRefProp: (element: HTMLDivElement | null) => void;
  introBottomLoadingBarRefProp: (element: HTMLDivElement | null) => void;
};

const Preloader: FunctionComponent<Props> = ({
  introTopBlockRefProp,
  introTopLoadingBarRefProp,
  introBottomBlockRefProp,
  introBottomLoadingBarRefProp,
}) => {
  let introTopNumberRef: HTMLDivElement | null = null;
  let introBottomNumberRef: HTMLDivElement | null = null;

  useEffect(() => {
    preloaderAnimation(introTopNumberRef, introBottomNumberRef);
  });

  return (
    <>
      <TopIntroStyle ref={introTopBlockRefProp}>
        <div
          className="topIntroloadingBar"
          ref={introTopLoadingBarRefProp}
        ></div>
        <div
          className="topIntroNumber"
          ref={(el) => {
            introTopNumberRef = el;
          }}
        >
          0
        </div>
      </TopIntroStyle>
      <BottomIntroStyle ref={introBottomBlockRefProp}>
        <div
          className="bottomIntroLoadingBar"
          ref={introBottomLoadingBarRefProp}
        ></div>
        <div
          className="bottomIntroNumber"
          ref={(el) => {
            introBottomNumberRef = el;
          }}
        >
          0
        </div>
      </BottomIntroStyle>
    </>
  );
};
export default Preloader;
