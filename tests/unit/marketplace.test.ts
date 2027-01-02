import { test } from "node:test";
import assert from "node:assert/strict";
import { cities, directoryCategories, businessTypes, filterListings, groupBranches, initialFilters, listings, tidyQuery, toggleComparison, MAX_QUERY_LENGTH, matchRequirement, getIndiaTime, isOpenAt, isOpenNow, formatBusinessHours, getBusinessDisplayName, isVerifiedListing, getVendorInitials, parsePriceParts, computeRecommendationScore, getSearchSuggestions, parseQuantityInput, evaluateQuantityFit, getRelatedListings } from "../../src/data/marketplace.ts";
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
test("SORT-03: alphabetical order and default recommended order restored; source not mutated",()=>{
  const prior=ids(listings);
  const recommended=ids(search());
  const values=search({sort:"name"});
  for(let i=1;i<values.length;i++) assert.ok(values[i-1].name.localeCompare(values[i].name)<=0);
  assert.deepEqual(ids(search()),recommended);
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
  assert.equal(found[0].branches[0].name,"Pixelnest Electronics · Coimbatore");
  const all = matchRequirement({product:"laptops",city:"",category:"Electronics",quantity:""});
  assert.equal(all.length, 1);
  assert.equal(all[0].branches.length, 6);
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
  assert.equal(expected.length, 2);
  assert.equal(expected.flatMap(g => g.branches).length, 12);
  assert.deepEqual(matchRequirement({...base,quantity:"5 kg"}),expected);
  assert.deepEqual(matchRequirement({...base,quantity:"q".repeat(80)}),expected);
  assert.deepEqual(matchRequirement({...base,quantity:"q".repeat(81)}),[]);
  assert.ok(expected.every((l,i)=>!i||expected[i-1].branches[0].rating>=l.branches[0].rating));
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
test("CARD-01: vendor initials, display name, price parsing and honest verification flag",()=>{
  assert.equal(getBusinessDisplayName(listings[0]),"Greenbasket Market");
  assert.equal(getVendorInitials("Greenbasket Market · Coimbatore"),"GM");
  assert.equal(getVendorInitials("Petal & Parcel · Chennai"),"PP");
  assert.equal(getVendorInitials("Forgeline"),"FO");
  assert.equal(getVendorInitials("   "),"ZB");
  assert.deepEqual(parsePriceParts("₹55 / kg"),{value:"₹55",unit:"kg"});
  assert.deepEqual(parsePriceParts("Quote on enquiry"),{value:"Quote on enquiry",unit:null});
  assert.ok(listings.every(l=>!isVerifiedListing(l)));
  assert.equal(isVerifiedListing({...listings[0],verified:true}),true);
  assert.equal(isVerifiedListing({...listings[0],verified:false}),false);
});
test("RANK-01: recommendation score factors keyword, city, category, rating and availability",()=>{
  const now=new Date("2026-12-21T06:00:00Z"); // Monday 11:30 IST
  const pixelCoimbatore=listings.find(l=>l.name==="Pixelnest Electronics · Coimbatore")!;
  const circuitCoimbatore=listings.find(l=>l.name==="Circuitbay Systems · Coimbatore")!;
  const pixelDelhi=listings.find(l=>l.name==="Pixelnest Electronics · Delhi")!;
  const laptopScorePixel=computeRecommendationScore(pixelCoimbatore,{query:"laptops",city:"Coimbatore",locality:"",category:"Electronics"},now);
  const laptopScoreDelhi=computeRecommendationScore(pixelDelhi,{query:"laptops",city:"Coimbatore",locality:"",category:"Electronics"},now);
  const laptopScoreCircuit=computeRecommendationScore(circuitCoimbatore,{query:"laptops",city:"Coimbatore",locality:"",category:"Electronics"},now);
  assert.ok(laptopScorePixel>laptopScoreDelhi);
  assert.ok(laptopScorePixel>laptopScoreCircuit);
  const sorted=filterListings({...initialFilters,sort:"recommended"},[],now);
  assert.ok(computeRecommendationScore(sorted[0],initialFilters,now)>=computeRecommendationScore(sorted[sorted.length-1],initialFilters,now));
});
test("RANK-02: structured price, MOQ, availability, delivery and distance filters work accurately",()=>{
  const priced=search({minPrice:"500",maxPrice:"2000"});
  assert.ok(priced.length>0);
  assert.ok(priced.every(l=>l.priceValue!==null&&l.priceValue>=500&&l.priceValue<=2000));
  const lowMoq=search({maxMoq:"10"});
  assert.ok(lowMoq.length>0);
  assert.ok(lowMoq.every(l=>l.availability!=="on_enquiry"&&(l.moqValue===null||l.moqValue<=10)));
  const inStock=search({availability:"in_stock",deliveryOnly:true});
  assert.ok(inStock.length>0);
  assert.ok(inStock.every(l=>l.availability==="in_stock"&&l.deliveryAvailable));
  const nearby=search({maxDistance:"5"});
  assert.ok(nearby.length>0&&nearby.length<168);
  assert.ok(nearby.every(l=>l.distanceKm<=5));
  assert.deepEqual(ids(search({sort:"price_asc"})),ids(search()));
  const asc=search({sort:"price_asc",priceUnit:"unit"}).filter(l=>l.priceValue!==null);
  assert.ok(asc[0].priceValue!<=asc[asc.length-1].priceValue!);
  assert.ok(asc.every(l=>l.priceUnit==="unit"));
  const desc=search({sort:"price_desc",priceUnit:"unit"}).filter(l=>l.priceValue!==null);
  assert.ok(desc[0].priceValue!>=desc[desc.length-1].priceValue!);
});
test("AUTO-01: autocomplete returns grounded product, category, supplier-type and business suggestions",()=>{
  const laptopSuggestions=getSearchSuggestions("laptop","Coimbatore");
  assert.ok(laptopSuggestions.some(s=>s.label==="Laptops"&&s.kind==="product"));
  assert.ok(laptopSuggestions.some(s=>s.label==="Laptop accessories"&&s.kind==="product"));
  assert.ok(laptopSuggestions.some(s=>s.label==="Electronics wholesalers"&&s.kind==="supplier_type"));
  assert.ok(laptopSuggestions.some(s=>s.label==="Pixelnest Electronics"&&s.kind==="business"));
  assert.deepEqual(getSearchSuggestions("   "),[]);
});
test("QTY-01: requirement quantity parsing, MOQ fit classification and optional MOQ filtering",()=>{
  assert.deepEqual(parseQuantityInput("10 units"),{value:10,unit:"units"});
  assert.deepEqual(parseQuantityInput("25"),{value:25,unit:null});
  assert.equal(parseQuantityInput("next Monday"),null);
  const harvest=listings.find(l=>l.name==="Harvestlane Traders · Coimbatore")!; // MOQ 25 kg
  const green=listings.find(l=>l.name==="Greenbasket Market · Coimbatore")!; // no MOQ
  assert.equal(evaluateQuantityFit(harvest,"10 kg").status,"below_moq");
  assert.equal(evaluateQuantityFit(harvest,"30 kg").status,"meets_moq");
  assert.equal(evaluateQuantityFit(green,"5 kg").status,"no_moq");
  const filteredLow=matchRequirement({product:"rice",city:"Coimbatore",category:"Groceries",quantity:"5 kg"},{filterByMoq:true});
  assert.deepEqual(filteredLow.map(g=>g.branches[0].name),["Greenbasket Market · Coimbatore"]);
  const filteredHigh=matchRequirement({product:"rice",city:"Coimbatore",category:"Groceries",quantity:"30 kg"},{filterByMoq:true});
  assert.equal(filteredHigh.length,2);
});
test("All 168 branches recommend four distinct neighbours and exclude their own business", () => {
  for (const listing of listings) {
    const related = getRelatedListings(listing);
    const names = new Set(related.map(getBusinessDisplayName));
    assert.equal(related.length, 4);
    assert.equal(names.size, 4);
    assert.ok(!names.has(getBusinessDisplayName(listing)));
    assert.ok(related.every(other => other.city === listing.city));
    assert.equal(related[0].category, listing.category);
    assert.deepEqual(getRelatedListings(listing, 1), related.slice(0, 1));
  }
});

test("Guided matches keep branches together after rating, city and minimum filters", () => {
  for (const product of ["cotton fabric", "rice", "services"]) {
    const query = { product, category: "", quantity: "", city: "" };
    const groups = matchRequirement(query);
    assert.deepEqual(groups, groupBranches(search({query:product,sort:"rating"})));
    assert.ok(groups.every(group => group.branches.length === 6));
  }
  const cotton = matchRequirement({product:"cotton fabric", category:"", quantity:"",city:""});
  assert.deepEqual(cotton.map(g => g.name), ["Loomcrest Textiles"]);
  const rice = matchRequirement({product:"rice",category:"",city:"",quantity:"5 kg"},{filterByMoq:true});
  assert.deepEqual(rice.map(g => g.name), ["Greenbasket Market"]);
  assert.equal(rice[0].branches.length, 6);
});

test("Grouped businesses preserve branch rank and every matching listing", () => {
  const ranked = search({ sort: "rating" });
  const groups = groupBranches(ranked);
  assert.equal(groups.length, 28);
  assert.deepEqual(groups.map(g => g.name), [...new Set(ranked.map(getBusinessDisplayName))]);
  for (const { name, branches } of groups) {
    assert.equal(branches.length, 6);
    assert.deepEqual(branches, ranked.filter(l => getBusinessDisplayName(l) === name));
  }
  const saved = groups[0].branches.slice(1, 3);
  const selected = search({ savedOnly: true, sort: "rating" }, ids(saved));
  assert.deepEqual(groupBranches(selected), [{ name: groups[0].name, branches: saved }]);
});

test("Quantity comparisons require valid grouping and compatible units", () => {
  const textile = listings.find(l => l.moq === "50 metres")!;
  for (const input of ["1,000 metres", "1,00,000 m", "50 meters", "50m"]) {
    assert.equal(evaluateQuantityFit(textile, input).status, "meets_moq");
  }
  for (const input of ["100 litres", "50 kg"]) {
    assert.equal(evaluateQuantityFit(textile, input).status, "unit_mismatch");
    assert.equal(matchRequirement({ product: "cotton", category: "", city: "", quantity: input }, { filterByMoq: true }).length, 0);
  }
  for (const input of ["1,00 m", "1,,000", "2020-01-01"]) assert.equal(parseQuantityInput(input), null);
});

test("Search and suggestions resolve common terms and single product typos", () => {
  for (const [query, name] of [["leptop","Pixelnest"],["laptpo","Pixelnest"],["mobile phone","Pixelnest"],["plumber","Fixhaven"],["doctor","Clearpath"]]) {
    const matches = search({query,city:"Chennai"});
    assert.equal(matches.length, 1, query);
    assert.ok(matches[0].name.startsWith(name));
    assert.ok(getSearchSuggestions(query).length);
  }
});
