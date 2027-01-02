import Head from "next/head";

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zone-marketplace-production.up.railway.app").origin;
const image = origin + "/zone-share.jpg";
const imageAlt = "IDZONE Marketplace — Find your local favourites.";

export default function PageHead({ title, description, path, hero = false }: {
  title: string;
  description: string;
  path: string;
  hero?: boolean;
}) {
  const canonical = origin + path;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ZONE Marketplace" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1734" />
      <meta property="og:image:height" content="907" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {hero && <link rel="preload" as="image" media="(max-width: 640px)" href="/v3/hero-phone.webp" />}
      {hero && <link rel="preload" as="image" media="(min-width: 641px)" href="/v3/hero.webp" />}
    </Head>
  );
}
