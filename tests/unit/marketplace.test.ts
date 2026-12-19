import { test } from "node:test";
import assert from "node:assert/strict";
import { cities, directoryCategories, businessTypes, filterListings, initialFilters, listings, tidyQuery, toggleComparison, MAX_QUERY_LENGTH, matchRequirement, getIndiaTime, isOpenAt, isOpenNow, formatBusinessHours } from "../../src/data/marketplace.ts";
import type { Filters } from "../../src/data/marketplace.ts";
const search = (overrides: Partial<Filters> = {}, saved: string[] = []) => filterListings({...initialFilters,...overrides},saved);
const ids = (values: typeof listings) => values.map(l=>l.id);

test("DATA-01: fixture has 168 unique, structurally valid records",()=>{
  assert.equal(listings.length,168);
  assert.equal(new Set(ids(listings)).size,168);
  assert.equal(directoryCategories.length,14);
  assert.equal(cities.length,6);
  for(const listing of listings){
    const city=cities.find(c=>c.name===listing.city);
    assert.ok(city&&city.areas.some(area=>area===listing.locality));
    assert.ok(businessTypes.includes(listing.type));
    assert.ok(listing.rating>=1&&listing.rating<=5);
    assert.ok(listing.products.length&&listing.price&&listing.description);
  }
});
test("DATA-02: all category/city combinations have exactly two records",()=>{
  for(const cat of directoryCategories){
    assert.equal(search({category:cat.name}).length,12);
    for(const city of cities) assert.equal(search({category:cat.name,city:city.name}).length,2);
  }
  for(const city of cities) assert.equal(search({city:city.name}).length,28);
});
test("SRCH-01: empty and whitespace-only query show all businesses",()=>{
  for(const query of ["","   ","\t\n"]) assert.equal(search({query}).length,168);
});
test("SRCH-02: case, whitespace, accent and plural variants match",()=>{
  const expected=ids(search({query:"laptop",city:"Coimbatore"}));
  assert.equal(expected.length,1);
  for(const query of [" LAPTOPS ","láptop","  laptops  ","LAPTOP"]) assert.deepEqual(ids(search({query,city:"Coimbatore"})),expected);
});
test("SRCH-03: punctuation, stop words and multi-token queries",()=>{
  assert.equal(search({query:"laptops and accessories",city:"Coimbatore"}).length,1);
  assert.equal(search({query:"laptops, accessories!",city:"Coimbatore"}).length,1);
  assert.equal(search({query:"laptops in Coimbatore"}).length,1);
  assert.equal(search({query:"laptops cement"}).length,0);
});
test("SRCH-04: partial word and aliases work without broad one-letter prefix matches",()=>{
  assert.deepEqual(ids(search({query:"lap",city:"Coimbatore"})),ids(search({query:"laptop",city:"Coimbatore"})));
  assert.ok(search({query:"saloon"}).length>0);
  assert.equal(search({query:"z"}).length,0);
});
test("SRCH-05: meaningless input and unsupported scripts never return all listings",()=>{
  for(const query of ["!!!","💻","and","தமிழ்","中文","<script>alert(1)</script>","zzzznotfound"]) assert.equal(search({query}).length,0,query);
});
test("SRCH-06: long query is capped; whitespace is collapsed",()=>{
  assert.equal(tidyQuery("  one   two \n"),"one two");
  assert.equal(tidyQuery("x".repeat(1000)).length,MAX_QUERY_LENGTH);
  assert.equal(search({query:"x".repeat(1000)}).length,0);
});
test("FILT-01: city, locality and business type combine using AND",()=>{
  const matches=search({city:"Coimbatore",locality:"Peelamedu",type:"Retailer",query:"laptops"});
  assert.equal(matches.length,1);
  assert.equal(matches[0].name,"Pixelnest Electronics · Coimbatore");
  assert.equal(search({city:"Chennai",locality:"Peelamedu"}).length,0);
});
test("FILT-02: rating inclusive at 4.0 and excludes lower values",()=>{
  const matches=search({minRating:true});
  assert.ok(matches.length>0&&matches.length<168);
  assert.ok(matches.some(l=>l.rating===4));
  assert.ok(matches.every(l=>l.rating>=4));
});
test("FILT-03: contradictory and unknown filters produce zero results",()=>{
  for(const filter of [{city:"unknown"},{category:"unknown"},{locality:"unknown"},{type:"Manufacturer",query:"laptops"},{city:"Chennai",query:"laptops in Coimbatore"}]) assert.equal(search(filter).length,0);
});
test("FILT-04: saved only intersects active category and city; duplicate/unknown IDs do not inflate results",()=>{
  const selected=listings[0];
  assert.equal(search({savedOnly:true},[]).length,0);
  assert.deepEqual(ids(search({savedOnly:true,city:selected.city,category:selected.category},[selected.id,selected.id,"invalid"])),[selected.id]);
  assert.equal(search({savedOnly:true,city:"Delhi"},[selected.id]).length,0);
});
test("SORT-01: rating sorting descending with review tiebreak",()=>{
  const values=search({sort:"rating"});
  assert.equal(values.length,168);
  for(let i=1;i<values.length;i++) assert.ok(values[i-1].rating>values[i].rating || (values[i-1].rating===values[i].rating&&values[i-1].reviews>=values[i].reviews));
});
test("SORT-02: review count sorting descending with rating tiebreak",()=>{
  const values=search({sort:"reviews"});
  for(let i=1;i<values.length;i++) assert.ok(values[i-1].reviews>values[i].reviews || (values[i-1].reviews===values[i].reviews&&values[i-1].rating>=values[i].rating));
});
test("SORT-03: alphabetical order and default order restored; source not mutated",()=>{
  const prior=ids(listings);
  const values=search({sort:"name"});
  for(let i=1;i<values.length;i++) assert.ok(values[i-1].name.localeCompare(values[i].name)<=0);
  assert.deepEqual(ids(search()),prior);
  assert.deepEqual(ids(listings),prior);
});
test("COMP-01: compare selection toggles and rejects unknown records",()=>{
  const id=listings[0].id;
  assert.deepEqual(toggleComparison([],id),[id]);
  assert.deepEqual(toggleComparison([id],id),[]);
  assert.deepEqual(toggleComparison([],"bad"),[]);
});
test("COMP-02: compare cap is three and removal permits replacement",()=>{
  const first=ids(listings.slice(0,3)), fourth=listings[3].id;
  assert.deepEqual(toggleComparison(first,fourth),first);
  const removed=toggleComparison(first,first[0]);
  assert.deepEqual(toggleComparison(removed,fourth),[...first.slice(1),fourth]);
});

