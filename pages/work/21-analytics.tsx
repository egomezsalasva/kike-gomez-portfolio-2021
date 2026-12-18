import ProjectPage from "../../components/work/ProjectPage";

export default function TwentyOneAnalyticsPage() {
  return (
    <ProjectPage
      title="21 Analytics"
      role="Development & Design"
      linkUrl="https://www.21analytics.ch/"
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
        "Github CI",
        "Netlify",
        "MdBooks",
        "Metamask",
        "YAML",
        "Figma",
      ]}
    >
      <p>
        Working at 21 Analytics for over 3 years, I have done a wide range of
        tasks such as making the frontend for tools like a LEI Generator, IVMS
        message verifying, Signature proofs with Metamask, creating and
        maintaining the website, working on the main products UI, maintaining
        the docs of the product as well as refreshing the branding style guide
        and generating a wide range of graphics and designs.
      </p>
      <p>
        The main thing I&apos;ve been working on is the website and the docs for
        21 Analytics. For the site we have gone a long way from moving from a
        previous squarespace site which was very limited and not very good for
        SEO, to migrating to a static Next.js site. This was done with a fully
        custom design following a branding style guide I created.
      </p>
      <p>
        Using Next.js provided us with lots of flexibility and the performance
        improved greatly for SEO. I then integrated Contentful CMS to allow the
        marketing team to easily add data to the site without the need of a
        developer, and allowing to keep a strict style guide. We also first
        integrated Email.js with SendGrid for the website forms, but later it
        was replaced with HubSpot so that the sales team could have a more
        automated process. This came with a bit of sacrifice since it uses an
        iframe, and styling and loading times are out of our control. But it was
        a good trade-off for the sales team.
      </p>
      <p>
        For analytics we started with Plausible since it didn&apos;t use any
        cookies and kept in line with the company&apos;s privacy values. But
        later the marketing team moved to Google Analytics to have more detailed
        data. This also came with a bit of a timing trade-off.
      </p>
      <p>
        I temporarily added a chatbot with Mendable AI. This fetched data from
        our blogposts, website and docs to answer questions. This gave us a good
        spike in user engagement and helped with understanding what questions
        users had. This was later decided to be removed.
      </p>
      <p>
        I also added two tools created by the team and made the UI for them.
        This included a LEI Generator and a IVMS message verifier. These tools
        have been made in Rust. I also briefly worked in Rust to improve the
        test data in our main products API playground.
      </p>
      <p>
        Our docs also used a framework which uses Rust under the hood. Our docs
        use MdBooks which is a static site generator that uses markdown files.
        This is good so that it is easy to collaborate with the team and keep
        the docs up to date without needing an extensive knowledge of coding. I
        am also responsible for the design of the docs as well as its
        maintenance in collaboration with the developers working on the main
        product.
      </p>
      <p>
        Another feature I worked on was the signature proof with Metamask. This
        was done for the main product and allowed for users to automate message
        signatures to prove ownership of their wallets.
      </p>
      <p>
        I&apos;ve taken a key role in contributing to the marketing team by
        suggesting features that have done some of the best results when it
        comes to user engagement, such as the chatbot and a Digital Asset finder
        tool. I&apos;ve also worked hand in hand with the copywriters to make
        the CMS experience as smooth as possible as well as keeping best
        practices in mind for SEO, with the teams SEO experts.
      </p>
      <p>
        For the main product we briefly touched Docker, Docker-compose and Caddy
        files. We also use Gitlab, so I have made Gitlab CI pipelines using YAML
        files. We also use git to keep our projects organized and for the review
        process.
      </p>
    </ProjectPage>
  );
}
