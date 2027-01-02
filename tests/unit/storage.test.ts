import { test } from "node:test";
import assert from "node:assert/strict";
import { SAVED_KEY, ENQUIRIES_KEY, RECENT_SEARCHES_KEY, MAX_RECENT_SEARCHES, readSavedIds, writeSavedIds, readRecentSearches, recordRecentSearch, clearRecentSearches, validateEnquiry, saveDemoEnquiry, deleteDemoEnquiry, readDemoEnquiries, MAX_REQUIREMENT_LENGTH, MAX_QUANTITY_LENGTH } from "../../src/utils/storage.ts";

function memory(initial: Record<string,string> = {}) {
  const data=new Map(Object.entries(initial));
  return {getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);}};
}
const unavailable={getItem:()=>{throw Error("blocked");},setItem:()=>{throw Error("blocked");}};
const save=(store:Pick<Storage,"getItem"|"setItem">,message="  Sample product  ",quantity=" 2 ",id="DEMO-1")=>saveDemoEnquiry(store,"demo-0-0-0",message,quantity,id,"2026-12-19T00:00:00.000Z");

test("BOOK-01: missing, malformed and non-array saved data recover safely",()=>{
  for (const raw of [undefined,"not-json","null","{}",'"text"',"42"]) {
    const store=memory(raw===undefined?{}:{[SAVED_KEY]:raw});
    assert.deepEqual(readSavedIds(store,["A"]),{ids:[],available:true});
  }
});
test("BOOK-02: saved data filtered and deduplicated",()=>{
  assert.deepEqual(readSavedIds(memory({[SAVED_KEY]:'["A","A",42,"unknown","B",null]'}),["A","B"]),{ids:["A","B"],available:true});
});
test("BOOK-03: save, reload and remove preserves unique IDs",()=>{
  const store=memory();
  assert.equal(writeSavedIds(store,["A","A","B"]),true);
  assert.deepEqual(readSavedIds(store,["A","B"]).ids,["A","B"]);
  assert.equal(writeSavedIds(store,["B"]),true);
  assert.deepEqual(readSavedIds(store,["A","B"]).ids,["B"]);
});
test("BOOK-04: storage access blocked does not throw",()=>{
  assert.deepEqual(readSavedIds(unavailable,["A"]),{ids:[],available:false});
  assert.equal(writeSavedIds(unavailable,["A"]),false);
});
test("ENQ-01: blank and whitespace-only requirement rejected",()=>{
  for(const invalid of ["","   ","\t\n"]) {assert.equal(validateEnquiry(invalid,""),false);assert.deepEqual(save(memory(),invalid),{ok:false,error:"invalid"});}
});
test("ENQ-02: exact maximum lengths succeed; over limits fail",()=>{
  const message="a".repeat(MAX_REQUIREMENT_LENGTH),quantity="q".repeat(MAX_QUANTITY_LENGTH);
  assert.equal(validateEnquiry(message,quantity),true);
  assert.equal(save(memory(),message,quantity).ok,true);
  assert.equal(validateEnquiry(message+"a",""),false);
  assert.equal(validateEnquiry("ok",quantity+"q"),false);
  assert.deepEqual(save(memory(),message+"a",""),{ok:false,error:"invalid"});
});
test("ENQ-03: trim requirement and optional quantity; preserve previous records",()=>{
  const store=memory();
  assert.equal(save(store).ok,true);
  assert.equal(save(store,"Another requirement","","DEMO-2").ok,true);
  const rows=JSON.parse(store.getItem(ENQUIRIES_KEY)!);
  assert.equal(rows.length,2);
  assert.equal(rows[0].message,"Sample product");
  assert.equal(rows[0].quantity,"2");
  assert.equal(rows[1].quantity,"");
});
test("ENQ-04: same reference and payload is idempotent; conflicting reuse rejected",()=>{
  const store=memory();
  const first=save(store);
  assert.deepEqual(save(store),first);
  assert.equal(JSON.parse(store.getItem(ENQUIRIES_KEY)!).length,1);
  assert.deepEqual(save(store,"Changed"),{ok:false,error:"invalid"});
});
test("ENQ-05: corrupt or wrong-shape storage is not overwritten",()=>{
  for(const raw of ["not-json","null","{}","[42]","[{}]"]){
    const store=memory({[ENQUIRIES_KEY]:raw});
    assert.deepEqual(save(store),{ok:false,error:"corrupt"});
    assert.equal(store.getItem(ENQUIRIES_KEY),raw);
  }
});
test("ENQ-06: denied read/write or quota error does not confirm success",()=>{
  assert.deepEqual(save(unavailable),{ok:false,error:"unavailable"});
  assert.deepEqual(save({getItem:()=>null,setItem:()=>{throw Error("quota");}}),{ok:false,error:"unavailable"});
});
test("HIST-01: recent searches deduplicate, order newest-first, cap length and clear",()=>{
  const store=memory();
  recordRecentSearch(store,"  laptops ");
  recordRecentSearch(store,"rice");
  recordRecentSearch(store,"LAPTOPS");
  assert.deepEqual(readRecentSearches(store),["LAPTOPS","rice"]);
  for(let i=0;i<10;i++) recordRecentSearch(store,`item ${i}`);
  assert.equal(readRecentSearches(store).length,MAX_RECENT_SEARCHES);
  assert.equal(readRecentSearches(store)[0],"item 9");
  assert.equal(clearRecentSearches(store),true);
  assert.deepEqual(readRecentSearches(store),[]);
});
test("HIST-02: corrupt or blocked recent-search storage recovers cleanly",()=>{
  assert.deepEqual(readRecentSearches(memory({[RECENT_SEARCHES_KEY]:"not-json"})),[]);
  assert.deepEqual(readRecentSearches(unavailable),[]);
  assert.equal(clearRecentSearches(unavailable),false);
});

test("ENQ-07: expected dates use the Indian calendar day and must be valid", () => {
  const store = memory();
  const request = (date: string) => saveDemoEnquiry(
    store, "demo-0-0-0", "Sample", "2", "DEMO-7", "2026-12-19T18:30:00Z", date,
  );
  for (const date of ["2020-01-01", "2026-12-19", "2027-02-29", "invalid"]) {
    assert.deepEqual(request(date), {ok: false, error: "invalid"});
  }
  assert.equal(store.getItem(ENQUIRIES_KEY), null);
  assert.equal(request("2026-12-20").ok, true);
});

test("Deleting a reference preserves newer enquiries and their display order", () => {
  const store = memory();
  for (const id of ["first", "second", "third"]) save(store, id, "", id);
  const remaining = deleteDemoEnquiry(store, "second");
  assert.deepEqual(remaining?.map(row => row.id), ["third", "first"]);
  assert.deepEqual(readDemoEnquiries(store), remaining);
  assert.deepEqual(deleteDemoEnquiry(store, "second"), remaining);
});

test("Deletion reports damaged or inaccessible storage without discarding history", () => {
  const store = memory({[ENQUIRIES_KEY]:"broken"});
  assert.equal(deleteDemoEnquiry(store, "first"), null);
  assert.equal(store.getItem(ENQUIRIES_KEY), "broken");
  assert.equal(deleteDemoEnquiry(unavailable, "first"), null);
  const full = memory();
  save(full);
  assert.equal(deleteDemoEnquiry({...full, setItem: unavailable.setItem}, "DEMO-1"), null);
  assert.equal(readDemoEnquiries(full)?.length, 1);
});
