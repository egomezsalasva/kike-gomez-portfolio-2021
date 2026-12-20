import ProjectPage from "../../components/work/ProjectPage";

export default function TccrPage() {
  return (
    <ProjectPage
      title="TCCR"
      titleNote="(The Crypto Compliance Report)"
      role="Development & Design"
      imageSrc="/works/tccr/tccr-index.webp"
      company={
        <p>
          The Crypto Compliance Report tracks news from official regulatory
          entities, and the latest documents those entities publish on
          regulation updates. It grew out of work at 21 Analytics, as a way to
          stay up to date and get notified about important changes in crypto
          regulation. It also lists the relevant crypto regulations of each
          country.
        </p>
      }
      techStack={[
        "React",
        "TypeScript",
        "Vite",
        "Jev (TypeSafe AI)",
        "three.js",
        "Inngest",
      ]}
    >
      <p>
        Page was created using Vite, React and TypeScript. Initially to get
        sanitized data I went throught the sites and looked at the filters and
        checked if they had any API or JSON endpoints for each site. Some legal
        entities cover more than just crypto regulations so I had to find
        efficient ways to get reliable data. I use Jev (TypeSafe AI decision
        model) to check the pages contents and decide if the pages where
        relevant of not with enough confidence. I also used it to categorize the
        relevant data by topic and by country.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/tccr/tccr-news.webp"
          alt="News page"
        />
        <figcaption>News page</figcaption>
      </figure>
      <p>
        Once the parameters were defined and the filtering decision model was
        implemented, I made a background job that runs and scrapes for new
        publications and updates daily.
      </p>
      <p>
        I used three.js to create the 3D model of the earth and the countries
        users can interact with to see the relevant crypto regulations of each
        country.
      </p>
    </ProjectPage>
  );
}
