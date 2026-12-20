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
        tags={["Finance & Compliance"]}
      />
      <Project
        linkUrl="https://crypto-compliance-reporter-one.vercel.app/"
        pagePath="/work/tccr"
        title="TCCR"
        role="Development & Design"
        tags={["Finance & Compliance"]}
      />
      <Project
        linkUrl="https://www.zurpaz.com/"
        pagePath="/work/zurpaz"
        title="Zurpaz"
        role="Development & Design"
      />
      <Project
        linkUrl="https://nedgestyle.com/"
        pagePath="/work/nedge"
        title="Nedge"
        role="Development & Design"
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://www.fumestory.com/"
        pagePath="/work/fumestory"
        title="Fumestory"
        role="Development & Design"
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://galleyorder.com/en/"
        pagePath="/work/galley-order"
        title="Galley Order"
        role="Development & Design"
        tags={["Business Ops"]}
      />
      <Project
        linkUrl="https://www.balazsi.com/"
        pagePath="/work/balazsi-gallery"
        title="Balazsi Gallery"
        role="Development & Design"
        tags={["Arts & Fashion"]}
      />
      <Project
        pagePath="/work/daw"
        title="DAW"
        role="Development & Design"
        tags={["Audio"]}
      />
      <Project
        pagePath="/work/transcriber"
        title="Transcriber"
        role="Development & Design"
        tags={["Audio"]}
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
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://scrannyshouse.netlify.app/"
        pagePath="/work/scrannys-house"
        title="Scranny's House"
        role="Development & Design"
        tags={["Business Ops"]}
      />
      <Project
        linkUrl="https://ajuar.netlify.app/"
        pagePath="/work/ajuar"
        title="Ajuar"
        role="Development"
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://www.behance.net/gallery/78665785/Aaron-Dormer-Film-Director-Website"
        pagePath="/work/aaron-dormer"
        title="Aaron Dormer"
        role="Design"
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://axelbalazsi.netlify.app/"
        pagePath="/work/axel-balazsi"
        title="Axel Balazsi"
        role="Development & Design"
        tags={["Arts & Fashion"]}
      />
      <Project
        linkUrl="https://unikomodels.com/"
        pagePath="/work/uniko"
        title="Uniko"
        role="Development & Design"
        tags={["Arts & Fashion"]}
      />
    </div>
  );
};

export default ProjectList;
