import ProjectPage from "../../components/work/ProjectPage";

export default function BalazsiGalleryPage() {
  return (
    <ProjectPage
      title="Balazsi Gallery"
      role="Development & Design"
      linkUrl="https://www.balazsi.com/"
      techStack={["Next.js", "Contentful CMS"]}
    >
      <p>
        Balazsi Gallery is a contemporary art gallery in Palma de Mallorca. I
        built the website and CMS for exhibitions, artists, news, and the
        gallery shop.
      </p>
    </ProjectPage>
  );
}
