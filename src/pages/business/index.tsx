import PageHead from "../../components/PageHead";
import { ArrowLeft } from "lucide-react";
import { groupBranches, listings } from "../../data/marketplace";
import { businessPath } from "../../utils/navigation";

const businesses = groupBranches(listings).sort((a, b) => a.name.localeCompare(b.name));

export default function Locations() {
  return (
    <main className="market locations">
      <PageHead path="/business/" title="All business locations | ZONE Marketplace"
        description="Browse ZONE Marketplace’s fictional businesses by name and city." />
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
