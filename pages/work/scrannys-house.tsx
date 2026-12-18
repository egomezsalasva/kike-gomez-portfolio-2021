import ProjectPage from "../../components/work/ProjectPage";

export default function ScrannysHousePage() {
  return (
    <ProjectPage
      title="Scranny's House"
      role="Development & Design"
      linkUrl="https://scrannyshouse.netlify.app/"
      techStack={[
        "React",
        "React Router",
        "Netlify",
        "Styled Components",
        "Figma",
        "Stripe",
      ]}
    >
      <p>
        Scranny&apos;s House is a personal project I made to practice working
        with e-commerce using Stripe. The website is as a store of english
        munchies that was sold here in Spain. The project was later suspended
        due to import costs rising largely.
      </p>
      <p>
        For this project I worked with Stripe Checkout. It stores the data in
        the cart and then passes it to the checkout page.
      </p>
      <p>
        I also used google maps custom markers to show the post code areas in
        rage for delivery. This would let the user know if they can order based
        on their post code. The site then lets you either just explore if you
        are out of range or add to cart if you are in.
      </p>
    </ProjectPage>
  );
}
