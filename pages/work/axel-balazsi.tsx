import ProjectPage from "../../components/work/ProjectPage";

export default function AxelBalazsiPage() {
  return (
    <ProjectPage
      title="Axel Balazsi"
      role="Development & Design"
      linkUrl="https://axelbalazsi.netlify.app/"
      techStack={["React", "Netlify", "GSAP", "Figma"]}
    >
      <p>
        Axel Balazsi is a friend and artist based between London and Mallorca
        where he owns a gallery. He asked me to make his website after having
        previously done a website for him back when I was in Gryd Design working
        with Adobe Muse. This time we made the website using React. This allowed
        for a lot more flexibility and possibilites.
      </p>
      <p>
        After his transition from painting to installations art we wanted to
        focus on the space and get close to his recent work which focused on
        furniture and the build your-self furniture kits we are so accustomed
        to. This is why on the design we used a lot of asymmetry but keeping
        everything within a grid to reflect the initial chaotic state of the
        pieces of the kits.
      </p>
      <p>
        Once inside the pages to showcase his art a lot of white space to
        represent the nature of the installations and the space they occupy. A
        custom hover was made so that whenever the user hovers over and image of
        an art piece all the elements of the webiste dissapear and only the
        image remains to keep full focus on the art.
      </p>
      <p>
        GreenSock Animation Platform (GSAP) was used for subtle animations and
        motion design.
      </p>
    </ProjectPage>
  );
}
