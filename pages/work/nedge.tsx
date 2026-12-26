import ProjectPage from "../../components/work/ProjectPage";

export default function NedgePage() {
  return (
    <ProjectPage
      title="Nedge"
      role="Development & Design"
      linkUrl="https://nedgestyle.com/"
      imageSrc="/works/nedge/nedge-index.webp"
      company={
        <p>
          Nedge is a platform for stylists. Stylists upload their outfits and
          tag brands and pieces of clothing. Users can search for outfit
          inspiration and save pieces they like. There are also style categories
          to filter and explore different outfit styles.
        </p>
      }
      techStack={[
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Vitest",
        "React Testing Library",
        "Nodemailer",
      ]}
    >
      <p>
        Nedge was initially built from the idea behind Bean Reporter. I saw that
        the ticket sizes for Bean Reporter were too small for the margins to
        work, so I decided to build a similar platform for clothing, where
        ticket sizes are bigger. At the time, I was also really looking to
        improve my unit and integration testing skills, so Nedge was a project
        where I placed a strong focus on that.
      </p>
      <p>
        There was an increase in stylist accounts on social media, which is
        where Nedge got its inspiration. As a new platform, people tend to be a
        bit more skeptical, so I wanted to reduce friction by not requiring
        stylists to sign up or provide their email. Instead, selected stylists
        were each given an access code so they could fill out the form and
        submit the outfits they wanted to feature.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/nedge/nedge-access-code.webp"
          alt="Access Code"
        />
        <figcaption>Access Code</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/nedge/nedge-feature-form.webp"
          alt="Feature Form"
        />
        <figcaption>Feature Form</figcaption>
      </figure>
      <p>
        Form submissions were received through Nodemailer. An internal tool was
        then built to manage submissions without exposing database editing
        functionality through a publicly accessible website. The tool was only
        available to Nedge team members, reducing the external attack surface.
        It also included a feature to generate social media images using the
        data and images from the form submission.
      </p>
      <p>
        Once added to the database, the page was not immediately live and went
        through an approval process by the stylist. A preview page was therefore
        created so the stylist could review the result. Once they were happy
        with it, the page went live.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/nedge/nedge-latest-shoots.webp"
          alt="Latest Shoots"
        />
        <figcaption>Latest Shoots</figcaption>
      </figure>
      <div className="projectImagePair">
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/nedge/nedge-details.webp"
            alt="Details"
          />
          <figcaption>Details</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/nedge/nedge-details-list.webp"
            alt="Details List"
          />
          <figcaption>Details List</figcaption>
        </figure>
      </div>
      <p>
        Once stylist outfits are live, users can explore, filter and save
        outfits by category or brand. Future plans include adding virtual try-on
        functionality so users can build their own outfits using the clothing
        items on the platform. This gives them a place to get inspired as well
        as experiment with different styles and outfits.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/nedge/nedge-styles.webp"
          alt="Styles filter"
        />
        <figcaption>Styles filter</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/nedge/nedge-brands.webp"
          alt="Brands filter"
        />
        <figcaption>
          Brands filter to show shoots including certain brands
        </figcaption>
      </figure>
      <p>
        Once enough users exist, the idea is to get affiliate links with brands
        so users can purchase directly from the platform. Another way is to do
        auctions for 1-of-1 garment pieces.
      </p>
    </ProjectPage>
  );
}
