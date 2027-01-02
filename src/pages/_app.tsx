import type { AppProps } from "next/app";
import "../styles/design.css";
import "../styles/sections.css";
import "../styles/marketplace.css";
import "../styles/opening.css";
import "../styles/window.css";
import "../styles/market.css";
import "../styles/motion.css";
import "../styles/listings.css";
import "../styles/combined.css";
import "../styles/refresh.css";
import "../styles/directory-flow.css";
import "../styles/sketches.css";
import "../styles/local-picks.css";

export default function MarketplaceApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
