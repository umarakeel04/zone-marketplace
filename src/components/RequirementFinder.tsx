import { useState } from "react";
import { ArrowRight, ClipboardList, MapPin, Search, Star } from "lucide-react";
import { cities, directoryCategories, matchRequirement, MAX_QUERY_LENGTH, tidyQuery, type Listing, type Requirement } from "../data/marketplace";
import { MAX_QUANTITY_LENGTH } from "../utils/storage";
import CategoryIcon from "./CategoryIcon";

type Props = {
  onEnquire: (listing: Listing, requirement: Requirement) => void;
  onViewAll: (requirement: Requirement) => void;
};
const empty: Requirement = { product: "", city: "", category: "", quantity: "" };
export default function RequirementFinder({ onEnquire, onViewAll }: Props) {
  const [draft, setDraft] = useState(empty);
  const [submitted, setSubmitted] = useState<Requirement | null>(null);
  const matches = submitted ? matchRequirement(submitted) : [];
  function update(patch: Partial<Requirement>) {
    setDraft(current => ({ ...current, ...patch }));
    setSubmitted(null);
  }
  function search() {
    const product = tidyQuery(draft.product);
    if (!product) return;
    const clean = { ...draft, product, quantity: draft.quantity.trim() };
    setDraft(clean);
    setSubmitted(clean);
  }
  return <section className="directory-section requirement-section" id="requirements" aria-labelledby="requirement-heading">
    <div className="requirement-panel">
      <div className="requirement-intro">
        <span className="requirement-icon"><ClipboardList size={27}/></span>
        <h2 id="requirement-heading">Find the right<br className="requirement-break"/> business for your need</h2>
        <p>Source supplies or find a local service. Enter what you need, discover matching businesses, and prepare an enquiry directly.</p>
        <p className="requirement-demo">Demo matching only. No requirement is broadcast to vendors.</p>
      </div>
      <div className="requirement-workspace">
        <form className="requirement-form" onSubmit={event => { event.preventDefault(); search(); }}>
          <label className="requirement-product"><span className="requirement-label">Product or service <span aria-hidden="true">*</span></span>
            <input value={draft.product} onChange={e=>update({product:e.target.value})} maxLength={MAX_QUERY_LENGTH} required placeholder="e.g. laptops, cotton fabric, plumbing" />
          </label>
          <label>Preferred city
            <select value={draft.city} onChange={e=>update({city:e.target.value})}><option value="">All India</option>{cities.map(c=><option key={c.name}>{c.name}</option>)}</select>
          </label>
          <label>Preferred category
            <select value={draft.category} onChange={e=>update({category:e.target.value})}><option value="">All categories</option>{directoryCategories.map(c=><option key={c.name}>{c.name}</option>)}</select>
          </label>
          <label className="requirement-quantity"><span className="requirement-label">Quantity / preferred date <span className="optional">(optional)</span></span>
            <input value={draft.quantity} onChange={e=>update({quantity:e.target.value})} maxLength={MAX_QUANTITY_LENGTH} placeholder="e.g. 10 units or next Monday"/>
          </label>
          <div className="requirement-actions">
            <button className="primary-button" type="submit" disabled={!draft.product.trim()}><Search size={17}/> Find matching businesses <ArrowRight size={17}/></button>
            {(draft.product || draft.city || draft.category || draft.quantity)&&<button className="text-button" type="button" onClick={()=>{setDraft(empty);setSubmitted(null);}}>Clear requirement</button>}
          </div>
        </form>
      </div>
      {submitted&&<div className="requirement-results">
        <div className="requirement-result-heading">
          <div><h3 aria-live="polite">{matches.length ? `${matches.length} matching ${matches.length===1?"business":"businesses"}` : "No matching businesses"}</h3><p>{matches.length ? `For “${submitted.product}” · ${submitted.city || "All India"} · Top rated first`:"Try a shorter product keyword or choose another city or category."}</p></div>
          {matches.length>3&&<button className="secondary-button" onClick={()=>onViewAll(submitted)}>View all matches <ArrowRight size={15}/></button>}
        </div>
        {matches.length>0&&<div className="requirement-matches">{matches.slice(0,3).map(listing=><div className="requirement-match" key={listing.id}>
          <div className="requirement-match-top"><CategoryIcon category={listing.category}/><div><h4>{listing.name.split(" · ")[0]}</h4><p><MapPin size={13}/>{listing.locality}, {listing.city}</p></div></div>
          <div className="requirement-match-info"><span>{listing.type}</span><span><Star size={13} fill="currentColor"/>{listing.rating.toFixed(1)} sample</span></div>
          <p className="requirement-match-offer">{listing.offer}</p>
          <div className="requirement-match-bottom"><strong>{listing.price}</strong><button className="secondary-button" onClick={()=>onEnquire(listing,submitted)}>Prepare enquiry <ArrowRight size={14}/></button></div>
        </div>)}</div>}
      </div>}
    </div>
  </section>;
}
