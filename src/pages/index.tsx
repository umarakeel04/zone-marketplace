import Head from "next/head";
import dynamic from "next/dynamic";
// The directory reads device-only bookmarks, enquiry history and URL state on mount.
const Marketplace = dynamic(() => import("../App"), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>ZONE Marketplace | IDZONE</title>
        <meta
          name="description"
          content="Discover products, services and suppliers by category and location on the ZONE Marketplace demo."
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preload" as="image" href="/v3/hero.webp" />
      </Head>
      <Marketplace />
    </>
  );
}
