import Head from "next/head";
import { ArrowLeft } from "lucide-react";
import { groupBranches, listings } from "../../data/marketplace";
import { businessPath } from "../../utils/navigation";

const businesses = groupBranches(listings).sort((a, b) => a.name.localeCompare(b.name));

export default function Locations() {
  return (
    <main className="market locations">
      <Head>
        <title>All business locations | ZONE Marketplace</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="description" content="Browse ZONE Marketplace’s fictional businesses by name and city." />
      </Head>
      <a href="/#listings"><ArrowLeft size={18} aria-hidden="true" /> Back to marketplace</a>
      <h1>All business locations</h1>
      <p>Choose a city to view a branch. All businesses and listings are fictional.</p>
      {businesses.map(({ name, branches }) => (
        <section key={name}>
          <h2>{name}</h2>
          <div>
            {branches.map(branch => (
              <a key={branch.id} href={businessPath(branch)} aria-label={branch.name}>{branch.city}</a>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
