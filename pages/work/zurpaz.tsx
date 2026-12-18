import ProjectPage from "../../components/work/ProjectPage";

export default function ZurpazPage() {
  return (
    <ProjectPage
      title="Zurpaz"
      role="Development & Design"
      linkUrl="https://www.zurpaz.com/"
      techStack={["Next.js", "Vercel", "Clerk"]}
    >
      <p>
        Zurpaz is an AI analytics tool I built on my own initiative for 21
        Analytics. It tracks brand visibility across AI engines such as ChatGPT,
        Gemini, and Perplexity, and suggests optimizations.
      </p>
    </ProjectPage>
  );
}
