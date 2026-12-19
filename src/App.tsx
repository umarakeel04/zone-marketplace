import { useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import StorySection from "./components/StorySection";
import ZoneCoins from "./components/ZoneCoins";
import RequirementFinder from "./components/RequirementFinder";
import { stories } from "./data/stories";
import { CategoryGrid, Directory, ListingDialog } from "./components/Directory";
import { initialFilters, listings, tidyQuery, type DirectoryCategory, type Filters, type Listing, type Requirement } from "./data/marketplace";

import { readSavedIds, writeSavedIds } from "./utils/storage";

function readSaved() {
  try { return readSavedIds(window.localStorage, listings.map(l => l.id)); }
  catch { return { ids: [], available: false }; }
}
export default function App() {
  const [filters,setFilters]=useState<Filters>(initialFilters);
  const [query,setQuery]=useState("");
  const [city,setCity]=useState("");
  const [saved,setSaved]=useState(readSaved);
  const savedIds=saved.ids;
  const [selected,setSelected]=useState<{listing:Listing;enquiry:boolean;requirement?:Requirement}|null>(null);
  const [activeRequirement,setActiveRequirement]=useState<Requirement|null>(null);
  useEffect(()=>{
    let available=false;
    try { available=writeSavedIds(window.localStorage,savedIds); } catch { /* browser blocked access */ }
    setSaved(current=>current.available===available?current:{...current,available});
  },[savedIds]);
  function scrollResults(){window.requestAnimationFrame(()=>document.getElementById("listings")?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));}
  function changeFilters(next:Filters){const clean={...next,query:tidyQuery(next.query),locality:next.city?next.locality:""};setFilters(clean);setQuery(clean.query);setCity(clean.city);setActiveRequirement(current=>current&&current.product===clean.query&&current.city===clean.city&&current.category===clean.category?current:null);}
  function search(){changeFilters({...initialFilters,query:tidyQuery(query),city});scrollResults();}
  function chooseCategory(category:DirectoryCategory){changeFilters({...initialFilters,category,city});scrollResults();}
  function showSaved(){changeFilters({...initialFilters,savedOnly:true});scrollResults();}
  function toggleSaved(id:string){setSaved(current=>({...current,ids:current.ids.includes(id)?current.ids.filter(v=>v!==id):[...current.ids,id]}));}
  return <>
    <Navbar savedCount={savedIds.length} onSaved={showSaved}/>
    <main className="marketplace-main">
      <Hero query={query} setQuery={setQuery} city={city} setCity={next=>{setCity(next);setFilters({...filters,city:next,locality:""});setActiveRequirement(null);}} onSearch={search} onCategory={chooseCategory}/>
      <div className="marketplace-directory">
      <div className="demo-notice"><ShieldCheck size={18}/><span><strong>Marketplace demo</strong> — All businesses, ratings, prices and enquiries are simulated. Explore the experience without contacting real vendors.</span></div>
      {!saved.available&&<p className="storage-notice" role="alert">Browser storage is unavailable. Bookmarks work for this session but will not persist after refresh.</p>}
      <CategoryGrid city={city} category={filters.category} onCategory={chooseCategory}/>
      <RequirementFinder onEnquire={(listing,requirement)=>setSelected({listing,enquiry:true,requirement})} onViewAll={requirement=>{changeFilters({...initialFilters,query:requirement.product,city:requirement.city,category:requirement.category,sort:"rating"});setActiveRequirement(requirement);scrollResults();}}/>
      <Directory filters={filters} setFilters={changeFilters} savedIds={savedIds} onSave={toggleSaved} onOpen={(listing,enquiry)=>setSelected({listing,enquiry,requirement:enquiry?(activeRequirement??undefined):undefined})} onReset={()=>changeFilters(initialFilters)}/>
      </div>
      <div id="about-marketplace" className="marketplace-vision">
        <div className="vision-note">Marketplace vision: Vendor verification, live communication, analytics and rewards are proposed capabilities. The listings above use demo data.</div>
        {stories.map((story) => <StorySection key={story.index} story={story} />)}
        <ZoneCoins />
      </div>
    </main>
    <Footer/>
    {selected&&<ListingDialog key={selected.listing.id} listing={selected.listing} initialEnquiry={selected.enquiry} initialMessage={selected.requirement?.product} initialQuantity={selected.requirement?.quantity} onClose={()=>setSelected(null)} saved={savedIds.includes(selected.listing.id)} onSave={()=>toggleSaved(selected.listing.id)}/>}
  </>;
}
