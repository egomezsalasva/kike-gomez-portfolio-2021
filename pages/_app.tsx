import { useEffect } from "react";
import type { AppProps } from "next/app";
import "../styles/globals.css";
import { ThemeContextProvider } from "../contexts/themeContext";

export let hasCompletedInitialLoad = false;

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      hasCompletedInitialLoad = true;
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <ThemeContextProvider>
        <Component {...pageProps} />
      </ThemeContextProvider>
    </>
  );
}

export default MyApp;
