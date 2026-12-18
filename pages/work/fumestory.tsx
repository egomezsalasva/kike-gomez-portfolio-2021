import ProjectPage from "../../components/work/ProjectPage";

export default function FumestoryPage() {
  return (
    <ProjectPage
      title="Fumestory"
      role="Development & Design"
      linkUrl="https://www.fumestory.com/"
      techStack={["TanStack Start", "PostgreSQL", "Neon", "AG Grid"]}
    >
      <p>
        Fumestory is software for perfumers. It covers the daily process, from
        researching materials to tracking inventory, IFRA compliance, and
        building formulas.
      </p>
    </ProjectPage>
  );
}
