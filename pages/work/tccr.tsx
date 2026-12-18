import ProjectPage from "../../components/work/ProjectPage";

export default function TccrPage() {
  return (
    <ProjectPage
      title="TCCR"
      role="Development & Design"
      techStack={["React", "TypeScript", "Vite"]}
    >
      <p>
        The Crypto Compliance Report. A side project for crypto compliance news
        and official publications, with a ranking of key software providers in
        the industry.
      </p>
    </ProjectPage>
  );
}
