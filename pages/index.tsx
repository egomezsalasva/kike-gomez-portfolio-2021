import Head from "next/head";
import { useRef, useEffect } from "react";
import styled from "styled-components";
import { gsap } from "gsap";
import Preloader from "../components/preloader/Preloader";
import ThemeButton from "../components/ThemeButton";
import TopFold from "../components/TopFold";
import Intro from "../components/Intro";
import Work from "../components/work/Work";
import Contact from "../components/contact/Contact";
import { createGlobalStyle, ThemeProvider } from "styled-components";
import { breakingPoints } from "../styles/customStyles";
import { brandingColors } from "../styles/customStyles";
import { useThemeContext } from "../contexts/themeContext";
import { hasCompletedInitialLoad } from "./_app";

const GlobalStyle = createGlobalStyle`
    body {
      background: ${(props) => (props.theme.mode === "light" ? brandingColors.light : brandingColors.dark)};
    }
  `;

const Container = styled.div`
  width: 1240px;
  margin: 0 auto;
  min-width: 1240px;
  min-height: 100vh;
  @media (max-width: ${breakingPoints.mobile}) {
    width: 100vw;
    min-width: auto;
  }
`;

export default function Home() {
  let introTopBlockRef: HTMLDivElement | null = null;
  let introTopLoadingBarRef: HTMLDivElement | null = null;
  let introBottomBlockRef: HTMLDivElement | null = null;
  let introBottomLoadingBarRef: HTMLDivElement | null = null;

  let themeButtonRef: HTMLDivElement | null = null;
  let nameRef: HTMLDivElement | null = null;
  let surnameRef: HTMLDivElement | null = null;
  let descriptionRef: HTMLDivElement | null = null;

  let nameMobileRef: HTMLDivElement | null = null;
  let surnameMobileRef: HTMLDivElement | null = null;
  let descriptionMobileRef: HTMLDivElement | null = null;

  const showPreloaderRef = useRef(!hasCompletedInitialLoad);
  const showPreloader = showPreloaderRef.current;

  useEffect(() => {
    if (!showPreloader) {
      return;
    }

    const introTl = gsap.timeline();
    const initialLoadSecs = 3;

    introTl
      //Preloader
      .to("body", { duration: 0, overflow: "hidden" }, "start")
      .to(
        introTopLoadingBarRef,
        { duration: initialLoadSecs, width: "100vw", ease: "power2.inOut" },
        "start",
      )
      .to(
        introBottomLoadingBarRef,
        { duration: initialLoadSecs, width: "100vw", ease: "power2.inOut" },
        "start",
      )
      .to(
        introTopBlockRef,
        { duration: 2, yPercent: -100, ease: "power2.inOut" },
        "stage02",
      )
      .to(
        introBottomBlockRef,
        { duration: 2, yPercent: 100, ease: "power2.inOut" },
        "stage02",
      )
      .to(introTopBlockRef, { duration: 0, display: "none" }, "stage03")
      .to(introBottomBlockRef, { duration: 0, display: "none" }, "stage03")

      //Top Fold Desk
      .from(
        nameRef,
        {
          duration: 2,
          y: "-16rem",
          alpha: 0,
          rotate: 5.625,
          ease: "power2.inOut",
        },
        "stage04-=2",
      )
      .from(
        surnameRef,
        {
          duration: 2,
          y: "28rem",
          alpha: 0,
          rotate: 5.625,
          ease: "power2.inOut",
        },
        "stage04-=2",
      )
      .from(
        descriptionRef,
        { duration: 2, alpha: 0, ease: "power2.inOut" },
        "stage04-=0.5",
      )
      //Top Fold Mobile
      .from(
        nameMobileRef,
        {
          duration: 2,
          y: "-16rem",
          alpha: 0,
          rotate: 5.625,
          ease: "power2.inOut",
        },
        "stage04-=2",
      )
      .from(
        surnameMobileRef,
        {
          duration: 2,
          y: "28rem",
          alpha: 0,
          rotate: 5.625,
          ease: "power2.inOut",
        },
        "stage04-=2",
      )
      .from(
        descriptionMobileRef,
        { duration: 2, alpha: 0, ease: "power2.inOut" },
        "stage04-=0.5",
      )
      .from(
        themeButtonRef,
        { duration: 2, scale: 0, ease: "power2.inOut" },
        "stage04",
      )
      .to("body", { duration: 0, overflow: "visible" }, "stage05-=1.5")

      .play();
  }, [showPreloader]);

  const { themeMode, toggleThemeHandler } = useThemeContext();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  return (
    <>
      <ThemeProvider theme={{ mode: themeMode.mode }}>
        <Head>
          <title>Kike Gomez</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <GlobalStyle />

        {showPreloader ? (
          <Preloader
            introTopBlockRefProp={(el) => {
              introTopBlockRef = el;
            }}
            introTopLoadingBarRefProp={(el) => {
              introTopLoadingBarRef = el;
            }}
            introBottomBlockRefProp={(el) => {
              introBottomBlockRef = el;
            }}
            introBottomLoadingBarRefProp={(el) => {
              introBottomLoadingBarRef = el;
            }}
          />
        ) : null}

        <Container>
          <ThemeButton
            themeButtonRefProp={(el) => {
              themeButtonRef = el;
            }}
            toggleClickProp={() => toggleThemeHandler()}
          />

          <TopFold
            nameRefProp={(el) => {
              nameRef = el;
            }}
            descriptionRefProp={(el) => {
              descriptionRef = el;
            }}
            surnameRefProp={(el) => {
              surnameRef = el;
            }}
            nameMobileRefProp={(el) => {
              nameMobileRef = el;
            }}
            descriptionMobileRefProp={(el) => {
              descriptionMobileRef = el;
            }}
            surnameMobileRefProp={(el) => {
              surnameMobileRef = el;
            }}
          />

          <Intro />

          <Work />

          <Contact />
        </Container>
      </ThemeProvider>
    </>
  );
}
