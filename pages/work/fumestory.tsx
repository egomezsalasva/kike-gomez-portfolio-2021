import ProjectPage from "../../components/work/ProjectPage";

export default function FumestoryPage() {
  return (
    <ProjectPage
      title="Fumestory"
      role="Development & Design"
      linkUrl="https://www.fumestory.com/"
      imageSrc="/works/fumestory/fumestory-index.webp"
      company={
        <p>
          Fumestory is a workspace for perfumers. It helps them organize
          materials and formulas. It also tracks inventory, runs compliance
          checks, and includes tools for learning and training. It's built to
          cover all the daily process of a perfumer from research to production.
        </p>
      }
      techStack={[
        "TanStack Start",
        "PostgreSQL",
        "Neon",
        "AG Grid",
        "Zod",
        "TypeScript",
        "React",
        "Vitest",
        "Biome",
        "Tauri",
        "OpenAI",
        "Vercel AI SDK",
        "Stripe",
        "Resend",
        "SQLite",
        "Rust",
      ]}
    >
      <p>
        Fumestory was my first project incorporating AI agents to an
        application. It uses Vercels AI SDK which uses the OpenAI API for the AI
        processing. I also wanted to try AGgrid after hearing good things about
        it. Since we use tables quite extensively at 21 Analytics I wanted to
        test it out here to see how it performs.
      </p>
      <p>
        Fumestory has 3 agents which are the inventory agent, the composition
        agent and the mods agent. The biggest task of Fumestory was building a
        relaible and sanitized data set that can be used by the agents. This
        meant fetching data from reliable labs and manufacturers. There is a
        vast number of aromachemicals and materials and a manufacturers
        sometimes have the same material under different names and different
        descriptions and notes. This meant connecting all of them in an elegant
        way quite a challenge. On top of this I also needed to add the
        compliance limits for each chemical which I got from the official IFRA
        data.
      </p>
      <p>
        The starting point of Fumestory is the inventory. Here perfumers can add
        the materials they own. They can also add and track the dilutions they
        have and track how much left of each is. This can later be used to know
        the limits of whats available when creating formulas. It also
        automatically sees if the material is under IFRA restrictions. You can
        manually add the data, search from the curated list created of use the
        AI agent which will first checks the curated data and if it cant find a
        certain material it will use general web search to find the material
        data. It then uses zod to map the data shema to the form.
      </p>
      <div>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-ai.webp"
            alt="AI Agent"
          />
          <figcaption>AI Agent</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-curated-list.webp"
            alt="Curated List"
          />
          <figcaption>Curated List</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-manual.webp"
            alt="Manual Add"
          />
          <figcaption>Manual Add</figcaption>
        </figure>
      </div>
      <p>
        Another part that needed some special attention was the formula creation
        form. It needed grams converted to percentages, a way to easily switch
        between those, and recalculations when either side changed. Since these
        can be really long floating points and accuracy is important when
        building fragrances, it took some time to plan it and get it right. Then
        it needed to be scalable so that, for example, the user can convert a 5g
        sample formula to a 100g one. A UI also had to be built to make mods and
        easily see the differences between one mod and a previous one.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/fumestory/fumestory-formula.webp"
          alt="Formula Creation"
        />
        <figcaption>
          Mod formula form with grams, percentages and diffing between formulas.
        </figcaption>
      </figure>
      <p>
        An agent was also built for both composition creation and mods. The
        composition agent helps you polish the brief and comes up with a
        starting point formula based on the brief which, again using Zod, helps
        you map the schema with the formula form. The mods agent helps with
        correcting this formula based on the feedback you give it. For these
        agents you can pick things like if you want to use your inventory or get
        suggestions for materials you could use. The mods agent lets you decide
        if you want to keep the same materials, remove some materials or add new
        ones from your inventory or suggest new ones to purchase that could
        work. I built the AI agents UI to follow a flow so that it guides the
        user, reduces token spending and fetches the essential data needed to
        yield a good answer.
      </p>
      <div className="projectImageTriple">
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-mod-ai-1.webp"
            alt="Mods"
          />
          <figcaption>Mod Agent pick the referance formula</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-mod-ai-2.webp"
            alt="Mods"
          />
          <figcaption>
            After prompting what you want to modify, pick how to modify it
          </figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-mod-ai-3.webp"
            alt="Mods"
          />
          <figcaption>Review result and add or ask for more changes</figcaption>
        </figure>
      </div>
      <p>
        Since different perfumers have different needs and workflows, Fumestory
        starts minimal and then perfumers build it up to their needs in the
        settings, enabling what they want to use. This also came with some
        challenges because some features depend on others so I had to build the
        logic around that.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/fumestory/fumestory-settings.webp"
          alt="Settings"
        />
        <figcaption>
          Settings. Show aggregated notes depends on Guest Feedback being
          enabled.
        </figcaption>
      </figure>
      <p>
        Building formulas and making dilutions is only part of the process of a
        perfumer. Equally important is researching and learning the materials
        that exist and how to use them, and training your nose to identify the
        ones you have. Since I already had put a lot of work in sanitizing the
        data, I made an encyclopedia and I also made a game to learn as many
        existing materials as possible in an interactive way. There is also a
        feature to do scent tests which records your results and helps you see
        which materials you are good at identifying and which ones you need to
        train on.
      </p>
      <div className="projectImageSquare">
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-academy.webp"
            alt="Academy Overview"
          />
          <figcaption>
            Academy track progress increases difficulty and different scent
            categories get unlocked
          </figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-academy-2.webp"
            alt="Academy Card Picked"
          />
          <figcaption>
            Card picked and notes to remember are displayed
          </figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-academy-3.webp"
            alt="Academy Card Board"
          />
          <figcaption>Card board to pick a random card</figcaption>
        </figure>
        <figure className="projectImageFigure">
          <img
            className="projectImage projectImageNarrow"
            src="/works/fumestory/fumestory-academy-4.webp"
            alt="Academy Quiz"
          />
          <figcaption>Quiz to test the notes you have learned</figcaption>
        </figure>
      </div>
      <p>
        I am not a fan of subscritions and since a lot of perfumers are
        hobbyists or starting out I wanted to app to be based on usage. You have
        up to entries for different things like compositions, mods, inventory
        and dilutions, and you go topping up on demand. Once purchased you can
        use those credits whenever you want so the months where you are inactive
        dont cost you anything.
      </p>
      <p>
        Since privacy is a big concern to perfumers entering the commercial
        world, I made a desktop app so they can use the app with their own
        database. It uses sqlite to store the data locally and tauri which uses
        rust to build the app. It was tricky to connect to payment since
        Fumestory is usage based so I had to find a way to somehow track usage
        without having access to the database.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/fumestory/fumestory-desktop.webp"
          alt="Desktop App"
        />
        <figcaption>Desktop app for offline use</figcaption>
      </figure>
    </ProjectPage>
  );
}
