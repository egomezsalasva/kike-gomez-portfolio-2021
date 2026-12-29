import ProjectPage from "../../components/work/ProjectPage";

export default function DawPage() {
  return (
    <ProjectPage
      title="DAW"
      role="Development & Design"
      imageSrc="/works/daw/daw-index.webp"
      company={
        <p>
          A digital audio workstation for music production and audio recording.
          I made my own sampler and tools, trying to break from traditional
          music production workflows.
        </p>
      }
      techStack={["Electron", "JavaScript", "Vitest", "demucs"]}
    >
      <p>
        After working on audio for the transcriber browser extension I wanted to
        dig a bit deeper. I have been producting electronic music for most of my
        life and one of my favorite tools is sampling. I like sampling because
        it brings a more organic sound to tracks since most of them are
        microphone recorded instruments.
      </p>
      <p>
        I used vanilla JavaScript and Electron to build the application. I didnt
        want to add layers of abstraciton so I could stay closer to audio APIs,
        have less latency and less overhead.
      </p>
      <p>
        With this tool I added a much smoother workflow to sampling. Usually
        people will either use a sample pack or download an old track and add it
        to the sampler. In this tool you can record directly from the sampler. I
        added both NTS radio as a source and another source which goes to
        youtube and discogs to get the track and the metadata of each song. This
        allows me to filter out by genres, years, views, key, tempo, and more.
        It then fetches random songs with the filters applied.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-nts.webp"
          alt="NTS Radio"
        />
        <figcaption>NTS Radio being recorded</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-genres.webp"
          alt="Genres"
        />
        <figcaption>Filter by genre styles</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-range.webp"
          alt="Range"
        />
        <figcaption>Filter by year, views and tempo range</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-samplette.webp"
          alt="Samplette"
        />
        <figcaption>Song with filter applied being recorded</figcaption>
      </figure>
      <p>
        I made it so that only the audio is fetched instead of the whole youtube
        video.
      </p>
      <p>
        After easily recording the songs, I wanted to keep my tracks organized
        so I made a folder structure. It defaults to building a new folder per
        day when none exist. Then it will add the songs of that day there. There
        is a way to add rename and move songs.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-folders.webp"
          alt="Folders"
        />
        <figcaption>Folder structure</figcaption>
      </figure>
      <p>
        There is also a stem splitter using demucs. when doing this a new
        directory opens with the original and the split stems for that sample.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-stem-split.webp"
          alt="Stem split"
        />
        <figcaption>Stem split</figcaption>
      </figure>
      <p>
        You can then go into chopping the sample into parts and assigning a
        keyboard key to each. These can then be edited with things like pitch,
        volume, reverb and frequency cuts.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-keyboard.webp"
          alt="Keyboard"
        />
        <figcaption>Keyboard</figcaption>
      </figure>
      <p>
        I also made a feature I had been wanting for a while and found nowhere.
        To keep samples sounding more organic I wanted to be able to batch
        various sounds like snares for example from the same song and then pick
        a random one each time the assigned key is played.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-batch.webp"
          alt="Batch"
        />
        <figcaption>Snares added to batch and A key assigned</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-batch-keys.webp"
          alt="Batch keys"
        />
        <figcaption>Batch slices assigned to A key</figcaption>
      </figure>
      <p>
        With all these in place I can then record tracks. Theres two modes, one
        traditional audio recording all in one take and then for sampler it can
        record per slice and then you can place forward or backward after.
      </p>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-rec-one.webp"
          alt="One take recording"
        />
        <figcaption>One take recording</figcaption>
      </figure>
      <figure className="projectImageFigure">
        <img
          className="projectImage projectImageNarrow"
          src="/works/daw/daw-rec-slices.webp"
          alt="Slices recording"
        />
        <figcaption>Slices recording</figcaption>
      </figure>
    </ProjectPage>
  );
}
