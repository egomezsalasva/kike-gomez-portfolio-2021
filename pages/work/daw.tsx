import ProjectPage from "../../components/work/ProjectPage";

export default function DawPage() {
  return (
    <ProjectPage
      title="DAW"
      role="Development & Design"
      techStack={["Electron", "JavaScript", "Vitest"]}
    >
      <p>
        A digital audio workstation for music production and audio recording. I
        made my own sampler and tools, trying to break from traditional music
        production workflows.
      </p>
    </ProjectPage>
  );
}
