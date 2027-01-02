import SketchWord from "./SketchWord";
import { depthRef } from "./pageMotion";
import { objectImage } from "../data/artwork";
import { ArrowRight, MapPin, Search, Star } from "lucide-react";
import {
  cities,
  directoryCategories,
  evaluateQuantityFit,
  matchRequirement,
  MAX_QUERY_LENGTH,
  parseQuantityInput,
  tidyQuery,
  type Listing,
  type Requirement,
} from "../data/marketplace";
import { indiaDate, MAX_QUANTITY_LENGTH } from "../utils/storage";
import { BranchCity, VendorLogo } from "./ListingMedia";

export type RequirementFinderState = {
  draft: Requirement;
  submitted: Requirement | null;
  filterByMoq: boolean;
  branchIds: Record<string, string>;
};

export const initialRequirementState: RequirementFinderState = {
  draft: { product: "", city: "", category: "", quantity: "" },
  submitted: null,
  filterByMoq: false,
  branchIds: {},
};

type Props = {
  now: Date;
  state: RequirementFinderState;
  setState: (next: RequirementFinderState) => void;
  onEnquire: (listing: Listing, requirement: Requirement) => void;
  onOpenBusiness: (listing: Listing) => void;
  onViewAll: (requirement: Requirement) => void;
};

export default function RequirementFinder({ now, state, setState, onEnquire, onOpenBusiness, onViewAll }: Props) {
  const { draft, submitted, filterByMoq, branchIds } = state;
  const today = indiaDate(now);
  const pastDate = Boolean(draft.preferredDate && draft.preferredDate < today);
  const hasNumericQuantity = Boolean(parseQuantityInput(submitted?.quantity ?? draft.quantity));
  const matches = submitted ? matchRequirement(submitted, { filterByMoq }) : [];

  function update(patch: Partial<Requirement>) {
    setState({ ...state, draft: { ...draft, ...patch }, submitted: null, branchIds: {} });
  }
  function search() {
    const product = tidyQuery(draft.product);
    if (!product || pastDate) return;
    const clean = { ...draft, product, quantity: draft.quantity.trim() };
    setState({ ...state, draft: clean, submitted: clean });
  }

  return (
    <section className="directory-section requirement-section" id="requirements" aria-labelledby="requirement-heading">
      <div className="requirement-panel">
        <div className="requirement-intro">
          <span ref={depthRef} className="requirement-icon">
            <img src={objectImage("mail")} width={132} height={120} loading="lazy" alt=""/>
          </span>
          <h2 id="requirement-heading">
            Find the <SketchWord mark="right">right</SketchWord>
            <br className="requirement-break" /> business for your need
          </h2>
          <p>
            Source supplies or find a local service. Enter what you need, check MOQ compatibility, and open a business page or prepare an enquiry directly.
          </p>
          <p className="requirement-demo">Searching won’t contact vendors.</p>
        </div>

        <div className="requirement-workspace">
          <form
            className="requirement-form"
            onSubmit={(event) => {
              event.preventDefault();
              search();
            }}
          >
            <label className="requirement-product">
              <span className="requirement-label">
                Product or service <span aria-hidden="true">*</span>
              </span>
              <input
                value={draft.product}
                onChange={(e) => update({ product: e.target.value })}
                maxLength={MAX_QUERY_LENGTH}
                required
                pattern={String.raw`.*\S.*`}
                title="Enter a product or service"
                placeholder="e.g. laptops, cotton fabric, plumbing"
              />
            </label>
            <label>
              Preferred city
              <select value={draft.city} onChange={(e) => update({ city: e.target.value })}>
                <option value="">All India</option>
                {cities.map((c) => (
                  <option key={c.name}>{c.name}</option>
                ))}
              </select>
            </label>
            <label>
              Preferred category
              <select value={draft.category} onChange={(e) => update({ category: e.target.value })}>
                <option value="">All categories</option>
                {directoryCategories.map((c) => (
                  <option key={c.name}>{c.name}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="requirement-label">
                Quantity <span className="optional">(optional)</span>
              </span>
              <input
                value={draft.quantity}
                onChange={(e) => update({ quantity: e.target.value })}
                maxLength={MAX_QUANTITY_LENGTH}
                placeholder="e.g. 50 metres"
              />
            </label>
            <label>
              <span className="requirement-label">
                Preferred date <span className="optional">(optional)</span>
              </span>
              <input
                type="date"
                min={today}
                value={draft.preferredDate ?? ""}
                onChange={(e) => update({ preferredDate: e.target.value })}
              />
              {pastDate && <span role="alert">Choose today or a future date (India time).</span>}
            </label>
            {hasNumericQuantity && (
              <label className="requirement-moq-toggle">
                <input
                  type="checkbox"
                  checked={filterByMoq}
                  onChange={(e) => setState({ ...state, filterByMoq: e.target.checked })}
                />
                Only show businesses whose structured MOQ fits my quantity
              </label>
            )}
            <div className="requirement-actions">
              <button className="primary-button" type="submit" disabled={pastDate}>
                <Search size={17} /> Find matching businesses <ArrowRight size={17} />
              </button>
              {(draft.product || draft.city || draft.category || draft.quantity || draft.preferredDate) && (
                <button
                  className="text-button"
                  type="button"
                  onClick={() => setState(initialRequirementState)}
                >
                  Clear requirement
                </button>
              )}
            </div>
          </form>
        </div>

        {submitted && (
          <div className="requirement-results">
            <div className="requirement-result-heading">
              <div>
                <h3 aria-live="polite">
                  {matches.length
                    ? `${matches.length} matching ${matches.length === 1 ? "business" : "businesses"}`
                    : "No matching businesses"}
                </h3>
                <p>
                  {matches.length
                    ? `For “${submitted.product}” · ${submitted.city || "All India"} · Top rated first${filterByMoq && hasNumericQuantity ? " · MOQ compatible" : ""}`
                    : "Try a shorter product keyword, uncheck the MOQ filter, or choose another city or category."}
                </p>
              </div>
              {matches.length > 3 && (
                <button className="secondary-button" onClick={() => onViewAll(submitted)}>
                  View all matches <ArrowRight size={15} />
                </button>
              )}
            </div>

            {matches.length > 0 && (
              <div className="requirement-matches">
                {matches.slice(0, 3).map(({ name, branches }) => {
                  const listing = branches.find(branch => branch.id === branchIds[name]) ?? branches[0];
                  const fit = evaluateQuantityFit(listing, submitted.quantity);
                  return (
                    <div className="requirement-match" key={name}>
                      <div className="requirement-match-top">
                        <VendorLogo listing={listing} size="sm" />
                        <div>
                          <h4>
                            <button type="button" className="match-title-link" onClick={() => onOpenBusiness(listing)}>
                              {name}
                            </button>
                          </h4>
                          <p>
                            <MapPin size={13} />
                            {listing.locality},
                            <BranchCity
                              listing={listing}
                              branches={branches}
                              onBranch={id => setState({ ...state, branchIds: { ...branchIds, [name]: id } })}
                            />
                          </p>
                        </div>
                      </div>
                      <div className="requirement-match-info">
                        <span>{listing.type}</span>
                        <span>
                          <Star size={13} fill="currentColor" />
                          {listing.rating.toFixed(1)} sample
                        </span>
                        <span className={`moq-fit-chip is-${fit.status}`}>{fit.label}</span>
                      </div>
                      <p className="requirement-match-offer">{listing.offer}</p>
                      <div className="requirement-match-bottom">
                        <strong>{listing.price}</strong>
                        <button className="secondary-button" onClick={() => onEnquire(listing, submitted)}>
                          Prepare enquiry <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
