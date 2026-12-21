import ProjectPage from "../../components/work/ProjectPage";

export default function ZurpazPage() {
  return (
    <ProjectPage
      title="Zurpaz"
      role="Development & Design"
      linkUrl="https://www.zurpaz.com/"
      imageSrc="/works/zurpaz/zurpaz-index.webp"
      company={
        <p>
          Zurpaz is an AEO (AI Engine Optimization) software. Organizations use
          it to track brand and product visibility and the competitor landscape.
          It then builds an action plan and finds sources to contact for
          backlinks. You can also track the impact of changes made from the
          action plan.
        </p>
      }
      techStack={[
        "Next.js",
        "React",
        "TypeScript",
        "Vercel",
        "Clerk",
        "Inngest",
        "PostgreSQL",
        "Neon",
        "Stripe",
        "OpenAI",
        "Gemini",
        "Perplexity",
        "SQLite",
        "Turso",
      ]}
    >
      <p>
        I built Zurpaz on my own initiative for 21 Analytics. We were using the
        trial of HubSpot&apos;s AEO tool. The marketing team found it insightful
        but it didn&apos;t justify the cost HubSpot was asking for. Since it
        proved useful I decided to build an MVP to understand where the metrics
        actually come from and how they work.
      </p>
      <p>
        I started by tracking the same prompts as the trial to see if the
        results were similar and they were fairly close. Once we had a matching
        set of metrics the COO started giving me feedback on some ways to
        improve and build upon the MVP. One of them was to research OpenRouter
        because that would simplify billing by keeping every AI engine under one
        account. I did some research but in the end it wasn&apos;t added because
        its search is not always the provider&apos;s native API search and
        OpenRouter charges a fee. I call each engine through its own API search
        so the answers stay closer to what users will receive.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-visibility.webp"
          alt="Brand Visibility"
        />
        <figcaption>Brand Visibility</figcaption>
      </figure>
      <p>
        Another great suggestion by the COO was to be able to track less often.
        For our particular needs a weekly run was enough so I added the option
        to pick the frequency of the runs. Nearly all tools in the market
        (HubSpot AEO, Peec, Otterly, ...) run daily checks on the prompts which
        makes these tools much more expensive. I realized this pricing issue is
        probably a reality for a lot of companies that just want to keep an
        overview of how the changes they are making are affecting their
        visibility.
      </p>
      <figure className="projectImageFigure projectImageFigureSixty">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-schedule.png"
          alt="Run schedule options with the price for the number of active prompts in that given account (8 prompts)"
        />
        <figcaption>
          Run schedule options with the price for the number of active prompts
          in that given account (8 prompts).
        </figcaption>
      </figure>
      <p>
        I decided to make the tool public and added organizations with multiple
        users through Clerk. It is currently invite-only while it&apos;s on the
        beta phase.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-multiuser.webp"
          alt="Multi-user organization"
        />
        <figcaption>Multi-user organization</figcaption>
      </figure>
      <p>
        Since runs cost tokens and I did not want a subscription I decided to
        make the product usage-based. This was the most complex part of building
        the product since each account needs a balance and usage needs to be
        tracked. Funds also need to stay secure if the database is breached so I
        built a ledger connected to Stripe.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-usage.webp"
          alt="Usage"
        />
        <figcaption>Usage</figcaption>
      </figure>
      <p>
        I also implemented some extra AI functionality like creating an action
        plan that checks the company&apos;s website and information like which
        prompts and AI engines have the weakest performance so it can suggest
        ways to improve. I also added a feature that suggests prompts to track
        based on the company&apos;s products and brand.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-action-plan.webp"
          alt="Action Plan"
        />
        <figcaption>Action Plan</figcaption>
      </figure>
      <p>
        The COO asked me to track how well certain changes we have made are
        affecting visibility so I also built a feature that helps pinpoint when
        a change was made and which prompts it should improve. It then gives the
        before and after metrics to see how much impact it had.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-events.webp"
          alt="Events"
        />
        <figcaption>Events</figcaption>
      </figure>
      <p>
        I did the background jobs initially with Vercel scheduled jobs but it
        wasn&apos;t robust enough so I migrated them to Inngest. I spent the
        first month testing edge cases and fixing bugs and it is now fairly
        stable so I&apos;m running a beta.
      </p>
      <p>
        I have quickly discovered that a bunch of business owners I know are
        interested in the product and have asked me to make them an account.
        Someone I know wanted to be involved in the sales process so I built
        Zurpaz Leads, an internal tool to find and organize leads so we can
        distribute them among us. I also forked that repo into a version for 21
        Analytics to use internally. It uses SQLite, which I first hosted on
        Fly.io then moved to Turso to keep costs down after the free trial. At
        that stage Fly.io was adding unnecessary complexity and cost.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/zurpaz/zurpaz-leads.webp"
          alt="Zurpaz Leads Internal Tool"
        />
        <figcaption>Zurpaz Leads Internal Tool</figcaption>
      </figure>
    </ProjectPage>
  );
}
