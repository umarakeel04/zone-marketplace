# ZONE Marketplace — Test Cases and QA Report

**Date:** 19 December 2026  
**Scope:** Frontend enhancement (React + TypeScript + Vite), existing demo directory, navigation and local storage. No production deployment or real vendor contact.  
**Test data:** 168 fictional business listings, 14 categories, six cities. Use test-only requirements, never personal details.

## Test execution summary

| Test group | Written | Passed | Failed | Pending |
|---|---:|---:|---:|---:|
| Automated unit tests (Node.js) | 35 | 35 | 0 | 0 |
| Automated browser tests (Playwright Chromium) | 21 | 0 | 0 | 21 |
| **Total automated cases** | **56** | **35** | **0** | **21** |

Production build and TypeScript compilation: **PASS**. Vite reports a bundle-size warning (existing 3D assets); build succeeds. Browser automation was blocked at launch by an unavailable Chromium installation; downloading the browser returned HTTP 403. No application-level browser test result is claimed from that run. Independent desktop Chromium preview smoke checks are recorded below. The same code must be tested on the target browsers and Railway after review.

## Enhancements and defects addressed

| ID | Previous problem | Implemented improvement |
|---|---|---|
| BUG-01 | Punctuation-only search could return unrelated listings | Normalize search terms and return an empty state for nonempty meaningless queries. |
| BUG-02 | Duplicate or invalid saved IDs could inflate the bookmark count | Validate, deduplicate and safely read/write bookmarks. |
| BUG-03 | Invalid enquiry storage could cause a crash or misleading success | Validate stored records; preserve invalid original data and show an error. |
| BUG-04 | Unsubmitted filter text could remain after resetting | Clear draft text and applied filters; add removable filter chips. |
| ENH-01 | No way to compare businesses side by side | Compare two or three listings with category, location, type, ratings, reviews, product/service tags, price and minimum order. |
| ENH-02 | Inconsistent query whitespace, case or long input | Normalize and bound the query to 120 characters; retain location and category filtering. |
| ENH-03 | Limited acknowledgement of storage failure and enquiry boundaries | Session-only bookmark warning, 500-character requirement and 80-character optional field, duplicate submission protection. |
| ENH-04 | Buyers had to browse first, then type the same requirement again | Guided requirement matcher with city/category, optional quantity, ranked matches and prefilled direct demo enquiries. |
| ENH-05 | Listings did not show opening hours or current availability | Fictional IST schedules with Open now/Closed now, one-tap Open now and rating filters, and detailed schedules. |

## Unit test cases

All **PASS** in Node.js; reproducible via `npm run test:unit`.

