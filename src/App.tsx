import { useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import StorySection from "./components/StorySection";
import ZoneCoins from "./components/ZoneCoins";
import { stories } from "./data/stories";
import { CategoryGrid, Directory, ListingDialog } from "./components/Directory";
import { initialFilters, listings, type DirectoryCategory, type Filters, type Listing } from "./data/marketplace";

function readSaved():string[] {
  try {const v:unknown=JSON.parse(localStorage.getItem("zone-marketplace-saved")||"[]");return Array.isArray(v)?v.filter((id):id is string=>typeof id==="string"&&listings.some(l=>l.id===id)):[];} catch{return [];}
}
export default function App() {
  const [filters,setFilters]=useState<Filters>(initialFilters);
  const [query,setQuery]=useState("");
  const [city,setCity]=useState("");
  const [savedIds,setSavedIds]=useState(readSaved);
  const [selected,setSelected]=useState<{listing:Listing;enquiry:boolean}|null>(null);
  useEffect(()=>{try{localStorage.setItem("zone-marketplace-saved",JSON.stringify(savedIds));}catch{/* Shortlist still works in memory. */}},[savedIds]);
  function scrollResults(){window.requestAnimationFrame(()=>document.getElementById("listings")?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));}
  function changeFilters(next:Filters){setFilters(next);setQuery(next.query);setCity(next.city);}
  function search(){changeFilters({...initialFilters,query:query.trim(),city});scrollResults();}
  function chooseCategory(category:DirectoryCategory){changeFilters({...initialFilters,category,city});scrollResults();}
  function showSaved(){changeFilters({...initialFilters,savedOnly:true});scrollResults();}
  function toggleSaved(id:string){setSavedIds(ids=>ids.includes(id)?ids.filter(v=>v!==id):[...ids,id]);}
  return <>
    <Navbar savedCount={savedIds.length} onSaved={showSaved}/>
    <main className="marketplace-main">
      <Hero query={query} setQuery={setQuery} city={city} setCity={next=>{setCity(next);setFilters({...filters,city:next,locality:""});}} onSearch={search} onCategory={chooseCategory}/>
      <div className="marketplace-directory">
      <div className="demo-notice"><ShieldCheck size={18}/><span><strong>Marketplace demo</strong> — All businesses, ratings, prices and enquiries are simulated. Explore the experience without contacting real vendors.</span></div>
      <CategoryGrid city={city} category={filters.category} onCategory={chooseCategory}/>
      <Directory filters={filters} setFilters={changeFilters} savedIds={savedIds} onSave={toggleSaved} onOpen={(listing,enquiry)=>setSelected({listing,enquiry})} onReset={()=>changeFilters(initialFilters)}/>
      </div>
      <div id="about-marketplace" className="marketplace-vision">
        <div className="vision-note">Marketplace vision: Vendor verification, live communication, analytics and rewards are proposed capabilities. The listings above use demo data.</div>
        {stories.map((story) => <StorySection key={story.index} story={story} />)}
        <ZoneCoins />
      </div>
    </main>
    <Footer/>
    {selected&&<ListingDialog key={selected.listing.id} listing={selected.listing} initialEnquiry={selected.enquiry} onClose={()=>setSelected(null)} saved={savedIds.includes(selected.listing.id)} onSave={()=>toggleSaved(selected.listing.id)}/>}
  </>;
}
