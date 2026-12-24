import { FunctionComponent, ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styled, { createGlobalStyle, ThemeProvider } from "styled-components";
import ThemeButton from "../ThemeButton";
import { useThemeContext } from "../../contexts/themeContext";
import {
  brandingColors,
  brandingFonts,
  breakingPoints,
} from "../../styles/customStyles";

type Props = {
  title: string;
  titleNote?: string;
  role: string;
  linkUrl?: string;
  imageSrc?: string;
  company?: ReactNode;
  techStack: string[];
  children: ReactNode;
};

const GlobalStyle = createGlobalStyle`
    body {
      background: ${(props) => (props.theme.mode === "light" ? brandingColors.light : brandingColors.dark)};
    }
  `;

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
`;

const Shell = styled.div`
  position: relative;
  width: 1240px;
  max-width: 100%;
  min-height: 100vh;
  padding: 170px 0 80px;
  color: ${(props) =>
    props.theme.mode === "light" ? brandingColors.dark : brandingColors.light};
  @media (max-width: ${breakingPoints.mobile}) {
    width: 100vw;
    padding: 146px 24px 48px;
  }

  .backLink {
    position: absolute;
    top: 38px;
    left: 0;
    display: flex;
    align-items: center;
    height: 24px;
    line-height: 1;
    transform: translateY(1.25px);
    gap: 0.4rem;
    font-family: ${brandingFonts.textRegular}, "Graphik", sans-serif;
    font-size: 1rem;
    svg {
      display: block;
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }
    @media (max-width: ${breakingPoints.mobile}) {
      top: 22px;
      left: 24px;
      transform: translateY(1px);
    }
  }
`;

const Container = styled.div`
  width: 48rem;
  max-width: 100%;
  margin: 0 auto;

  h1 {
    margin: 0;
    font-family: "MAZIUS REVIEW 20.09", serif;
    font-weight: normal;
    font-size: 5rem;
    line-height: 1;
    @media (max-width: ${breakingPoints.mobile}) {
      font-size: 2.5rem;
    }

    span {
      margin-left: 0.5rem;
      font-family: "MAZIUS REVIEW 20.09 Ex", serif;
      font-size: 1.75rem;
      line-height: 1.2;
    }
  }

  .role {
    margin-top: 1rem;
    font-family: "Graphik", sans-serif;
    font-size: 1rem;
  }

  .projectImage {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 1.5rem;
    border-radius: 8px;
    box-shadow: ${(props) =>
      props.theme.mode === "light"
        ? "0 12px 32px rgba(80, 64, 40, 0.18)"
        : "0 0 28px rgba(244, 238, 224, 0.16)"};
  }

  .projectImageNarrow {
    display: block;
    width: 80%;
    height: auto;
    margin: 1.75rem auto;
  }

  .projectImageFigure {
    width: 80%;
    margin: 2rem auto;

    .projectImageNarrow {
      width: 100%;
      margin: 0;
    }

    &.projectImageFigureSixty {
      width: 60%;
    }

    figcaption {
      margin-top: 1.25rem;
      font-family: "Graphik", sans-serif;
      font-size: 0.875rem;
      text-align: center;
    }
  }

  .projectImagePair,
  .projectImageTriple {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    width: 80%;
    margin: 2rem auto;
    .projectImageFigure {
      margin: 0;
    }
  }

  .projectImagePair {
    .projectImageFigure {
      width: calc((100% - 1.5rem) / 2);
    }
  }

  .projectImageTriple {
    .projectImageFigure {
      width: calc((100% - 1.5rem) / 3);
    }
  }

  .projectImageSquare {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    width: 80%;
    margin: 2rem auto;

    .projectImageFigure {
      margin: 0;
      width: 100%;
    }
  }

  .viewSiteBtn {
    display: inline-block;
    margin-top: 2.5rem;
    font-family: "Graphik", sans-serif;
    font-weight: bold;
  }

  .viewSiteBtnCentered {
    display: block;
    width: fit-content;
    margin-left: auto;
    margin-right: auto;
  }

  .infoBlock {
    margin-top: 3rem;
    font-family: "Graphik", sans-serif;
    font-size: 1rem;
    line-height: 1.5;

    h3 {
      margin: 0 0 1rem;
      font-size: 1rem;
      font-weight: 600;
    }

    p {
      text-wrap: pretty;
    }

    .company,
    .description {
      margin-top: 2.5rem;
    }
  }

  .techStackTab {
    display: inline-block;
    padding: 8px 12px;
    border: none;
    border-radius: 5px;
    background: ${(props) =>
      props.theme.mode === "light" ? "#f4eee0" : "#141414"};
    box-shadow: ${(props) =>
      props.theme.mode === "light"
        ? "3px 3px 6px rgba(180, 166, 146, 0.38), -3px -3px 6px rgba(255, 253, 248, 0.72)"
        : "3px 3px 6px rgba(0, 0, 0, 0.7), -3px -3px 6px rgba(48, 48, 48, 0.55)"};
    margin-right: 14px;
    margin-bottom: 14px;
  }
`;

const ProjectPage: FunctionComponent<Props> = ({
  title,
  titleNote,
  role,
  linkUrl,
  imageSrc,
  company,
  techStack,
  children,
}) => {
  const { themeMode, toggleThemeHandler } = useThemeContext();

  return (
    <ThemeProvider theme={{ mode: themeMode.mode }}>
      <GlobalStyle />
      <Wrapper>
        <Shell>
          <Head>
            <title>{`${title} — Kike Gomez`}</title>
            <link rel="icon" href="/favicon.ico" />
          </Head>
          <ThemeButton
            themeButtonRefProp={() => {}}
            toggleClickProp={() => toggleThemeHandler()}
          />
          <Link href="/" className="backLink">
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path
                d="M8.5 2.5L4 7l4.5 4.5M4 7h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </Link>
          <Container>
            <h1>
              {title}
              {titleNote ? <span>{titleNote}</span> : null}
            </h1>
            <div className="role">{role}</div>
            {imageSrc ? (
              <img
                className="projectImage"
                src={imageSrc}
                alt={`${title} preview`}
              />
            ) : null}
            {linkUrl ? (
              <a
                className={
                  imageSrc ? "viewSiteBtn viewSiteBtnCentered" : "viewSiteBtn"
                }
                href={linkUrl}
                target="_blank"
                rel="noreferrer"
              >
                View Site
              </a>
            ) : null}
            <div className="infoBlock">
              <div>
                <h3>Tech Stack:</h3>
                <div>
                  {techStack.map((tech) => (
                    <span key={tech} className="techStackTab">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {company ? (
                <div className="company">
                  <h3>Company:</h3>
                  {company}
                </div>
              ) : null}
              <div className="description">
                <h3>Description:</h3>
                {children}
              </div>
            </div>
          </Container>
        </Shell>
      </Wrapper>
    </ThemeProvider>
  );
};

export default ProjectPage;
