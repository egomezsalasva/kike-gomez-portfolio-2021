import ProjectPage from "../../components/work/ProjectPage";

export default function AnuarKhalifiPage() {
  return (
    <ProjectPage
      title="Anuar Khalifi"
      role="Development & Design"
      linkUrl="https://anuar-khalifi.netlify.app/"
      techStack={["React", "Git", "Netlify", "GSAP", "Figma"]}
    >
      <p>
        For Anuar Khalifi&apos;s website we wanted to keep a design that
        resembled a gallery to keep the focus on the paintings.
      </p>
      <p>
        This project was a good opportunity to work with GSAP for the animations
        and a custom pre-loader. It also uses a custom theme switcher to keep
        aligned with the painters colors and allow the users to see the
        paintings with different backgrounds.
      </p>
    </ProjectPage>
  );
}
