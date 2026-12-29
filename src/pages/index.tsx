import Head from "next/head";
import dynamic from "next/dynamic";
import sound from "../assets/window/sound-1280.webp";
import small from "../assets/window/sound-640.webp";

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
        <link rel="preload" as="image" media="(width <= 600px)" href={small.src} />
        <link rel="preload" as="image" media="(width > 600px)" href={sound.src} />
      </Head>
      <Marketplace />
    </>
  );
}
