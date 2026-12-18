import { MapPin, Search, ChevronDown } from "lucide-react";
import Globe from "./Globe";
import { cities, directoryCategories, listings, type DirectoryCategory } from "../data/marketplace";

type Props = {query:string; setQuery:(value:string)=>void; city:string; setCity:(value:string)=>void; onSearch:()=>void; onCategory:(category:DirectoryCategory)=>void};
export default function Hero({query,setQuery,city,setCity,onSearch,onCategory}:Props) {
  return <section className="hero directory-hero" id="market">
    <div className="copy">
      <div className="hero-caption"><span className="hero-dot"/> Local discovery. Direct connections.</div>
      <h1>Find it.<br/><span>Connect directly.</span></h1>
      <p>Discover products, services and suppliers in your city or across India — all in one marketplace.</p>
      <form className="directory-search" onSubmit={e=>{e.preventDefault();onSearch();}}>
        <label className="location-input"><MapPin size={21} aria-hidden="true"/><select aria-label="Search city" value={city} onChange={e=>setCity(e.target.value)}><option value="">All India</option>{cities.map(c=><option key={c.name}>{c.name}</option>)}</select><ChevronDown size={15} aria-hidden="true"/></label>
        <label className="keyword-input"><Search size={20} aria-hidden="true"/><input type="search" aria-label="Search marketplace" placeholder="Product, service or business" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <button className="primary-button" type="submit"><Search size={17}/> Search</button>
      </form>
      <div className="popular"><span>Popular:</span>{(["Groceries","Electronics","Industrial Supplies","Home Services"] as DirectoryCategory[]).map(name=><button key={name} onClick={()=>onCategory(name)}>{name}</button>)}</div>
      <div className="hero-stats"><div><strong>{directoryCategories.length}</strong><span>Categories</span></div><div><strong>{listings.length}</strong><span>Demo listings</span></div><div><strong>{cities.length}</strong><span>Cities</span></div></div>
    </div>
    <Globe onSearch={onCategory}/>
  </section>;
}
