import { Bookmark, Check, ChevronDown, Filter, MapPin, Search, Star, X, MessageSquare, Store, SlidersHorizontal, Scale, Clock } from "lucide-react";
import { useEffect, useState, useMemo, useRef } from "react";
import { businessTypes, cities, directoryCategories, filterListings, listings, MAX_QUERY_LENGTH, MAX_COMPARE, tidyQuery, toggleComparison, isOpenNow, formatBusinessHours, type DirectoryCategory, type Filters, type Listing } from "../data/marketplace";
import CategoryIcon from "./CategoryIcon";
import CompareDialog from "./CompareDialog";
import { MAX_REQUIREMENT_LENGTH, MAX_QUANTITY_LENGTH, saveDemoEnquiry, validateEnquiry } from "../utils/storage";

export function CategoryGrid({category,city,onCategory}:{category:string; city:string;onCategory:(name:DirectoryCategory)=>void}) {
  return <section className="directory-section" id="categories">
    <div className="section-heading"><div><h2>Browse by category</h2><p>Explore everyday services and business supplies.</p></div><span className="muted">{city || "All India"}</span></div>
    <div className="category-grid">{directoryCategories.map(cat=><button className={`category-tile ${category===cat.name?"active":""}`} key={cat.name} onClick={()=>onCategory(cat.name)} aria-pressed={category===cat.name}>
      <CategoryIcon category={cat.name}/><strong>{cat.name}</strong><span>{listings.filter(l=>l.category===cat.name&&(!city||city===l.city)).length} listings</span>
    </button>)}</div>
  </section>;
}
function SelectField({label, value, onChange, options, empty}:{label:string;value:string;onChange:(v:string)=>void;options:readonly string[];empty:string}) {
  return <label className="filter-field"><span>{label}</span><span className="select-wrap"><select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}><option value="">{empty}</option>{options.map(o=><option key={o}>{o}</option>)}</select><ChevronDown size={16}/></span></label>;
}
function OpeningHours({listing,now=new Date(),detail=false}:{listing:Listing;now?:Date;detail?:boolean}) {
  const open = isOpenNow(listing,now);
  return <div className={`opening-hours ${detail?"hours-detail":""}`}><span className={`opening-status ${open?"is-open":"is-closed"}`}><Clock size={14}/>{open?"Open now":"Closed now"}</span><span>{detail?formatBusinessHours(listing.hours):"Sample hours · IST"}</span></div>;
}
function ListingCard({listing,saved,onSave,onOpen,compared,compareFull,onCompare,now}:{listing:Listing;now:Date;saved:boolean;onSave:()=>void;onOpen:(enquiry:boolean)=>void;compared:boolean;compareFull:boolean;onCompare:()=>void}) {
  return <article className="listing-card" data-id={listing.id} data-category={listing.category} data-city={listing.city}>
    <div className="listing-header"><CategoryIcon category={listing.category}/><div className="listing-type"><span>{listing.category}</span><span>{listing.type}</span></div><button className={`save-button ${saved?"is-saved":""}`} onClick={onSave} aria-label={`${saved?"Remove saved":"Save"} ${listing.name}`} aria-pressed={saved}><Bookmark size={20} fill={saved?"currentColor":"none"}/></button></div>
    <button className="listing-name" onClick={()=>onOpen(false)}>{listing.name.split(" · ")[0]}</button>
    <div className="listing-location"><MapPin size={15}/>{listing.locality}, {listing.city}</div>
    <div className="listing-rating"><span><Star size={14} fill="currentColor"/> {listing.rating.toFixed(1)}</span><span className="muted">{listing.reviews} sample reviews</span></div>
    <OpeningHours listing={listing} now={now}/>
    <p className="listing-offer">{listing.offer}</p>
    <div className="product-tags">{listing.products.slice(0,3).map(p=><span key={p}>{p}</span>)}</div>
    <div className="listing-price"><div><span>Indicative price</span><strong>{listing.price}</strong></div>{listing.moq&&<span className="moq">MOQ {listing.moq}</span>}</div>
    <div className="listing-actions"><button className="secondary-button" onClick={()=>onOpen(false)}>View details</button><button className="primary-button" onClick={()=>onOpen(true)}><MessageSquare size={16}/> Enquire</button></div>
    <label className="compare-check"><input type="checkbox" checked={compared} disabled={compareFull&&!compared} onChange={onCompare} aria-label={`Compare ${listing.name}`}/> Compare</label>
  </article>;
}
export function Directory({filters,setFilters,savedIds,onSave,onOpen,onReset}:{filters:Filters;setFilters:(f:Filters)=>void;savedIds:string[];onSave:(id:string)=>void;onOpen:(listing:Listing,enquiry:boolean)=>void;onReset:()=>void}) {
  const [visibleCount,setVisibleCount]=useState(9);
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{const interval=window.setInterval(()=>setNow(new Date()),15000);return ()=>window.clearInterval(interval);},[]);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [localQuery,setLocalQuery]=useState(filters.query);
  const [compareIds,setCompareIds]=useState<string[]>([]);
  const [compareOpen,setCompareOpen]=useState(false);
  const comparedBusinesses=compareIds.flatMap(id=>listings.filter(l=>l.id===id));
  useEffect(()=>{setLocalQuery(filters.query)},[filters.query]);
  useEffect(()=>{setVisibleCount(9)},[filters]);
  const results=useMemo(()=>filterListings(filters,savedIds,now),[filters,savedIds,now]);
  const update=(patch:Partial<Filters>)=>setFilters({...filters,...patch});
  const areas=cities.find(c=>c.name===filters.city)?.areas ?? [];
  const activeCount=[filters.query,filters.city,filters.locality,filters.category,filters.type,filters.minRating,filters.openNow,filters.savedOnly,filters.sort!=="recommended"].filter(Boolean).length;
  const active=activeCount>0;
  function resetAll(){setLocalQuery("");onReset();}
  const sortLabel={recommended:"Recommended",rating:"Top rated",reviews:"Most reviewed",name:"Name A–Z"}[filters.sort];
  return <section className="directory-section results-section" id="listings">
    <div className="section-heading"><div><h2>{filters.savedOnly?"Saved businesses":filters.category||"Explore businesses"}</h2><p>{filters.savedOnly?"Your shortlist is stored on this device.":`Discover suppliers, shops and service providers ${filters.city?`in ${filters.city}`:"across India"}.`}</p></div><button className="secondary-button mobile-filter-toggle" aria-label="Filters" aria-controls="directory-filters" aria-expanded={filtersOpen} onClick={()=>setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={18}/> Filters{activeCount>0&&<span className="filter-count">{activeCount}</span>}</button></div>
    <div className="directory-layout">
      <aside id="directory-filters" className={`filter-panel ${filtersOpen?"filters-open":""}`}>
        <div className="filter-top"><h3><Filter size={17}/> Filters</h3><button className="text-button" onClick={resetAll}>Reset</button></div>
        <form className="inline-search" onSubmit={e=>{e.preventDefault();const cleaned=tidyQuery(localQuery);setLocalQuery(cleaned);update({query:cleaned});}}><input type="search" maxLength={MAX_QUERY_LENGTH} aria-label="Filter keywords" placeholder="Search listings" value={localQuery} onChange={e=>setLocalQuery(e.target.value)}/>{localQuery&&<button type="button" aria-label="Clear keyword filter" onClick={()=>{setLocalQuery("");update({query:""});}}><X size={16}/></button>}<button aria-label="Apply keyword filter" type="submit"><Search size={18}/></button></form>
        <SelectField label="City" value={filters.city} onChange={city=>update({city,locality:""})} options={cities.map(c=>c.name)} empty="All India"/>
        {filters.city&&<SelectField label="Locality" value={filters.locality} onChange={locality=>update({locality})} options={areas} empty="All localities"/>}
        <SelectField label="Category" value={filters.category} onChange={category=>update({category})} options={directoryCategories.map(c=>c.name)} empty="All categories"/>
        <SelectField label="Business type" value={filters.type} onChange={type=>update({type})} options={businessTypes} empty="All business types"/>
        <label className="check-field"><input type="checkbox" checked={filters.minRating} onChange={e=>update({minRating:e.target.checked})}/> Sample rating 4.0+</label>
        <label className="check-field"><input type="checkbox" checked={filters.openNow} onChange={e=>update({openNow:e.target.checked})}/> Open now (sample hours)</label>
        <label className="check-field"><input type="checkbox" checked={filters.savedOnly} onChange={e=>update({savedOnly:e.target.checked})}/> Saved businesses only</label>
        <div className="filter-demo"><span className="demo-dot"/> Demo data only. Prices and ratings are illustrative.</div>
      </aside>
      <div className="results-main">
        <div className="results-toolbar"><span role="status" className="result-count"><strong>{results.length}</strong> {results.length===1?"result":"results"}{filters.query&&<> for “{filters.query}”</>}</span><label className="sort-field"><span>Sort by</span><select aria-label="Sort listings" value={filters.sort} onChange={e=>update({sort:e.target.value as Filters["sort"]})}><option value="recommended">Recommended</option><option value="rating">Top rated</option><option value="reviews">Most reviewed</option><option value="name">Name A–Z</option></select><ChevronDown size={15}/></label></div>
        <div className="discovery-quick-filters"><button type="button" aria-pressed={filters.openNow} onClick={()=>update({openNow:!filters.openNow})}><Clock size={16}/> Open now <span>· sample</span></button><button type="button" aria-pressed={filters.minRating} onClick={()=>update({minRating:!filters.minRating})}><Star size={16}/> 4.0+ rated</button></div>
        {active&&<div className="active-filters">
          {filters.query&&<button aria-label="Remove keyword filter" onClick={()=>{setLocalQuery("");update({query:""});}}>{filters.query}<X size={13}/></button>}
          {filters.city&&<button aria-label="Remove city filter" onClick={()=>update({city:"",locality:""})}>{filters.city}<X size={13}/></button>}
          {filters.locality&&<button aria-label="Remove locality filter" onClick={()=>update({locality:""})}>{filters.locality}<X size={13}/></button>}
          {filters.category&&<button aria-label="Remove category filter" onClick={()=>update({category:""})}>{filters.category}<X size={13}/></button>}
          {filters.type&&<button aria-label="Remove business type filter" onClick={()=>update({type:""})}>{filters.type}<X size={13}/></button>}
          {filters.minRating&&<button aria-label="Remove rating filter" onClick={()=>update({minRating:false})}>4.0+ rating<X size={13}/></button>}
          {filters.openNow&&<button aria-label="Remove open now filter" onClick={()=>update({openNow:false})}>Open now<X size={13}/></button>}
          {filters.savedOnly&&<button aria-label="Remove saved filter" onClick={()=>update({savedOnly:false})}>Saved<X size={13}/></button>}
          {filters.sort!=="recommended"&&<button aria-label="Remove sort" onClick={()=>update({sort:"recommended"})}>{sortLabel}<X size={13}/></button>}
          <button onClick={resetAll} className="clear-filters">Clear all</button>
        </div>}
        {compareIds.length>0&&<div className="comparison-bar">
          <div><strong><Scale size={18}/> {compareIds.length} of {MAX_COMPARE} selected</strong><p>{compareIds.length===MAX_COMPARE?"Maximum reached. Remove a selection to choose another.":compareIds.length===1?"Select one more business to compare.":"Compare listings across categories and cities."}</p></div>
          <div className="comparison-bar-actions"><button className="text-button" onClick={()=>setCompareIds([])}>Clear comparison</button><button className="primary-button" disabled={compareIds.length<2} onClick={()=>setCompareOpen(true)}>Compare businesses</button></div>
        </div>}
        {results.length ? <><div className="listing-grid">{results.slice(0,visibleCount).map(l=><ListingCard key={l.id} listing={l} now={now} saved={savedIds.includes(l.id)} compared={compareIds.includes(l.id)} compareFull={compareIds.length>=MAX_COMPARE} onCompare={()=>setCompareIds(ids=>toggleComparison(ids,l.id))} onSave={()=>onSave(l.id)} onOpen={enquiry=>onOpen(l,enquiry)}/>)}</div><div className="load-more"><span>Showing {Math.min(visibleCount,results.length)} of {results.length}</span>{visibleCount<results.length&&<button className="secondary-button" onClick={()=>setVisibleCount(n=>n+9)}>Load more listings</button>}</div></> : <div className="empty-results"><Search size={32}/><h3>{filters.savedOnly?"No saved matches":"No matching listings"}</h3><p>{filters.savedOnly?"Save a business using the bookmark button, or remove your other filters.":"Try another keyword, choose a different city or clear your filters."}</p><button className="primary-button" onClick={resetAll}>Browse all businesses</button></div>}
      </div>
    </div>
    {compareOpen&&<CompareDialog businesses={comparedBusinesses} onClose={()=>setCompareOpen(false)}/>}
  </section>;
}
export function ListingDialog({listing,initialEnquiry,initialMessage="",initialQuantity="",onClose,saved,onSave}:{listing:Listing;initialEnquiry:boolean;initialMessage?:string;initialQuantity?:string;onClose:()=>void;saved:boolean;onSave:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [enquiry,setEnquiry]=useState(initialEnquiry);
  const [message,setMessage]=useState(initialMessage);
  const [quantity,setQuantity]=useState(initialQuantity);
  const [confirmation,setConfirmation]=useState("");
  const [storageError,setStorageError]=useState<"invalid"|"corrupt"|"unavailable"|null>(null);
  const [submissionId]=useState(()=>`DEMO-${globalThis.crypto?.randomUUID?.().toUpperCase() ?? Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,10).toUpperCase()}`);
  const submitted=useRef(false);
  useEffect(()=>{const d=ref.current;if(d&&!d.open)d.showModal();},[]);
  function saveEnquiry(){
    if (submitted.current) return;
    submitted.current=true;
    setStorageError(null);
    try {
      const result=saveDemoEnquiry(window.localStorage,listing.id,message,quantity,submissionId,new Date().toISOString());
      if(result.ok) setConfirmation(result.record.id);
      else {setStorageError(result.error);submitted.current=false;}
    } catch {setStorageError("unavailable");submitted.current=false;}
  }
  return <dialog ref={ref} className="listing-dialog" aria-label={enquiry?"Demo enquiry":"Business details"} onClose={onClose}>
    <div className="dialog-top"><span className="demo-label"><span className="demo-dot"/> Fictional listing</span><button aria-label="Close details" className="save-button" onClick={()=>ref.current?.close()}><X/></button></div>
    <div className="dialog-business"><CategoryIcon category={listing.category}/><div><h2>{listing.name.split(" · ")[0]}</h2><p><MapPin size={15}/> {listing.locality}, {listing.city}, {listing.state}</p></div></div>
    <div className="dialog-metadata"><span><Store size={16}/>{listing.type}</span><span><Star size={16}/>{listing.rating.toFixed(1)} · {listing.reviews} sample reviews</span></div>
    <OpeningHours listing={listing} detail/><p className="hours-disclaimer">Illustrative schedule, not real business availability.</p>
    <p>{listing.description}</p>
    <h3>Products & services</h3><div className="product-tags">{listing.products.map(p=><span key={p}>{p}</span>)}</div>
    <div className="dialog-price"><div><span>Illustrative price</span><strong>{listing.price}</strong></div>{listing.moq&&<div><span>Minimum order</span><strong>{listing.moq}</strong></div>}</div>
    {confirmation ? <div className="enquiry-success" role="status"><Check size={22}/><div><strong>Demo enquiry saved</strong><p>Reference {confirmation}. Stored on this device only; no message has been sent to a business.</p></div></div> : enquiry ? <form className="enquiry-form" onSubmit={e=>{e.preventDefault();if(validateEnquiry(message,quantity))saveEnquiry();}}>
      <h3>Send a demo enquiry</h3><p>Try the enquiry flow. Do not enter personal details — no real supplier is contacted.</p>
      <label>Requirement<textarea required value={message} maxLength={MAX_REQUIREMENT_LENGTH} onChange={e=>setMessage(e.target.value)} placeholder="Describe the product or service you need" rows={3}/><span className="input-count">{message.length}/{MAX_REQUIREMENT_LENGTH}</span></label>
      <label>Quantity / preferred date (optional)<input value={quantity} maxLength={MAX_QUANTITY_LENGTH} onChange={e=>setQuantity(e.target.value)} placeholder="e.g. 10 units"/></label>
      {storageError&&<p role="alert">{storageError==="corrupt"?"Existing demo enquiries are invalid. Your stored data was not overwritten. Clear this website’s enquiry storage before retrying.":storageError==="invalid"?"Please enter a valid requirement within the character limits.":"Your browser could not save this demo enquiry. Please allow local storage and try again."}</p>}
      <button className="primary-button" disabled={!validateEnquiry(message,quantity)} type="submit">Save demo enquiry</button>
    </form> : <div className="dialog-actions"><button className="secondary-button" onClick={onSave}><Bookmark size={17} fill={saved?"currentColor":"none"}/>{saved?"Saved":"Save business"}</button><button className="primary-button" onClick={()=>setEnquiry(true)}><MessageSquare size={17}/> Enquire</button></div>}
  </dialog>;
}