| Test ID | Scenario / test data | Expected result | Actual/status |
|---|---|---|---|
| DATA-01 | Check fixture counts, unique IDs, category/city/type and fields. | 168 unique records; 14 categories, six cities; valid fields and ratings. | Pass |
| DATA-02 | Iterate each category and city (84 combinations). | 12 per category; 28 per city; two per category-city pair. | Pass |
| SRCH-01 | Empty string, spaces, tabs/newline. | All 168 records when no other filters apply. | Pass |
| SRCH-02 | In Coimbatore, laptop, LAPTOPS, láptop; whitespace variations. | Same single listing. | Pass |
| SRCH-03 | laptops and accessories; punctuation; laptops in Coimbatore; laptops cement. | First queries match; incompatible tokens yield zero. | Pass |
| SRCH-04 | lap, saloon, z. | Partial words/alias work; unrelated one-character search yields zero. | Pass |
| SRCH-05 | !!!, emoji, stop word, Tamil/Chinese, HTML-like text, unknown string. | Zero matches; no false match-all. | Pass |
| SRCH-06 | 1,000 characters and excess whitespace. | Limit 120 characters; collapse whitespace; no unknown match. | Pass |
| FILT-01 | Coimbatore + Peelamedu + retailer + laptops; incompatible locality/city. | One matching listing; incompatible combination returns zero. | Pass |
| FILT-02 | Enable rating 4.0+. | Rating 4.0 is included; values below 4 excluded. | Pass |
| FILT-03 | Unknown filters, conflicting type/query or city/query. | Zero results. | Pass |
| FILT-04 | Saved-only with empty/duplicate/unknown IDs and active city/category. | Correct intersection, no duplicated results. | Pass |
| SORT-01 | Top rated. | Rating descending; reviews break ties. | Pass |
| SORT-02 | Most reviewed. | Reviews descending; rating breaks ties. | Pass |
| SORT-03 | Name A–Z then default. | Correct alphabetical order; source data unchanged. | Pass |
| COMP-01 | Toggle one selection twice and use unknown ID. | Select then remove; reject unknown ID. | Pass |
| COMP-02 | Select three, try a fourth, remove one and retry. | Cap at three; replacement succeeds. | Pass |
| REQ-01 | Search LAPTOPS with Coimbatore and Electronics. | One exact sample listing, rankings by rating. | Pass |
| REQ-02 | Empty, whitespace, unknown, punctuation, invalid city/category, conflicting filters or overlong keyword. | No matches; no false match-all. | Pass |
| REQ-03 | Optional quantity, 80/81-character limits, repeat search. | Valid quantity does not alter search ranking; over-limit quantity rejected. | Pass |
| HOUR-01 | UTC dates around IST midnight. | Correct IST day and minute. | Pass |
| HOUR-02 | At opening, at closing, one minute before each, weekly closed day. | Opening inclusive, closing exclusive; closed day excluded. | Pass |
| HOUR-03 | Overnight schedule, midnight and previous-day handling. | Correct availability across midnight. | Pass |
| HOUR-04 | Hotel 24 hours; grocery sample hours. | Always open for hotel; correct displayed schedule for grocery. | Pass |
| HOUR-05 | At 02:00 IST, combine open-now, city and category. | Only two hotels in city; incompatible category zero; clearing restores 28. | Pass |
| BOOK-01 | Missing, malformed JSON, null or non-array saved data. | Recover empty saved list without throwing. | Pass |
| BOOK-02 | Duplicate, unknown and invalid typed saved IDs. | Only unique valid IDs retained. | Pass |
| BOOK-03 | Write, reload, remove saved records. | Persistence and removal work without duplicates. | Pass |
| BOOK-04 | Storage read/write throws. | Safe unavailable result; no exception. | Pass |
| ENQ-01 | Empty/whitespace-only required field. | Invalid; no recording. | Pass |
| ENQ-02 | Requirement 500/501 characters; quantity 80/81 characters. | Limits inclusive; above-limit input rejected. | Pass |
| ENQ-03 | Two separate enquiries, leading/trailing whitespace, blank optional field. | Both kept; trim strings; optional field accepted. | Pass |
| ENQ-04 | Repeat same reference/payload; reuse ref with changed payload. | One record for identical repeat; conflicting reuse rejected. | Pass |
| ENQ-05 | Broken JSON, non-array and invalid array entries. | Return error, preserve original data. | Pass |
| ENQ-06 | Denied read/write and storage quota errors. | Return unavailable; no false success. | Pass |

## Automated browser test cases (Playwright)

Precondition: install Chromium with `npx playwright install chromium`; run `npm run test:e2e`. Each case starts in an isolated browser context. **Pending** means not executed to completion in the automated browser runner, not a product failure.

