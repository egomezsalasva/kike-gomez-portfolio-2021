import ProjectPage from "../../components/work/ProjectPage";

export default function NedgePage() {
  return (
    <ProjectPage
      title="Nedge"
      role="Development & Design"
      linkUrl="https://nedgestyle.com/"
      techStack={["Next.js", "Supabase", "Vitest"]}
    >
      <p>
        Nedge is a platform for stylists and outfit inspiration. Stylists can
        showcase shoots and the garments in them. I built it with Next.js and
        Supabase, and used single-use passcode forms so stylists can add their
        work without signing up.
      </p>
    </ProjectPage>
  );
}
