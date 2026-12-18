import { FunctionComponent } from "react";
import Project from "./Project";

type Props = {
  listId: string;
  isDesktop?: boolean;
};

const ProjectList: FunctionComponent<Props> = ({ listId }) => {
  return (
    <div className="workListContainer" id={listId}>
      <Project
        linkUrl="https://www.21analytics.ch/"
        pagePath="/work/21-analytics"
        title="21 Analytics"
        role="Development & Design"
      />
      <Project
        linkUrl="https://www.beanreporter.com/"
        pagePath="/work/bean-reporter"
        title="Bean Reporter"
        role="Development & Design"
      />
      <Project
        linkUrl="https://anuar-khalifi.netlify.app/"
        pagePath="/work/anuar-khalifi"
        title="Anuar Khalifi"
        role="Development & Design"
      />
      <Project
        linkUrl="https://scrannyshouse.netlify.app/"
        pagePath="/work/scrannys-house"
        title="Scranny's House"
        role="Development & Design"
      />
      <Project
        linkUrl="https://ajuar.netlify.app/"
        pagePath="/work/ajuar"
        title="Ajuar"
        role="Development"
      />
      <Project
        linkUrl="https://www.behance.net/gallery/78665785/Aaron-Dormer-Film-Director-Website"
        pagePath="/work/aaron-dormer"
        title="Aaron Dormer"
        role="Design"
      />
      <Project
        linkUrl="https://axelbalazsi.netlify.app/"
        pagePath="/work/axel-balazsi"
        title="Axel Balazsi"
        role="Development & Design"
      />
      <Project
        linkUrl="https://unikomodels.com/"
        pagePath="/work/uniko"
        title="Uniko"
        role="Development & Design"
      />
    </div>
  );
};

export default ProjectList;