| Test ID | Steps / inputs | Expected result | Actual/status |
|---|---|---|---|
| UI-01 | Open home; explore existing sections; search laptops in Coimbatore; apply retailer and Peelamedu; reset; choose Industrial Supplies. | Original layout intact; 14 category tiles; one match; 12 Industrial Supplies; no JS errors. | Pending |
| UI-02 | Save first listing; open Saved; refresh; open Saved again; submit demo enquiry; remove bookmark. | One saved card persists; local confirmation; removal gives empty saved state. | Pending |
| UI-03 | Load more; sort by rating; search unmatchablexyz; browse all. | 18 cards, sorted ratings, empty state, reset to 168. | Pending |
| UI-04 | Scroll to half and bottom; click Categories. | Sticky header at top; progress 0%, 50%, 100%; anchor not obscured. | Pending |
| UI-05 | Use 390px viewport; open/close menu; open filters; choose Chennai. | Menu closes after navigation; 28 results; no horizontal page overflow. | Pending |
| UI-06 | Search spaces, !!!, LAPTOPS and Accessories!, lap in Coimbatore. | 28, 0, 1, 1 results respectively. | Pending |
| UI-07 | Select Coimbatore/Peelamedu, change to Chennai, clear city. | Old locality reset; hero city synced; 28 then 168 results. | Pending |
| UI-08 | Enter unsent draft; Reset; choose reviews sort; remove sort; Delhi + gift; clear query and Clear all. | No draft left; recommended restored; 28 then 168 results. | Pending |
| UI-09 | Choose Groceries; load more; choose Coimbatore; reset. | 9 then 12 unique cards, no load button at end; two then nine visible cards. | Pending |
| UI-10 | Compare one, two, three; attempt fourth; open; Escape; deselect, replace, clear. | One cannot open; three columns plus labels; fourth disabled; close/replace/clear works. | Pending |
| UI-11 | Compare Grocery, switch to Electronics, select another, open. | Both original listing identities displayed despite filter change. | Pending |
| UI-12 | Seed storage with duplicate saved ID, unknown ID and number. | Header count one; one saved card. | Pending |
| UI-13 | Block localStorage; save a business. | Warning shown; saved count updated in session. | Pending |
| UI-14 | Open enquiry; blank and spaces; fill 500 chars and try extra character. | Submit initially disabled; max 500; one local record and success. | Pending |
| UI-15 | Seed invalid enquiry JSON; submit valid demo enquiry. | Error shown, no success, no data overwritten. | Pending |
| UI-16 | At 390px, compare three; scroll table; close. | Table scrolls within dialog; no page overflow; closes. | Pending |
| UI-17 | Check max length in both search inputs; enter 120 chars and attempt extra. | Both max lengths 120; extra character not accepted. | Pending |
| UI-18 | Use hero shortcut; laptops + Coimbatore + Electronics + 10 units; select Prepare enquiry; save. | Match appears; requirement and quantity are prefilled; demo only confirmation. | Pending |
| UI-19 | Submit spaces and punctuation; change to rice (5 kg); view all; open enquiry; clear. | No false matches; old results clear on edit; directory matches and prefilled enquiry; form reset. | Pending |
| UI-20 | Fixed 02:00 IST; city + Open now quick filter; inspect hotels and details; remove chip. | Only hotels; correct sample schedule; synchronized checkbox, cleared filter restores 28. | Pending |
| UI-21 | At 390px, use requirement form and inspect matches. | Form and results fit without horizontal page overflow. | Pending |

## Independent desktop-browser smoke checks

Performed on the enhanced preview with existing demo data. These observations are separate from the automated totals above.

| Test | Observed outcome | Status |
|---|---|---|
| Default directory | 168 results, 14 categories, nine initially visible cards; existing hero/header present. | Pass |
| Special-character query | !!! gives zero results and helpful empty-state message. | Pass |
| City + mixed-case keyword | Coimbatore + '  LAPTOPS  ' gives Pixelnest Electronics, one result; applied chips shown. | Pass |
| Clear search and city | Clear all returned the unfiltered view after keyword+city filtering. | Pass |
| Compare selection | One selected count shown; three selections; fourth checkbox disabled. | Pass |
| Compare dialog | Three selected names shown; correct attributes, distinct units, close and clear controls. | Pass |
| Demo enquiry validation | Blank and whitespace disable submit; valid sample text enables it. | Pass |
| Demo enquiry save | Success with generated demo reference and explicit no-real-message notice. | Pass |
| Bookmarks | Saved count increased, remained after refresh; Saved view showed the two pre-existing/new saved items. | Pass |
| Remove saved filter / load more | Removing Saved filter restored 168; Load more increased 9 to 18 cards. | Pass |

