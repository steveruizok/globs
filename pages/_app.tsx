import { useEffect } from "react"
import router from "next/router"
import { AppProps } from "next/app"
import * as gtag from "lib/gtag"
import { globalStyles } from "styles/globalStyles"
import "styles/styles.css"
import { init } from "../utils/sentry"
import Head from "next/head"

const TITLE = "Globs Designer"
const DESCRIPTION =
  "Design with globs, a stretchy new design primitive. Tired of the pen tool? Need smarter curves? Want to design from code? Get started with globs."
const baseUrl =
  process.env.NEXT_PUBLIC_BASE_API_URL || "https://www.globs.design"

init()

function MyApp({ Component, pageProps }: AppProps) {
  globalStyles()
  const uuid = pageProps.uuid
  const image = new URL(
    uuid ? `/api/p/${uuid}/social-image` : "/globs-social.png",
    baseUrl
  ).href

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return

    function handleRouteChange(url: URL) {
      gtag.pageview(url)
    }

    router.events.on("routeChangeComplete", handleRouteChange)
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange)
    }
  }, [router.events])

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta
          property="og:url"
          content={new URL(uuid ? `/p/${uuid}` : "/", baseUrl).href}
        />
        <meta property="og:image" content={image} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@steveruizok" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
