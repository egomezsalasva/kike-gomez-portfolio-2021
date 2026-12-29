import ProjectPage from "../../components/work/ProjectPage";

export default function BalazsiGalleryPage() {
  return (
    <ProjectPage
      title="Balazsi Gallery"
      role="Development & Design"
      linkUrl="https://www.balazsi.com/"
      imageSrc="/works/balazsi-gallery/balazsi-gallery-index.webp"
      company={
        <p>
          Balazsi Gallery is a contemporary art gallery in Palma de Mallorca. It
          has has hosted exhibitions by many international artists. Founded by
          Axel Balazsi. The gallery features solo and group exhibitions,
          performances, immersive installations, and collaborative projects.
        </p>
      }
      techStack={["Next.js", "Contentful CMS", "Stripe", "GSAP"]}
    >
      <p>
        I knew Axel Balazsi because I previously worked making his own webiste
        when he was focusing on his artist career. He now transitioned into
        owning a gallery and asked me to upgrade his existing website which was
        built witht a website builder into something more robust and better
        structured.
      </p>
      <p>
        They needed to be able to maintain the website themselves, improve the
        SEO, and improve and have full control over the styling since it is a
        crutial aspect of a business like this.
      </p>
      <p>
        There are a lot of interconnected parts that where having to be added
        multiple times manually before. We unified these using a CMS. Now
        artists, exhibitions, art pieces, fairs ect needed to be added once and
        then logic would be used to see when they where solo exhibitions, group
        exhibitios, upcoming events, current, archived and more.{" "}
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/balazsi-gallery/balazsi-gallery-exhibitions.webp"
          alt="Exhibitions"
        />
        <figcaption>Exhibitions</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/balazsi-gallery/balazsi-gallery-artists.webp"
          alt="Artists"
        />
        <figcaption>Artists</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/balazsi-gallery/balazsi-gallery-works.webp"
          alt="Works"
        />
        <figcaption>Works</figcaption>
      </figure>
      <p>
        We also added a shop section which is managed from the CMS too and uses
        Stripe
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/balazsi-gallery/balazsi-gallery-collect.webp"
          alt="Collect"
        />
        <figcaption>Collect</figcaption>
      </figure>
    </ProjectPage>
  );
}