## Additional desktop smoke checks (guided sourcing and availability)

| Test | Observed outcome | Status |
|---|---|---|
| Search requirement | Laptops + Coimbatore + Electronics matched Pixelnest Electronics; 10 units retained. | Pass |
| Prepare direct enquiry | Product and quantity prefilled; valid save returned a demo-only reference. | Pass |
| Punctuation and clearing | !!! returned an empty result; Clear requirement reset the form. | Pass |
| Open now filter | At the observed daytime all 28 Coimbatore listings matched sample hours; nine visible cards displayed Open now and no closed cards. | Pass |
| Quick rating filter | 4.0+ immediately showed 21 Coimbatore results. | Pass |
| View all matches | Rice showed 12 results; top three preview cards; directory enquiry retained rice and 5 kg. | Pass |

## Additional manual acceptance checks (not yet run)

These are recommended for release testing, rather than claims that every possible edge case is tested.

| ID | Test steps | Expected result | Status |
|---|---|---|---|
| MAN-01 | Test 320, 390, 768, 1024 and 1440px screens; rotate phone. | Readable cards, usable filters/header, comparison scrolls inside dialog without page overflow. | Pending |
| MAN-02 | Repeat key search, comparison, bookmark and enquiry flows in Edge, Firefox, Safari and Android/iOS browsers where available. | Consistent core functionality; no blocking layout or script errors. | Pending |
| MAN-03 | Navigate only with Tab, Shift+Tab, Enter, Space, Escape; zoom to 200%. | Visible focus; inputs and dialogs usable; focus restored on close. | Pending |
| MAN-04 | Disable WebGL and enable reduced motion; visit story/globe sections. | Graceful fallback; directory still works; no animation-dependent controls. | Pending |
| MAN-05 | Rapidly toggle categories, cities, bookmarks and compare selections; refresh. | No stale/duplicate results; bookmarks persist; comparison resets for new page session. | Pending |
| MAN-06 | Throttle network, hard refresh, navigate directly to /zonemarketplace/ and anchors. | App and assets load, direct paths work, no blank screen. | Pending |
| MAN-07 | On separate development test profile, exceed storage quota; retry after restoring storage. | No false success or crash; warning and recovery. | Pending |
| MAN-08 | After approved Railway deployment, open public URL and repeat smoke checks on actual domain. | Build assets and core flows work on Railway; no production changes before approval. | Pending |

## Reproduction commands (Windows PowerShell)

```powershell
npm ci
npm run build
npm run test:unit
npx playwright install chromium
npm run test:e2e -- --reporter=html
npx playwright show-report
```

`npm test` runs build, unit and browser tests together. Node.js 22.6+ (prefer latest Node.js 22 LTS or newer) is needed for native TypeScript test execution.

## Limitations

This is a frontend prototype. Real vendor verification, user accounts, backend/API failures, database integration, real-time contacts, actual payment processing, live verified business hours, vendor replies to requirements, GPS/distance search, concurrent server requests, and production load/security testing are outside the current implementation. The demo form writes only to the device's browser storage. Full cross-browser/mobile sign-off and Railway smoke testing remain pending.

## Competitor feature comparison — implementation rationale

- [IndiaMART product search](https://help.indiamart.com/buyer/search-a-product-2/) and [buy requirement](https://help.indiamart.com/knowledge-base/buy-requirement/): source products and provide details to suppliers. ZONE adapts the idea to a local requirement matcher that pre-populates an enquiry to the chosen fictional business; it does not actually broadcast requests.
- [Justdial local directory](https://www.justdial.com/) and [listing example showing ratings and opening hours](https://www.justdial.com/Chennai/Chemists-in-Karpagam-Avenue/nct-10096237): local discovery, business details and time-of-day availability. ZONE adds sample IST opening hours and quick filters without claiming actual opening status.
- ZONE retains its own branding, landing-page design, direct connection approach, city/category directory, bookmarks and comparison, with all data fictional.
