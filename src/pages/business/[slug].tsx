import type { GetStaticPaths, GetStaticProps } from "next";
import App from "../../App";
import { listings } from "../../data/marketplace";
import { businessSlug } from "../../utils/navigation";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: listings.map(l => ({ params: { slug: businessSlug(l) } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => {
  const listing = listings.find(l => businessSlug(l) === params?.slug);
  if (!listing) return { notFound: true };
  return { props: { initialBusiness: listing.id, generatedAt: Date.now() } };
};

export default App;
