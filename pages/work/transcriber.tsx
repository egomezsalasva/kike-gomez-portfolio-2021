import ProjectPage from "../../components/work/ProjectPage";

export default function TranscriberPage() {
  return (
    <ProjectPage
      title="Transcriber"
      role="Development & Design"
      techStack={["JavaScript", "Chrome Extensions"]}
    >
      <p>
        A browser extension that transcribes Russian audio from a browser tab
        into text and then translates it to English.
      </p>
    </ProjectPage>
  );
}