test("REQ-01: requirement matches exact city/category/product and ranks by rating",()=>{
  const found=matchRequirement({product:"  LAPTOPS ",city:"Coimbatore",category:"Electronics",quantity:"10 units"});
  assert.equal(found.length,1);
  assert.equal(found[0].name,"Pixelnest Electronics · Coimbatore");
  assert.equal(matchRequirement({product:"laptops",city:"",category:"Electronics",quantity:""}).length,6);
});
test("REQ-02: invalid, whitespace, unknown and contradictory requirements never match",()=>{
  for(const product of ["","  ","!!!","no-such-item","x".repeat(121)]) assert.deepEqual(matchRequirement({product,city:"",category:"",quantity:""}),[]);
  assert.deepEqual(matchRequirement({product:"laptops",city:"Chennai",category:"Groceries",quantity:""}),[]);
  assert.deepEqual(matchRequirement({product:"laptops",city:"unknown",category:"",quantity:""}),[]);
  assert.deepEqual(matchRequirement({product:"laptops",city:"",category:"unknown",quantity:""}),[]);
});
test("REQ-03: quantity is optional and limited; ordering and source remain unchanged",()=>{
  const base={product:"rice",city:"",category:"Groceries",quantity:""};
  const expected=matchRequirement(base);
  assert.ok(expected.length>3);
  assert.deepEqual(matchRequirement({...base,quantity:"5 kg"}),expected);
  assert.deepEqual(matchRequirement({...base,quantity:"q".repeat(80)}),expected);
  assert.deepEqual(matchRequirement({...base,quantity:"q".repeat(81)}),[]);
  assert.ok(expected.every((l,i)=>!i||expected[i-1].rating>=l.rating));
});
test("HOUR-01: local business time uses IST independently of user's device timezone",()=>{
  assert.deepEqual(getIndiaTime(new Date("2026-12-19T18:45:00Z")),{day:0,minute:15});
  assert.deepEqual(getIndiaTime(new Date("2026-12-19T03:30:00Z")),{day:6,minute:540});
});
test("HOUR-02: exact open/close boundary, closed days and Sunday",()=>{
  const h={days:[1,2,3,4,5,6],start:540,end:1080};
  assert.equal(isOpenAt(h,{day:6,minute:539}),false);
  assert.equal(isOpenAt(h,{day:6,minute:540}),true);
  assert.equal(isOpenAt(h,{day:6,minute:1079}),true);
  assert.equal(isOpenAt(h,{day:6,minute:1080}),false);
  assert.equal(isOpenAt(h,{day:0,minute:600}),false);
});
test("HOUR-03: overnight and midnight boundary across days",()=>{
  const h={days:[6],start:660,end:60};
  assert.equal(isOpenAt(h,{day:6,minute:660}),true);
  assert.equal(isOpenAt(h,{day:6,minute:1439}),true);
  assert.equal(isOpenAt(h,{day:0,minute:0}),true);
  assert.equal(isOpenAt(h,{day:0,minute:59}),true);
  assert.equal(isOpenAt(h,{day:0,minute:60}),false);
  assert.equal(isOpenAt(h,{day:1,minute:30}),false);
});
test("HOUR-04: fictional hotels open 24 hours, sample schedules display relevant time",()=>{
  const hotel=listings.find(l=>l.category==="Hotels")!;
  assert.equal(formatBusinessHours(hotel.hours),"24 hours · daily");
  for(const date of ["2026-12-19T18:30:00Z","2026-12-20T10:00:00Z"]) assert.equal(isOpenNow(hotel,new Date(date)),true);
  const grocery=listings.find(l=>l.category==="Groceries")!;
  assert.equal(formatBusinessHours(grocery.hours),"Daily · 8:00 AM–9:00 PM IST");
});
test("HOUR-05: open-now combines with category/city, yields accurate results at night",()=>{
  const now=new Date("2026-12-20T20:30:00Z"); // Monday 02:00 IST
  const filters={...initialFilters,city:"Coimbatore",openNow:true};
  assert.equal(filterListings(filters,[],now).length,2);
  assert.ok(filterListings(filters,[],now).every(l=>l.category==="Hotels"&&isOpenNow(l,now)));
  assert.equal(filterListings({...filters,category:"Electronics"},[],now).length,0);
  assert.equal(filterListings({...filters,openNow:false},[],now).length,28);
});
