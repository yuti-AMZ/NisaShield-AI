import type { AppProps } from "next/app";
import Head from "next/head";
import { PreferencesProvider } from "@/lib/preferences";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="theme-color" content="#f3f4f1" />
        <meta
          name="description"
          content="A private, human-led way to watch for possible misuse of your face online."
        />
      </Head>
      <PreferencesProvider>
        <Component {...pageProps} />
      </PreferencesProvider>
    </>
  );
}
