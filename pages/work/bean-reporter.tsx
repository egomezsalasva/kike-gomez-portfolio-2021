import ProjectPage from "../../components/work/ProjectPage";

export default function BeanReporterPage() {
  return (
    <ProjectPage
      title="Bean Reporter"
      role="Development & Design"
      linkUrl="https://www.beanreporter.com/"
      techStack={[
        "React",
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Git",
        "Stripe",
        "Vercel",
        "Plausible",
        "Figma",
      ]}
    >
      <p>
        Bean Report is a project created to hone my database skills as well and
        working with a data-intensive application. The website is a coffee
        encyclopedia that includes 3000+ coffees from over 100 roasters all
        across Europe.
      </p>
      <p>
        This used a wide range of tables from countries, cities connected to
        roasters as well as origins. Also notes linked to note categories,
        roasting profiles, process methods, users, upvotes, wish lists, and
        more.
      </p>
      <p>
        After creating a custom CMS for staff to add coffee, roasters, notes and
        process type entries, I leveraged Supabase authentication and
        authorization to make this process non-destructive and making custom
        role permissions for adding and approving entries.
      </p>
      <p>
        It also uses logic for registered users such as being able to add
        recipes, upvote and add to a wish list. Recipes can also be upvoted but
        only by other users, this was done so that the project can later include
        a point system that cant be abused. The user also have a profile page
        where they can understand what coffee profiles match better with them
        based on the coffees they have upvoted and wish listed.
      </p>
      <p>
        I also made a scraper that scrapes all the websites of the roasters and
        spits out a JSON with the date, the coffees added and coffees deleted.
        This is useful for keeping everything up to date.
      </p>
      <p>
        This website was good to practice sorting, filtering and rendering large
        amounts of data in a fast and efficient way.
      </p>
      <p>
        I also added a payment system using Stripe Checkout Links for the users
        to be able to buy a discovery pack I made. A WIP that is nearly finished
        is using Stripe payment intents to make a completely custom checkout
        experience where the shipping costs of each roaster are calculated
        taking into consideration the users location too. If the user purchases
        from multiple roasters, the shipping costs are calculated.
      </p>
      <p>
        I have been working on this project on my spare time for about a year
        now. Future plans include adding a point system,
      </p>
    </ProjectPage>
  );
}
