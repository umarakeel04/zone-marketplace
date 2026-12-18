import { useState, useEffect } from "react";
import { Search, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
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
      <div className="demo-notice"><ShieldCheck size={18}/><span><strong>Marketplace demo</strong> — All businesses, ratings, prices and enquiries are simulated. Explore the experience without contacting real vendors.</span></div>
      <CategoryGrid city={city} category={filters.category} onCategory={chooseCategory}/>
      <Directory filters={filters} setFilters={changeFilters} savedIds={savedIds} onSave={toggleSaved} onOpen={(listing,enquiry)=>setSelected({listing,enquiry})} onReset={()=>changeFilters(initialFilters)}/>
      <section id="about-marketplace" className="directory-section about-marketplace">
        <div className="section-heading"><div><h2>How ZONE Marketplace works</h2><p>A direct discovery experience for buyers and businesses.</p></div></div>
        <div className="about-grid"><article><Search/><h3>Discover</h3><p>Search by product, service, business name or category.</p></article><article><MapPin/><h3>Find nearby</h3><p>Choose a city and locality to narrow the demo directory.</p></article><article><MessageSquare/><h3>Connect</h3><p>Shortlist businesses or try the simulated enquiry flow.</p></article></div>
      </section>
    </main>
    <Footer/>
    {selected&&<ListingDialog key={selected.listing.id} listing={selected.listing} initialEnquiry={selected.enquiry} onClose={()=>setSelected(null)} saved={savedIds.includes(selected.listing.id)} onSave={()=>toggleSaved(selected.listing.id)}/>}
  </>;
}
