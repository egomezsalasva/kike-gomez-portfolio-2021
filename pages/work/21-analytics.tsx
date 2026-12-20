import ProjectPage from "../../components/work/ProjectPage";

export default function TwentyOneAnalyticsPage() {
  return (
    <ProjectPage
      title="21 Analytics"
      role="Development & Design"
      linkUrl="https://www.21analytics.ch/"
      imageSrc="/works/21-analytics/21-index-page.webp"
      company={
        <p>
          21 Analytics is a crypto compliance software company focused on the
          Travel Rule regulation (FATF Recommendation 16) which was created to
          help prevent fraud, terrorist financing, and money laundering. The
          software is used by financial institutions such as major banks and
          exchanges. 21 Analytics is the main official interoperability partner
          of Coinbase’s TRUST network, and one of the leading providers of
          Travel Rule software. Privacy and security were chosen as the core
          values of the product. The reason for this is that breached data could
          expose PII tied to financial information. That is why 21 Analytics
          chose on-prem from the start since it ensures that sensitive data is
          not held in one central system.
        </p>
      }
      techStack={[
        "React",
        "Next.js",
        "TypeScript",
        "Contentful CMS",
        "Mendable AI",
        "Plausible",
        "Google Analytics",
        "HubSpot",
        "GraphQL",
        "Git",
        "Gitlab CI",
        "Netlify",
        "MdBooks",
        "Metamask",
        "YAML",
        "Figma",
        "Cloudflare",
        "Payload CMS",
        "Docker",
        "Docker-compose",
        "Caddy",
        "Rust",
        "Playwright",
      ]}
    >
      <p>
        Working at 21 Analytics for over 5 years, I have done a wide range of
        tasks such as making the frontend for tools like a LEI Generator, IVMS
        message verifying, Signature proofs with Metamask, creating and
        maintaining the website, working on the main products UI, maintaining
        the docs of the product as well as refreshing the branding style guide,
        building a design system and generating a wide range of graphics and
        designs.
      </p>
      <p>
        The main thing I&apos;ve been working on is the website and the docs for
        21 Analytics. We migrated from Squarespace to a static Next.js site,
        adhering to the branding style guide. The SEO improvement brought over
        90% of traffic from Google and significantly increased demo requests.
      </p>
      <p>
        I integrated Contentful CMS so the marketing team can edit content,
        while the design system stays in the code and remains consistent. I
        helped incorporate a new developer into the codebase as we migrated from
        Contentful CMS to Payload CMS, and I was involved in the code reviews
        and solidifying the CI to keep the codebase consistent. We first used
        Email.js and SendGrid for the website forms, then replaced them with
        HubSpot so submissions go into the CRM.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/21-analytics/21-cms.webp"
          alt="21 Analytics CMS"
        />
        <figcaption>Payload CMS</figcaption>
      </figure>
      <p>
        For analytics we started with Plausible since it didn&apos;t use any
        cookies and kept in line with the company&apos;s privacy values. We
        later moved to Google Analytics so we could use Google Tag Manager with
        it.
      </p>
      <p>
        I temporarily added a chatbot with Mendable AI. We grounded it in our
        blog posts, website, and docs, and excluded general knowledge. This gave
        us a spike in user engagement and showed us what users were asking
        about. Once we had that we removed it to keep the focus on the main
        product.
      </p>
      <p>
        I also added three tools and made the UI for them. This included a LEI
        Generator, an IVMS message verifier, and a travel address
        encoder/decoder. These tools have been made in Rust. I also briefly
        worked in Rust to improve the test data in our main products API
        playground.
      </p>
      <div className="projectImagePair">
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/21-analytics/21-encoder-decoder.webp"
            alt="Travel address encoder/decoder"
          />
          <figcaption>Travel address encoder/decoder</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/21-analytics/21-random-lei.webp"
            alt="LEI Generator"
          />
          <figcaption>LEI Generator</figcaption>
        </figure>
      </div>
      <p>
        Our docs also used a framework which uses Rust under the hood. Our docs
        use MdBooks which is a static site generator that uses markdown files. I
        am also responsible for the design of the docs as well as its
        maintenance in collaboration with the developers working on the main
        product.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/21-analytics/21-docs.webp"
          alt="21 Analytics Docs"
        />
        <figcaption>21 Travel Rule Documentation</figcaption>
      </figure>
      <p>
        Another feature I worked on was the signature proof with Metamask. This
        was done for the main product and allowed for users to automate message
        signatures to prove ownership of their wallets.
      </p>
      <p>
        I also added multi-platorm E2E tests using Playwright. This went from 21
        Travel Rule, to the client facing AOPP portal opened wallet browser
        extensions like MetaMask and verified ownership of the wallet through a
        digital signature, then went back to 21 Travel Rule. Then on the website
        I added tests to all forms flows connedted to hubspot to ensure demo
        requests and other CTAs worked correctly.
      </p>
      <p>
        For product deployment tests I used Docker, Docker-compose and Caddy
        files. We also use Gitlab, so I have made Gitlab CI pipelines using YAML
        files.
      </p>
    </ProjectPage>
  );
}
