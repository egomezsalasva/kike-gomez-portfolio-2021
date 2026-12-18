import ProjectPage from "../../components/work/ProjectPage";

export default function AjuarPage() {
  return (
    <ProjectPage
      title="Ajuar"
      role="Development"
      linkUrl="https://ajuar.netlify.app/"
      techStack={[
        "React",
        "Next",
        "Styled Components",
        "Netlify",
        "Netlify Forms",
      ]}
    >
      <p>
        Ajuar is a design and content creation studio. Since they offer design
        services it made sense that they did the design for this project and I
        did exclusively the development. Working hand in hand with Ajuar&apos;s
        design team we did the site following their requests.
      </p>
      <p>
        Netlify Forms was used for the contact form. This was then connected to
        their email so that they could receive the messages directly.
      </p>
      <p>
        All in all, this project was a good opportunity to work with a design
        team in a design focused project, so being pixel perfect was important
        for this project since they put a lot of effort into the design.
      </p>
    </ProjectPage>
  );
}
