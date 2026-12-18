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
  role: string;
  linkUrl?: string;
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
  width: 1240px;
  max-width: 100%;
  min-height: 100vh;
  padding: 120px 0 80px;
  color: ${(props) =>
    props.theme.mode === "light" ? brandingColors.dark : brandingColors.light};
  @media (max-width: ${breakingPoints.mobile}) {
    width: 100vw;
    padding: 96px 24px 48px;
  }

  .backLink {
    display: inline-block;
    margin-bottom: 2rem;
    font-family: ${brandingFonts.textRegular}, "Graphik", sans-serif;
    font-size: 1rem;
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
  }

  .role {
    margin-top: 1rem;
    font-family: "Graphik", sans-serif;
    font-size: 1rem;
  }

  .viewSiteBtn {
    display: inline-block;
    margin-top: 0.75rem;
    font-family: "Graphik", sans-serif;
    font-weight: bold;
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
  role,
  linkUrl,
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
            Back
          </Link>
          <Container>
            <h1>{title}</h1>
            <div className="role">{role}</div>
            {linkUrl ? (
              <a
                className="viewSiteBtn"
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
