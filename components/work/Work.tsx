import ProjectList from "./ProjectList";
import ProjectTitle from "./ProjectTitle";
import { DesktopStyle, MobileStyle } from "./@styles";

const Work = () => {
  return (
    <>
      <DesktopStyle>
        <ProjectTitle />
        <ProjectList listId="workList" isDesktop />
      </DesktopStyle>

      <MobileStyle>
        <ProjectTitle />
        <ProjectList listId="workListMobile" />
      </MobileStyle>
    </>
  );
};
export default Work;
