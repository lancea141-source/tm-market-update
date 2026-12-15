/**
 * MARKET UPDATE PIPELINE — Lance the Realtor (multi-location)
 * File: MarketPipeline_v49.2.gs
 * VERSION — see const VERSION below (the banner is not the source of truth)
 * ------------------------------------------------
 * CHANGELOG
 *  v48.2.5 (Nov 17, 2026) — v48.2.4 contact update plus four small fixes:
 *   1. MODEL GRADE uses the typical (median) lean, so one or two outliers
 *      can't swing it, and calls a group a "model issue" only when the rest
 *      of the homes don't share its lean. A group leaning the other way is
 *      named as an exception (e.g. $1M+ underpriced while the rest ran high).
 *   2. Report Card wording: each month compared only with the month right
 *      before; "tag the cause" removed; "(no subdivision yet)" no longer
 *      shown as a neighborhood.
 *   3. WORTH A LOOK: the market's current lean is taken out of the estimate
 *      before the gap is measured; list split into 🟢 FRESH (≤30 days on
 *      market — the real leads) and ⏳ SITTING, fresh first.
 *   4. SITEMAP: sitemap.xml rebuilt on every live publish from every public
 *      report page in the repo (cma/, townhome-investment/, backups/,
 *      assets/, test*, leads-* left out).
 *  v48.2.4 CONTACT EVERYWHERE (Nov 17, 2026) — the reports are a marketing piece.
 *   1. Top contact bar on every published page (report, past months, CMA
 *      rates, compare): headshot · name · brokerage · phone in large type ·
 *      📞 Call and 💬 Text buttons (tap to dial / open Messages).
 *   2. Sticky Call / Text bar fixed to the bottom of phone screens.
 *   3. Mid-page "Call or text Lance" block after Market direction (and on
 *      the CMA rates page).
 *   4. Full contact card at the bottom: headshot, name, brokerage, phone,
 *      email, website, Linktree, Call / Text / "What's my home worth?".
 *   Headshot: assets/lance-headshot-400.jpg and -square.jpg in the repo
 *   (CONFIG.headshotUrl overrides). Nothing else changed.
 *  v48.2.3 MARKET DIRECTION EVERYWHERE (Nov 15, 2026)
 *   1. 📈 Report Card tab in every market sheet (right after ▶ Run), rebuilt
 *      on every run: MARKET DIRECTION · MODEL GRADE · how we did · what was
 *      good · what was bad · what to do next, then the market measures, then
 *      the detail. Built even when the Registry cannot be reached.
 *   2. The verdict is on the ▶ Run tab: in every result line and in the
 *      header line. Result lines also show the run time (⏱).
 *   3. Public "Market direction" section under the Market Index — headline,
 *      the plain numbers vs. the same months a year ago, one line each for
 *      sellers and buyers. Market facts only. Switch: 🧭 Toggle Public Market
 *      Direction (off by default).
 *   4. Short Instagram / TikTok script (30–45 sec) at the top of the Script
 *      tab, with on-screen text and a caption — built from the same numbers.
 *   5. The list-price measure is rebuilt on the FIRST asking price: how far
 *      below it homes sold, how many sellers cut, and the size of the cut
 *      (the final list price hides price cuts). Resale homes only.
 *   6. Two verdicts instead of one, worded the same everywhere: MARKET
 *      DIRECTION (market facts) and MODEL GRADE (our estimates, private).
 *  v48.2.2 ONE MODEL + CANARY + WORTH A LOOK (Nov 15, 2026)
 *   1. ONE MODEL ON EVERY PAGE — the separate 5-component "pricing model" is
 *      retired. The report's "what a square foot is worth" card and the
 *      anchor formula are now read off the CMA model, so they match the
 *      adjustment table.
 *   2. HOA fee can never come out positive (a higher fee never adds value);
 *      when the sales say otherwise it shows "don't adjust".
 *   3. 📈 Report Card "0 · Summary": how we did · what was good · what was bad
 *      · a VERDICT — 🟢 on track / 🟡 model issue / 🔴 market shift / ⚪ too few
 *      closings — with every signal behind it (recent sales vs. the trend,
 *      sold-to-list, days on market, our own misses, listings priced below
 *      the model). The verdict is logged monthly in 📈 Report Card History.
 *   4. 🟢 WORTH A LOOK — active listings priced more than 2× the model's
 *      typical miss below its estimate: green rows + "Deal Flag" column on
 *      🎯 Listing Estimates, a 🟢 Worth a Look tab, and the top 10 on the
 *      Registry report card. Private. The public report can show the COUNT
 *      only, behind 🟢 Toggle Public Deal Count (off by default).
 *  v48.2.1 FIX (Nov 15, 2026) — the "recent 3-month shift" candidate counted
 *   its sales before the model's reference date was set, so on a fresh run it
 *   saw 0 recent sales and was never tested. The date is now set first.
 *   Nothing else changed from v48.2.
 *  v48.2 PRICING RULES + MODEL REPORT CARD (Nov 15, 2026)
 *   1. RULE 1 — a basement never prices above above-grade space and unfinished
 *      never above finished: main ≥ upper ≥ finished basement ≥ unfinished
 *      basement ≥ $0. Solved inside the fit (the other rates adjust to it),
 *      not clipped afterwards. Basements are shown as a share of the
 *      above-grade rate. The table's basement rows now come from the same
 *      model as the main/upper rows.
 *   2. RULE 2 — nothing that adds to a home is ever negative (sqft, lot,
 *      walkout, garage, baths, ADU, view, updated, pool …).
 *   3. RULE 3 — a negative rate is shown only when the sales justify it: its
 *      range stays below zero and it is negative in every test group.
 *      A rate that fails is LEFT OUT of the model and shown as "don't adjust".
 *      A positive rate with a wide range is kept (labelled ROUGH) only when
 *      leaving it out prices unseen sales worse.
 *   4. The same rules apply to the CMA table, the anchor formula and the
 *      percent-based listing-estimate model.
 *   5. Plain-English note on every negative rate: why, how to use it in a
 *      CMA, the evidence.
 *   6. FULL neighborhood / school / zip tables — every area with its sale
 *      count and range; unreliable areas are pooled with the rest.
 *   7. New candidate: RECENT MARKET SHIFT (last 3 months vs. the long-run
 *      trend) — the straight-line trend cannot see a recent turn.
 *   8. ✅ Check Setup "Pricing rules" line · rule outcome on every row of the
 *      Registry "📐 Rate History" · lean-by-price check on unseen sales.
 *   9. 📈 MODEL REPORT CARD (Registry) — one short page per market: grade,
 *      trend, by model version, where we miss, 5 biggest misses with a
 *      "Cause" column you fill in (kept across rebuilds), model health, next
 *      look. "📈 Report Card History" keeps one row per market per month.
 * ------------------------------------------------
 *  v48.1 ACCURACY RELEASE — SCORECARD + SMARTER MODEL + NEW EXPORT FIELDS (Nov 14, 2026)
 *   1. 📊 MODEL SCORECARD — month-by-month estimate vs. sold (by closing month),
 *      per-home detail (first estimate, last estimate, list, sold, concessions),
 *      a list-price baseline to beat, and a Model Version stamp on every
 *      estimate. Written to 📊 Model Accuracy AND to the Lance Project Registry
 *      tabs "📊 Model Scorecard" / "📊 Scorecard Detail" (private) every build.
 *   2. MODEL SELECTION BY CROSS-VALIDATION — replaces the 3-month holdout
 *      (which needed 15 recent sales and could never run on a small market).
 *      Every sale is predicted by a model that never saw it (rotating groups).
 *      Candidates: neighborhood, elementary-school area, zip, ADU, valley/lake
 *      view, cul-de-sac, corner lot, RV parking, updated/remodeled, private
 *      pool, main-floor primary, daylight-only basement, basement entrance,
 *      55+ community. A candidate is kept only if it lowers the error.
 *   3. PERCENT-BASED (LOG) MODEL for 🎯 Listing Estimates only — used when it
 *      beats the dollar model in the same test. CMA rates stay in fixed dollars.
 *   4. PRICE RANGE — the percent-based estimate model trains on sales up to
 *      $2.5M. CMA dollar rates stay on sales ≤ $1.5M (testing on TM and Lehi
 *      showed a higher cap makes the dollar rates unstable). Training on price
 *      net of concessions was tested and NOT adopted (no accuracy gain);
 *      concessions are recorded on each scorecard row instead.
 *   5. TRUST RANGE on every CMA rate ("likely $115–$140"); monthly rate history
 *      logged to the Registry tab "📐 Rate History" on each live publish.
 *   6. NEW EXPORT FIELDS stored and used (129-field export): Property Type,
 *      schools, Sold Terms, Senior Community, HOA Terms (fees converted to
 *      monthly), Community Pool?, Pool, Spa?, Primary Bedroom Floor, main-floor
 *      and basement room counts, Front Facing, Withdrawn Date, Garage/Parking.
 *      Condition Flags are derived from Public Remarks + Interior Features at
 *      import (the remarks themselves are still never stored).
 *   7. PRICE REDUCTIONS from Original vs. List price (the MLS Price Reduction
 *      Date field is always blank). FINANCING MIX row from Sold Terms.
 *   8. 🎥 VIDEO LINK PER MONTH, phone-safe — paste the link in the ▶ Run tab;
 *      it is saved for that report month and the month is republished.
 *   9. FIXES — YouTube channel → @LocalwithLance · Market Index gets a
 *      "Balanced" band (45–55) · Construction Status codes decoded (and the
 *      12/31/1899 date artifact repaired) · public track-record line is OFF
 *      unless switched on · test folder name auto-cleaned · 🆕 New Market
 *      removes more copied leftovers · safer leftover-tabs hint · Import &
 *      Build warns when open listings were not in the paste · clearer
 *      "▶ Run Report for Market" message on single-market sheets.
 *  10. MIXED EXPORT LAYOUTS — every header row inside a paste re-maps the
 *      columns for the rows under it, so an older export stacked with the
 *      129-field export no longer shifts values into the wrong columns.
 * ------------------------------------------------
 *  v48.0 GENERIC MARKETS + ONE-BUTTON SETUP + SHARED LIBRARY (Oct 10, 2026)
 *   1. NO TM DEFAULT — the code no longer assumes Traverse Mountain. A sheet
 *      with no market set shows "⚠️ No market set" and cannot publish.
 *      Menu is now 📊 Market Report; Run header shows the sheet's market.
 *      A sheet with exactly one market in 🏙️ Markets adopts it automatically.
 *   2. 🆕 NEW MARKET (one button, desktop) — on a copied sheet: sets the
 *      market FIRST, unlinks + trashes copied Google Forms, deletes Form
 *      Responses / scratch / old generated tabs, clears old data, arms the
 *      Run-tab checkboxes, and imports the Paste tab if it has data.
 *      No ERASE typing, no per-tab YES/NO.
 *   3. SHARED GITHUB TOKEN — in library mode the token lives once in the
 *      library's Script Properties (shared by every sheet). 🔑 Test GitHub
 *      Token (phone-safe) checks it live, reads its expiry, and logs ✓/✗ +
 *      expiry to the Project Registry tab "🔑 Token Status" (never the key).
 *      Check Setup + pre-publish checks warn 14 days before expiry.
 *   4. IMPORT WARNINGS — a paste of exactly 600 rows (WFRMLS export cap) and
 *      a paste missing model fields (Sold Price, Year Built, floor sqft —
 *      e.g. the showing export) are called out. First import on a new
 *      market adopts its cities (no false out-of-area warnings).
 *   5. MONTHS OF SUPPLY on the 3-month sales pace (headline); the 12-month
 *      pace is shown underneath.
 *   6. SEGMENTS — Single family · Attached (Townhome / Condo / Twin home,
 *      each on its own line at 10+ sales in 12 mo, else combined) ·
 *      Manufactured/Mobile · Cabin. Twins were counted as single family.
 *   7. CITY BREAKDOWN — multi-city markets get a by-town table (towns with
 *      10+ sales in 12 months).
 *   8. SMALL-SAMPLE GUARD — headline/segment stats on <10 sales are labeled
 *      "small sample"; <5 are hidden.
 *   9. CMA — Attached model (town/condo/twin) with type adjustments, HOA fee
 *      and condo floor level when the data supports them; Manufactured/
 *      Mobile model with acreage; cabin adjustment in the SFH model;
 *      parcels over 40 acres kept out of the models. A model without enough
 *      data shows "N of M sales needed — use $X/sqft" instead of vanishing.
 *      🎯 Listing Estimates price each listing with its type's model.
 *  10. TEST PUBLISH FOLDER — 🧪 Set Test Publish Folder (desktop) routes every
 *      publish to e.g. test-v48/ so live pages are never touched in testing.
 *  11. Logo falls back to the public Drive URL if the embed fails; Markets
 *      and Compare Script tabs hidden with the other admin tabs.
 * ------------------------------------------------
 *  v47.1 FIXES (Oct 4, 2026)
 *   1. SELLER CONCESSIONS — WFRMLS leaves Sold Concessions BLANK when there
 *      were none. On sold rows from the residential report (identified by
 *      having an Office value) a blank now counts as $0, so "% of sales
 *      with concessions" is real (Lehi Sept: ~60%, was wrongly 100%).
 *      Rows from the old export (no Office) stay unknown and are not counted.
 *   2. BUILDER ALIASES — Arive Realty, Fieldstone Realty, Symphony Homes,
 *      Edge Homes Utah LLC, Perry Multifamily, Ivory Homes LTD built in.
 *   3. CONSTRUCTION STATUS CODES — WFRMLS exports codes, not text. Codes
 *      1 and 2 (seen only on 2025–2027 builds) = new construction; any
 *      other numeric code falls back to Year Built, so an unknown code can
 *      never mislabel a resale home as new construction.
 * ------------------------------------------------
 *  v47.0 SMART FEATURES — USE THE DATA WHEN IT'S THERE, NEVER BREAK WHEN IT ISN'T
 *   Every feature below checks its own data coverage and turns itself on
 *   or off. ✅ Check Setup → FEATURES shows each one as ON or WAITING with
 *   the coverage it found. The public page only shows sections whose data
 *   is ready. (Includes everything from v46.0 — deploy v47.0 directly.)
 *   1. BUILDER DETECTION v2 — new construction only. Order: Owner → Office →
 *      Public Remarks → Sold Office; a field only counts when it MATCHES a
 *      known builder (a generic brokerage like "KW Westfield" is never
 *      called a builder). Builder list = built-in aliases (from the
 *      Townhome pipeline) + the Townhome sheet's 📇 Verified Builders and
 *      📋 Builder Directory, read live (falls back to built-in if that
 *      sheet can't be reached) + optional extra aliases in ⚙️ Lookups.
 *      Unmatched → "Unknown builder", its Office listed in Check Setup.
 *      New "Builder Source" column records which field matched.
 *   2. NEW CONSTRUCTION TEST — Year Built ≥ 2024 OR Construction Status
 *      not finished (Under Construction / To Be Built / Proposed).
 *   3. EXACT HISTORY DATES — Status Change, Canceled and Reinstated dates
 *      are used when present (estimated from Entry Date + DOM otherwise).
 *   4. NEIGHBORHOOD CONTROLS (CMA, SFH + townhome) — when 80%+ of model
 *      sales have a Subdivision: subdivisions with 15+ sales get their own
 *      adjustment, the rest pool. ⚙️ Lookups Section mapping overrides.
 *   5. ADU PREMIUM — when 80%+ of model sales report ADU status and there
 *      are 10+ ADU sales: flat $ value of a separate living unit.
 *   6. MODEL SELECTION (holdout test) — candidate models (base, +area,
 *      +ADU, both) are fit on older sales and scored on the most recent 3
 *      months. A candidate must beat base by 1+ point; base wins ties. Shown on the
 *      CMA tab, Model Accuracy, and cma-rates.
 *   7. GUARDRAILS — implausible rates are flagged with a plain reason
 *      (age effect too large, negative structural rate, unfinished >
 *      finished basement, oversized lot rate). Flagged, never hidden.
 *   8. REPORT SECTIONS (gated) — Seller concessions (50%+ coverage), Deal
 *      timeline (listed→contract, contract→close; 50%+), Builder breakdown
 *      (60%+ of new-con sales identified, 5+ sales).
 *   9. ACCURACY LINE on cma-rates once 20+ tracked listings have closed.
 *  10. NEW STORED FIELDS — Construction Status, Sold Office, Status Change
 *      Date, Canceled Date, Reinstated Date, ADU On Property, ADU Separate
 *      Entrance/Kitchen, ADU Type, ADU Rent, HOA?, HOA Rental Cap, HOA
 *      Amenities, Builder Source.
 * ------------------------------------------------
 *  v46.0 DATA LAYER + SAFETY + TAB CLEANUP (Oct 2, 2026)
 *   1. MERGE-ONLY UPSERT — a paste now only overwrites the columns it
 *      actually contains. Pasting the residential export (no per-floor
 *      sqft) can no longer blank Main/Second Floor sqft and break the
 *      CMA model (the Oct 1 TM incident). Both exports can be pasted,
 *      in either order; each fills its own fields. Ingest now runs fully
 *      in memory and writes Data back in one call (fast on Lehi-size data).
 *   2. NEW FIELDS — Under Contract Date, Listing Agreement Date, Tax ID,
 *      GLA, Subdivision, Zip, County, Lot Facts, Sold Concessions, HOA,
 *      Special Listing Conditions, 3rd-Party Review, Kitchens, Pool,
 *      Patios, Decks, Fireplaces, Solar Ownership, Carport, Office, Agent.
 *      Agent Remarks / Owner / Public Remarks are NEVER stored.
 *   3. BUILDER DETECTION — new construction only. Reads an explicit
 *      Builder field if present, else matches Owner/Office/Public Remarks
 *      against the builder list in ⚙️ Lookups. Unmatched corporate owners
 *      are stored as "<name> (unconfirmed)". Individuals are never stored.
 *   4. 🗂 HISTORY (hidden) — append-only event log: listed, contract,
 *      sold, status changes, price changes, off-market. Seeded once from
 *      Entry Date + DOM on every Data row. Backfilled months now use the
 *      inventory that actually existed that month (from the month of the
 *      first full actives import onward) instead of today's.
 *   5. DATA QUALITY FLAGS — sold-before-listed, garage > 8, sold < 60% or
 *      > 115% of list, distressed (REO/short sale/3rd-party review).
 *      Flagged rows are excluded from the CMA/Pricing models but still
 *      counted in every published stat. Stored in the Data Flags column.
 *   6. HEADER-ROW GUARD — stray header rows inside Data (from pasting
 *      directly into Data) are removed on import and ignored everywhere.
 *      🧹 Refresh Active Snapshot no longer fails on a bad timestamp.
 *   7. LISTING ESTIMATES FIX — Report Month is stored as text, so Sheets
 *      can't auto-convert "2026-09" into a date. Re-runs in the same
 *      month now update rows instead of duplicating them; sold close-outs
 *      happen once. Existing duplicates cleaned on migration.
 *   8. 📊 MODEL ACCURACY (automatic) — every build compares each tracked
 *      listing's last estimate to its actual sold price: overall, by
 *      model, price band, age, subdivision. Dashboard shows the last-6-
 *      month line. (Champion/challenger + publishing = v46.1.)
 *   9. PRE-PUBLISH CHECKS — live publishes stop with a plain-language
 *      reason if: no sales in the report month, CMA model failed (when it
 *      built last time), Main Floor sqft coverage < 80%, or stray header
 *      rows exist. Warnings (not blockers): active count jump > 40%,
 *      out-of-area cities, flagged rows, mix shift.
 *  10. 🚀 MONTHLY RUN — one checkbox: import → refresh stale listings
 *      (only when the paste looks like a full current export) → rebuild
 *      → checks → publish. No pop-up dialogs, so it works from iPhone.
 *  11. MIX-SHIFT WARNING — when the all-sales median and resale price
 *      momentum move in opposite directions by 5%+, Dashboard, script,
 *      and the public page say it's a change in WHICH homes sold.
 *  12. TAB CLEANUP (one-time migration) — Stats, ReadMe removed; Pricing
 *      Model merged into 📐 CMA Adjustments; Import Log merged into Run
 *      Log; a tab named "git hub" holding a token is deleted; Data, Run
 *      Log, History, Lookups hidden. Mid-Month Check, Markets, Compare
 *      Script are created only when used.
 *  13. RAW EXPORT COPIES — every import saves the raw paste as CSV to
 *      Drive: MLS Exports/<market>/. Toggle on the ▶ Run tab.
 *  14. LIBRARY-READY — runs exactly as before when pasted into a sheet.
 *      Can also be deployed once as an Apps Script Library (identifier
 *      MarketLib) with the v46.0 shim in each sheet; per-sheet settings,
 *      cache, and triggers stay per-sheet via setContext().
 * ------------------------------------------------
 *  v45.0 status normalization, 7-block script, sign-off, batch backfill,
 *        live-month auto-archive, tab audit, token scan, out-of-scope city
 *        flags, chat link, past-reports URL, month-anchored models.
 *  v44.0 format lock + 🏙️ Markets.  v43.x time trend, bedrooms removed.
 *  v42.x Listing Estimates, manufactured exclusion.  v41.x upsert ingest.
 *  v40.0 header-name parsing, Run Log.  v39 month-anchored reports.
 *  (Full v24–v45 notes: see MarketPipeline_v45.0 file / prior versions.)
 * ------------------------------------------------
 *  v49.2 AREA MARKETS: a 🏙️ Markets row can carry a Boundary (KML polygon) — the report covers
 *        only homes whose parcel point falls inside it (e.g. Eagle Mountain City Center / The
 *        Ranches). Approximate-GPS homes go by their subdivision's majority area, else are left
 *        out and counted (quality.areaFlagged); homes within 50 m of the line are counted.
 *  v49.1 parcel GPS fix: downloads only the parcels in the sheet's cities (Eagle Mountain
 *        23k instead of Utah County's 286k), stops at ~3.5 min so it never hits Google's limit
 *        and keeps what it found, progress toasts, 📍 Fill Parcel GPS checkbox on ▶ Run (phone).
 *  v49.0 website data: data.json schemaVersion 2 (period, labels, direction, supply, deal,
 *        ppsfBySegment, monthly, quality, segmentsByBand, geo, videoUrl) on the live page and every
 *        history month · areas.json manifest · guards (labels, incomplete runs, backfill never
 *        touches the live page, no-change runs make no commit, GitHub retry ×3) · parcel GPS
 *        (Lat/Lon/GeoSource, 📍 Fill Parcel GPS) · month picker on ▶ Run Report for Market ·
 *        compare page reads areas.json + report branding · comps.csv → private market-data
 *        repo (OFF until 🔑 Set Market-Data Token).
 * VERSIONING: major/visible features bump the SECOND digit (v46.0 → v47.0);
 * small fixes stay in the THIRD digit (v46.0 → v46.1).
 */

const VERSION = 'v49.2';

// ============================================================
// v46.0 — CONTEXT (bound script OR library). When used as a library,
// the sheet's shim calls setContext() with its own Properties, Cache,
// script id and trigger list, so each sheet keeps its own token,
// location, lead form, cache — nothing is shared through the library.
// ============================================================
let CTX_ = null;
function setContext(ctx) { CTX_ = ctx || null; applyLocation_(); applyVideoUrl_(); }
function props_() { return (CTX_ && CTX_.props) || PropertiesService.getScriptProperties(); }
function cache_() { return (CTX_ && CTX_.cache) || CacheService.getScriptCache(); }
function scriptId_() { return (CTX_ && CTX_.scriptId) || ScriptApp.getScriptId(); }
function isLibraryMode_() { return !!(CTX_ && CTX_.props); }
function triggerNames_() {
  if (CTX_ && CTX_.triggers) return CTX_.triggers;
  try { return ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction()); } catch (e) { return []; }
}
function ui_() { try { return SpreadsheetApp.getUi(); } catch (e) { return null; } }
function tz_() { return Session.getScriptTimeZone(); }

// Graduated index labels — no hard "seller's/buyer's" flip at one point
// v48.1 — a BALANCED band around the midpoint (50 used to read "Leaning sellers")
function idxLabel_(i) {
  return i >= 65 ? "Strong seller's market" : i >= 56 ? 'Leaning sellers'
       : i >= 45 ? 'Balanced' : i >= 35 ? 'Leaning buyers' : "Buyer's market";
}

function bottomLine_(s) {
  if (s.moi == null) return '';
  const tight = s.moi < 4, high = s.moi > 6;
  if (tight && s.index >= 65) return 'Both agree — a true seller\'s market.';
  if (tight && s.index >= 56) return 'Sellers hold the structural leverage — but buyers have more breathing room than the supply number alone suggests.';
  if (tight && s.index >= 45) return 'Supply is tight, but pace and pricing signals are balanced — sellers have the inventory edge, not a runaway market.';
  if (tight) return 'Tight supply but soft demand signals — watch which one blinks first.';
  if (high && s.index < 45) return 'Both agree — buyers hold the leverage.';
  return 'Near equilibrium — read both numbers together.';
}

function reconcile_(s) {
  if (s.moi == null) return '';
  const mos = s.moi.toFixed(1);
  const supplyTight = s.moi < 4, supplyHigh = s.moi > 6;
  if (supplyTight && s.index >= 65)
    return 'Both measures agree: supply is tight at ' + mos + ' months AND the broader signals are hot. A true seller\'s market.';
  if (supplyTight && s.index >= 45 && s.index < 56)
    return 'Why the two ratings read differently: inventory alone (' + mos + ' months) says seller\'s market, but the ' + CONFIG.farmShort +
      ' Index — which adds sales pace, price momentum and negotiation signals — reads balanced. Sellers have the inventory edge; it is not a runaway market.';
  if (supplyTight && s.index >= 56)
    return 'Why the two ratings read differently: Months of Supply looks only at inventory — at ' + mos +
      ' months, supply alone says seller\'s market. The ' + CONFIG.farmShort + ' Index also weighs sales pace, price momentum, and negotiation ' +
      'signals, which are running cooler. Translation: sellers hold the structural leverage, but buyers have more ' +
      'breathing room than the supply number alone suggests.';
  if (supplyTight)
    return 'The measures disagree: inventory is scarce (' + mos + ' months — seller\'s side), but pace, price momentum, ' +
      'and negotiation signals currently favor buyers. Tight supply with soft demand — watch which one blinks first.';
  if (supplyHigh && s.index < 45)
    return 'Both measures agree: buyers hold the leverage — supply is high and the broader signals confirm it.';
  return 'Supply sits near the balanced band; the ' + CONFIG.farmShort + ' Index adds pace and price signals for the fuller picture. Read them together.';
}

// ============================================================
// CANONICAL FIELDS. v46.0 appends the residential-export fields plus two
// derived columns (Builder, Data Flags). Existing Data tabs self-heal:
// ensureDataHeaderCurrent_() appends missing columns, never reorders.
// ============================================================
const DATA_HEADERS_CANON = ['Sold Date','Entry Date','Sold Price','Status','List Price','Original List Price',
  'MLS#','DOM','Time Under Contract','Total Square Feet','Main Floor Square Feet',
  'Second Floor Square Feet','Third Floor Square Feet','Fourth Floor Square Feet',
  'Basement Square Feet','Basement 2 Square Feet','Basement 3 Square Feet','Basement',
  'Basement Finished','ADU Square Feet','Price Per Square Foot','Address','City','Style',
  'Total Half Bathrooms','Total Three-quarter Bathrooms','Total Full Bathrooms','Total Bedrooms',
  'Total Bathrooms','Solar?','Year Built','Effective Year Built','Acres','Garage Capacity',
  // v46.0
  'Under Contract Date','Effective Date Of The Listing Agreement','Tax ID','Gross Living Area (GLA)',
  'Subdivision','Zip','County','Lot Facts','Sold Concessions','HOA Fee','Special Listing Conditions',
  'Offer Under 3rd Party Review','Total Kitchens','Pool?','Patios','Decks','Total Fireplaces',
  'Solar Ownership','Carport Capacity','Office','Agent','Builder','Data Flags',
  // v47.0
  'Construction Status','Sold Office','Status Change Date','Canceled Date','Reinstated Date',
  'ADU On Property','ADU Separate Entrance','ADU Separate Kitchen','ADU Type','ADU Rent',
  'HOA?','HOA Rental Cap','HOA Amenities','Builder Source',
  // v48.1 — 129-field export
  'Property Type','Elementary School','Junior High School','Senior High School','School District',
  'Sold Terms','Senior Community','HOA Terms','Community Pool?','Pool','Spa?','Primary Bedroom Floor',
  'Main Floor Bedrooms','Main Floor Full Bathrooms','Main Floor Three-quarter Bathrooms','Main Floor Half Bathrooms',
  'Basement Bedrooms','Basement Full Bathrooms','Basement Kitchen','Front Facing','Withdrawn Date','Garage/Parking',
  'Short Term Rental','Maintenance Free','No Assigned Parcel #','Sold Agent','Condition Flags',
  // v49.0
  'Expiration Date','ADU Beds','ADU Baths','Lat','Lon','GeoSource'];

const DATE_FIELD_NAMES = ['Sold Date', 'Entry Date', 'Imported', 'Under Contract Date', 'Effective Date Of The Listing Agreement',
  'Status Change Date', 'Canceled Date', 'Reinstated Date', 'Withdrawn Date', 'Expiration Date'];
const TEXT_FIELD_NAMES = ['Status', 'MLS#', 'Basement', 'Address', 'City', 'Style', 'Solar?',
  'Tax ID', 'Subdivision', 'Zip', 'County', 'Lot Facts', 'Special Listing Conditions', 'Offer Under 3rd Party Review',
  'Pool?', 'Patios', 'Decks', 'Solar Ownership', 'Office', 'Agent', 'Builder', 'Data Flags',
  'Construction Status', 'Sold Office', 'ADU On Property', 'ADU Separate Entrance', 'ADU Separate Kitchen', 'ADU Type',
  'HOA?', 'HOA Rental Cap', 'HOA Amenities', 'Builder Source',
  // v48.1
  'Property Type', 'Elementary School', 'Junior High School', 'Senior High School', 'School District', 'Sold Terms',
  'Senior Community', 'HOA Terms', 'Community Pool?', 'Pool', 'Spa?', 'Primary Bedroom Floor', 'Basement Kitchen',
  'Front Facing', 'Garage/Parking', 'Short Term Rental', 'Maintenance Free', 'No Assigned Parcel #', 'Sold Agent', 'Condition Flags', 'GeoSource'];

const HEADER_ALIASES = {
  'MLS #': 'MLS#', 'MLS': 'MLS#', 'ML#': 'MLS#',
  'Sts': 'Status', 'Stat': 'Status',
  'Close Price': 'Sold Price', 'Sale Price': 'Sold Price', 'Closed Price': 'Sold Price',
  'Close Date': 'Sold Date', 'Sale Date': 'Sold Date', 'Closed Date': 'Sold Date',
  'Current Price': 'List Price', 'LP': 'List Price',
  'Orig List Price': 'Original List Price', 'OLP': 'Original List Price',
  'Days on Market': 'DOM', 'CDOM': 'DOM',
  'Sqft': 'Total Square Feet', 'Square Feet': 'Total Square Feet', 'SqFt': 'Total Square Feet',
  'Beds': 'Total Bedrooms', 'Bedrooms': 'Total Bedrooms',
  'Baths': 'Total Bathrooms', 'Bathrooms': 'Total Bathrooms',
  'Garage': 'Garage Capacity', 'Garage Spaces': 'Garage Capacity',
  // v46.0
  'GLA': 'Gross Living Area (GLA)', 'Gross Living Area': 'Gross Living Area (GLA)',
  'Builder Name': 'Builder', 'List Agent': 'Agent', 'Listing Agent': 'Agent',
  'List Office': 'Office', 'Listing Office': 'Office', 'Concessions': 'Sold Concessions',
  'UC Date': 'Under Contract Date', 'Contract Date': 'Under Contract Date',
  'Selling Office': 'Sold Office', 'Buyer Office': 'Sold Office', 'Buyer\'s Office': 'Sold Office',
  // v48.1
  'Primary Bedroom Level': 'Primary Bedroom Floor', 'Master Bedroom Floor': 'Primary Bedroom Floor',
  'Elementary': 'Elementary School', 'Junior High': 'Junior High School', 'Senior High': 'Senior High School',
  'Selling Agent': 'Sold Agent', 'Buyer Agent': 'Sold Agent', 'HOA Frequency': 'HOA Terms', 'Garage Parking': 'Garage/Parking'
};

function canonHeader_(h) {
  const s = String(h == null ? '' : h).replace(/\u00A0/g, ' ').trim();
  if (DATA_HEADERS_CANON.indexOf(s) > -1) return s;
  if (HEADER_ALIASES[s]) return HEADER_ALIASES[s];
  const lower = s.toLowerCase();
  for (const k in HEADER_ALIASES) if (k.toLowerCase() === lower) return HEADER_ALIASES[k];
  for (let i = 0; i < DATA_HEADERS_CANON.length; i++) if (DATA_HEADERS_CANON[i].toLowerCase() === lower) return DATA_HEADERS_CANON[i];
  return s;
}

function classifyHeaderRow_(row) {
  const canon = row.map(x => canonHeader_(String(x)));
  const lower = row.map(x => String(x).toLowerCase());
  const has = h => canon.indexOf(h) > -1;
  if (has('Sold Date') && has('Status')) return 'combined';
  if (has('MLS#') && lower.some(x => x.indexOf('agent') > -1) && !has('Sold Date')) return 'oldActives';
  return null;
}

// v46.0 — a data row that is actually a pasted header ("MLS#" in the MLS#
// column or "Status" in the Status column).
function isHeaderLikeRow_(row, mlsIdx, statusIdx) {
  const m = mlsIdx > -1 ? String(row[mlsIdx] || '').trim().toUpperCase() : '';
  const s = statusIdx > -1 ? String(row[statusIdx] || '').trim().toUpperCase() : '';
  return m === 'MLS#' || m === 'MLS #' || s === 'STATUS';
}

function ensureDataHeaderCurrent_(dataSh) {
  const ss = SpreadsheetApp.getActive();
  const sh = dataSh || ss.getSheetByName('Data');
  const canonicalHeader = DATA_HEADERS_CANON.concat(['Imported']);
  if (!sh) return false;
  if (sh.getLastRow() < 1) {
    sh.getRange(1, 1, 1, canonicalHeader.length).setValues([canonicalHeader])
      .setBackground(CONFIG.brand.olive).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
    sh.setFrozenRows(1);
    return true;
  }
  const width = Math.max(sh.getLastColumn(), 1);
  const currentHdr = sh.getRange(1, 1, 1, width).getValues()[0].map(canonHeader_);
  const missing = canonicalHeader.filter(c => currentHdr.indexOf(c) === -1);
  if (!missing.length) { enforceColumnFormats_(sh); return false; }
  const newHdr = currentHdr.filter(Boolean).concat(missing);
  if (sh.getMaxColumns() < newHdr.length) sh.insertColumnsAfter(sh.getMaxColumns(), newHdr.length - sh.getMaxColumns());
  sh.getRange(1, 1, 1, newHdr.length).setValues([newHdr])
    .setBackground(CONFIG.brand.olive).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
  sh.setFrozenRows(1);
  Logger.log('Data tab header repaired — added: ' + missing.join(', '));
  enforceColumnFormats_(sh);
  return true;
}

function enforceColumnFormats_(sh) {
  const width = sh.getLastColumn();
  const lastRow = sh.getLastRow();
  if (lastRow < 2 || width < 1) return;
  const header = sh.getRange(1, 1, 1, width).getValues()[0];
  header.forEach((h, i) => {
    const canon = canonHeader_(h);
    const fmt = (canon === 'Lat' || canon === 'Lon') ? '0.000000'
      : DATE_FIELD_NAMES.indexOf(canon) > -1 ? 'M/d/yyyy'
      : TEXT_FIELD_NAMES.indexOf(canon) > -1 ? '@'
      : '0.##';
    sh.getRange(2, i + 1, lastRow - 1, 1).setNumberFormat(fmt);
  });
}

// ---------- generic helpers ----------
const num_ = v => {
  const n = Number(String(v).replace(/[^0-9.\-]/g, ''));
  return isNaN(n) || String(v).trim() === '' ? null : n;
};
function median_(arr) {
  const a = arr.filter(v => v != null && !isNaN(v)).sort((x, y) => x - y);
  if (!a.length) return null;
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
// v46.0 — tolerant date parse: Date objects, "M/d/yyyy" text, blanks and
// MLS "00/00/0000" placeholders (→ null).
function toDate_(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  const s = String(v == null ? '' : v).trim();
  if (!s || /^0+\/0+\/0+$/.test(s)) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
function addDays_(d, n) { const x = new Date(d); x.setDate(x.getDate() + Number(n)); return x; }

// v47.0 — NEW CONSTRUCTION: Year Built ≥ newConYear, OR Construction Status
// says it isn't finished yet (Under Construction / To Be Built / Proposed).
function isNewCon_(yb, constructionStatus) {
  const c = String(constructionStatus || '').toLowerCase().trim();
  if (c) {
    if (/^\d+$/.test(c)) { if (c === '1' || c === '2') return true; }   // v47.1: WFRMLS export codes; other codes → Year Built
    else if (!/blt|built|standing|existing|resale|complete/.test(c)) return true;
  }
  return !!(yb && yb >= CONFIG.newConYear);
}
const yesish_ = v => /^\s*(y|yes|true|1)\b/i.test(String(v == null ? '' : v));

// v48.1 — CONSTRUCTION STATUS. WFRMLS exports a code: blank = built / standing,
// 1 = under construction, 2 = to be built (confirmed in the Showing Sheet).
// A date-formatted cell can turn code 1 into "12/31/1899" — csNorm_ repairs that.
function csNorm_(v) {
  if (v instanceof Date && !isNaN(v.getTime())) {
    const n = Math.round((v.getTime() - new Date(1899, 11, 30).getTime()) / 864e5);
    return (n >= 1 && n <= 9) ? String(n) : '';
  }
  const s = String(v == null ? '' : v).trim();
  if (/^12\/31\/1899/.test(s) || /Dec 31 1899/.test(s)) return '1';
  if (/^0?1\/0?1\/1900/.test(s) || /Jan 0?1 1900/.test(s)) return '2';
  if (/^12\/30\/1899/.test(s) || /Dec 30 1899/.test(s)) return '';
  return s;
}
function csLabel_(c) {
  const s = String(c == null ? '' : c).trim();
  return s === '1' ? 'Under construction' : s === '2' ? 'To be built' : s === '' ? 'Built / standing' : s;
}

// v48.1 — CONDITION FLAGS, derived at import from Public Remarks + Interior
// Features. Only the flags are stored — the remarks never are. '' = not checked
// (row came from an export without remarks), 'NONE' = checked, nothing found.
const COND_RX_ = [
  ['REMODELED', /\bremodel|\brenovat|fully updated|completely updated|totally updated/i],
  ['UPDATED', /\bupdated\b|\bupgraded\b|kitchen: updated|bath: updated/i],
  ['NEW ROOF', /\bnew(er)? roof\b/i],
  ['NEW MECHANICAL', /\bnew(er)? (furnace|a\/?c\b|air condition|hvac|water heater)/i],
  ['AS-IS', /\bas[- ]is\b|fixer|needs (work|tlc|updating|some)|handyman|investor special/i]
];
function conditionFlags_(remarks, interior) {
  const t = String(remarks == null ? '' : remarks) + ' ' + String(interior == null ? '' : interior);
  if (!t.trim()) return '';
  const f = COND_RX_.filter(x => x[1].test(t)).map(x => x[0]);
  return f.length ? f.join('; ') : 'NONE';
}
// v47.0 — feature-gate thresholds (one place to tune)
const GATES_ = { nbhdCoverage: 0.8, nbhdMinGroupN: 15, aduCoverage: 0.8, aduMinN: 10,
  concCoverage: 0.5, timelineCoverage: 0.5, builderCoverage: 0.6, builderMinN: 5, accuracyMinN: 20,
  holdoutMonths: 3, holdoutMinN: 15, selectMinGainPts: 1.0,   // (holdout* unused since v48.1 — selection is cross-validated)
  // v48.1
  maxModelPrice: 1500000, maxEstPrice: 2500000, dealErrMultiple: 2, dealMinGapPct: 6, dealFreshDays: 30, cvMinGainPts: 0.2, logMinGainPts: 0.2, roughKeepPts: 0.1, flagMaxShare: 0.15, flagMinN: 10, flagCoverage: 0.6, locMinGroupN: 15,
  // v48.0
  segSplitN: 10, sampleSmallN: 10, sampleHideN: 5, cityMinN: 10, attTypeMinN: 15, hoaCoverage: 0.8,
  sfhMinN: 60, thMinN: 60, mfgMinN: 40, cabinMinN: 15, maxModelAcres: 40, tokenWarnDays: 14, builderListMinN: 25 };

// v48.0 — PROPERTY TYPE from the MLS Style text (one place for every split).
// SFH · TOWN · CONDO · TWIN (attached) · MFG (manufactured/mobile) · CABIN
function propType_(styleText) {
  const s = String(styleText || '').toLowerCase();
  if (/mobile|manufactured/.test(s)) return 'MFG';
  if (/condo/.test(s)) return 'CONDO';
  if (/twin/.test(s)) return 'TWIN';
  if (/town|\brow\b/.test(s)) return 'TOWN';
  if (/cabin|a-frame/.test(s)) return 'CABIN';
  return 'SFH';
}
const ATT_TYPES_ = ['TOWN', 'CONDO', 'TWIN'];
const ATT_LABEL_ = { TOWN: 'Townhome', CONDO: 'Condo', TWIN: 'Twin home' };
const isAttType_ = t => ATT_TYPES_.indexOf(t) > -1;
// v48.1 — the MLS "Property Type" field wins when present; Style is the fallback
// (and still decides manufactured / cabin inside "Single Family").
function propTypeFrom_(propertyType, styleText) {
  const st = propType_(styleText);
  const p = String(propertyType || '').toLowerCase();
  if (!p) return st;
  if (/mobile|manufactured/.test(p)) return 'MFG';
  if (/condo/.test(p)) return 'CONDO';
  if (/twin/.test(p)) return 'TWIN';
  if (/town/.test(p)) return 'TOWN';
  if (/single/.test(p)) return (st === 'MFG' || st === 'CABIN') ? st : 'SFH';
  return st;
}

// v48.0 — market identity helpers
function hasLocation_() { try { return !!props_().getProperty('LOCATION'); } catch (e) { return false; } }
function marketLabel_() { return hasLocation_() ? CONFIG.farmName : '⚠️ No market set'; }
function pathPrefix_() {
  let p = '';
  try { p = String(props_().getProperty('PATH_PREFIX') || '').trim(); } catch (e) {}
  return p ? p.replace(/^\/+/, '').replace(/\/*$/, '/') : '';
}
// small-sample tag for a stat built on n sales
function sampleTag_(n) { return n < GATES_.sampleHideN ? 'hidden' : n < GATES_.sampleSmallN ? 'small' : ''; }

// v46.0 — DATA QUALITY FLAGS. Flagged rows stay in every published stat
// but are excluded from the CMA/Pricing model fits.
const DISTRESS_RX_ = /short\s*sale|\breo\b|bank[\s-]*owned|foreclos|auction|\bhud\b|lender[\s-]*owned/i;
function rowFlags_(o) {
  const f = [];
  if (o.soldDate && o.entry && o.soldDate < o.entry) f.push('SOLD<LISTED');
  if (o.gar != null && o.gar > 8) f.push('GARAGE>8');
  if (o.isSold && o.sp && o.lp) {
    const r = o.sp / o.lp;
    if (r < 0.6) f.push('SP<60%LP');
    if (r > 1.15) f.push('SP>115%LP');
  }
  if (DISTRESS_RX_.test(String(o.specialCond || '')) || /^y/i.test(String(o.thirdParty || '').trim())) f.push('DISTRESSED');
  return f.join(' ');
}

// ============================================================
// 📜 RUN LOG (hidden in v46.0; also absorbs the old Import Log)
// ============================================================
const RUN_LOG_TAB = '📜 Run Log';
function ensureRunLog_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(RUN_LOG_TAB);
  if (sh) {
    if (String(sh.getRange(1, 1).getValue()).trim() === 'Timestamp') return sh;
    ss.deleteSheet(sh);
  }
  sh = ss.insertSheet(RUN_LOG_TAB);
  sh.setTabColor(CONFIG.brand.navy);
  const head = ['Timestamp', 'Action', 'Trigger', 'Outcome'];
  sh.getRange(1, 1, 1, head.length).setValues([head])
    .setFontWeight('bold').setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream);
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 160).setColumnWidth(2, 220).setColumnWidth(3, 100).setColumnWidth(4, 420);
  return sh;
}
function logRun_(action, outcome, trigger) {
  try {
    const sh = ensureRunLog_();
    sh.insertRowAfter(1);
    sh.getRange(2, 1, 1, 4).setValues([[
      Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy h:mm:ss a'),
      action, trigger || 'menu', outcome || ''
    ]]);
  } catch (e) { Logger.log('logRun_ failed: ' + e.message); }
}

function nextStepHint_() {
  try {
    const p = props_();
    if (!p.getProperty('LOCATION')) return 'No market set. Copied sheet? Computer → menu 📊 Market Report → 🆕 New Market. Otherwise 📍 Set Location.';
    let n = 0;
    try { n = scanAll_().solds.length; } catch (e) { n = 0; }
    if (n === 0) return 'Paste your MLS export into 📥 Paste, then tick 🚀 Monthly Run.';
    if (!tokenInfo_().token) return 'Data loaded (' + n + ' solds). Run 🔑 Set GitHub Token (computer) before publishing.';
    return '✅ ' + n + ' solds loaded. Monthly: paste the export → tick 🚀 Monthly Run.' + (pathPrefix_() ? '  🧪 TEST MODE → ' + pathPrefix_() : '');
  } catch (e) { return 'Tap ✅ Check Setup to see current status.'; }
}
function refreshRunTabHint_() {
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName('▶ Run');
    if (sh) { sh.getRange('A3').setValue('👉 ' + nextStepHint_()); sh.getRange('A2').setValue(runHeaderScope_()).setWrap(true); }
  } catch (e) {}
}

// ============================================================
// MENU (desktop). Every handler name below is a top-level function in
// this file AND in the v46.0 shim, so the menu works in both modes.
// ============================================================
function onOpen() {
  const ui = ui_();
  if (ui) {
    ui.createMenu('📊 Market Report')
      .addItem('🚀 Monthly Run (import → refresh → build → check → publish)', 'menuMonthlyRun')
      .addItem('1. Import & Build (no publish)', 'menuBuildStats')
      .addItem('🗓 Run Report for Month (publish / backfill)', 'menuRunReportForMonth')
      .addItem('✅ Check Setup', 'checkSetupAlert')
      .addItem('🔍 Diagnose Archive', 'diagnoseArchiveAlert')
      .addItem('🎬 Generate Video Script', 'menuGenerateScript')
      .addItem('📆 Check Mid-Month Progress', 'checkMidMonthWithAlert')
      .addItem('🎥 Set Video Link', 'menuSetVideoLink')
      .addSeparator()
      .addItem('🧹 Refresh Active Snapshot', 'refreshActiveSnapshotAlert')
      .addItem('🔧 Fix Paste Tab Formatting', 'fixPasteTabFormattingAlert')
      .addItem('💾 Toggle Raw Export Copies', 'menuToggleRawCopy')
      .addItem('🆚 Publish Compare Tool', 'publishCompareToolWithAlert')
      .addItem('🆚 Generate Compare Script', 'generateCompareScriptWithAlert')
      .addSeparator()
      .addItem('🆕 New Market (copied sheet — one button)', 'menuSetUpNewMarket')
      .addItem('📍 Set Location (one time per sheet)', 'setLocation')
      .addItem('📍 Set/Add Market (multi-city sheets)', 'setOrAddMarketAlert')
      .addItem('▶ Run Report for Market (pick month)', 'menuRunReportForMarket')
      .addItem('📍 Fill Parcel GPS', 'menuFillParcelGps')
      .addItem('🔑 Set Market-Data Token (comps.csv)', 'menuSetMarketDataToken')
      .addItem('🔑 Set GitHub Token', 'setGithubToken')
      .addItem('🔑 Test GitHub Token', 'menuTestGithubToken')
      .addItem('🧪 Set Test Publish Folder', 'setTestPublishFolder')
      .addItem('💬 Set Claude Chat Link', 'menuSetChatLink')
      .addItem('📊 Toggle Public Accuracy Line', 'menuToggleAccuracyPublic')
      .addItem('🟢 Toggle Public Deal Count', 'menuToggleDealsPublic')
      .addItem('🧭 Toggle Public Market Direction', 'menuToggleMarketDirection')
      .addItem('2. Publish to GitHub (legacy)', 'publishToGitHubWithAlert')
      .addItem('⚙️ Setup Workbook (first time only)', 'setupWorkbook')
      .addItem('🔘 Install Run-Tab Trigger (first time only)', 'installRunTrigger')
      .addItem('📝 Setup Lead Form (first time only)', 'setupLeadForm')
      .addToUi();
  }
  try {
    adoptSingleMarket_();   // v48.0
    const sh = SpreadsheetApp.getActive().getSheetByName('▶ Run');
    if (sh && (String(sh.getRange(4, 2).getValue()).trim() !== RUN_ACTIONS[0][0] ||
        String(sh.getRange(RUN_ACTIONS.length + 3, 2).getValue()).trim() !== RUN_ACTIONS[RUN_ACTIONS.length - 1][0])) { buildRunTab_(); return; }
    if (sh) {
      sh.getRange('A1').setValue(runHeaderTitle_());
      sh.getRange('A2').setValue(runHeaderScope_());
      sh.getRange('A3').setValue('👉 ' + nextStepHint_());
    }
  } catch (e) {}
}

// ---------- LEAD CAPTURE (Google Form → this Sheet + instant email) ----------
function leadFormUrl_() { return props_().getProperty('LEAD_FORM_URL') || ''; }

// opts.skipTrigger — the library shim installs the trigger itself.
function setupLeadForm(opts) {
  const ss = SpreadsheetApp.getActive();
  const form = FormApp.create("What's my " + CONFIG.farmName + " home worth?");
  form.setDescription('Get your home\'s real number — based on MLS sold data the public sites can\'t see. ' +
    'No pressure, just data.\n' + CONFIG.agentName + ' — ' + CONFIG.agentBrand + ' · ' + CONFIG.brokerage +
    ' · ' + CONFIG.agentPhone + ' · Equal Housing Opportunity');
  form.addTextItem().setTitle('Property address').setRequired(true);
  form.addTextItem().setTitle('Your name').setRequired(true);
  form.addTextItem().setTitle('Phone (call/text)');
  form.addTextItem().setTitle('Email').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Thinking of selling…')
    .setChoiceValues(['Within 6 months', '6–12 months', '1–2 years', 'Just curious about the number']);
  form.addParagraphTextItem().setTitle('Anything I should know? (upgrades, finished basement, etc.)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  const url = form.getPublishedUrl();
  props_().setProperty('LEAD_FORM_URL', url);
  if (!(opts && opts.skipTrigger)) {
    ScriptApp.getProjectTriggers().forEach(t => {
      if (t.getHandlerFunction() === 'onLeadSubmit') ScriptApp.deleteTrigger(t);
    });
    ScriptApp.newTrigger('onLeadSubmit').forSpreadsheet(ss).onFormSubmit().create();
  }
  const u = ui_();
  if (u) { try { u.alert('Lead form is LIVE:\n' + url + '\n\nRun 🗓 Run Report for Month so the report button points at the form.'); } catch (e) {} }
  return url;
}

function onLeadSubmit(e) {
  const vals = (e && e.namedValues) || {};
  const v = k => (vals[k] && vals[k][0]) ? vals[k][0] : '—';
  MailApp.sendEmail({
    to: CONFIG.agentEmail,
    subject: '🔥 NEW ' + CONFIG.farmShort + ' LEAD: ' + v('Property address') + ' — ' + v('Thinking of selling…'),
    body: 'Name: ' + v('Your name') +
      '\nPhone: ' + v('Phone (call/text)') +
      '\nEmail: ' + v('Email') +
      '\nAddress: ' + v('Property address') +
      '\nTimeframe: ' + v('Thinking of selling…') +
      '\nNotes: ' + v('Anything I should know? (upgrades, finished basement, etc.)') +
      '\n\nSpeed-to-lead wins — call them now.\n— ' + CONFIG.farmShort + ' Pipeline ' + VERSION
  });
}

// ---------- ▶ RUN TAB (works on MOBILE — checkbox → installable onEdit) ----------
// Actions marked (desktop) open a dialog and only work from a computer.
const RUN_ACTIONS = [
  ['🚀 Monthly Run', 'monthlyRun', 'ONE TAP: import paste → refresh stale listings (full export only) → rebuild → pre-publish checks → publish this month. Phone-safe.'],
  ['1. Import & Build', 'buildStats', 'Import paste + rebuild Dashboard, CMA, Listing Estimates, Model Accuracy. Does NOT publish.'],
  ['✅ Check Setup', 'checkSetup', 'Token, triggers, field coverage, data flags, history, tabs'],
  ['🔍 Diagnose Archive', 'diagnoseArchive', 'Row counts, date range, city mix'],
  ['🎬 Generate Video Script', 'generateScript', 'Draft this month\'s video script in the Script tab'],
  ['📆 Check Mid-Month Progress', 'checkMidMonth', 'Private in-progress look — Mid-Month Check tab only, never publishes'],
  ['🗓 Run Report for Month', 'runReportForMonth', '(desktop) Publish / backfill specific months — dialog'],
  ['🧹 Refresh Active Snapshot', 'refreshActiveSnapshot', '(desktop) Flag listings missing from the latest import — dialog'],
  ['💾 Toggle Raw Export Copies', 'toggleRawCopy', 'Turn the automatic Drive CSV copy of each paste on/off'],
  ['🔧 Fix Paste Tab Formatting', 'fixPasteTabFormatting', 'Re-apply Plain Text formatting to the Paste tab'],
  ['🎥 Set Video Link', 'setVideoLink', '(desktop) Same as the yellow 🎥 cell at the bottom of this tab — saves the link for the live month and republishes it'],
  ['🆚 Publish Compare Tool', 'publishCompareTool', 'Push the cross-market comparison page'],
  ['🆚 Generate Compare Script', 'generateCompareScript', 'Cross-market findings → 🆚 Compare Script tab'],
  ['🔑 Test GitHub Token', 'testGithubToken', 'Live check of the publish token + days until it expires. Phone-safe.'],
  ['📍 Set/Add Market', 'setOrAddMarket', '(desktop) Multi-city sheets — name a market and pick its cities (blank = all)'],
  ['▶ Run Report for Market', 'runReportForMarket', 'Publish a 🏙️ Markets market. Phone-safe when the sheet has one market; dialog when several'],
  ['🆕 New Market', 'setUpNewMarket', '(desktop) ONE BUTTON on a COPIED sheet: cleans forms/tabs/old data, sets the market, arms checkboxes'],
  ['💬 Set Claude Chat Link', 'setChatLink', '(desktop) Tag registry entries with the current chat'],
  ['📊 Toggle Public Accuracy Line', 'toggleAccuracyPublic', 'Show / hide the track-record line on the public rates page. Default: hidden (the scorecard stays private). Phone-safe.'],
  ['🟢 Toggle Public Deal Count', 'toggleDealsPublic', 'Show / hide the COUNT of listings priced well below the model on the public report (never addresses). Default: hidden. Phone-safe.'],
  ['🧭 Toggle Public Market Direction', 'toggleMarketDirection', 'Show / hide the "Market direction" section under the Market Index on the public report (market facts only — nothing about our estimates). Default: hidden. Phone-safe.'],
  ['📍 Fill Parcel GPS', 'fillParcelGps', 'Find each home\'s parcel location (Lat/Lon). Saves as it goes — if it says "run again", tick it again. Phone-safe.']
];

function runHeaderTitle_() { return '📊 MARKET REPORT — CONTROL PANEL · ' + VERSION + ' · ' + marketLabel_(); }
function runHeaderScope_() {
  const test = pathPrefix_() ? '  🧪 TEST MODE → publishes to ' + pathPrefix_() : '';
  if (!hasLocation_()) return '⚠️ No market set — publishing is blocked until one is set' + test;
  const v = verdictLine_();
  return '📍 ' + CONFIG.farmName + (CONFIG.scopeNote ? ' — ' + CONFIG.scopeNote : '') + ' · tap a checkbox to run · status on the right' + test +
    (v ? '\n' + v + ' · detail on the ' + REPORT_CARD_SHEET_ + ' tab' : '');
}

function buildRunTab_() {
  const ss = SpreadsheetApp.getActive();
  const b = CONFIG.brand;
  const sh = ss.getSheetByName('▶ Run') || ss.insertSheet('▶ Run', 0);
  sh.clear();
  sh.getRange('A1:D1').merge().setValue(runHeaderTitle_())
    .setBackground(b.navy).setFontColor(b.cream).setFontSize(14).setFontWeight('bold')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.setRowHeight(1, 40);
  sh.getRange('A2:D2').merge().setValue(runHeaderScope_())
    .setBackground(hasLocation_() ? b.camel : b.terracotta).setFontColor(hasLocation_() ? b.navy : b.cream).setFontStyle('italic').setHorizontalAlignment('center').setWrap(true);
  sh.setRowHeight(2, 44);
  sh.getRange('A3:D3').merge().setValue('👉 ' + nextStepHint_())
    .setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold').setHorizontalAlignment('center').setWrap(true);
  sh.setRowHeight(3, 34);
  const rows = RUN_ACTIONS.map(a => [false, a[0], a[2], '']);
  sh.getRange(4, 1, rows.length, 4).setValues(rows);
  sh.getRange(4, 1, rows.length, 1).insertCheckboxes();
  sh.getRange(4, 2, rows.length, 1).setFontWeight('bold').setFontColor(b.terracotta).setFontSize(12);
  sh.getRange(4, 3, rows.length, 1).setFontColor(b.navy).setFontSize(9).setWrap(true);
  sh.getRange(4, 4, rows.length, 1).setWrap(true).setFontSize(9);
  for (let i = 0; i < rows.length; i++) {
    sh.setRowHeight(4 + i, 40);
    if (i % 2 === 0) sh.getRange(4 + i, 1, 1, 4).setBackground(b.cream);
  }
  sh.getRange(4, 1, 1, 4).setBackground('#f3dccb');
  // v48.1 — 🎥 video link for the live report month (phone-safe: paste the link, it saves + republishes)
  const vr = videoRow_(), mk = detectFinalizedMonthKey_();
  sh.getRange(vr, 2).setValue('🎥 Video link — ' + monthLabel_(mk)).setFontWeight('bold').setFontColor(b.terracotta).setFontSize(12);
  sh.getRange(vr, 3).setValue(videoUrlFor_(mk)).setBackground('#fff8e1').setFontColor(b.navy).setFontSize(10).setWrap(true)
    .setNote('Paste this month\'s YouTube link here. It is saved for this report month only and the month is republished. Clear the cell to go back to the channel link.');
  sh.getRange(vr, 4).setValue('← paste the YouTube link in the yellow cell · saved for this month only · republishes the month').setWrap(true).setFontSize(9);
  sh.setRowHeight(vr, 44);
  sh.setColumnWidth(1, 50).setColumnWidth(2, 220).setColumnWidth(3, 300).setColumnWidth(4, 320);
  sh.setFrozenRows(3);
}
function rebuildRunTab() { buildRunTab_(); return 'Run tab rebuilt'; }

function installRunTrigger() {
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === 'onRunEdit') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('onRunEdit').forSpreadsheet(SpreadsheetApp.getActive()).onEdit().create();
  buildRunTab_();
  const u = ui_();
  if (u) { try { u.alert('▶ Run tab is armed. Tap any checkbox to run that command — including from your phone.'); } catch (e) {} }
  return 'armed';
}

function onRunEdit(e) {
  if (!e || !e.range) return;
  const sh = e.range.getSheet();
  if (sh.getName() !== '▶ Run') return;
  // v48.1 — the 🎥 video cell (column C, one row below the last action)
  if (e.range.getRow() === videoRow_() && e.range.getColumn() === 3) { handleVideoCell_(sh, e.range); return; }
  if (e.range.getColumn() !== 1) return;
  if (e.range.getValue() !== true) return;
  const idx = e.range.getRow() - 4;
  if (idx < 0 || idx >= RUN_ACTIONS.length) return;
  e.range.setValue(false);
  // v46.0 guard: if the row's label doesn't match this code's action list
  // (old Run tab layout after a code update), rebuild instead of running
  // the wrong action.
  if (String(sh.getRange(e.range.getRow(), 2).getValue()).trim() !== RUN_ACTIONS[idx][0]) {
    buildRunTab_();
    sh.getRange('A3').setValue('👉 Control panel updated to ' + VERSION + ' — nothing ran. Tap the action again.');
    return;
  }
  try { runLogged_(RUN_ACTIONS[idx][1], 'checkbox'); } catch (err) { /* already logged */ }
}

const ACTION_FNS_ = { monthlyRun, buildStats, checkMidMonth, generateScript, publishToGitHub, checkSetup,
  runReportForMonth, setVideoLink, publishCompareTool, refreshActiveSnapshot, fixPasteTabFormatting,
  generateCompareScript, setUpNewMarket, diagnoseArchive, setOrAddMarket, runReportForMarket, setChatLink, toggleRawCopy,
  testGithubToken, toggleAccuracyPublic, toggleDealsPublic, toggleMarketDirection, fillParcelGps, setMarketDataToken };

function runLogged_(key, trigger) {
  const rowIdx = RUN_ACTIONS.findIndex(a => a[1] === key);
  const label = rowIdx > -1 ? RUN_ACTIONS[rowIdx][0] : key;
  const sh = SpreadsheetApp.getActive().getSheetByName('▶ Run');
  let status = null;
  if (sh && rowIdx > -1) {
    status = sh.getRange(rowIdx + 4, 4);
    status.setValue('⏳ Running…');
    SpreadsheetApp.flush();
  }
  const t0 = Date.now();
  try {
    if (key !== 'setUpNewMarket') { adoptSingleMarket_(); ensureV46Migration_(); }
    LAST_VERDICT_ = null;
    let result = ACTION_FNS_[key]();
    // v48.2.3 — the verdict and the run time are part of every result line
    const secs = Math.round((Date.now() - t0) / 1000);
    if (typeof result === 'string') {
      if (LAST_VERDICT_) result += ' ▸ ' + LAST_VERDICT_.market.label + ' · model: ' + LAST_VERDICT_.label;
      if (secs >= 2) result += ' ▸ ⏱ ' + secs + ' s' + (secs >= 240 ? ' ⚠️ close to the 6-minute limit' : '');
    }
    if (status) status.setValue('✅ ' + new Date().toLocaleString() + (typeof result === 'string' ? '  →  ' + result : ''));
    logRun_(label, typeof result === 'string' ? result : 'success', trigger);
    refreshRunTabHint_();
    return result;
  } catch (err) {
    if (status) status.setValue('❌ ' + err.message);
    logRun_(label, '❌ ' + err.message, trigger);
    refreshRunTabHint_();
    throw err;
  }
}

// Menu wrappers (route through runLogged_ for consistent logging)
function menuMonthlyRun() { const r = runLogged_('monthlyRun'); alertIfDesktop_('🚀 Monthly Run\n\n' + r); }
function menuBuildStats() { runLogged_('buildStats'); }
function menuGenerateScript() { runLogged_('generateScript'); }
function menuRunReportForMonth() { runLogged_('runReportForMonth'); }
function menuSetVideoLink() { runLogged_('setVideoLink'); }
function menuSetUpNewMarket() { runLogged_('setUpNewMarket'); }
function menuSetChatLink() { runLogged_('setChatLink'); }
function menuRunReportForMarket() { runLogged_('runReportForMarket'); }
function menuTestGithubToken() { const r = runLogged_('testGithubToken'); alertIfDesktop_('🔑 ' + r); }
function menuToggleRawCopy() { const r = runLogged_('toggleRawCopy'); alertIfDesktop_('💾 ' + r); }
function menuToggleAccuracyPublic() { const r = runLogged_('toggleAccuracyPublic'); alertIfDesktop_('📊 ' + r); }
function alertIfDesktop_(msg) { const u = ui_(); if (u) { try { u.alert(msg); } catch (e) {} } }

function publishToGitHubWithAlert() {
  const url = runLogged_('publishToGitHub');
  alertIfDesktop_('Published! Live at:\n' + url + '\n(GitHub Pages can take 1-2 min to refresh)');
}
function checkMidMonthWithAlert() {
  const result = runLogged_('checkMidMonth');
  alertIfDesktop_('📆 ' + result + '\n\nSee the "Mid-Month Check" tab. This never publishes.');
}
function diagnoseArchive() {
  try {
    const d = scanAll_();
    const cities = {};
    d.solds.forEach(r => { const c = r.city || '?'; cities[c] = (cities[c] || 0) + 1; });
    const cityMix = Object.keys(cities).sort((a, b) => cities[b] - cities[a]).slice(0, 5)
      .map(c => c + ' ' + cities[c]).join(' · ') || 'no City data';
    const dates = d.solds.map(r => r.date).filter(Boolean);
    const minD = dates.length ? new Date(Math.min.apply(null, dates)) : null;
    const maxD = dates.length ? new Date(Math.max.apply(null, dates)) : null;
    const fmt = dt => dt ? Utilities.formatDate(dt, tz_(), 'MMM d, yyyy') : '—';
    return 'Sold ' + d.solds.length + ' · Active ' + d.actives.length + ' · UC ' + d.underContract.length +
      ' · Backup ' + d.backup.length + ' · Range ' + fmt(minD) + '–' + fmt(maxD) + ' · Top cities: ' + cityMix +
      ' · Flagged ' + d.meta.flagged;
  } catch (e) { return '✗ ' + e.message; }
}
function diagnoseArchiveAlert() {
  const result = runLogged_('diagnoseArchive');
  alertIfDesktop_('🔍 DIAGNOSE ARCHIVE — ' + VERSION + '\n\n' + result);
}
function refreshActiveSnapshotAlert() { runLogged_('refreshActiveSnapshot'); }

const CONFIG = {
  // == LOCATION SETTINGS — v48.0: NO DEFAULT MARKET. Set per sheet via 🆕 New Market /
  //    📍 Set Location (stored in properties, survives code updates). Until set, nothing publishes.
  farmName: 'No market set',
  farmShort: 'Market',
  areaLine: 'this market',
  scopeNote: '',
  numbersLine: "Here's the market in numbers.",
  agentTagline: 'Data-driven Utah real estate',
  signOff: 'Local with Lance — Turning Real Estate Information into Better Decisions',
  // =============================================================
  agentName: 'Lance Anderson',
  agentBrand: 'Lance the Realtor',
  agentEmail: 'lancea141@gmail.com',
  agentPhone: '(801) 860-5225',
  brokerage: 'Jason Mitchell Real Estate Utah LLC',
  licenseNo: '',
  website: 'https://LocalwithLance.com',
  linktree: 'https://linktr.ee/Lance141',
  logoFileId: '1NosHz-mLGpPckIeBhrQpgtwH5YU_Lu6s',
  headshotUrl: '',   // v48.2.4: blank = the headshot in the repo's assets/ folder
  youtubeUrl: 'https://www.youtube.com/@LocalwithLance',   // v48.1: correct channel (was @lance141 — a dead address)
  videoUrl: '',
  newConYear: 2024,
  brand: { terracotta:'#C0652A', olive:'#6B7A3A', navy:'#2F3E46', camel:'#C2A178', cream:'#F4EDE4' },
  github: { owner: 'lancea141-source', repo: 'tm-market-update', branch: 'main', path: '' }
};
const LOGO_PUBLIC_URL_ = 'https://drive.google.com/uc?export=view&id=' + CONFIG.logoFileId;

// ============================================================
// v48.2.4 — CONTACT EVERYWHERE. The reports are a marketing piece: name + phone big at the top,
// a sticky Call / Text bar on phones, a call-to-action mid-page, and a full contact card at the
// bottom. One set of helpers so every published page says the same thing.
// ============================================================
const HEADSHOT_URL_ = 'https://lancea141-source.github.io/tm-market-update/assets/lance-headshot-400.jpg';
function contactInfo_() {
  const digits = String(CONFIG.agentPhone || '').replace(/[^0-9]/g, '');
  const e164 = digits.length === 10 ? '+1' + digits : '+' + digits;
  return { phone: CONFIG.agentPhone, tel: 'tel:' + e164, sms: 'sms:' + e164,
    photo: CONFIG.headshotUrl || HEADSHOT_URL_, first: String(CONFIG.agentName || '').split(' ')[0] };
}
function contactCss_() {
  return `
    .ct-top{display:flex;align-items:center;gap:14px;background:#fff;border-radius:14px;padding:14px 16px;margin:14px 0;border:2px solid var(--terra);box-shadow:0 2px 10px rgba(47,62,70,.08)}
    .ct-photo{width:76px;height:76px;border-radius:50%;object-fit:cover;flex:0 0 76px;border:3px solid var(--cream);box-shadow:0 0 0 2px var(--terra)}
    .ct-body{flex:1;min-width:0;text-align:left}
    .ct-name{font-size:1.15em;font-weight:800;color:var(--navy);line-height:1.2}
    .ct-sub{font-size:.72em;color:var(--olive);margin-top:2px}
    .ct-phone{display:block;font-size:1.45em;font-weight:800;color:var(--terra);text-decoration:none;margin-top:4px;letter-spacing:.01em}
    .ct-btns{display:flex;gap:8px;margin-top:8px}
    .ct-btn{flex:1;display:block;text-align:center;padding:10px 6px;border-radius:9px;font-weight:bold;font-size:.9em;text-decoration:none;color:var(--cream)}
    .ct-call{background:var(--terra)} .ct-text{background:var(--navy)} .ct-value{background:var(--olive)}
    .ct-mid{background:var(--navy);color:var(--cream);border-radius:12px;padding:16px;margin:18px 0;text-align:center}
    .ct-mid p{font-size:.95em;line-height:1.4;margin-bottom:10px}
    .ct-mid a.ct-phone{color:#fff;font-size:1.5em;margin:0 0 10px}
    .ct-card{background:#fff;border-radius:14px;padding:22px 18px;margin:22px 0 8px;text-align:center;border-top:5px solid var(--terra)}
    .ct-card .ct-photo{width:120px;height:120px;flex:none;display:block;margin:0 auto 10px}
    .ct-card .ct-name{font-size:1.35em}
    .ct-card .ct-phone{font-size:1.75em;margin:8px 0 4px}
    .ct-card .ct-line{font-size:.82em;color:var(--navy);margin-top:3px}
    .ct-card .ct-line a{color:var(--navy)}
    .ct-card .ct-btns{margin-top:14px}
    .ct-sticky{display:none}
    @media (max-width:700px){
      .ct-sticky{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:50;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:rgba(47,62,70,.97);box-shadow:0 -2px 10px rgba(0,0,0,.2)}
      .ct-sticky a{flex:1;text-align:center;padding:12px 4px;border-radius:9px;font-weight:bold;text-decoration:none;color:var(--cream);font-size:.95em}
      body{padding-bottom:76px}
    }`;
}
// top of the page: photo · name · big phone · Call / Text
function contactTopHtml_() {
  const c = contactInfo_();
  return `
  <div class="ct-top">
    <img class="ct-photo" src="${c.photo}" alt="${CONFIG.agentName}">
    <div class="ct-body">
      <div class="ct-name">${CONFIG.agentName}</div>
      <div class="ct-sub">${CONFIG.agentBrand} · ${CONFIG.brokerage}</div>
      <a class="ct-phone" href="${c.tel}">${c.phone}</a>
      <div class="ct-btns"><a class="ct-btn ct-call" href="${c.tel}">📞 Call</a><a class="ct-btn ct-text" href="${c.sms}">💬 Text</a></div>
    </div>
  </div>`;
}
// mid-page call to action
function contactMidHtml_(line) {
  const c = contactInfo_();
  return `
  <div class="ct-mid">
    <p>${line || 'Questions about what this means for your home? Call or text ' + c.first + '.'}</p>
    <a class="ct-phone" href="${c.tel}">${c.phone}</a>
    <div class="ct-btns"><a class="ct-btn ct-call" href="${c.tel}">📞 Call</a><a class="ct-btn" style="background:var(--olive)" href="${c.sms}">💬 Text</a></div>
  </div>`;
}
// bottom of the page: full card
function contactCardHtml_(leadUrl) {
  const c = contactInfo_();
  return `
  <div class="ct-card">
    <img class="ct-photo" src="${CONFIG.headshotUrl || HEADSHOT_URL_.replace('-400.jpg', '-square.jpg')}" alt="${CONFIG.agentName}">
    <div class="ct-name">${CONFIG.agentName}</div>
    <div class="ct-sub">${CONFIG.agentBrand} · ${CONFIG.brokerage}${CONFIG.licenseNo ? ' · Lic. ' + CONFIG.licenseNo : ''}</div>
    <a class="ct-phone" href="${c.tel}">${c.phone}</a>
    <div class="ct-line"><a href="mailto:${CONFIG.agentEmail}">${CONFIG.agentEmail}</a></div>
    <div class="ct-line"><a href="${CONFIG.website}">${CONFIG.website.replace(/^https?:\/\//, '')}</a> · <a href="${CONFIG.linktree}">${CONFIG.linktree.replace(/^https?:\/\//, '')}</a></div>
    <div class="ct-btns"><a class="ct-btn ct-call" href="${c.tel}">📞 Call</a><a class="ct-btn ct-text" href="${c.sms}">💬 Text</a></div>
    ${leadUrl ? `<div class="ct-btns"><a class="ct-btn ct-value" href="${leadUrl}">What's my home worth? →</a></div>` : ''}
  </div>`;
}
// fixed bar at the bottom of phone screens
function contactStickyHtml_() {
  const c = contactInfo_();
  return `<div class="ct-sticky"><a href="${c.tel}" style="background:var(--terra)">📞 Call ${c.first}</a><a href="${c.sms}" style="background:var(--olive)">💬 Text ${c.first}</a></div>`;
}

// ---------- month-key helpers ----------
function monthKeyOf_(d) { return Utilities.formatDate(d, tz_(), 'yyyy-MM'); }
function addMonthsToKey_(key, n) {
  const parts = key.split('-').map(Number);
  return Utilities.formatDate(new Date(parts[0], parts[1] - 1 + n, 1), tz_(), 'yyyy-MM');
}
function monthStartDate_(key) { const p = key.split('-').map(Number); return new Date(p[0], p[1] - 1, 1); }
function monthLabel_(key) { return Utilities.formatDate(monthStartDate_(key), tz_(), 'MMMM yyyy'); }
function detectFinalizedMonthKey_() { return addMonthsToKey_(monthKeyOf_(new Date()), -1); }
function detectCurrentMonthKey_() { return monthKeyOf_(new Date()); }
// v46.0 — any cell (Date or text) → 'yyyy-MM', or '' if unreadable.
function normMonth_(v) {
  if (v instanceof Date && !isNaN(v.getTime())) return monthKeyOf_(v);
  const s = String(v == null ? '' : v).trim();
  const m = s.match(/^(\d{4})-(\d{1,2})/);
  if (m) return m[1] + '-' + (m[2].length === 1 ? '0' + m[2] : m[2]);
  const d = toDate_(s);
  return d ? monthKeyOf_(d) : '';
}
function availableMonths_() {
  const { solds } = scanAll_();
  const keys = {};
  solds.forEach(r => { if (r.date) keys[monthKeyOf_(r.date)] = true; });
  return Object.keys(keys).sort();
}

// v48.1 — one row → model/report fields. A = accessors { g: number, s: text, dt: date, raw }.
// Top-level so the same code builds a row for the Data tab and for tests.
function rowFields_(A) {
  const ag = (A.g('Main Floor Square Feet') || 0) + (A.g('Second Floor Square Feet') || 0) +
             (A.g('Third Floor Square Feet') || 0) + (A.g('Fourth Floor Square Feet') || 0);
  const bs = (A.g('Basement Square Feet') || 0) + (A.g('Basement 2 Square Feet') || 0) +
             (A.g('Basement 3 Square Feet') || 0);
  const style = A.s('Style');
  const ptype = propTypeFrom_(A.s('Property Type'), style);   // v48.1: Property Type field when present
  const lot = A.s('Lot Facts'), park = A.s('Garage/Parking'), bsm = A.s('Basement'), cond = A.s('Condition Flags');
  const yb = A.g('Year Built'), effYb = A.g('Effective Year Built');
  const hoaRaw = A.g('HOA Fee'), hoaTerms = A.s('HOA Terms').toLowerCase();
  const hoaM = hoaRaw == null ? null
    : /quarter/.test(hoaTerms) ? hoaRaw / 3 : /semi/.test(hoaTerms) ? hoaRaw / 6 : /annual|year/.test(hoaTerms) ? hoaRaw / 12 : hoaRaw;
  const poolYes = yesish_(A.s('Pool?')), commKnown = A.s('Community Pool?') !== '', commPool = yesish_(A.s('Community Pool?'));
  const primary = A.s('Primary Bedroom Floor');
  return {
    lp: A.g('List Price'), olp: A.g('Original List Price'), sqft: A.g('Total Square Feet'),
    dom: A.g('DOM'), yb, bf: A.g('Basement Finished'),
    // v48.0 — isTH = any attached type (townhome, condo, twin home)
    ptype, isTH: isAttType_(ptype), isMfg: ptype === 'MFG', isCabin: ptype === 'CABIN', style,
    ag: ag || null, bs,
    l1: A.g('Main Floor Square Feet'),
    up: (A.g('Second Floor Square Feet') || 0) + (A.g('Third Floor Square Feet') || 0) +
        (A.g('Fourth Floor Square Feet') || 0),
    gar: A.g('Garage Capacity'), bd: A.g('Total Bedrooms'),
    fb: A.g('Total Full Bathrooms'), tq: A.g('Total Three-quarter Bathrooms'),
    hb: A.g('Total Half Bathrooms'),
    acres: A.g('Acres') || 0,
    walk: /walkout|daylight/i.test(bsm),
    mls: A.s('MLS#'), city: A.s('City'), address: A.s('Address'),
    // v46.0
    subdivision: A.s('Subdivision'), builder: A.s('Builder'),
    entry: A.dt('Entry Date'), ucDate: A.dt('Under Contract Date'), tuc: A.g('Time Under Contract'),
    conc: A.g('Sold Concessions'), hoa: hoaRaw, gla: A.g('Gross Living Area (GLA)'),
    specialCond: A.s('Special Listing Conditions'), thirdParty: A.s('Offer Under 3rd Party Review'),
    office: A.s('Office'), agent: A.s('Agent'), imported: A.dt('Imported'),
    // v47.0
    constructionStatus: csNorm_(A.raw('Construction Status')), soldOffice: A.s('Sold Office'),
    builderSource: A.s('Builder Source'),
    adu: yesish_(A.s('ADU On Property')) || (A.g('ADU Square Feet') || 0) > 0,
    aduKnown: A.s('ADU On Property') !== '' || A.s('ADU Square Feet') !== '',
    aduRent: A.g('ADU Rent'), statusChange: A.dt('Status Change Date'),
    // v48.1 — new export fields + derived model inputs
    zip: A.s('Zip').slice(0, 5), elem: A.s('Elementary School'), soldTerms: A.s('Sold Terms'),
    senior: yesish_(A.s('Senior Community')), seniorKnown: A.s('Senior Community') !== '',
    hoaM, hoaTerms: A.s('HOA Terms'),
    lotKnown: lot !== '', viewPrem: /view:\s*(valley|lake|water|city)/i.test(lot), viewMtn: /view:\s*mountain/i.test(lot),
    culdesac: /cul-?de-?sac/i.test(lot), corner: /corner lot/i.test(lot),
    parkKnown: park !== '', rv: /rv parking/i.test(park), tandem: /tandem/i.test(park),
    walkout: /walkout/i.test(bsm), daylightOnly: /daylight/i.test(bsm) && !/walkout/i.test(bsm), bsmtEntrance: /entrance/i.test(bsm),
    condKnown: cond !== '', condFlags: cond, effYb,
    updated: (/REMODELED|UPDATED/.test(cond) && !/AS-IS/.test(cond)) || !!(effYb && yb && effYb - yb >= 10 && effYb <= new Date().getFullYear()),
    poolKnown: A.s('Pool?') !== '', privPool: poolYes && (commKnown ? !commPool : !/pool/i.test(A.s('HOA Amenities'))),
    commPool: commKnown ? commPool : /pool/i.test(A.s('HOA Amenities')),
    primaryKnown: primary !== '', primaryMain: /1st|main/i.test(primary),
    frontFacing: A.s('Front Facing'), bsmtBeds: A.g('Basement Bedrooms'), bsmtKitchen: A.s('Basement Kitchen') !== '',
    withdrawn: A.dt('Withdrawn Date'), propertyType: A.s('Property Type'),
    // v49.0
    lat: A.g('Lat'), lon: A.g('Lon'), geoSource: A.s('GeoSource'), county: A.s('County')
  };
}
// v48.1 — model bucket for a row (uses the row's property type; Style text is the fallback)
function bucketOf_(r) {
  const t = r && r.ptype ? r.ptype : propType_(r && r.style);
  if (t === 'MFG') return 'Manufactured/Mobile';
  if (isAttType_(t)) return 'Townhouse/Condo';
  return 'Site-Built SFH';
}

// ============================================================
// DATA READ. One row per MLS# (upsert design). v46.0: skips stray header
// rows, computes data-quality flags, carries the new fields.
// ============================================================
function scanAll_() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Data');
  if (!sh || sh.getLastRow() < 2) {
    throw new Error('No data yet. Paste your export into the ' + PASTE_TAB + ' tab, then tick 🚀 Monthly Run or 1. Import & Build.');
  }
  ensureDataHeaderCurrent_(sh);
  const v = sh.getDataRange().getValues();
  const col = mkCol_(v[0]);
  const g = (row, label) => { const i = col(label); return i > -1 ? num_(row[i]) : null; };
  const s = (row, label) => { const i = col(label); return i > -1 ? String(row[i] == null ? '' : row[i]).trim() : ''; };
  const dt = (row, label) => { const i = col(label); return i > -1 ? toDate_(row[i]) : null; };
  const mI = col('MLS#'), sI = col('Status');

  const buildFields_ = row => rowFields_({
    g: label => g(row, label), s: label => s(row, label), dt: label => dt(row, label),
    raw: label => { const i = col(label); return i > -1 ? row[i] : ''; }
  });

  const solds = [], actives = [], underContract = [], backup = [];
  const meta = { strayHeaders: 0, flagged: 0, cities: {}, total: 0, dataThrough: null, excludedByCity: {} };
  const today_ = new Date();
  const seeDate_ = d => { if (d && d <= today_ && (!meta.dataThrough || d > meta.dataThrough)) meta.dataThrough = d; };
  for (let i = 1; i < v.length; i++) {
    const row = v[i];
    if (isHeaderLikeRow_(row, mI, sI)) { meta.strayHeaders++; continue; }
    const mls = s(row, 'MLS#');
    if (!mls) continue;
    const status = canonStatus_(s(row, 'Status'));
    const city = s(row, 'City');
    meta.total++;
    if (city) meta.cities[city] = (meta.cities[city] || 0) + 1;
    const f = buildFields_(row);
    f.status = status;
    seeDate_(dt(row, 'Sold Date')); seeDate_(f.statusChange); seeDate_(f.entry); seeDate_(f.ucDate);   // v49.0
    if (status === 'EXCLUDED') meta.excludedByCity[city] = (meta.excludedByCity[city] || 0) + 1;
    f.isNewCon = isNewCon_(f.yb, f.constructionStatus);
    if (status === 'SOLD') {
      const sp = g(row, 'Sold Price');
      if (!sp) { meta.excludedByCity[city] = (meta.excludedByCity[city] || 0) + 1; continue; }
      f.sp = sp;
      f.date = dt(row, 'Sold Date');
      // v47.1 — blank Sold Concessions on a residential-report row (has Office) = none given
      if (f.conc == null && f.office) f.conc = 0;
      f.flags = rowFlags_({ soldDate: f.date, entry: f.entry, gar: f.gar, isSold: true, sp, lp: f.lp,
        specialCond: f.specialCond, thirdParty: f.thirdParty });
      if (f.flags) meta.flagged++;
      solds.push(f);
      continue;
    }
    f.flags = rowFlags_({ gar: f.gar, specialCond: f.specialCond, thirdParty: f.thirdParty });
    if (status === 'ACTIVE') { actives.push(f); continue; }
    if (status === 'UNDER CONTRACT' || status === 'UC' || status === 'ACTIVE UNDER CONTRACT' || status === 'CONTINGENT') { underContract.push(f); continue; }
    if (status === 'BACKUP' || status === 'BACK UP' || status === 'ACTIVE WITH BACKUP OFFER' || status === 'BACKUPS') { backup.push(f); continue; }
    // OFF-MARKET (unconfirmed), EXCLUDED, anything else → ignored
  }
  if (!solds.length) throw new Error('No sold rows found. Paste your export (with Sold Date + Status headers) into ' + PASTE_TAB + ' and run 1. Import & Build.');
  return { solds, actives, underContract, backup, meta };
}
function getSolds_() { return scanAll_().solds; }
function getActives_() { return scanAll_().actives; }

// ============================================================
// STATS — single source of truth for all window math (month-anchored).
// ============================================================
function computeStatsForMonth_(monthKey, isMidMonth, cityFilter) {
  const raw = scanAll_();
  const inCities = marketPred_(cityFilter);   // v49.2 — cities + optional area boundary
  const solds = cityFilter ? raw.solds.filter(inCities) : raw.solds;
  const actives = cityFilter ? raw.actives.filter(inCities) : raw.actives;
  const now = new Date();
  const monthStart = monthStartDate_(monthKey);
  const anchorEnd = isMidMonth ? now : monthStartDate_(addMonthsToKey_(monthKey, 1));
  const isBackfill = !isMidMonth && monthKey !== detectFinalizedMonthKey_();

  const monthsAgo = m => { const d = new Date(anchorEnd); d.setMonth(d.getMonth() - m); return d; };
  const win = (rs, mFrom, mTo) => rs.filter(r => r.date && r.date >= monthsAgo(mFrom) &&
    (mTo == null || r.date < monthsAgo(mTo)) && r.date < anchorEnd);

  const last12 = win(solds, 12), last3 = win(solds, 3), prev3 = win(solds, 6, 3);
  const last30 = solds.filter(r => r.date && r.date >= monthStart && r.date < anchorEnd);

  const ppsf = rs => median_(rs.filter(r => r.sqft).map(r => r.sp / r.sqft));
  const stl = rs => median_(rs.filter(r => r.lp).map(r => r.sp / r.lp * 100));

  const seg = (label, rs) => ({
    label, n: rs.length, medPrice: median_(rs.map(r => r.sp)),
    medPpsf: ppsf(rs), medDom: median_(rs.map(r => r.dom)), stl: stl(rs), sample: sampleTag_(rs.length)
  });
  const resale = last12.filter(r => r.yb && !r.isNewCon);
  const newCon = last12.filter(r => r.isNewCon);
  // v48.0 — attached homes: each type (Townhome / Condo / Twin home) gets its own
  // line at segSplitN+ sales; thinner types are combined into one "Attached" line.
  const attachedSegs = (prefix, rs) => {
    const att = rs.filter(r => r.isTH);
    if (!att.length) return [];
    const by = {};
    att.forEach(r => { (by[r.ptype] = by[r.ptype] || []).push(r); });
    const big = ATT_TYPES_.filter(t => by[t] && by[t].length >= GATES_.segSplitN);
    const thin = ATT_TYPES_.filter(t => by[t] && by[t].length < GATES_.segSplitN);
    const out = big.map(t => seg(prefix + ' — ' + ATT_LABEL_[t], by[t]));
    if (thin.length) {
      const pool = [].concat.apply([], thin.map(t => by[t]));
      const types = thin.map(t => ATT_LABEL_[t].replace(' home', ''));
      out.push(seg(prefix + ' — ' + (big.length ? 'Other attached' : 'Attached') + ' (' + types.join('/') + ')', pool));
    }
    return out;
  };
  const segments = [seg('Resale — Single Family', resale.filter(r => r.ptype === 'SFH'))]
    .concat(attachedSegs('Resale', resale))
    .concat([seg('New Construction — Single Family', newCon.filter(r => r.ptype === 'SFH'))])
    .concat(attachedSegs('New Construction', newCon))
    .concat([seg('Manufactured / Mobile', last12.filter(r => r.isMfg)), seg('Cabin', last12.filter(r => r.isCabin))])
    .filter(x => x.n >= GATES_.sampleHideN);   // v48.0: <5 sales hidden, <10 labeled small sample
  const attPpsf12 = ppsf(last12.filter(r => r.isTH)), mfgPpsf12 = ppsf(last12.filter(r => r.isMfg));

  // v48.0 — by-town table for multi-city markets (towns with cityMinN+ sales in 12 months)
  const cityStats = (() => {
    const by = {};
    last12.forEach(r => { const c = String(r.city || '').trim(); if (c) (by[c] = by[c] || []).push(r); });
    const rows = Object.keys(by).filter(c => by[c].length >= GATES_.cityMinN)
      .map(c => ({ city: c, n: by[c].length, medPrice: median_(by[c].map(r => r.sp)), medPpsf: ppsf(by[c]), medDom: median_(by[c].map(r => r.dom)) }))
      .sort((a, b) => b.n - a.n);
    const others = last12.length - rows.reduce((sum, r) => sum + r.n, 0);
    return { on: rows.length >= 2, rows, others };
  })();

  const rsf = resale.filter(r => r.ptype === 'SFH' && r.bf != null);
  const basement = {
    fin: median_(rsf.filter(r => r.bf >= 50).map(r => r.sp)),
    unf: median_(rsf.filter(r => r.bf < 50).map(r => r.sp))
  };

  const byMonth = {};
  last12.forEach(r => { const k = monthKeyOf_(r.date); (byMonth[k] = byMonth[k] || []).push(r); });
  const trend = Object.keys(byMonth).sort().map(k => ({ month: k, n: byMonth[k].length, medPrice: median_(byMonth[k].map(r => r.sp)) }));

  // v46.0 — inventory. Current/mid-month = today's actives. A backfilled
  // month uses 🗂 History's reconstruction when that month is covered.
  let activeCount = actives.length, medActiveList = median_(actives.map(a => a.lp)), activesSource = 'today';
  if (isBackfill) {
    const from = historyFullFrom_();
    if (from && monthKey >= from) {
      const h = activeAsOf_(anchorEnd, cityFilter);
      if (h) { activeCount = h.count; medActiveList = h.medList; activesSource = 'history'; }
    }
  }
  // v48.0 — Months of Supply on the CURRENT (3-month) sales pace; 12-month pace kept for context.
  const moi12 = last12.length ? activeCount / (last12.length / 12) : null;
  const moi3 = last3.length ? activeCount / (last3.length / 3) : null;
  const moi = moi3 != null ? moi3 : moi12;
  const moiPace = moi3 != null ? 3 : 12;
  const moiRating = moi == null ? '—' : moi < 4 ? "Seller's Market" : moi <= 6 ? 'Balanced Market' : "Buyer's Market";

  const clamp = (x, lo, hi) => Math.min(Math.max(x, lo), hi);
  const velocity = prev3.length ? clamp(last3.length / prev3.length, 0, 2) / 2 : 0.5;
  const isResale = r => r.yb && !r.isNewCon;
  let pmCur = median_(last3.filter(isResale).map(r => r.sp));
  let pmPrev = median_(prev3.filter(isResale).map(r => r.sp));
  let pmLabel = 'resale medians';
  if (last3.filter(isResale).length < 8 || prev3.filter(isResale).length < 8) {
    pmCur = median_(last3.map(r => r.sp)); pmPrev = median_(prev3.map(r => r.sp));
    pmLabel = 'all-sales medians';
  }
  const priceMom = pmPrev ? (clamp(pmCur / pmPrev, 0.8, 1.2) - 0.8) / 0.4 : 0.5;
  const domMed3 = median_(last3.map(r => r.dom));
  const domScore = domMed3 != null ? clamp(1 - domMed3 / 120, 0, 1) : 0.5;
  const stlMed3 = stl(last3);
  const stlScore = stlMed3 ? clamp((stlMed3 - 90) / 15, 0, 1) : 0.5;
  const moiScore = moi != null ? clamp(1 - moi / 10, 0, 1) : 0.5;
  const index = Math.round((velocity * .2 + priceMom * .2 + domScore * .2 + stlScore * .2 + moiScore * .2) * 100);

  const components = [
    { name: 'Sales velocity', raw: last3.length + ' sales vs ' + prev3.length + ' prior qtr',
      score: Math.round(velocity * 100), how: 'more sales than last quarter = hotter' },
    { name: 'Price momentum', raw: '$' + Math.round((pmCur || 0) / 1000) + 'K vs $' +
      Math.round((pmPrev || 0) / 1000) + 'K prior qtr (' + pmLabel + ')',
      score: Math.round(priceMom * 100), how: 'price trend vs last quarter, resale-based to avoid mix distortion' },
    { name: 'Days on market', raw: (domMed3 != null ? domMed3 : '—') + ' days',
      score: Math.round(domScore * 100), how: 'faster = higher (scaled to 120 days)' },
    { name: 'Sale-to-list ratio', raw: (stlMed3 || 0).toFixed(1) + '%',
      score: Math.round(stlScore * 100), how: 'scaled from 90% to 105%' },
    { name: 'Months of Supply', raw: (moi || 0).toFixed(1) + ' mo — ' + moiRating + ' (' + moiPace + '-mo sales pace)',
      score: Math.round(moiScore * 100), how: 'industry scale: <4 seller · 4–6 balanced · >6 buyer' }
  ];

  // v46.0 — MIX-SHIFT detection: all-sales median vs resale momentum
  // moving in opposite directions by 5%+ each.
  const medPrice3 = median_(last3.map(r => r.sp)), prev3MedPrice = median_(prev3.map(r => r.sp));
  let mixShift = null;
  if (pmLabel === 'resale medians' && medPrice3 && prev3MedPrice && pmCur && pmPrev) {
    const a = (medPrice3 - prev3MedPrice) / prev3MedPrice, rr = (pmCur - pmPrev) / pmPrev;
    if (Math.sign(a) !== Math.sign(rr) && Math.abs(a) >= 0.05 && Math.abs(rr) >= 0.05) {
      const pa = Math.round(Math.abs(a) * 100), pr = Math.round(Math.abs(rr) * 100);
      mixShift = {
        allPct: Math.round(a * 100), resalePct: Math.round(rr * 100),
        short: 'all-sales median ' + (a > 0 ? '▲' : '▼') + pa + '% vs resale ' + (rr > 0 ? '▲' : '▼') + pr + '% — mix change, not a broad price move',
        text: 'The overall median sold price ' + (a > 0 ? 'rose' : 'fell') + ' ' + pa + '% vs. last quarter while resale prices ' +
          (rr > 0 ? 'rose' : 'fell') + ' ' + pr + '%. When those move in opposite directions, the MIX of homes that sold changed ' +
          '(more or fewer townhomes, new construction, or luxury) — it is not a broad price move.'
      };
    }
  }

  const reportMonthLabel = isMidMonth
    ? monthLabel_(monthKey) + ' — MID-MONTH (as of ' + Utilities.formatDate(now, tz_(), 'MMM d') + ')'
    : monthLabel_(monthKey);

  let cmModel = cmaModel_(solds, anchorEnd), cmFellBack = false;
  if (!cmModel.ok && cityFilter) { cmModel = cmaModel_(raw.solds, anchorEnd); cmFellBack = true; }
  // v48.2.2 — ONE model: the report card and the anchor formula are read off the CMA model
  const pmModel = anchorFromCma_(cmModel), pmFellBack = cmFellBack;
  let cmTHModel = cmaTHModel_(solds, anchorEnd), cmTHFellBack = false;
  if (!cmTHModel.ok && cityFilter) { cmTHModel = cmaTHModel_(raw.solds, anchorEnd); cmTHFellBack = true; }
  let cmMFGModel = cmaMFGModel_(solds, anchorEnd), cmMFGFellBack = false;
  if (!cmMFGModel.ok && cityFilter) { cmMFGModel = cmaMFGModel_(raw.solds, anchorEnd); cmMFGFellBack = true; }

  let priceCuts = null;
  try { priceCuts = priceCutsForMonth_(monthKey, cityFilter); } catch (e) { priceCuts = null; }
  // v48.1 — PRICE REDUCTIONS from Original vs. List price (the MLS Price Reduction Date field is always blank)
  const cutStats = (() => {
    const pool = actives.filter(r => r.olp && r.lp);
    const cut = pool.filter(r => r.lp < r.olp);
    const soldPool = last30.filter(r => r.olp && r.lp);
    const soldCut = soldPool.filter(r => r.lp < r.olp);
    return { n: pool.length, cut: cut.length, medPct: median_(cut.map(r => (r.olp - r.lp) / r.olp * 100)),
      soldN: soldPool.length, soldCut: soldCut.length, soldMedPct: median_(soldCut.map(r => (r.olp - r.lp) / r.olp * 100)) };
  })();
  // v48.1 — FINANCING MIX from Sold Terms (3-month window; needs half the sales to carry the field)
  const terms = (() => {
    const t = last3.filter(r => r.soldTerms);
    if (t.length < 5 || t.length < last3.length * 0.5) return null;
    const norm = x => /cash/i.test(x) ? 'Cash' : /fha/i.test(x) ? 'FHA' : /\bva\b/i.test(x) ? 'VA' : /conv/i.test(x) ? 'Conventional' : /usda|rural/i.test(x) ? 'USDA' : 'Other';
    const c = {};
    t.forEach(r => { const k = norm(r.soldTerms); c[k] = (c[k] || 0) + 1; });
    return { n: t.length, rows: Object.keys(c).sort((a, b) => c[b] - c[a]).map(k => ({ name: k, n: c[k], pct: Math.round(c[k] / t.length * 100) })) };
  })();

  // v47.0 — gated report sections
  const concessions = (() => {
    const cov = last3.filter(r => r.conc != null);
    const share = last3.length ? cov.length / last3.length : 0;
    const out = { on: false, coverage: share, n: last3.length };
    if (!last3.length || share < GATES_.concCoverage) return out;
    const paid = cov.filter(r => r.conc > 0);
    return Object.assign(out, { on: true, covered: cov.length, pctWith: Math.round(paid.length / cov.length * 100),
      medAmt: median_(paid.map(r => r.conc)), medPct: median_(paid.map(r => r.conc / r.sp * 100)) });
  })();
  const timeline = (() => {
    const toC = last3.filter(r => r.ucDate && r.entry && r.ucDate >= r.entry).map(r => Math.round((r.ucDate - r.entry) / 864e5));
    const toClose = last3.filter(r => r.tuc != null && r.tuc >= 0).map(r => r.tuc);
    const n = last3.length || 1;
    const out = { on: false, toContract: null, toClose: null, covContract: toC.length / n, covClose: toClose.length / n, n: last3.length };
    if (toC.length / n >= GATES_.timelineCoverage) out.toContract = median_(toC);
    if (toClose.length / n >= GATES_.timelineCoverage) out.toClose = median_(toClose);
    out.on = out.toContract != null || out.toClose != null;
    return out;
  })();
  const builders = (() => {
    const known = newCon.filter(r => r.builder && r.builder !== 'Unknown builder');
    const share = newCon.length ? known.length / newCon.length : 0;
    const out = { on: false, coverage: share, n: newCon.length, rows: [] };
    if (newCon.length < GATES_.builderMinN || share < GATES_.builderCoverage) return out;
    const by = {};
    known.forEach(r => { (by[r.builder] = by[r.builder] || []).push(r); });
    out.rows = Object.keys(by).map(k => ({ name: k, n: by[k].length, medPrice: median_(by[k].map(r => r.sp)),
      medPpsf: median_(by[k].filter(r => r.sqft).map(r => r.sp / r.sqft)),
      concPct: (() => { const c = by[k].filter(r => r.conc != null); return c.length >= 3 ? Math.round(c.filter(r => r.conc > 0).length / c.length * 100) : null; })() }))
      .sort((a, b) => b.n - a.n);
    out.unknown = newCon.length - known.length;
    out.on = true;
    return out;
  })();
  let accuracy = null;
  if (!isBackfill && !isMidMonth) { try { accuracy = accuracySummary_(); } catch (e) { accuracy = null; } }
  // v49.0 — extra website-data stats (adds fields only)
  let x49 = null;
  try {
    x49 = computeExtras49_({ solds, actives, last12, last3, anchorEnd, monthKey, raw, cityFilter, isMidMonth });
    const cnt = {}; solds.concat(actives).forEach(r => { if (r.county) cnt[r.county] = (cnt[r.county] || 0) + 1; });
    x49.county = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || null;
  } catch (e) { Logger.log('v49 extras: ' + e); }

  return {
    isMidMonth: !!isMidMonth, isBackfill,
    updated: Utilities.formatDate(now, tz_(), "MMMM d, yyyy 'at' h:mm a"),
    reportMonth: reportMonthLabel, reportMonthKey: monthKey,
    sales12: last12.length, sales3: last3.length, sales30: last30.length,
    medPrice30: median_(last30.map(r => r.sp)), components,
    resaleSales12: resale.length, newConShare: last12.length ? Math.round(newCon.length / last12.length * 100) : 0,
    newConShare30: last30.length ? Math.round(last30.filter(r => r.isNewCon).length / last30.length * 100) : null,
    medPrice3, medPpsf3: ppsf(last3), medPpsf12: ppsf(last12),
    medDom3: domMed3, stl3: stlMed3,
    // v48.2.2 — market signals for the Report Card verdict
    // v48.2.3 — market measures for MARKET DIRECTION: resale only, measured against the FIRST asking price
    // (the final list price hides price cuts); now / same 3 months a year ago / prior 3 months / 12 months
    signals: (() => {
      const mkt = rs => {
        const r = rs.filter(x => !x.isNewCon);
        const o = r.filter(x => x.olp && x.sp && x.lp), cuts = o.filter(x => x.lp < x.olp);
        return { n: r.length, nOrig: o.length, disc: o.length ? median_(o.map(x => (x.olp - x.sp) / x.olp * 100)) : null,
          cutShare: o.length ? cuts.length / o.length : null, cutSize: cuts.length ? median_(cuts.map(x => (x.olp - x.lp) / x.olp * 100)) : null,
          dom: median_(r.map(x => x.dom)), stl: stl(r) };
      };
      return { now: mkt(last3), yoy: mkt(win(solds, 15, 12)), prev: mkt(prev3), y12: mkt(last12) };
    })(),
    activeCount, medActiveList, activesSource,
    prev3Sales: prev3.length, prev3MedPrice,
    prev3Ppsf: ppsf(prev3), prev3Dom: median_(prev3.map(r => r.dom)),
    moi, moiRating, moi12, moi3, moiPace, index, segments, basement, trend, mixShift, priceCuts, cutStats, terms,
    concessions, timeline, builders, accuracy,
    cities: cityStats, attPpsf12, mfgPpsf12,
    attSales12: last12.filter(r => r.isTH).length, mfgSales12: last12.filter(r => r.isMfg).length,
    sample3: sampleTag_(last3.length), sample30: sampleTag_(last30.length),
    pm: pmModel, cm: cmModel, cmTH: cmTHModel, cmMFG: cmMFGModel,
    modelFallback: { pm: pmFellBack, cm: cmFellBack, cmTH: cmTHFellBack, cmMFG: cmMFGFellBack },
    x49
  };
}
function computeStats_(monthKey, cityFilter) { return computeStatsForMonth_(monthKey || detectFinalizedMonthKey_(), false, cityFilter); }
function computeMidMonthStats_() { return computeStatsForMonth_(detectCurrentMonthKey_(), true); }

// ---------- PRICING MODEL (5-component hedonic, month-anchored) ----------
// v48.2.2 — the separate 5-component "pricing model" is retired. Every page now shows the same
// rates: these are read straight off the CMA model (same pricing rules, same sales).
function anchorFromCma_(cm) {
  if (!cm || !cm.ok) return { ok: false, n: cm ? cm.n : 0 };
  return { ok: true, fromCma: true, n: cm.n, intercept: cm.base, ag: cm.l1, l1: cm.l1, up: cm.up, fin: cm.fin, unf: cm.unf,
    acre: cm.acre, walk: cm.walk, gar: cm.gar, age: cm.age, finCapFired: cm.finCapFired, finRaw: cm.finRaw,
    r2: cm.r2, medErr: cm.medErr, cvErr: cm.cvErr,
    timeTrendPerMonth: cm.timeTrendPerMonth, timeTrendPctPerYear: cm.timeTrendPctPerYear };
}
// the CMA model written out as one formula (only the terms the model actually uses)
function anchorText_(cm) {
  const $ = v => '$' + Math.round(Math.abs(v)).toLocaleString();
  const t = [(cm.base < 0 ? '−' : '') + $(cm.base), 'main sqft×$' + Math.round(cm.l1), 'upper sqft×$' + Math.round(cm.up),
    'finished bsmt sqft×$' + Math.round(cm.fin)];
  if (cm.unf) t.push('unfinished bsmt sqft×$' + Math.round(cm.unf));
  if (cm.acre) t.push('acres×' + $(cm.acre));
  if (cm.gar) t.push('garage bays×' + $(cm.gar));
  if (cm.bathRate) t.push('baths×' + $(cm.bathRate) + ' (¾ = 0.75, ½ = 0.5)');
  let out = t.join(' + ');
  if (cm.age) out += ' − years of age×' + $(cm.age);
  if (cm.walk) out += ' (+' + $(cm.walk) + ' if walkout)';
  const more = [];
  if (Object.keys(cm.nbhd || {}).length || Object.keys(cm.elem || {}).length || Object.keys(cm.zipAdj || {}).length) more.push('the area figure');
  if (cm.adu || Object.keys(cm.extra || {}).some(k => cm.extra[k])) more.push('any feature adjustment');
  return out + (more.length ? ' + ' + more.join(' + ') + ' from the table' : '');
}

function saveStatsCache_(s) {
  const cache = cache_();
  const json = JSON.stringify(s);
  cache.put('stats', json, 21600);
  if (cache.get('stats') !== json) {
    throw new Error('Stats cache save verification FAILED (' + json.length + ' chars). Try again; if it repeats, the value may be too large for the cache.');
  }
}

// ============================================================
// BUILD / MONTHLY RUN
// ============================================================
// Rebuilds everything that depends on Data, in dependency order. Never publishes.
function rebuildAll_() {
  const s = computeStats_();
  let est = null;
  try { est = updateListingEstimates_(); } catch (e) { Logger.log('Listing Estimates: ' + e); }
  s.deals = LAST_DEALS_ ? { n: LAST_DEALS_.list.length, pool: LAST_DEALS_.pool } : null;   // v48.2.2 (count only — the list is private)
  try { s.accuracy = buildAccuracyTab_(s); } catch (e) { Logger.log('Model Accuracy: ' + e); }
  buildDashboard_(s, 'Dashboard');
  try { buildCmaTab_(s.cm, s.pm, s.cmTH, s.cmMFG, s); } catch (e) { Logger.log('CMA tab: ' + e); }
  try { updateSubdivisionList_(); } catch (e) { Logger.log('Subdivision list: ' + e); }
  try { saveStatsCache_(s); } catch (e) { Logger.log('Cache: ' + e.message); }
  return { s, est };
}

function buildStats() {
  const t0 = Date.now();
  const ing = ingest_();
  // v48.1 — say so when open listings on file were not in this paste (Import & Build never relabels them)
  let staleNote = '';
  if (ing && ing.activesInPaste >= 5) {
    try {
      const st = findStaleListings_(ing.stamp.getTime());
      if (st.length) staleNote = ' · ⚠️ ' + st.length + ' open listing(s) on file were NOT in this paste — if it was a full current export, run 🧹 Refresh Active Snapshot (or 🚀 Monthly Run, which does it) before publishing';
    } catch (e) {}
  }
  const geo = geoStep_(t0, 150000);   // v49.0
  const b = rebuildAll_();
  const e = b.est;
  return (ing ? importSummary_(ing) : 'rebuilt from existing data') + ' · report month: ' + b.s.reportMonth +
    (e ? ' · 🎯 ' + e.tracked + ' tracked (' + e.added + ' new, ' + e.updated + ' updated, ' + e.closed + ' closed)' : '') + staleNote + ' · ' + geo;
}

// 🚀 One tap. No dialogs anywhere in this path → safe from the iPhone app.
function monthlyRun() {
  const out = [];
  const t0 = Date.now();
  GH_STATS_ = { put: 0, same: 0, retried: 0 };
  const ing = ingest_();
  out.push(ing ? 'Import: ' + importSummary_(ing) : 'Import: Paste tab empty — used existing data');
  if (ing && ing.activesInPaste >= 5) {
    if (!ing.activesBefore || ing.activesInPaste >= ing.activesBefore * 0.5) {
      const n = applyStaleRelabel_(findStaleListings_(ing.stamp.getTime()));
      out.push('Refresh: ' + n + ' stale listing(s) → OFF-MARKET (unconfirmed)');
    } else {
      out.push('Refresh SKIPPED — paste had ' + ing.activesInPaste + ' actives vs ' + ing.activesBefore + ' on file (looks partial)');
    }
  }
  out.push(geoStep_(t0, 60000));   // v49.0
  const b = rebuildAll_();
  const s = b.s;
  const chk = prePublishChecks_(s, scanAll_());
  if (chk.blockers.length) {
    out.push('🛑 NOT PUBLISHED: ' + chk.blockers.join(' | '));
    if (chk.warnings.length) out.push('⚠️ ' + chk.warnings.join(' | '));
    return out.join(' ▸ ');
  }
  const res = publishMonthReport_(s.reportMonthKey, 'monthly-run', s);
  out.push('Published: ' + res);
  out.push('Index ' + s.index + ' · ' + (s.moi ? s.moi.toFixed(1) : '—') + ' mo supply (' + s.moiPace + '-mo pace) · ' + s.activeCount + ' actives · ' + s.sales30 + ' sold');
  if (chk.warnings.length) out.push('⚠️ ' + chk.warnings.join(' | '));
  out.push('GitHub: ' + GH_STATS_.put + ' written, ' + GH_STATS_.same + ' unchanged' + (GH_STATS_.retried ? ', ' + GH_STATS_.retried + ' retries' : ''));
  return out.join(' ▸ ');
}
// v49.0 — parcel GPS inside Import & Build / Monthly Run, only while there is time left
function geoStep_(t0, maxMs) {
  const left = 300000 - (Date.now() - t0) - 120000;   // keep 2 minutes for the build + publish
  if (left < 20000) return '📍 GPS skipped (import used the time) — run 📍 Fill Parcel GPS';
  try { return geoFill_(Math.min(maxMs, left)); } catch (e) { return '📍 GPS: ' + e.message; }
}

// v46.0 — PRE-PUBLISH CHECKS for the LIVE month. Blockers stop publishing.
function prePublishChecks_(s, raw) {
  const blockers = [], warnings = [];
  const p = props_();
  // v48.0 — no market = no publish (nothing can land on another market's page)
  if (!hasLocation_() || !CONFIG.github.path) blockers.push('No market set for this sheet — on a computer run 🆕 New Market (copied sheet) or 📍 Set Location');
  try {
    const tk = tokenInfo_();
    if (!tk.token) blockers.push('No GitHub token — run 🔑 Set GitHub Token (computer)');
    else if (tk.daysLeft != null && tk.daysLeft <= GATES_.tokenWarnDays) warnings.push('GitHub token expires in ' + tk.daysLeft + ' day(s) — make a new one and run 🔑 Set GitHub Token');
  } catch (e) {}
  if (pathPrefix_()) warnings.push('🧪 TEST MODE — publishing to ' + pathPrefix_() + ' (🧪 Set Test Publish Folder → blank for live)');
  const ms = monthStartDate_(s.reportMonthKey), me = monthStartDate_(addMonthsToKey_(s.reportMonthKey, 1));
  const inMonth = raw.solds.filter(r => r.date && r.date >= ms && r.date < me).length;
  if (!inMonth) blockers.push('No sales dated in ' + s.reportMonth + ' — paste this month\'s export first');
  if (!(s.cm && s.cm.ok) && p.getProperty('LAST_CM_OK') === 'true') {
    blockers.push('CMA model failed to build (it built last publish) — floor sqft probably missing; re-paste the 34-field or full export');
  }
  const cut = new Date(me); cut.setMonth(cut.getMonth() - 24);
  const pool = raw.solds.filter(r => r.date && r.date >= cut && r.date < me && r.yb && !r.isNewCon &&
    bucketOf_(r) === 'Site-Built SFH');
  if (pool.length >= 20) {
    const cov = pool.filter(r => r.l1 > 0).length / pool.length;
    if (cov < 0.8) blockers.push('Only ' + Math.round(cov * 100) + '% of resale SFH sales have Main Floor sqft (need 80%+) — floor data missing or wiped');
  }
  if (raw.meta.strayHeaders) blockers.push(raw.meta.strayHeaders + ' stray header row(s) inside Data — run 1. Import & Build (removes them) and retry');
  const last = Number(p.getProperty('LAST_PUBLISH_ACTIVES') || 0);
  if (last && s.activeCount != null && Math.abs(s.activeCount - last) / last > 0.4) {
    warnings.push('Active count ' + s.activeCount + ' vs ' + last + ' at last publish (>40% change) — confirm stale listings were refreshed');
  }
  const known = knownCities_();
  const tot = raw.meta.total || 1;
  const odd = Object.keys(raw.meta.cities).filter(c => !known.has(c.toLowerCase()) && raw.meta.cities[c] / tot < 0.05);
  if (odd.length) warnings.push('Out-of-area cities: ' + odd.map(c => c + ' (' + raw.meta.cities[c] + ')').join(', ') + ' — set Status to EXCLUDED if not in scope');
  if (raw.meta.flagged) warnings.push(raw.meta.flagged + ' sold row(s) carry data-quality flags (excluded from models, still counted) — see Data Flags');
  if (s.mixShift) warnings.push('Mix shift: ' + s.mixShift.short);
  return { blockers, warnings };
}
function enforcePrePublish_(s) {
  const c = prePublishChecks_(s, scanAll_());
  if (c.blockers.length) throw new Error('🛑 Not published — ' + c.blockers.join(' | '));
  return c;
}
function knownCities_() {
  const known = new Set([String(CONFIG.farmName).toLowerCase()]);
  try { readMarkets_().forEach(m => m.cities.forEach(c => known.add(String(c).toLowerCase()))); } catch (e) {}
  try { (locationObj_().cities || []).forEach(c => known.add(String(c).toLowerCase())); } catch (e) {}   // v48.0
  return known;
}
// v48.0 — the stored location object ({} when none)
function locationObj_() {
  try { const raw = props_().getProperty('LOCATION'); return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
}
function recordPublishState_(s) {
  try {
    props_().setProperty('LAST_PUBLISH_ACTIVES', String(s.activeCount || 0));
    props_().setProperty('LAST_CM_OK', String(!!(s.cm && s.cm.ok)));
  } catch (e) {}
}

function checkMidMonth() {
  const s = computeMidMonthStats_();
  buildDashboard_(s, 'Mid-Month Check');
  if (s.sales30 === 0) return 'No sales yet this month (' + s.reportMonth + ') — check back after a few close.';
  return s.reportMonth + ': ' + s.sales30 + ' sold so far, Index ' + s.index + ', ' + (s.moi ? s.moi.toFixed(1) + ' mo supply' : 'supply —');
}

function importSummary_(a) {
  const cities = Object.keys(a.cities).sort((x, y) => a.cities[y] - a.cities[x])
    .slice(0, 3).map(c => c + ' ' + a.cities[c]).join(', ');
  return (a.pasteWarnings && a.pasteWarnings.length ? '⚠️ ' + a.pasteWarnings.join(' ⚠️ ') + ' · ' : '') +
    a.rows + ' rows · ' + a.added + ' added · ' + a.updated + ' updated · ' + a.skipped + ' skipped' +
    (a.citiesAdopted ? ' · 📍 market cities set from this first import: ' + a.citiesAdopted : '') +
    (a.strayRemoved ? ' · ' + a.strayRemoved + ' stray header row(s) removed' : '') +
    (a.boundaryFlags && a.boundaryFlags.length ? ' · ⚠️ out-of-area: ' + a.boundaryFlags.join(', ') : '') +
    ' · ' + cities + (a.historyEvents ? ' · 🗂 ' + a.historyEvents + ' history events' : '') +
    (a.rawUrl ? ' · 💾 raw copy saved' : '');
}

// ---------- ONE-TIME WORKBOOK SETUP ----------
function setupWorkbook() {
  const ss = SpreadsheetApp.getActive();
  const tab = name => ss.getSheetByName(name) || ss.insertSheet(name);
  ensureDataHeaderCurrent_(tab('Data'));
  tab('Script'); tab('Dashboard'); tab('📐 CMA Adjustments');
  const pasteSh = tab(PASTE_TAB);
  if (pasteSh.getLastRow() === 0) buildPasteBanner_(pasteSh);
  buildRunTab_();
  ensureRunLog_();
  ensureListingEstTab_();
  ensureHistory_();
  ensureLookups_();
  ensureAccuracyTab_();
  arrangeTabs_();
  const s1 = ss.getSheetByName('Sheet1');
  if (s1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
  return 'workbook ready';
}

// v46.0 — visible tabs first, backend tabs hidden at the end.
function arrangeTabs_() {
  const ss = SpreadsheetApp.getActive();
  const order = ['▶ Run', PASTE_TAB, 'Dashboard', 'Script', '📐 CMA Adjustments', LISTING_EST_TAB_NAME_, ACCURACY_TAB];
  let pos = 1;
  order.forEach(n => {
    const sh = ss.getSheetByName(n);
    if (sh) { ss.setActiveSheet(sh); ss.moveActiveSheet(pos++); }
  });
  ['Data', RUN_LOG_TAB, HISTORY_TAB, LOOKUPS_TAB, MARKETS_TAB, '🆚 Compare Script'].forEach(n => {   // v48.0: fewer visible tabs
    const sh = ss.getSheetByName(n);
    if (sh) { try { sh.hideSheet(); } catch (e) {} }
  });
  const run = ss.getSheetByName('▶ Run');
  if (run) ss.setActiveSheet(run);
}
function expectedTabs_() {
  return ['▶ Run', PASTE_TAB, 'Dashboard', 'Script', '📐 CMA Adjustments', LISTING_EST_TAB_NAME_, ACCURACY_TAB,
    'Data', RUN_LOG_TAB, HISTORY_TAB, LOOKUPS_TAB];
}

// ---------- DASHBOARD TAB ----------
function buildDashboard_(s, tabName) {
  const ss = SpreadsheetApp.getActive();
  const b = CONFIG.brand;
  const sh = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
  sh.clear();
  const $ = n => n == null ? '—' : '$' + Math.round(n).toLocaleString();

  sh.setRowHeight(1, 90);
  sh.getRange(1, 1).setBackground(b.navy)
    .setFormula('=IMAGE("https://drive.google.com/uc?export=view&id=' + CONFIG.logoFileId + '",4,80,120)')
    .setHorizontalAlignment('left').setVerticalAlignment('middle');
  const titlePrefix = s.isMidMonth ? '📆 ' + CONFIG.farmShort.toUpperCase() + ' MID-MONTH CHECK' : '📊 ' + CONFIG.farmName.toUpperCase() + ' MARKET DASHBOARD';
  sh.getRange(1, 2, 1, 3).merge().setValue(titlePrefix)
    .setBackground(b.navy).setFontColor(b.cream).setFontSize(15).setFontWeight('bold')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange('A2:D2').merge()
    .setValue(s.reportMonth + '  ·  ' + CONFIG.agentBrand + '  ·  Generated ' + s.updated + '  ·  ' + VERSION +
      (s.isBackfill ? '  ·  ⚠️ BACKFILLED SNAPSHOT' : ''))
    .setBackground(s.isMidMonth ? b.terracotta : b.camel).setFontColor(s.isMidMonth ? b.cream : b.navy)
    .setFontStyle('italic').setHorizontalAlignment('center');

  if (s.sales30 === 0) {
    sh.getRange('A3:D3').merge().setValue('No sold data yet for ' + s.reportMonth + ' — check back once sales close.')
      .setBackground(b.cream).setFontColor(b.terracotta).setFontWeight('bold').setHorizontalAlignment('center');
    sh.setColumnWidth(1, 240).setColumnWidth(2, 200).setColumnWidth(3, 120).setColumnWidth(4, 260);
    return;
  }

  sh.getRange('A3:D3').merge()
    .setValue(CONFIG.farmShort + ' MARKET INDEX:  ' + s.index + '  —  ' + idxLabel_(s.index).toUpperCase() +
      '   |   SUPPLY: ' + (s.moi ? s.moi.toFixed(1) + ' MO — ' + s.moiRating.toUpperCase() : '—'))
    .setBackground(b.terracotta).setFontColor(b.cream).setFontSize(13).setFontWeight('bold').setHorizontalAlignment('center');
  sh.setRowHeight(3, 36);

  sh.getRange('A4:D4').merge().setValue('WHAT\'S DRIVING THE INDEX  (each 20% · 50 = neutral)')
    .setBackground(b.camel).setFontColor(b.navy).setFontWeight('bold').setHorizontalAlignment('center');
  const compRows = s.components.map(c => [c.name, c.raw, c.score + ' / 100', c.how]);
  sh.getRange(5, 1, compRows.length, 4).setValues(compRows);
  for (let k = 0; k < compRows.length; k++) {
    const r = 5 + k;
    sh.getRange(r, 1).setFontWeight('bold');
    sh.getRange(r, 3).setFontWeight('bold').setFontColor(s.components[k].score >= 50 ? b.olive : b.terracotta);
    sh.getRange(r, 1, 1, 4).setBackground(k % 2 ? b.cream : '#ffffff');
    sh.setRowHeight(r, 28);
  }
  const statStart = 5 + compRows.length + 1;

  const arrow = (cur, prev) => {
    if (cur == null || prev == null || !prev) return '';
    const pct = (cur - prev) / prev * 100;
    if (Math.abs(pct) < 1) return '→ flat';
    return (pct > 0 ? '▲ ' : '▼ ') + Math.abs(pct).toFixed(1) + '%';
  };
  const acc = s.accuracy;
  // v48.0 — small-sample guard: <5 sales hidden, <10 labeled
  const hide3 = s.sample3 === 'hidden', small3 = s.sample3 === 'small';
  const g3 = v => hide3 ? '—' : v;
  const ssNote = (note) => hide3 ? '🔕 hidden — only ' + s.sales3 + ' sales in 3 months' : (small3 ? '⚠️ small sample (' + s.sales3 + ' sales)' + (note ? ' · ' + note : '') : note);
  const rows = [
    ['METRIC', 'VALUE', 'VS PRIOR QTR', 'NOTE'],
    [(s.isMidMonth ? 'Homes sold — ' + s.reportMonth.split(' — ')[0] + ' so far' : 'Homes sold — ' + s.reportMonth), s.sales30, '',
      s.medPrice30 && s.sample30 !== 'hidden' ? 'median ' + $(s.medPrice30) + (s.sample30 === 'small' ? ' (small sample)' : '') : ''],
    ['Homes sold (3-mo window)', s.sales3, arrow(s.sales3, s.prev3Sales), ''],
    ['Median sold price (3-mo)', g3($(s.medPrice3)), hide3 ? '' : arrow(s.medPrice3, s.prev3MedPrice), ssNote(s.mixShift ? '⚖️ MIX SHIFT — see note below' : 'blends new-con + resale')],
    ['Median $/sqft (3-mo)', g3(s.medPpsf3 ? '$' + Math.round(s.medPpsf3) : '—'), hide3 ? '' : arrow(s.medPpsf3, s.prev3Ppsf), ssNote('')],
    ['Median days on market (3-mo)', g3(s.medDom3), hide3 ? '' : arrow(s.medDom3, s.prev3Dom), ssNote('lower = hotter')],
    ['Sale-to-list ratio (3-mo)', g3(s.stl3 ? s.stl3.toFixed(1) + '%' : '—'), '', ssNote('priced right = full price')],
    ['Active listings', s.activeCount, '', 'median list ' + $(s.medActiveList) + (s.activesSource === 'history' ? ' — as of month end (🗂 History)' : ' — today\'s snapshot')],
    ['Months of Supply', (s.moi ? s.moi.toFixed(1) : '—') + ' — ' + s.moiRating, '',
      (s.moiPace === 3 && s.moi12 != null ? s.moi12.toFixed(1) + ' on the 12-mo pace · ' : '') + 'industry: <4 seller · 4–6 balanced · >6 buyer'],
    ['Price reductions (active listings)', s.cutStats && s.cutStats.n ? s.cutStats.cut + ' of ' + s.cutStats.n + ' (' + Math.round(s.cutStats.cut / s.cutStats.n * 100) + '%)' : '—', '',
      s.cutStats && s.cutStats.n ? (s.cutStats.cut ? 'median cut ' + s.cutStats.medPct.toFixed(1) + '% off the original list price' : 'no active listing is below its original price') +
        (s.cutStats.soldN ? ' · sold this month after a cut: ' + s.cutStats.soldCut + ' of ' + s.cutStats.soldN : '') : 'needs Original List Price in the export'],
    ['Financing (3-mo sales)', s.terms ? s.terms.rows.slice(0, 4).map(t => t.name + ' ' + t.pct + '%').join(' · ') : '—', '',
      s.terms ? 'from Sold Terms on ' + s.terms.n + ' sales' : '⏳ waiting — add Sold Terms to the MLS export'],
    ['12-mo sales (ending ' + s.reportMonthKey + ')', s.sales12, '', s.newConShare + '% new construction'],
    ['Farmable resale sales (12 mo)', s.resaleSales12, '', 'the true farm market'],
    ['$/sqft spread by segment', s.segments.map(t => '$' + Math.round(t.medPpsf || 0) + (t.sample === 'small' ? '*' : '')).join(' / '), '',
      s.segments.map(t => t.label.replace(' — ', ' ')).join(' / ') + (s.segments.some(t => t.sample === 'small') ? '  (* = small sample, under ' + GATES_.sampleSmallN + ' sales)' : '')],
    ['Towns (12 mo, ' + GATES_.cityMinN + '+ sales)', s.cities && s.cities.on ? s.cities.rows.slice(0, 4).map(c => c.city + ' ' + c.n).join(' · ') : '—', '',
      s.cities && s.cities.on ? s.cities.rows.slice(0, 4).map(c => c.city + ' ' + $(c.medPrice)).join(' · ') : 'single-town market'],
    ['Seller concessions (3-mo)', s.concessions && s.concessions.on ? s.concessions.pctWith + '% of sales' : '—', '',
      s.concessions && s.concessions.on ? (s.concessions.medAmt ? 'median ' + $(s.concessions.medAmt) + ' (' + s.concessions.medPct.toFixed(1) + '% of price) when given' : 'none given')
        : '⏳ waiting — ' + Math.round(((s.concessions && s.concessions.coverage) || 0) * 100) + '% coverage, needs ' + Math.round(GATES_.concCoverage * 100) + '%'],
    ['Deal timeline (3-mo)', s.timeline && s.timeline.on ? [s.timeline.toContract != null ? s.timeline.toContract + 'd to contract' : null, s.timeline.toClose != null ? s.timeline.toClose + 'd to close' : null].filter(Boolean).join(' · ') : '—', '',
      s.timeline && s.timeline.on ? 'listed → under contract → closed' : '⏳ waiting for Under Contract Date / Time Under Contract'],
    ['New-con builders (12 mo)', s.builders && s.builders.on ? s.builders.rows.slice(0, 3).map(b => b.name + ' ' + b.n).join(' · ') : '—', '',
      s.builders && s.builders.on ? (s.builders.unknown ? s.builders.unknown + ' unknown' : 'all identified')
        : '⏳ ' + Math.round(((s.builders && s.builders.coverage) || 0) * 100) + '% identified, needs ' + Math.round(GATES_.builderCoverage * 100) + '%'],
    ['Estimate accuracy (last 6 mo)', acc && acc.recent && acc.recent.n ? '±' + acc.recent.medAbs.toFixed(1) + '%' : '—', '',
      acc && acc.recent && acc.recent.n ? acc.recent.n + ' closed · bias ' + (acc.recent.bias >= 0 ? '+' : '') + acc.recent.bias.toFixed(1) + '% (+ = sold above estimate)'
        : (acc ? 'tracking — ' + acc.all.n + ' closed so far' : 'see 📊 Model Accuracy')]
  ];
  sh.getRange(statStart, 1, rows.length, 4).setValues(rows);
  sh.getRange(statStart, 1, 1, 4).setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold');
  for (let i = 1; i < rows.length; i++) {
    const r = statStart + i;
    if (i % 2 === 0) sh.getRange(r, 1, 1, 4).setBackground(b.cream);
    const a = String(rows[i][2]);
    if (a.startsWith('▲')) sh.getRange(r, 3).setFontColor(b.olive).setFontWeight('bold');
    if (a.startsWith('▼')) sh.getRange(r, 3).setFontColor(b.terracotta).setFontWeight('bold');
    sh.setRowHeight(r, 30);
  }
  let next = statStart + rows.length + 1;
  if (s.mixShift) {
    sh.getRange(next, 1, 1, 4).merge().setValue('⚖️ MIX SHIFT: ' + s.mixShift.text)
      .setWrap(true).setBackground('#f3dccb').setFontColor(b.navy).setFontSize(10);
    sh.setRowHeight(next, 48);
    next += 2;
  }
  sh.getRange(next, 1, 1, 4).merge()
    .setValue('Utah is a non-disclosure state — this MLS sold data is not publicly available. · Equal Housing Opportunity')
    .setFontStyle('italic').setFontColor(b.olive).setFontSize(9);
  sh.setColumnWidth(1, 240).setColumnWidth(2, 200).setColumnWidth(3, 120).setColumnWidth(4, 260);
  sh.setFrozenRows(4);
}

// ---------- monthly video script (7-block, v45.0) ----------
function newConDeltaInsight_(s) {
  if (s.newConShare30 == null || !s.newConShare) return null;
  const delta = s.newConShare30 - s.newConShare;
  if (Math.abs(delta) < 15) return null;
  const paused = delta < 0;
  return {
    delta, paused,
    text: `${CONFIG.farmName} normally runs about ${s.newConShare}% new construction, ` +
      `${100 - s.newConShare}% resale. This month that came in at roughly ${s.newConShare30}% new construction — ` +
      `${Math.abs(delta)} points ${paused ? 'below' : 'above'} the norm, as builder closings ` +
      `${paused ? 'paused between phases rather than demand dropping' : 'ran ahead of the usual pace'}.`
  };
}
function nextMonthWatchItems_(s) {
  const items = [];
  const nc = newConDeltaInsight_(s);
  if (nc) items.push('New construction share — does it snap back toward the normal ' + (100 - s.newConShare) + '/' + s.newConShare +
    ' resale/new-con split, or stay ' + (nc.paused ? 'depressed' : 'elevated') + '?');
  if (s.moi != null) {
    if (s.moi < 4) items.push('Months of Supply — currently ' + s.moi.toFixed(1) + '. If it climbs past 4, the market crosses into balanced territory.');
    else if (s.moi <= 6) items.push('Months of Supply — currently ' + s.moi.toFixed(1) + ' (balanced). Watch which direction it moves next.');
    else items.push('Months of Supply — currently ' + s.moi.toFixed(1) + '. A drop back under 6 would signal sellers regaining ground.');
  }
  if (s.stl3 != null) items.push('Sale-to-list ratio — ' + s.stl3.toFixed(1) + '% today. Any slip below that means buyers are negotiating harder.');
  if (items.length < 4 && s.medDom3 != null) items.push('Days on market — ' + s.medDom3 + ' days. Rising confirms softening; steady says this month was noise.');
  return items.slice(0, 4);
}

function generateScript() {
  const s = computeStats_();
  const $ = n => n == null ? '—' : '$' + Math.round(n).toLocaleString();
  const month = s.reportMonth;
  const idxLabel = idxLabel_(s.index).toLowerCase();
  const nc = newConDeltaInsight_(s);
  const watch = nextMonthWatchItems_(s);
  const mix = s.mixShift ? 'Careful with the headline price: ' + s.mixShift.text + ' ' : '';
  const whatChangedText = mix + (nc ? nc.text
    : `[WRITE THIS MONTH'S STORY — one insight, 2-3 numbers max. Raw material: 12-mo sales ${s.sales12} ` +
      `(${s.newConShare}% new construction, ${s.resaleSales12} resale). Segments: ` +
      `${s.segments.map(t => `${t.label}: ${t.n} @ ${$(t.medPrice)} ($${Math.round(t.medPpsf || 0)}/sqft)`).join(' | ')}.]`);
  const stl = s.stl3 != null ? s.stl3.toFixed(1) : '—', moi = s.moi != null ? s.moi.toFixed(1) : '—';

  let short = null;
  try { short = shortScript_(s); } catch (e) { Logger.log('Short script: ' + e.message); }
  const blocks = (short ? [
    ['SHORT — MARKET DIRECTION (30–45 sec · Instagram / TikTok)', short.script],
    ['SHORT — ON-SCREEN TEXT', short.onScreen],
    ['SHORT — CAPTION + HASHTAGS', short.caption],
    ['', '']
  ] : []).concat([
    ['BLOCK', 'SCRIPT — ' + CONFIG.farmShort + ' Market Update ' + month],
    ['1. HOOK — WHAT\'S HAPPENING NOW (0:00-0:20)',
      `If you're selling in ${CONFIG.farmName} right now, this month's headline number might mislead you. ` +
      `${nc ? (nc.paused ? 'Builders paused between phases. ' : 'New construction ran ahead of pace. ') : ''}` +
      `Here's what it actually means for your listing. I'm ${CONFIG.agentName.split(' ')[0]}, I live in the data, ` +
      `and this is your ${month} ${CONFIG.farmName} Market Update.`],
    ['2. WHAT\'S HAPPENING NOW (0:20-1:30)',
      `${CONFIG.numbersLine} In ${month}, ${s.sales30} homes sold. Over the trailing 3 months, ${s.sales3}. ` +
      `Median price per square foot: $${Math.round(s.medPpsf3 || 0)}. Median days on market: ${s.medDom3}. ` +
      `Sale-to-list ratio: ${stl}%. ${s.activeCount} active listings at the last ${s.moiPace} months' sales pace = ${moi} months of supply — ` +
      `${s.moiRating.toLowerCase()}. My ${CONFIG.farmShort} Market Index sits at ${s.index}, ${idxLabel}. ${reconcile_(s)}`],
    ['3. WHAT CHANGED (1:30-2:30)', whatChangedText],
    ['4. WHY IT MATTERS (2:30-3:15)',
      `12-month segment breakdown, so you know where your home fits: ${s.segments.map(t => `${t.label} — ${t.n} sales, ${$(t.medPrice)} median, ` +
      `$${Math.round(t.medPpsf || 0)}/sqft`).join('. ')}. There isn't one ${CONFIG.farmName} market — know which segment you're competing in.`],
    ['5. WHAT SHOULD YOU DO — SELLERS (3:15-4:00)',
      `If you're selling: price at your segment's real rate, not the blended ${CONFIG.farmShort} average. At ${s.medDom3} days on market, ` +
      `buyers have time to spot an overpriced home. Correctly positioned homes are selling at ${stl}% of list. ` +
      `Know what incentives builders are running before you set your number.`],
    ['5b. WHAT SHOULD YOU DO — BUYERS (4:00-4:20)',
      `If you're buying: at ${moi} months of supply and ${stl}% sale-to-list, well-priced homes still move. ` +
      `The opportunity is in homes that aren't positioned correctly, and in resale vs. new-construction value.`],
    ['5c. WHAT SHOULD YOU DO — AGENTS (4:20-4:35)',
      `Agents: separate resale from new construction and single-family from townhome before using headline ` +
      `${CONFIG.farmShort} numbers in a CMA. The full adjustment table is linked below.`],
    ['6. WATCHING NEXT MONTH (4:35-5:00)',
      (watch.length ? watch.length + ' things to watch:\n' + watch.map((w, i) => (i + 1) + '. ' + w).join('\n') : '[no strong watch-list signals this month]')],
    ['7. CTA (5:00-5:30)',
      `I publish the live ${CONFIG.farmName} data — the numbers Zillow legally can't show you — at the link below, updated every month. ` +
      `Want to know exactly where your home lands? Comment "DATA" or hit the link. No pressure, just data. ` +
      `I'm ${CONFIG.agentName}. ${CONFIG.signOff}. See you next month.`],
    ['TITLE', `${CONFIG.farmName} Sellers: ${month.split(' ')[0]}'s Numbers — What They Actually Mean For You`],
    ['STAT CARDS', `${s.sales3} sold (3-mo) · $${Math.round(s.medPpsf3 || 0)}/sqft · ${s.medDom3} DOM · ${stl}% sale-to-list · ${moi} mo inventory · Index ${s.index}`]
  ]);
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Script') || ss.insertSheet('Script');
  sh.clear();
  sh.getRange(1, 1, blocks.length, 2).setValues(blocks);
  sh.setColumnWidth(2, 700);
  sh.getRange(1, 2, blocks.length, 1).setWrap(true);
  sh.getRange(1, 1, blocks.length, 2).setVerticalAlignment('top').setFontWeight('normal').setBackground(null);
  sh.getRange(1, 1, blocks.length, 1).setFontWeight('bold').setWrap(true);
  sh.setColumnWidth(1, 220);
  if (short) sh.getRange(1, 1, 3, 2).setBackground('#fff8e1');
  return 'Script drafted for ' + s.reportMonth + ' (short Market-direction script at the top + 7-block template)' + (s.mixShift ? ' · mix-shift note included' : '');
}

// ---------- public branded page ----------
function doGet() {
  const cached = cache_().get('stats');
  const s = cached ? JSON.parse(cached) : computeStats_();
  return HtmlService.createHtmlOutput(buildHtml_(s, false)).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getLogoDataUri_() {
  const cache = cache_();
  const hit = cache.get('logoUri');
  if (hit) return hit;
  try {
    const blob = DriveApp.getFileById(CONFIG.logoFileId).getBlob();
    const uri = 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes());
    if (uri.length < 90000) cache.put('logoUri', uri, 21600);
    return uri;
  } catch (e) { Logger.log('Logo fetch failed — using public Drive URL: ' + e); return LOGO_PUBLIC_URL_; }   // v48.0 fallback
}

const OG_IMAGE = 'https://lancea141-source.github.io/tm-market-update/assets/logo.svg';

function buildStamp_() {
  return VERSION + ' · Generated ' + Utilities.formatDate(new Date(), tz_(), "MMMM d, yyyy 'at' h:mm a");
}

function buildHtml_(s, isSnapshot) {
  const b = CONFIG.brand;
  const logo = getLogoDataUri_() || LOGO_PUBLIC_URL_;
  const leadUrl = leadFormUrl_() || `mailto:${CONFIG.agentEmail}?subject=What is my ${CONFIG.farmName} home worth?`;
  const videoUrl = videoUrlFor_(s.reportMonthKey) || CONFIG.youtubeUrl;   // v48.1: one link per report month
  const historyLink = isSnapshot ? '../' : 'history/';
  const $ = n => n == null ? '—' : '$' + Math.round(n).toLocaleString();

  const segRows = s.segments.map(t => `
    <tr><td>${t.label}${t.sample === 'small' ? ' <span class="ss">small sample</span>' : ''}</td><td>${t.n}</td><td>${$(t.medPrice)}</td>
    <td>${t.medPpsf ? '$' + Math.round(t.medPpsf) : '—'}</td><td>${t.medDom || '—'}</td></tr>`).join('');
  // v48.0 — small-sample guard on the 3-month headline stats
  const hide3 = s.sample3 === 'hidden';
  const ss3 = s.sample3 === 'small' ? '<span class="ss">small sample</span>' : hide3 ? '<span class="ss">too few sales</span>' : '';
  const cityRows = s.cities && s.cities.on ? s.cities.rows.map(c => `
    <tr><td>${c.city}</td><td>${c.n}</td><td>${$(c.medPrice)}</td><td>${c.medPpsf ? '$' + Math.round(c.medPpsf) : '—'}</td><td>${c.medDom || '—'}</td></tr>`).join('') : '';
  const maxN = Math.max(...s.trend.map(t => t.n), 1);
  const mNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const bars = s.trend.map((t, i) => {
    const mo = mNames[Number(t.month.slice(5)) - 1];
    const yr = (i === 0 || t.month.slice(5) === '01') ? `<b>'${t.month.slice(2, 4)}</b> ` : '';
    return `
    <div class="bar-wrap" title="${mo} ${t.month.slice(0, 4)}: ${t.n} homes sold">
      <span class="bar-val">${t.n}</span>
      <div class="bar" style="height:${Math.max(Math.round(t.n / maxN * 100), 3)}%"></div>
      <span class="bar-mo">${yr}${mo}</span>
    </div>`;
  }).join('');
  const yAxis = `<div class="y-axis"><span>${maxN}</span><span>${Math.round(maxN / 2)}</span><span>0</span></div>`;
  const moiTxt = s.moi ? s.moi.toFixed(1) : '—';

  return `<!DOCTYPE html><html><head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${CONFIG.farmName} Market Update | ${CONFIG.agentName}</title>
  <meta name="description" content="${CONFIG.farmName} real estate market update — live MLS data, updated ${s.updated}.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${CONFIG.farmName} Market Update">
  <meta property="og:description" content="Live MLS data · Updated ${s.updated} · ${CONFIG.agentBrand}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <style>
    :root{--terra:${b.terracotta};--olive:${b.olive};--navy:${b.navy};--camel:${b.camel};--cream:${b.cream}}${contactCss_()}
    *{box-sizing:border-box;margin:0}
    body{font-family:Georgia,serif;background:var(--cream);color:var(--navy)}
    .wrap{max-width:640px;margin:0 auto;padding:20px}
    header{text-align:center;padding:24px 0;border-bottom:3px solid var(--terra)}
    header img{max-height:70px}
    h1{font-size:1.5em;margin-top:10px}
    h3{margin:18px 0 8px}
    .updated{color:var(--olive);font-size:.85em;font-style:italic}
    .index-card{background:var(--navy);color:var(--cream);border-radius:12px;padding:24px;text-align:center;margin:20px 0}
    .glance-grid{background:var(--cream);border-radius:10px;padding:12px 10px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:14px 0 16px}
    .glance-grid .stat{padding:9px 5px}
    .glance-grid .stat b{font-size:1em;color:var(--navy)}
    .glance-grid .stat span{font-size:.65em;line-height:1.3;color:var(--olive)}
    .glance-wide{grid-column:span 2}
    .index-num{font-size:3.2em;font-weight:bold;color:var(--camel)}
    .report-month{font-size:2.2em;font-weight:bold;color:var(--cream);letter-spacing:.03em;line-height:1.05;margin-bottom:2px}
    .idx-scale{position:relative;display:flex;margin:16px 0 14px;border-radius:6px}
    .idx-zone{padding:5px 2px;font-size:.6em;color:var(--cream);text-align:center;line-height:1.3}
    .idx-zone:first-child{border-radius:6px 0 0 6px}
    .idx-zone:last-child{border-radius:0 6px 6px 0}
    .idx-marker{position:absolute;top:100%;transform:translateX(-50%);color:var(--camel);font-size:.85em}
    .comp-wrap{margin-top:18px;text-align:left}
    .comp-key{font-size:.62em;letter-spacing:.08em;color:var(--camel);font-weight:bold;margin-bottom:6px}
    .comp{display:flex;align-items:center;gap:10px;margin-top:8px}
    .comp-name{flex:0 0 34%;font-size:.8em}
    .comp-track{flex:1;position:relative;height:10px;background:rgba(244,237,228,.18);border-radius:5px;overflow:visible}
    .comp-fill{position:absolute;left:0;top:0;bottom:0;background:var(--terra);border-radius:5px}
    .comp-mid{position:absolute;left:50%;top:-2px;bottom:-2px;width:2px;background:var(--camel);opacity:.8}
    .comp-score{flex:0 0 2.2em;font-weight:bold;color:var(--camel);font-size:.85em;text-align:right}
    .comp-raw{margin-left:calc(34% + 10px);font-size:.68em;color:var(--camel);font-style:italic}
    .index-note{margin-top:16px;font-size:.72em;font-style:italic;color:var(--cream);opacity:.85}
    .mix-note{margin-top:12px;font-size:.72em;text-align:left;background:rgba(244,237,228,.12);border-left:3px solid var(--camel);padding:8px 10px;border-radius:0 6px 6px 0}
    .mos-card{background:#fff;border-radius:12px;padding:20px;text-align:center;margin:20px 0;border-top:4px solid var(--olive)}
    .mos-kicker{font-size:.75em;letter-spacing:.15em;color:var(--olive);font-weight:bold}
    .mos-num{font-size:2.6em;font-weight:bold;color:var(--navy);margin-top:4px}
    .mos-unit{font-size:.4em;color:var(--olive)}
    .mos-rating{font-size:1.1em;font-weight:bold;color:var(--terra)}
    .mos-scale{position:relative;display:flex;margin:18px 0 4px;border-radius:6px;overflow:visible}
    .mos-zone{flex:1;padding:6px 2px;font-size:.65em;color:var(--cream);text-align:center;line-height:1.3}
    .mos-zone:first-child{border-radius:6px 0 0 6px;flex:0 0 40%}
    .mos-zone:nth-child(2){flex:0 0 20%}
    .mos-zone:last-child{border-radius:0 6px 6px 0;flex:0 0 40%}
    .mos-marker{position:absolute;top:100%;transform:translateX(-50%);color:var(--navy);font-size:.9em}
    .mos-axis{font-size:.62em;color:var(--olive);font-style:italic;margin-top:14px}
    .kv-block{margin-top:14px;text-align:left}
    .kv-head{font-size:.68em;font-weight:bold;letter-spacing:.12em;color:var(--olive);margin:10px 0 4px}
    .kv-row{display:flex;justify-content:space-between;gap:10px;font-size:.78em;padding:4px 0;border-bottom:1px solid rgba(107,122,58,.15)}
    .kv-row span:last-child,.kv-row b:last-child{text-align:right}
    .kv-foot{font-size:.68em;font-style:italic;color:var(--olive);margin-top:6px}
    .mos-reconcile{margin-top:14px;font-size:.78em;text-align:left;background:var(--cream);border-left:4px solid var(--terra);padding:10px;border-radius:0 6px 6px 0}
    .vt{width:100%;border-collapse:collapse;font-size:.95em;margin:4px 0;background:transparent}
    .vt th{background:transparent;color:var(--olive);font-size:.8em;text-align:left;padding:3px 6px 3px 0;border-bottom:1px solid var(--camel)}
    .vt td{padding:5px 6px 5px 0;border-bottom:1px solid rgba(194,161,120,.4);vertical-align:top}
    .vt-bottom{margin-top:8px;font-size:.95em}
    .pm-card{background:#fff;border-radius:12px;padding:18px;margin:14px 0;border-top:4px solid var(--navy)}
    .pm-sub{font-size:.72em;color:var(--olive);font-style:italic;margin:2px 0 8px}
    .model-caption{font-size:.65em;color:var(--olive);font-style:italic;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(107,122,58,.3)}
    .backfill-note{background:var(--terra);color:var(--cream);font-size:.72em;text-align:center;padding:8px;border-radius:8px;margin:10px 0;font-style:italic}
    .ignore-box{margin-top:12px;border:2px solid var(--terra);border-radius:8px;padding:10px;background:rgba(244,237,228,.5)}
    .ignore-title{font-size:.7em;font-weight:bold;letter-spacing:.12em;color:var(--terra);margin-bottom:4px}
    .ignore-why{font-size:.72em;margin-top:4px}
    .ppsf-close{margin-top:10px;font-size:.78em;text-align:center;font-weight:bold}
    .stat{background:#fff;border-radius:10px;padding:14px;text-align:center;border-top:4px solid var(--terra)}
    .stat b{display:block;font-size:1.3em}
    .stat span{font-size:.75em;color:var(--olive)}
    table{width:100%;background:#fff;border-radius:10px;border-collapse:collapse;overflow:hidden;font-size:.82em;margin:12px 0}
    th{background:var(--olive);color:var(--cream);padding:8px;text-align:left}
    td{padding:8px;border-bottom:1px solid var(--cream)}
    .chart-outer{display:flex;background:#fff;border-radius:10px;padding:14px 14px 8px 6px;gap:6px}
    .y-axis{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;font-size:.6em;color:var(--olive);padding-bottom:26px;padding-top:12px;min-width:20px}
    .chart{display:flex;align-items:flex-end;gap:4px;height:150px;flex:1;border-left:1px solid var(--camel);padding-left:6px}
    .bar-wrap{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%}
    .bar{width:100%;background:var(--terra);border-radius:3px 3px 0 0;min-height:4px}
    .bar-val{font-size:.6em;font-weight:bold;color:var(--navy);margin-bottom:2px}
    .bar-mo{font-size:.55em;margin-top:4px;color:var(--olive);white-space:nowrap}
    .insight{background:var(--camel);color:var(--navy);border-radius:10px;padding:16px;margin:14px 0;font-size:.92em}
    .insight-title{font-weight:bold}
    .insight-sub{font-size:.75em;font-style:italic;margin:4px 0 10px;opacity:.85}
    .ppsf-row{display:flex;align-items:center;gap:8px;margin-top:6px}
    .ppsf-name{flex:0 0 44%;font-size:.78em;line-height:1.2}
    .ppsf-track{flex:1;height:12px;background:rgba(47,62,70,.15);border-radius:6px;overflow:hidden}
    .ppsf-fill{display:block;height:100%;background:var(--navy);border-radius:6px}
    .ppsf-val{flex:0 0 3em;font-weight:bold;font-size:.9em;text-align:right}
    .cta{display:block;background:var(--terra);color:var(--cream);text-align:center;padding:16px;border-radius:10px;text-decoration:none;font-size:1.05em;margin:14px 0}
    footer{text-align:center;font-size:.75em;color:var(--olive);padding:20px 0}
    .stamp{font-size:.9em;opacity:.75;margin-top:8px;display:block}
    .ss{display:inline-block;font-size:.62em;font-style:italic;color:var(--terra);background:rgba(192,101,42,.1);border-radius:4px;padding:0 4px;margin-left:2px;vertical-align:middle}
    .stat .ss{display:block;margin:3px auto 0;width:max-content}
  </style></head><body><div class="wrap">
  <header>
    ${logo ? `<img src="${logo}" alt="${CONFIG.agentBrand}">` : ''}
    <h1>${CONFIG.farmName} Market Update</h1>
    <div class="updated">Live MLS data · Updated ${s.updated}</div>
  </header>
  ${contactTopHtml_()}
  ${s.isBackfill ? `<div class="backfill-note">📦 This is an archived snapshot for ${s.reportMonth}, generated ${s.updated}.</div>` : ''}
  <div class="index-card">
    <div class="report-month">${s.reportMonth.toUpperCase()}</div>
    <div class="glance-grid">
      <div class="stat"><b>${s.sales30}</b><span>Homes sold (${s.reportMonth.split(' — ')[0]})</span></div>
      <div class="stat"><b>${hide3 ? '—' : $(s.medPrice3)}</b><span>Median sold (3-mo)</span>${ss3}</div>
      <div class="stat"><b>${hide3 ? '—' : (s.medPpsf3 ? '$' + Math.round(s.medPpsf3) : '—')}</b><span>Median $/sqft (3-mo)</span>${ss3}</div>
      <div class="stat"><b>${hide3 ? '—' : (s.medDom3 ?? '—')}</b><span>Median DOM</span>${ss3}</div>
      <div class="stat glance-wide"><b>${s.moi ? moiTxt + ' mo' : '—'}</b><span>Inventory supply (${s.activeCount} active)</span></div>
    </div>
    <div>${CONFIG.farmShort} MARKET INDEX</div>
    <div class="index-num">${s.index}</div>
    <div>${idxLabel_(s.index)}</div>
    <div class="idx-scale">
      <div class="idx-zone" style="flex:0 0 35%;background:var(--olive)">Buyer's<br>&lt; 35</div>
      <div class="idx-zone" style="flex:0 0 10%;background:#8a9a55">Lean buy<br>35–44</div>
      <div class="idx-zone" style="flex:0 0 11%;background:var(--camel);color:var(--navy)">Balanced<br>45–55</div>
      <div class="idx-zone" style="flex:0 0 9%;background:#d08a52">Lean sell<br>56–64</div>
      <div class="idx-zone" style="flex:0 0 35%;background:var(--terra)">Seller's<br>65+</div>
      <div class="idx-marker" style="left:${Math.min(Math.max(s.index, 2), 98)}%">▲</div>
    </div>
    <div class="comp-wrap">
      <div class="comp-key">HOW TO READ: each signal scored 0–100 · 50 = neutral · higher favors sellers</div>
      ${s.components.map(c => `
      <div class="comp">
        <span class="comp-name">${c.name}</span>
        <span class="comp-track"><span class="comp-fill" style="width:${c.score}%"></span><span class="comp-mid"></span></span>
        <span class="comp-score">${c.score}</span>
      </div>
      <div class="comp-raw">${c.raw} · <i>${c.how}</i></div>`).join('')}
    </div>
    ${s.mixShift ? `<div class="mix-note">⚖️ <b>Reading the price numbers:</b> ${s.mixShift.text}</div>` : ''}
    <div class="index-note">The ${CONFIG.farmShort} Market Index is my proprietary composite: five components, equally weighted,
    from a rolling 3-month window ending ${s.reportMonth}. 50 = a perfectly balanced market — above 50 favors sellers, below favors buyers.</div>
  </div>

  ${marketDirPublic_() ? marketDirHtml_(s) : ''}
  ${contactMidHtml_()}
  <div class="mos-card">
    <div class="mos-kicker">MONTHS OF SUPPLY — the industry standard</div>
    <div class="mos-num">${moiTxt}<span class="mos-unit"> months</span></div>
    <div class="mos-rating">${s.moiRating}</div>
    <div class="mos-scale">
      <div class="mos-zone" style="background:var(--olive);flex:0 0 40%">Buyer's<br>&gt; 6 mo</div>
      <div class="mos-zone" style="background:var(--camel);color:var(--navy);flex:0 0 20%">Balanced<br>4–6 mo</div>
      <div class="mos-zone" style="background:var(--terra);flex:0 0 40%">Seller's<br>&lt; 4 mo</div>
      <div class="mos-marker" style="left:${s.moi ? Math.min(Math.max((10 - s.moi) / 10 * 100, 2), 98) : 50}%">▲</div>
    </div>
    <div class="mos-axis">← more supply&nbsp;&nbsp;·&nbsp;&nbsp;less supply →</div>
    <div class="kv-block">
      <div class="kv-head">THE MATH</div>
      <div class="kv-row"><span>${s.activeCount} active listings ÷ ${s.moiPace === 3 ? (s.sales3 / 3).toFixed(0) + ' sales/month (last 3 months)' : (s.sales12 / 12).toFixed(0) + ' sales/month (last 12 months)'}</span><b>= ${moiTxt} months</b></div>
      ${s.moiPace === 3 && s.moi12 != null ? `<div class="kv-foot">On the slower 12-month pace (${(s.sales12 / 12).toFixed(0)} sales/month, which averages in slower seasons): ${s.moi12.toFixed(1)} months. The 3-month pace shows today's market.</div>` : ''}
      <div class="kv-head">WHAT THE NUMBER MEANS</div>
      <div class="kv-row"><span><b>Under 4 mo</b> · Seller's market</span><span>Sellers hold leverage, prices trend up</span></div>
      <div class="kv-row"><span><b>4–6 mo</b> · Balanced</span><span>Supply matches demand, prices stabilize</span></div>
      <div class="kv-row"><span><b>Over 6 mo</b> · Buyer's market</span><span>Homes sit, buyers negotiate harder</span></div>
      <div class="kv-foot">The industry-standard rating used by appraisers and agents.${s.isBackfill && s.activesSource !== 'history' ? ' Active-listing count reflects today\'s inventory, not ' + s.reportMonth + '\'s.' : ''}</div>
    </div>
    <div class="mos-reconcile">
      <div class="kv-head">🔍 READING THE TWO NUMBERS TOGETHER</div>
      <table class="vt">
        <tr><th></th><th>Verdict</th><th>Why</th></tr>
        <tr><td>Months of Supply</td><td><b>${s.moiRating}</b></td><td>Counts only inventory — ${moiTxt} months is ${s.moi < 4 ? 'scarce' : s.moi <= 6 ? 'balanced' : 'plentiful'}</td></tr>
        <tr><td>${CONFIG.farmShort} Index (${s.index})</td><td><b>${idxLabel_(s.index)}</b></td><td>Adds sales pace, price momentum &amp; negotiation signals</td></tr>
      </table>
      <div class="vt-bottom"><b>BOTTOM LINE:</b> ${bottomLine_(s)}</div>
    </div>
  </div>
  ${(s.concessions && s.concessions.on) || (s.timeline && s.timeline.on) ? `<div class="mos-card" style="border-top-color:var(--terra)">
    <div class="mos-kicker">THE DEAL — last 3 months</div>
    <div class="kv-block">
      ${s.timeline && s.timeline.toContract != null ? `<div class="kv-row"><span>Listed → under contract</span><b>${s.timeline.toContract} days (median)</b></div>` : ''}
      ${s.timeline && s.timeline.toClose != null ? `<div class="kv-row"><span>Under contract → closed</span><b>${s.timeline.toClose} days (median)</b></div>` : ''}
      ${s.concessions && s.concessions.on ? `<div class="kv-row"><span>Sales with seller concessions</span><b>${s.concessions.pctWith}%</b></div>` +
        (s.concessions.medAmt ? `<div class="kv-row"><span>Typical concession when given</span><b>${$(s.concessions.medAmt)} (${s.concessions.medPct.toFixed(1)}% of price)</b></div>` : '') : ''}
      ${s.concessions && s.concessions.on ? '<div class="kv-foot">Concessions = seller-paid closing costs or rate buydowns. The sold price you see online doesn\'t show them.</div>' : ''}
    </div>
  </div>` : ''}
  <div class="insight">
    <div class="insight-title">💡 Price per square foot is not one number here</div>
    <div class="insight-sub">Each segment trades at its own rate:</div>
    ${(() => {
      const blend = Math.round(s.medPpsf12 || 0);
      const maxV = Math.max(...s.segments.map(t => t.medPpsf || 0), blend, 1);
      return s.segments.map(t => {
        const val = Math.round(t.medPpsf || 0);
        return `
        <div class="ppsf-row">
          <span class="ppsf-name">${t.label}</span>
          <span class="ppsf-track"><span class="ppsf-fill" style="width:${Math.round(val / maxV * 100)}%"></span></span>
          <span class="ppsf-val">$${val}</span>
        </div>`;
      }).join('') + `
        <div class="ignore-box">
          <div class="ignore-title">🚫 THE NUMBER TO IGNORE</div>
          <div class="kv-row"><span>The online "${CONFIG.farmShort} average"</span><b><s>$${blend}/sqft</s></b></div>
          <div class="ignore-why">Blends townhomes with luxury, new with resale — nothing actually sells at it.</div>
        </div>
        <div class="ppsf-close">Your segment's rate = the starting point&nbsp;&nbsp;·&nbsp;&nbsp;a CMA = the answer</div>`;
    })()}
  </div>
  ${dealsPublic_() && s.deals && s.deals.n ? `
  <div class="pm-card">
    <div class="mos-kicker">PRICED BELOW THE MODEL</div>
    <div class="kv-row"><span>Active listings priced well below our model's value</span><span><b>${s.deals.n} of ${s.deals.pool}</b></span></div>
    <div class="model-caption">"Well below" = more than the model's normal margin of error under its estimate. A model estimate is not an appraisal and cannot see condition — it is a reason to look closer, not a verdict. Ask for the list.</div>
  </div>` : ''}
  ${s.pm && s.pm.ok ? `
  <div class="pm-card">
    ${s.modelFallback && (s.modelFallback.pm || s.modelFallback.cm) ? `<div class="backfill-note">⚠️ Not enough ${CONFIG.farmName}-only sales yet for a reliable model — these rates are fit on the full combined data pool instead.</div>` : ''}
    <div class="mos-kicker">WHAT A SQUARE FOOT IS ACTUALLY WORTH IN ${CONFIG.farmShort.toUpperCase()}</div>
    <div class="pm-sub">(resale single-family)</div>
    <div class="kv-row"><span>Main-floor living space</span><span><b>$${Math.round(s.pm.l1)}/sqft</b> · 100%</span></div>
    <div class="kv-row"><span>Upper floors</span><span><b>$${Math.round(s.pm.up)}/sqft</b> · ${Math.round(s.pm.up / s.pm.l1 * 100)}%</span></div>
    <div class="kv-row"><span>Finished basement</span><span><b>$${Math.round(s.pm.fin)}/sqft</b> · ${Math.round(s.pm.fin / s.pm.l1 * 100)}%</span></div>
    ${s.pm.finCapFired ? `<div class="kv-foot" style="color:var(--terra)">Held at the upper-floor rate — a basement never prices above above-grade space.</div>` : ''}
    <div class="kv-row"><span>Unfinished basement</span><span><b>$${Math.round(s.pm.unf)}/sqft</b> · ${Math.round(s.pm.unf / s.pm.l1 * 100)}%</span></div>
    <div class="kv-row"><span>Walkout/daylight basement</span><span>${s.pm.walk > 0 ? `<b>+$${Math.round(s.pm.walk / 1000)}K</b> · flat premium` : 'no reliable premium in the sales here'}</span></div>
    <div class="kv-head" style="margin-top:12px">📐 ${CONFIG.farmShort.toUpperCase()} PRICING MODEL</div>
    <div class="kv-row"><span>Built from</span><span>${s.pm.n} resale sales</span></div>
    <div class="kv-row"><span>Accuracy</span><span>${(s.pm.cvErr != null ? s.pm.cvErr : s.pm.medErr) < 6 ? '🟢' : '🟡 beta'} · typical error ±${(s.pm.cvErr != null ? s.pm.cvErr : s.pm.medErr).toFixed(1)}% on sales the model never saw</span></div>
    <div class="kv-row"><span>Key finding</span><span>A finished basement is worth ${Math.round(s.pm.fin / s.pm.l1 * 100)}% of main-floor space here${s.pm.unf > 0 ? `; unfinished, ${Math.round(s.pm.unf / s.pm.l1 * 100)}%` : ''}</span></div>
    ${s.pm.timeTrendPctPerYear != null ? `<div class="kv-row"><span>Market trend</span><span>${s.pm.timeTrendPctPerYear >= 0 ? '📈 +' : '📉 '}${s.pm.timeTrendPctPerYear.toFixed(1)}%/yr — already priced into every rate here</span></div>` : ''}
    <div class="kv-row"><span>Your exact number</span><span><b>↓ get the real number below</b></span></div>
    ${s.cm && s.cm.ok ? `<div class="kv-row"><span>For agents</span><span><a href="cma-rates/" style="color:var(--terra);font-weight:bold">the full ${CONFIG.farmShort} adjustment table →</a></span></div>` : ''}
    <div class="model-caption">Pricing/CMA rates reflect all sales through ${s.reportMonth} — refit fresh each month and preserved in every archived month.</div>
  </div>` : ''}
  <h3>Homes sold by month — ${CONFIG.areaLine} (12 months ending ${s.reportMonth.split(' — ')[0]})</h3>
  <div class="chart-outer">${yAxis}<div class="chart">${bars}</div></div>
  <h3>Market segments — 12 months ending ${s.reportMonth.split(' — ')[0]}</h3>
  <table><tr><th>Segment</th><th>Sold</th><th>Med. Price</th><th>$/sqft</th><th>DOM</th></tr>${segRows}</table>
  ${s.segments.some(t => t.sample === 'small') ? `<div class="model-caption">"small sample" = under ${GATES_.sampleSmallN} sales — read as a rough guide. Groups under ${GATES_.sampleHideN} sales aren't shown.</div>` : ''}
  ${cityRows ? `<h3>By town — 12 months ending ${s.reportMonth.split(' — ')[0]}</h3>
  <table><tr><th>Town</th><th>Sold</th><th>Med. Price</th><th>$/sqft</th><th>DOM</th></tr>${cityRows}</table>
  <div class="model-caption">Towns with ${GATES_.cityMinN}+ sales in 12 months${s.cities.others ? ' · ' + s.cities.others + ' sale(s) in smaller towns are in every other number on this page' : ''}.</div>` : ''}
  ${s.builders && s.builders.on ? (() => {
    const hasConc = s.builders.rows.some(b => b.concPct != null);
    return `<h3>New construction by builder — 12 months ending ${s.reportMonth.split(' — ')[0]}</h3>
    <table><tr><th>Builder</th><th>Sold</th><th>Med. Price</th><th>$/sqft</th>${hasConc ? '<th>w/ concessions</th>' : ''}</tr>` +
      s.builders.rows.slice(0, 8).map(b => `<tr><td>${b.name}</td><td>${b.n}</td><td>${$(b.medPrice)}</td><td>${b.medPpsf ? '$' + Math.round(b.medPpsf) : '—'}</td>${hasConc ? '<td>' + (b.concPct != null ? b.concPct + '%' : '—') + '</td>' : ''}</tr>`).join('') +
      `</table><div class="model-caption">Builder identified from the MLS listing office/owner${s.builders.unknown ? ' · ' + s.builders.unknown + ' new-construction sale(s) not yet identified' : ''}.</div>`;
  })() : ''}
  <a class="cta" href="${leadUrl}">What's YOUR home worth? Get the real number →</a>
  <a class="cta" style="background:var(--olive)" href="${videoUrl}">▶ Watch the ${s.reportMonth.split(' — ')[0]} video update</a>
  <a class="cta" style="background:var(--navy)" href="${historyLink}">📅 Past Reports</a>
  ${contactCardHtml_(leadUrl)}
  <footer>Utah is a non-disclosure state — sold prices are not public record. This data comes directly from MLS records available only to licensed agents.<br><br>
  ${CONFIG.agentTagline} · Equal Housing Opportunity
  <span class="stamp">${buildStamp_()}</span></footer>
  </div>${contactStickyHtml_()}</body></html>`;
}

// ============================================================
// GITHUB PAGES PUBLISHING
// ============================================================
// v48.0 — SHARED TOKEN. Library mode: the token lives once in the LIBRARY's
// Script Properties (Google shares a library's script properties with every
// sheet that uses it), so one update fixes every market. A token saved on an
// individual sheet is the fallback (bound mode, or before the shared one is set).
function sharedProps_() { return isLibraryMode_() ? PropertiesService.getScriptProperties() : null; }
function tokenInfo_() {
  const sp = sharedProps_();
  const shared = sp ? String(sp.getProperty('GITHUB_TOKEN') || '').trim() : '';
  const own = String(props_().getProperty('GITHUB_TOKEN') || '').trim();
  const token = shared || own;
  const store = shared ? sp : props_();
  const exp = store.getProperty('GITHUB_TOKEN_EXPIRES') || '';
  const expDate = exp ? new Date(exp) : null;
  const daysLeft = expDate && !isNaN(expDate.getTime()) ? Math.floor((expDate - new Date()) / 864e5) : null;
  return { token, source: shared ? 'shared library token' : (own ? 'this sheet\'s token' : 'none'), store,
    last4: token ? token.slice(-4) : '', expires: expDate && !isNaN(expDate.getTime()) ? expDate : null, daysLeft,
    lastResult: store.getProperty('GITHUB_TOKEN_LAST') || '' };
}
function ghToken_() {
  const t = tokenInfo_();
  if (!t.token) throw new Error('No GitHub token — on a computer: menu 📊 Market Report → 🔑 Set GitHub Token.');
  return t.token;
}
function requireLocation_() {
  if (!hasLocation_() || !CONFIG.github.path) throw new Error('No market set for this sheet — on a computer run 🆕 New Market (copied sheet) or 📍 Set Location first.');
}
// GitHub sends the token's expiry in a response header on every authenticated call.
function headerCI_(headers, name) {
  const want = name.toLowerCase();
  for (const k in headers) if (String(k).toLowerCase() === want) return headers[k];
  return '';
}
function parseGhDate_(s) {
  const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}
// 🔑 phone-safe: live check, stores expiry, logs ✓/✗ to the Project Registry (never the key)
function testGithubToken() {
  const t = tokenInfo_();
  if (!t.token) { recordTokenStatus_(t, '✗ missing'); return '✗ No GitHub token — on a computer run 🔑 Set GitHub Token.'; }
  const g = CONFIG.github;
  const res = UrlFetchApp.fetch('https://api.github.com/repos/' + g.owner + '/' + g.repo,
    { headers: { Authorization: 'Bearer ' + t.token, Accept: 'application/vnd.github+json' }, muteHttpExceptions: true });
  const code = res.getResponseCode();
  const expRaw = headerCI_(res.getAllHeaders(), 'github-authentication-token-expiration');
  const exp = parseGhDate_(expRaw);
  if (exp) t.store.setProperty('GITHUB_TOKEN_EXPIRES', exp.toISOString());
  const t2 = tokenInfo_();
  let result;
  if (code === 200) result = '✓ valid';
  else if (code === 401) result = '✗ 401 rejected — expired or mistyped';
  else if (code === 404 || code === 403) result = '✗ ' + code + ' token can\'t see ' + g.repo + ' — give it Repository access (All or ' + g.repo + ') + Contents: Read and write';
  else result = '✗ ' + code;
  t.store.setProperty('GITHUB_TOKEN_LAST', result + ' · ' + Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy'));
  recordTokenStatus_(t2, result);
  const expTxt = t2.expires ? ' · expires ' + Utilities.formatDate(t2.expires, tz_(), 'MMM d, yyyy') + ' (' + t2.daysLeft + ' days)' +
    (t2.daysLeft <= GATES_.tokenWarnDays ? ' ⚠️ make a new token soon' : '') : (code === 200 ? ' · no expiry date reported' : '');
  return result + ' (…' + t2.last4 + ', ' + t2.source + ')' + expTxt;
}
function recordTokenStatus_(t, result) {
  try {
    const ss = SpreadsheetApp.openById(TRACKER_SHEET_ID);
    const name = '🔑 Token Status';
    const head = ['Area', 'Sheet', 'Token', 'Source', 'Last Check', 'Result', 'Expires', 'Days Left', 'Version'];
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() < 1) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    const sheetName = SpreadsheetApp.getActive().getName();
    const row = [CONFIG.farmName, sheetName, t.last4 ? '…' + t.last4 : '—', t.source, new Date(), result,
      t.expires || '', t.daysLeft != null ? t.daysLeft : '', VERSION];
    const v = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues() : [];
    const i = v.findIndex(r => String(r[1]) === sheetName);
    if (i > -1) sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
  } catch (e) { Logger.log('Token status → registry failed: ' + e.message); }
}
// 🧪 desktop — route every publish into a test folder (blank = live)
function setTestPublishFolder() {
  const ui = ui_();
  if (!ui) throw new Error('Set the test folder from a computer.');
  const r = ui.prompt('🧪 Test Publish Folder', 'Type a folder (e.g. test-v48) to send EVERY publish from this sheet there instead of the live page.\n' +
    'Leave blank to publish live again.\n\nCurrently: ' + (pathPrefix_() || 'LIVE'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  // v48.1 — auto-clean: spaces → dashes, only URL-safe characters
  const v = r.getResponseText().trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9._\/-]/g, '').replace(/^\/+|\/+$/g, '');
  if (v) props_().setProperty('PATH_PREFIX', v); else props_().deleteProperty('PATH_PREFIX');
  applyLocation_();
  buildRunTab_();
  ui.alert(v ? '🧪 TEST MODE: publishes go to ' + pathPrefix_() + '\nLive pages are untouched.' : '✅ Back to LIVE publishing.');
  return v ? 'test folder ' + pathPrefix_() : 'live';
}

// Legacy one-shot publish of the current finalized month (kept for menus/old habits).
function publishToGitHub() {   // v49.0 — legacy button now runs the same guarded publish as 🗓 for the live month
  return publishMonthReport_(detectFinalizedMonthKey_(), 'manual');
}

function registerPublish_(s, publishedUrl, notes, pipeline) {
  const g = CONFIG.github;
  try {
    registerToTracker_({
      project: 'Lance the Realtor', type: 'Apps Script Pipeline', pipeline: pipeline || 'Market Update',
      area: CONFIG.farmName + (pathPrefix_() ? ' [TEST]' : ''), version: VERSION,
      sourceUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      publishedUrl,
      pastReportsUrl: `https://${g.owner}.github.io/${g.repo}/${g.path.replace(/index\.html$/, '')}history/`,
      recordCount: s.sales12, status: 'Live', lastError: '', dataSource: 'WFRMLS/URE',
      scriptLink: 'https://script.google.com/home/projects/' + scriptId_() + '/edit',
      changeNotes: notes, environment: pathPrefix_() ? 'Test' : 'Production'
    });
  } catch (e) { Logger.log('Tracker registration failed (publish succeeded): ' + e.message); }
  // v48.0 — a successful publish proves the token works; log ✓ (no key) to 🔑 Token Status
  try { const t = tokenInfo_(); t.store.setProperty('GITHUB_TOKEN_LAST', '✓ publish · ' + Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy')); recordTokenStatus_(t, '✓ published'); } catch (e) {}
}

function buildCompareData_(s) {
  return {
    farmName: CONFIG.farmName, farmShort: CONFIG.farmShort, version: VERSION, updated: s.updated,
    reportMonth: s.reportMonth, reportMonthKey: s.reportMonthKey,
    index: s.index, moi: s.moi, moiRating: s.moiRating,
    medPrice3: s.medPrice3, medPpsf3: s.medPpsf3, medDom3: s.medDom3, stl3: s.stl3,
    sales3: s.sales3, sales12: s.sales12, trend: s.trend, segments: s.segments,
    moi12: s.moi12, moiPace: s.moiPace, cities: s.cities && s.cities.on ? s.cities.rows : null,
    cm: (s.cm && s.cm.ok) ? {
      n: s.cm.n, r2: s.cm.r2, medErr: s.cm.medErr, l1: s.cm.l1, up: s.cm.up,
      fin: s.cm.fin, unf: s.cm.unf,
      walk: s.cm.walk, gar: s.cm.gar, acre: s.cm.acre, age: s.cm.age,
      fb: s.cm.fb, tq: s.cm.tq, hb: s.cm.hb, bathSizeCorr: s.cm.bathSizeCorr, bathGarCorr: s.cm.bathGarCorr
    } : null,
    pm: (s.pm && s.pm.ok) ? { ag: s.pm.ag, up: s.pm.up, fin: s.pm.fin, unf: s.pm.unf, intercept: s.pm.intercept, r2: s.pm.r2, medErr: s.pm.medErr, cvErr: s.pm.cvErr } : null,
    ...data49_(s)   // v49.0 — schemaVersion 2 blocks (added after the v48 keys, which stay as they were)
  };
}

function publishCompareTool() {
  const g = CONFIG.github;
  const token = ghToken_();
  ghPut_(g, token, pathPrefix_() + 'compare/index.html', buildCompareHtml_(), 'Cross-market compare tool (' + VERSION + ')');
  try { updateAreas_(g, token, [{ slug: 'compare', name: 'Market Comparison', path: 'compare/', status: 'tool' }]); } catch (e) { Logger.log('areas.json: ' + e.message); }
  const live = `https://${g.owner}.github.io/${g.repo}/${pathPrefix_()}compare/`;
  Logger.log('✅ Compare tool published: ' + live);
  return live;
}
function publishCompareToolWithAlert() {
  const url = runLogged_('publishCompareTool');
  alertIfDesktop_('Compare tool published!\n' + url);
}

const COMPARE_LOCATIONS = [
  { path: '', label: 'Traverse Mountain' },
  { path: 'lehi/', label: 'Lehi' },
  { path: 'eagle-mountain/', label: 'Eagle Mountain' },
  { path: 'west-jordan/', label: 'West Jordan' },
  { path: 'tooele/', label: 'Tooele' }
];

function fetchCompareData_() {
  const base = `https://${CONFIG.github.owner}.github.io/${CONFIG.github.repo}/`;
  const found = [];
  compareLocations_().forEach(loc => {   // v49.0 — every live market in areas.json
    try {
      const res = UrlFetchApp.fetch(base + loc.path + 'data.json', { muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) return;
      found.push(Object.assign({ label: loc.label }, JSON.parse(res.getContentText())));
    } catch (e) {}
  });
  return found;
}
function impliedSize_(d) { return (d.medPrice3 && d.medPpsf3) ? d.medPrice3 / d.medPpsf3 : null; }

function generateCompareScript() {
  const markets = fetchCompareData_();
  if (markets.length < 2) throw new Error('Need at least 2 published markets with data.json to compare.');
  const rows = [['INSIGHT', 'FINDING', 'SUGGESTED LINE']];
  const byPpsf = markets.filter(m => m.medPpsf3).sort((a, b) => b.medPpsf3 - a.medPpsf3);
  if (byPpsf.length) {
    rows.push(['Highest $/sqft', byPpsf[0].label + ' at $' + Math.round(byPpsf[0].medPpsf3) + '/sqft',
      byPpsf[0].label + ' commands the highest price per square foot in the area right now.']);
    if (byPpsf.length > 1) rows.push(['Lowest $/sqft', byPpsf[byPpsf.length - 1].label + ' at $' + Math.round(byPpsf[byPpsf.length - 1].medPpsf3) + '/sqft', '']);
  }
  const byPrice = markets.filter(m => m.medPrice3).sort((a, b) => b.medPrice3 - a.medPrice3);
  if (byPrice.length) {
    rows.push(['Highest median price', byPrice[0].label + ' at $' + Math.round(byPrice[0].medPrice3).toLocaleString(), '']);
    if (byPrice.length > 1) rows.push(['Lowest median price', byPrice[byPrice.length - 1].label + ' at $' + Math.round(byPrice[byPrice.length - 1].medPrice3).toLocaleString(), '']);
  }
  rows.push(['', '', ''], ['PRICE vs $/SQFT MISMATCHES', 'Where the $/sqft leader isn\'t the price leader', '']);
  let paradoxFound = false;
  markets.forEach(a => markets.forEach(c => {
    if (a === c || !a.medPpsf3 || !c.medPpsf3 || !a.medPrice3 || !c.medPrice3) return;
    if (a.medPpsf3 > c.medPpsf3 && a.medPrice3 < c.medPrice3) {
      paradoxFound = true;
      rows.push([a.label + ' vs ' + c.label,
        a.label + ' is $' + Math.round(a.medPpsf3 - c.medPpsf3) + '/sqft pricier but $' + Math.round(c.medPrice3 - a.medPrice3).toLocaleString() +
          ' lower in median price — implied size ' + Math.round(impliedSize_(a)).toLocaleString() + ' vs ' + Math.round(impliedSize_(c)).toLocaleString() + ' sqft',
        a.label + ' costs more per square foot than ' + c.label + ', but ' + c.label + '\'s homes run bigger.']);
    }
  }));
  if (!paradoxFound) rows.push(['(none found)', 'Price and $/sqft rankings agree across all markets this month', '']);
  rows.push(['', '', '']);
  const byDom = markets.filter(m => m.medDom3 != null).sort((a, b) => a.medDom3 - b.medDom3);
  if (byDom.length) {
    rows.push(['Fastest-moving market', byDom[0].label + ' at ' + byDom[0].medDom3 + ' days on market',
      byDom[0].label + ' is moving fastest right now — ' + byDom[0].medDom3 + ' days on market.']);
    if (byDom.length > 1) rows.push(['Slowest-moving market', byDom[byDom.length - 1].label + ' at ' + byDom[byDom.length - 1].medDom3 + ' days', '']);
  }
  const byIndex = markets.filter(m => m.index != null).sort((a, b) => b.index - a.index);
  if (byIndex.length) rows.push(['Hottest market (Index)', byIndex[0].label + ' at ' + byIndex[0].index + ' (' + (byIndex[0].moiRating || '') + ')', '']);
  rows.push(['', '', ''], ['CMA RATE COMPARISON', 'What buyers actually pay for each feature, by market', '']);
  const withCm = markets.filter(m => m.cm);
  if (withCm.length) {
    rows.push(['Full bath value', withCm.slice().sort((a, b) => b.cm.fb - a.cm.fb).map(m => m.label + ': $' + Math.round(m.cm.fb).toLocaleString()).join(' · '), '']);
    rows.push(['Garage bay value', withCm.slice().sort((a, b) => b.cm.gar - a.cm.gar).map(m => m.label + ': $' + Math.round(m.cm.gar).toLocaleString()).join(' · '), '']);
    const byAcre = withCm.filter(m => m.cm.acre).sort((a, b) => b.cm.acre - a.cm.acre);
    if (byAcre.length) rows.push(['Acre value', byAcre.map(m => m.label + ': $' + Math.round(m.cm.acre).toLocaleString()).join(' · '), '']);
    rows.push(['Main floor $/sqft value', withCm.slice().sort((a, b) => b.cm.l1 - a.cm.l1).map(m => m.label + ': $' + Math.round(m.cm.l1)).join(' · '), '']);
  } else rows.push(['(no CMA data)', 'No market has a big enough resale sample yet', '']);
  rows.push(['', '', ''], ['DATA AS OF', markets.map(m => m.label + ': ' + (m.reportMonth || m.updated) + (m.version ? ' (' + m.version + ')' : '')).join(' · '), '']);
  const ss = SpreadsheetApp.getActive();
  const b = CONFIG.brand;
  const sh = ss.getSheetByName('🆚 Compare Script') || ss.insertSheet('🆚 Compare Script');
  sh.clear();
  sh.getRange(1, 1, rows.length, 3).setValues(rows);
  sh.getRange(1, 1, 1, 3).setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold');
  sh.setColumnWidth(1, 220).setColumnWidth(2, 420).setColumnWidth(3, 380);
  sh.getRange(1, 1, rows.length, 3).setWrap(true);
  return 'compared ' + markets.length + ' markets';
}
function generateCompareScriptWithAlert() {
  const result = runLogged_('generateCompareScript');
  alertIfDesktop_('🆚 Compare script built — ' + result + '. Check the 🆚 Compare Script tab.');
}

function buildCompareHtml_() {
  const b = CONFIG.brand;
  const locs = JSON.stringify(COMPARE_LOCATIONS);   // fallback only — the page reads ../areas.json first (v49.0)
  const logo = getLogoDataUri_() || LOGO_PUBLIC_URL_;
  return `<!DOCTYPE html><html><head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Market Comparison | ${CONFIG.agentName}</title>
  <meta name="description" content="Cross-market comparison of every farm ${CONFIG.agentBrand} tracks.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Market Comparison — ${CONFIG.agentBrand}">
  <meta property="og:description" content="Live stats and CMA rates side by side across every market.">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <style>
    :root{--terra:${b.terracotta};--olive:${b.olive};--navy:${b.navy};--camel:${b.camel};--cream:${b.cream}}${contactCss_()}
    *{box-sizing:border-box;margin:0}
    body{font-family:Georgia,serif;background:var(--cream);color:var(--navy)}
    .wrap{max-width:960px;margin:0 auto;padding:20px}
    header{text-align:center;padding:24px 0;border-bottom:3px solid var(--terra)}
    header img{max-height:70px}
    h1{font-size:1.5em;margin-top:10px}
    .updated{color:var(--olive);font-size:.85em;font-style:italic}
    .card{background:#fff;border-radius:12px;padding:18px;margin:16px 0;border-top:4px solid var(--navy);overflow-x:auto}
    .kicker{font-size:.72em;letter-spacing:.13em;color:var(--olive);font-weight:bold;margin-bottom:10px}
    table{width:100%;border-collapse:collapse;font-size:.82em}
    th{background:var(--olive);color:var(--cream);padding:8px;text-align:left;white-space:nowrap}
    th.metric{background:var(--navy)}
    td{padding:7px 8px;border-bottom:1px solid var(--cream);white-space:nowrap}
    tr:nth-child(even) td{background:rgba(194,161,120,.12)}
    .metric-label{font-weight:bold;color:var(--navy)}
    .note{font-size:.72em;color:var(--olive);font-style:italic;margin-bottom:10px}
    .spark{display:flex;align-items:flex-end;gap:2px;height:32px;min-width:90px}
    .spark div{flex:1;background:var(--terra);border-radius:1px 1px 0 0;min-height:2px}
    .loading{padding:30px;text-align:center;color:var(--olive);font-style:italic}
    footer{text-align:center;font-size:.75em;color:var(--olive);padding:20px 0}
    .stamp{font-size:.9em;opacity:.75;margin-top:8px;display:block}
  </style></head><body><div class="wrap">
  <header>
    <img src="${logo}" alt="${CONFIG.agentBrand}">
    <h1>Market Comparison</h1>
    <div class="updated">Every market ${CONFIG.agentBrand} tracks, side by side · live from each market's latest report</div>
    <div class="updated" style="font-style:normal;opacity:.8">${buildStamp_()}</div>
  </header>
  ${contactTopHtml_()}
  <div id="content" class="loading">Loading markets…</div>
  ${contactCardHtml_('')}
  <footer>Utah is a non-disclosure state — this MLS sold data is not publicly available. · Equal Housing Opportunity
  <span class="stamp">${buildStamp_()}</span></footer>
  </div>${contactStickyHtml_()}
  <script>
  const LOCATIONS = ${locs};
  function fmtMoney(n) { return n == null ? '—' : '$' + Math.round(n).toLocaleString(); }
  function fmtK(n) { return n == null ? '—' : (n < 0 ? '−$' : '+$') + Math.round(Math.abs(n)).toLocaleString(); }
  function bathFlag(cm) { if (!cm) return ''; const c = Math.max(Math.abs(cm.bathSizeCorr || 0), Math.abs(cm.bathGarCorr || 0)); return c > 0.6 ? ' 🟡' : ' 🟢'; }
  function sparkline(trend) {
    if (!trend || !trend.length) return '<span class="note">no trend data</span>';
    const vals = trend.map(t => t.n || 0); const max = Math.max.apply(null, vals.concat([1]));
    return '<div class="spark">' + vals.map(v => '<div style="height:' + Math.max(Math.round(v / max * 100), 6) + '%" title="' + v + ' sold"></div>').join('') + '</div>';
  }
  const STAT_ROWS = [
    ['Report month', d => d.reportMonth || d.updated || '—'],
    ['Market Index', d => d.index != null ? String(d.index) : '—'],
    ['Months of Supply', d => d.moi != null ? d.moi.toFixed(1) + ' — ' + (d.moiRating || '') : '—'],
    ['Median Sold Price (3-mo)', d => fmtMoney(d.medPrice3)],
    ['Median $/sqft (3-mo)', d => d.medPpsf3 ? '$' + Math.round(d.medPpsf3) : '—'],
    ['Median DOM (3-mo)', d => d.medDom3 != null ? String(d.medDom3) : '—'],
    ['Sale-to-List (3-mo)', d => d.stl3 != null ? d.stl3.toFixed(1) + '%' : '—'],
    ['Sales — 3-mo / 12-mo', d => (d.sales3 != null ? d.sales3 : '—') + ' / ' + (d.sales12 != null ? d.sales12 : '—')],
    ['12-mo sold trend', d => sparkline(d.trend)]
  ];
  const CMA_ROWS = [
    ['Main floor sqft', d => d.cm ? '$' + Math.round(d.cm.l1) : '—'],
    ['Upper floor sqft', d => d.cm ? '$' + Math.round(d.cm.up) : '—'],
    ['Finished basement sqft', d => d.cm ? '$' + Math.round(d.cm.fin) : '—'],
    ['Unfinished basement sqft', d => d.cm ? '$' + Math.round(d.cm.unf) : '—'],
    ['Walkout basement', d => d.cm ? fmtK(d.cm.walk) + ' flat' : '—'],
    ['Garage (per bay)', d => d.cm ? fmtK(d.cm.gar) : '—'],
    ['Acre (lot)', d => d.cm ? fmtK(d.cm.acre) : '—'],
    ['Year built (per yr age)', d => d.cm ? fmtK(d.cm.age) : '—'],
    ['Full bath', d => d.cm ? fmtK(d.cm.fb) + bathFlag(d.cm) : '—'],
    ['¾ bath (derived)', d => d.cm ? fmtK(d.cm.tq) : '—'],
    ['½ bath (derived)', d => d.cm ? fmtK(d.cm.hb) : '—'],
    ['Model fit', d => d.cm ? 'R² ' + d.cm.r2.toFixed(2) + ' · n=' + d.cm.n : '—']
  ];
  function buildTable(rows, found) {
    let html = '<table><tr><th class="metric">Metric</th>' + found.map(d => '<th><a style="color:var(--cream)" href="../' + (d.path || '') + '">' + d.label + '</a></th>').join('') + '</tr>';
    rows.forEach(function(row) { html += '<tr><td class="metric-label">' + row[0] + '</td>' + found.map(d => '<td>' + row[1](d) + '</td>').join('') + '</tr>'; });
    return html + '</table>';
  }
  async function loadAll() {
    try {
      const r = await fetch('../areas.json', { cache: 'no-store' });
      if (r.ok) { const a = (await r.json()).filter(x => x.status === 'live').map(x => ({ path: x.path, label: x.name, href: '../' + x.path }));
        if (a.length) { LOCATIONS.length = 0; a.forEach(x => LOCATIONS.push(x)); } }
    } catch (e) {}
    const all = await Promise.all(LOCATIONS.map(async loc => {
      try { const res = await fetch('../' + loc.path + 'data.json', { cache: 'no-store' }); if (!res.ok) return null;
        return Object.assign({ label: loc.label, path: loc.path }, await res.json()); } catch (e) { return null; }
    }));
    const found = all.filter(Boolean);
    const missing = LOCATIONS.filter((loc, i) => !all[i]).map(l => l.label);
    const el = document.getElementById('content');
    if (!found.length) { el.innerHTML = '<div class="loading">No market data found yet.</div>'; return; }
    let html = '';
    if (missing.length) html += '<div class="note">Not yet published: ' + missing.join(', ') + '</div>';
    html += '<div class="card"><div class="kicker">MARKET STATS</div>' + buildTable(STAT_ROWS, found) + '</div>';
    html += '<div class="card"><div class="kicker">CMA ADJUSTMENT RATES (resale single-family) · 🟡 = bath rate correlates with sqft/garage, treat as upper bound</div>' + buildTable(CMA_ROWS, found) + '</div>';
    el.innerHTML = html;
  }
  loadAll();
  </script>
  </body></html>`;
}

// v49.0 — skips the commit when nothing but timestamps changed; retries connection blips ×3.
// opt.noOverwrite: leave an existing file alone (incomplete runs). Returns 'put' | 'same' | 'kept'.
function ghPut_(g, token, path, content, msg, opt) {
  opt = opt || {};
  const url = `https://api.github.com/repos/${g.owner}/${g.repo}/contents/${path}`;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  for (let attempt = 0; attempt < 2; attempt++) {
    const cur = ghGetFile_(g, token, path);
    if (cur && opt.noOverwrite) { GH_STATS_.same++; return 'kept'; }
    if (cur && cur.text != null && normForCompare_(cur.text) === normForCompare_(content)) { GH_STATS_.same++; return 'same'; }
    const payload = { message: msg, content: Utilities.base64Encode(content, Utilities.Charset.UTF_8), branch: g.branch };
    if (cur) payload.sha = cur.sha;
    const res = ghFetch_(url, { method: 'put', headers, contentType: 'application/json', payload: JSON.stringify(payload) });
    const code = res.getResponseCode();
    if (code === 200 || code === 201) { GH_STATS_.put++; return 'put'; }
    if ((code === 409 || code === 422) && attempt === 0) { Utilities.sleep(1500); continue; }   // file changed underneath — re-read once
    // v48.0 — plain-language fix + ✗ logged to the registry's 🔑 Token Status
    let why = '';
    if (code === 401) why = 'GitHub token rejected (401) — it expired or was mistyped. Make a new fine-grained token (Contents: Read and write) → 🔑 Set GitHub Token.';
    else if (code === 403 || code === 404) why = 'Token can\'t write to ' + g.repo + ' (' + code + ') — edit the token on GitHub: Repository access (All, or ' + g.repo + ') + Contents: Read and write.';
    if (why && g.repo === CONFIG.github.repo) { try { const t = tokenInfo_(); t.store.setProperty('GITHUB_TOKEN_LAST', '✗ ' + code + ' on publish · ' + Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy')); recordTokenStatus_(t, '✗ ' + code + ' on publish'); } catch (e) {} }
    throw new Error((why ? why + ' ' : '') + 'GitHub publish failed (' + code + ') for ' + path + ': ' + res.getContentText().slice(0, 200));
  }
}

// ---------- MONTHLY SNAPSHOT HISTORY (GitHub) ----------
function saveMonthlySnapshot_(g, token, s) {
  const base = g.path.replace(/index\.html$/, '');
  const histDir = base + 'history/' + s.reportMonthKey;
  ghPut_(g, token, histDir + '/index.html', buildHtml_(s, true), CONFIG.farmShort + ' snapshot ' + s.reportMonth + ' (' + VERSION + ')');
  ghPut_(g, token, histDir + '/data.json', JSON.stringify(buildCompareData_(s)), CONFIG.farmShort + ' snapshot data ' + s.reportMonth + ' (' + VERSION + ')');
  if (s.cm && s.cm.ok) {
    ghPut_(g, token, histDir + '/cma-rates/index.html', buildCmaHtml_(s), CONFIG.farmShort + ' CMA snapshot ' + s.reportMonth + ' (' + VERSION + ')');
  }
  rebuildHistoryIndex_(g, token, base);
}

// 🗓 (desktop) — pick one or several months (e.g. 3,4,5,6), oldest first.
function runReportForMonth() {
  const ui = ui_();
  if (!ui) throw new Error('🗓 Run Report for Month uses a dialog — run it from a computer, or use 🚀 Monthly Run on phone.');
  const monthKeys = pickMonths_(ui, '🗓 Run Report for Month', 'Type a number — or several separated by commas (e.g. 1 or 3,4,5) — to publish those months:');
  if (!monthKeys) return 'cancelled';
  GH_STATS_ = { put: 0, same: 0, retried: 0 };
  const results = monthKeys.map(mk => {
    try { return publishMonthReport_(mk, 'manual'); } catch (e) { return monthLabel_(mk) + ' — ❌ ' + e.message; }
  });
  const gh = ' · GitHub: ' + GH_STATS_.put + ' written, ' + GH_STATS_.same + ' unchanged' + (GH_STATS_.retried ? ', ' + GH_STATS_.retried + ' retries' : '');
  ui.alert('🗓 Done:\n\n' + results.join('\n') + '\n' + gh);
  return monthKeys.length + ' month(s): ' + results.join(' | ') + gh;
}

// mode: 'manual' | 'monthly-run' | 'market'. sPre: precomputed stats for that month (optional).
// market: a 🏙️ Markets row (CONFIG already switched by applyMarket_) — null for the sheet's own market.
// v49.0 guards: labels must match their numbers · an INCOMPLETE month never overwrites the live page or an
// existing history month · an earlier month (backfill) writes ONLY history/YYYY-MM/ · unchanged files are not committed.
function publishMonthReport_(monthKey, mode, sPre, market) {
  const g = CONFIG.github;
  const token = ghToken_();
  if (!market) requireLocation_();
  else if (!g.path) throw new Error('Market "' + market.name + '" has no GitHub Path in 🏙️ Markets.');
  const s = (sPre && sPre.reportMonthKey === monthKey) ? sPre : computeStats_(monthKey, market ? market.cities : undefined);
  const bad = labelGuard_(s);
  if (bad.length) throw new Error('🛑 Not published — ' + bad.join(' | '));
  const data = buildCompareData_(s);
  const complete = data.quality.complete;
  const liveKey = currentLiveMonthKey_(g, token);
  const isLive = complete && (liveKey ? monthKey >= liveKey : monthKey === detectFinalizedMonthKey_());
  if (isLive && mode === 'manual' && !market) enforcePrePublish_(s);   // monthly-run already checked
  const tag = isLive ? '' : complete ? ' backfill' : ' incomplete';
  const keep = complete ? {} : { noOverwrite: true };
  const base = g.path.replace(/index\.html$/, '');
  const histDir = base + 'history/' + monthKey;
  if (isLive) ensureLiveMonthArchived_(g, token, monthKey, market ? market.cities : undefined);
  const json = JSON.stringify(data);
  ghPut_(g, token, histDir + '/index.html', buildHtml_(s, true), CONFIG.farmShort + ' snapshot ' + s.reportMonth + ' (' + VERSION + tag + ')', keep);
  ghPut_(g, token, histDir + '/data.json', json, CONFIG.farmShort + ' snapshot data ' + s.reportMonth + ' (' + VERSION + tag + ')', keep);
  if (s.cm && s.cm.ok) ghPut_(g, token, histDir + '/cma-rates/index.html', buildCmaHtml_(s), CONFIG.farmShort + ' CMA snapshot ' + s.reportMonth + ' (' + VERSION + tag + ')', keep);
  const months = rebuildHistoryIndex_(g, token, base);
  let note = '';
  if (isLive) {
    ghPut_(g, token, g.path, buildHtml_(s, false), CONFIG.farmShort + ' Market Update ' + s.reportMonth + ' (' + VERSION + ')');
    ghPut_(g, token, base + 'data.json', json, CONFIG.farmShort + ' data snapshot ' + s.reportMonth + ' (' + VERSION + ')');
    if (s.cm && s.cm.ok) ghPut_(g, token, base + 'cma-rates/index.html', buildCmaHtml_(s), CONFIG.farmShort + ' CMA adjustment table ' + s.reportMonth + ' (' + VERSION + ')');
    if (!market) {
      try { saveStatsCache_(s); } catch (e) { Logger.log('Cache: ' + e.message); }
      if (mode !== 'monthly-run') { try { buildDashboard_(s, 'Dashboard'); } catch (e) {} }
      recordPublishState_(s);
      if (!pathPrefix_()) { try { pushRateHistory_(s); } catch (e) { Logger.log('Rate history → Registry: ' + e.message); } }   // v48.1
    } else {
      try { const est = updateListingEstimates_(market); note += ' · 🎯 ' + est.tracked + ' listings tracked'; } catch (e) {}
    }
    if (!pathPrefix_()) { try { const n = refreshSitemap_(g, token); if (n) note += ' · sitemap ' + n + ' pages'; } catch (e) { Logger.log('Sitemap: ' + e.message); } }   // v48.2.5
    try { const c = writeCompsCsv_(areaSlug_(base), market ? market.cities : (locationObj_().cities || null)); if (c) note += ' · ' + c; } catch (e) { note += ' · ⚠️ comps.csv: ' + e.message; }
    note = ' + LIVE page' + note;
  } else if (!complete) note = ' · ⚠️ INCOMPLETE (data ends ' + (data.dataThrough || '?') + ') — history only, existing pages kept';
  try { note += ' · ' + updateAreas_(g, token, [areaEntry_(s, pathPrefix_() ? base.slice(pathPrefix_().length) : base, isLive ? monthKey : (liveKey || monthKey), months)]); }
  catch (e) { note += ' · ⚠️ areas.json: ' + e.message; }
  const live = `https://${g.owner}.github.io/${g.repo}/${base}`;
  registerPublish_(s, isLive ? live : live + 'history/' + monthKey + '/', (isLive ? 'Live publish — ' : 'Backfill — ') + s.reportMonth + ' (' + mode + (market ? ' · ' + market.name : '') + ')',
    market ? 'Market Update (multi-market)' : undefined);
  const fb = s.modelFallback || {};
  if (market && (fb.cm || fb.pm || fb.cmTH || fb.cmMFG)) note += ' · CMA used the full combined pool (labeled on the page)';
  return (market ? market.name + ' ' : '') + s.reportMonth + ' → history/' + monthKey + '/' + note + (isLive ? ' · ' + live : '');
}

// v45.0 — archive whichever month is live before overwriting it.
const MONTH_NAME_TO_NUM_ = { January:1, February:2, March:3, April:4, May:5, June:6, July:7, August:8, September:9, October:10, November:11, December:12 };
function monthLabelToKey_(label) {
  const parts = String(label || '').trim().split(/\s+/);
  const mm = MONTH_NAME_TO_NUM_[parts[0]], yr = parts[1];
  if (!mm || !yr || isNaN(Number(yr))) return null;
  return yr + '-' + (mm < 10 ? '0' + mm : String(mm));
}
function currentLiveMonthKey_(g, token) {
  try {
    const url = `https://api.github.com/repos/${g.owner}/${g.repo}/contents/${g.path.replace(/index\.html$/, 'data.json')}?ref=${g.branch}`;
    const res = UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }, muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    const contentB64 = JSON.parse(res.getContentText()).content;
    const json = JSON.parse(Utilities.newBlob(Utilities.base64Decode(contentB64.replace(/\n/g, ''))).getDataAsString());
    return json.reportMonthKey || monthLabelToKey_(json.reportMonth);
  } catch (e) { Logger.log('currentLiveMonthKey_ failed: ' + e.message); return null; }
}
function ensureLiveMonthArchived_(g, token, newMonthKey, cities) {
  try {
    const liveKey = currentLiveMonthKey_(g, token);
    if (!liveKey || liveKey === newMonthKey) return;
    const base = g.path.replace(/index\.html$/, '');
    const probeUrl = `https://api.github.com/repos/${g.owner}/${g.repo}/contents/${base}history/${liveKey}/index.html?ref=${g.branch}`;
    const probe = UrlFetchApp.fetch(probeUrl, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }, muteHttpExceptions: true });
    if (probe.getResponseCode() === 200) return;
    saveMonthlySnapshot_(g, token, computeStats_(liveKey, cities));   // v49.0: a market archives its own cities
  } catch (e) { Logger.log('ensureLiveMonthArchived_ failed (non-blocking): ' + e.message); }
}

function listSavedMonths_(g, token, base) {
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  const branchRes = UrlFetchApp.fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/branches/${g.branch}`, { headers, muteHttpExceptions: true });
  if (branchRes.getResponseCode() !== 200) return [];
  const treeSha = JSON.parse(branchRes.getContentText()).commit.commit.tree.sha;
  const treeRes = UrlFetchApp.fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/git/trees/${treeSha}?recursive=1`, { headers, muteHttpExceptions: true });
  if (treeRes.getResponseCode() !== 200) return [];
  const tree = JSON.parse(treeRes.getContentText()).tree || [];
  const prefix = base + 'history/';
  const pattern = new RegExp('^' + prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\d{4}-\\d{2})/index\\.html$');
  const months = [];
  tree.forEach(entry => { const m = entry.path.match(pattern); if (m) months.push(m[1]); });
  return months.sort().reverse();
}

// ============================================================
// v48.2.5 — SITEMAP refreshed on every live publish: every public report page in the repo
// (all markets, all archived months). Leaves out client / private / test folders.
// ============================================================
const SITEMAP_SKIP_ = /^(cma|townhome-investment|backups|assets)\/|(^|\/)(test[^/]*|leads-[^/]*)\//i;
function refreshSitemap_(g, token) {
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  const br = UrlFetchApp.fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/branches/${g.branch}`, { headers, muteHttpExceptions: true });
  if (br.getResponseCode() !== 200) return 0;
  const treeSha = JSON.parse(br.getContentText()).commit.commit.tree.sha;
  const tr = UrlFetchApp.fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/git/trees/${treeSha}?recursive=1`, { headers, muteHttpExceptions: true });
  if (tr.getResponseCode() !== 200) return 0;
  const tree = JSON.parse(tr.getContentText()).tree || [];
  const root = `https://${g.owner}.github.io/${g.repo}/`;
  const today = Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd');
  const live = g.path.replace(/index\.html$/, '');
  const urls = tree.filter(e => e.type === 'blob' && /(^|\/)index\.html$/.test(e.path) && !SITEMAP_SKIP_.test(e.path))
    .map(e => e.path.replace(/index\.html$/, '')).sort();
  if (!urls.length) return 0;
  // v49.0 — keep every other page's lastmod, so a market's run only changes its own lines (no churn commits)
  const prevMod = {};
  try { const cur = ghGetFile_(g, token, 'sitemap.xml'); String(cur && cur.text || '').replace(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g, (m, l, d) => { prevMod[l] = d; return m; }); } catch (e) {}
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => {
      const isLive = !/history\//.test(u);
      const touched = u === live || u === live + 'cma-rates/' || u === live + 'history/';
      const mod = touched ? today : prevMod[root + u];
      return '  <url><loc>' + root + u + '</loc>' + (mod ? '<lastmod>' + mod + '</lastmod>' : '') +
        '<changefreq>' + (isLive ? 'monthly' : 'yearly') + '</changefreq><priority>' + (u === '' ? '1.0' : isLive ? '0.8' : '0.5') + '</priority></url>';
    }).join('\n') + '\n</urlset>\n';
  ghPut_(g, token, 'sitemap.xml', xml, 'Sitemap refresh — ' + urls.length + ' pages (' + VERSION + ')');
  return urls.length;
}
function rebuildHistoryIndex_(g, token, base) {
  const months = listSavedMonths_(g, token, base);
  const b = CONFIG.brand;
  const rows = months.map(mk => `<div class="card"><h4>${monthLabel_(mk)}</h4><a href="${mk}/">View this month's report →</a></div>`).join('');
  const html = `<!DOCTYPE html><html><head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${CONFIG.farmName} — Past Reports | ${CONFIG.agentName}</title>
  <meta property="og:image" content="${OG_IMAGE}">
  <style>
    :root{--terra:${b.terracotta};--olive:${b.olive};--navy:${b.navy};--camel:${b.camel};--cream:${b.cream}}${contactCss_()}
    *{box-sizing:border-box;margin:0}
    body{font-family:Georgia,serif;background:var(--cream);color:var(--navy)}
    .wrap{max-width:640px;margin:0 auto;padding:20px}
    header{text-align:center;padding:24px 0;border-bottom:3px solid var(--terra)}
    h1{font-size:1.4em;margin-top:6px}
    .updated{color:var(--olive);font-size:.85em;font-style:italic}
    .card{background:#fff;border-radius:10px;padding:14px 18px;margin:10px 0;border-top:4px solid var(--navy)}
    .card h4{margin:0 0 6px}
    .card a{color:var(--terra);font-weight:bold;text-decoration:none}
    footer{text-align:center;font-size:.72em;color:var(--olive);padding:18px 0}
    .stamp{font-size:.9em;opacity:.75;margin-top:8px;display:block}
  </style></head><body><div class="wrap">
  <header><h1>${CONFIG.farmName} — Past Reports</h1>
  <div class="updated">${months.length} month${months.length === 1 ? '' : 's'} archived</div></header>
  ${contactTopHtml_()}
  ${rows || '<div class="card">No archived months yet.</div>'}
  ${contactCardHtml_('')}
  <footer><a href="../" style="color:var(--terra)">← Back to current report</a> · Equal Housing Opportunity<span class="stamp">${buildStamp_()}</span></footer>
  </div>${contactStickyHtml_()}</body></html>`;
  ghPut_(g, token, base + 'history/index.html', html, CONFIG.farmShort + ' history index (' + VERSION + ')');
  return months;
}

// ============================================================
// 📥 PASTE + INGEST
// ============================================================
const PASTE_TAB = '📥 Paste';

const STATUS_ALIASES = {
  'ACTIVE T/C': 'BACKUP', 'ACTIVE T C': 'BACKUP', 'ACTIVE TC': 'BACKUP',
  'ACTIVE TAKING CONTINGENT': 'BACKUP', 'ACTIVE/TAKING CONTINGENT': 'BACKUP'
};
function canonStatus_(raw) {
  const s = String(raw == null ? '' : raw).trim().toUpperCase();
  return STATUS_ALIASES[s] || s;
}

function formatPasteTabAsPlainText_(sh) {
  const rows = Math.max(sh.getMaxRows() - 1, 3000);
  const cols = Math.max(sh.getMaxColumns(), 150);   // v48.1: the 129-field export
  if (sh.getMaxRows() < rows + 1) sh.insertRowsAfter(sh.getMaxRows(), rows + 1 - sh.getMaxRows());
  if (sh.getMaxColumns() < cols) sh.insertColumnsAfter(sh.getMaxColumns(), cols - sh.getMaxColumns());
  sh.getRange(2, 1, rows, cols).setNumberFormat('@');
}
function buildPasteBanner_(sh) {
  sh.getRange('A1:F1').merge()
    .setValue('📥 PASTE EXPORTS BELOW THIS ROW (headers included). Any MLS export works — each one only updates the columns it contains. Then tick 🚀 Monthly Run.')
    .setBackground(CONFIG.brand.camel).setFontColor(CONFIG.brand.navy).setFontWeight('bold').setHorizontalAlignment('center').setWrap(true);
  sh.setRowHeight(1, 40);
  formatPasteTabAsPlainText_(sh);
}
function fixPasteTabFormatting() {
  const sh = SpreadsheetApp.getActive().getSheetByName(PASTE_TAB);
  if (!sh) throw new Error('No ' + PASTE_TAB + ' tab — run ⚙️ Setup Workbook first.');
  formatPasteTabAsPlainText_(sh);
  return 'Paste tab formatted as Plain Text — safe to paste';
}
function fixPasteTabFormattingAlert() { const r = runLogged_('fixPasteTabFormatting'); alertIfDesktop_('✅ ' + r); }

function mkCol_(headers) {
  const h = headers.map(x => canonHeader_(String(x)).toLowerCase().trim());
  return label => h.indexOf(String(label).toLowerCase());
}
function findPasteHeaderRow_(vals) {
  for (let i = 0; i < vals.length; i++) if (classifyHeaderRow_(vals[i])) return i;
  return -1;
}

// v46.0 — MERGE-ONLY UPSERT, fully in memory, one write back.
function ingest_() {
  const ss = SpreadsheetApp.getActive();
  const src = ss.getSheetByName(PASTE_TAB);
  if (!src || src.getLastRow() < 2) return null;
  const pasteVals = src.getDataRange().getValues();
  const headerRowIdx = findPasteHeaderRow_(pasteVals);
  if (headerRowIdx === -1) throw new Error('Could not find a header row in ' + PASTE_TAB + ' (needs Status + Sold Date, or MLS# + Agent). Paste the export WITH its header row.');

  const dataSh = ss.getSheetByName('Data') || ss.insertSheet('Data');
  ensureDataHeaderCurrent_(dataSh);
  const width = dataSh.getLastColumn();
  const dCanon = dataSh.getRange(1, 1, 1, width).getValues()[0].map(h => canonHeader_(String(h)));
  const dI = name => dCanon.indexOf(name);
  const mI = dI('MLS#'), sI = dI('Status'), impI = dI('Imported'), bldI = dI('Builder'), flI = dI('Data Flags');
  const lpI = dI('List Price'), spI = dI('Sold Price'), ybI = dI('Year Built');

  const lastRow = dataSh.getLastRow();
  let rows = lastRow > 1 ? dataSh.getRange(2, 1, lastRow - 1, width).getValues() : [];
  const oldLen = rows.length;
  let strayRemoved = 0;
  rows = rows.filter(r => { if (isHeaderLikeRow_(r, mI, sI)) { strayRemoved++; return false; } return true; });
  const rowByMls = {};
  let activesBefore = 0;
  rows.forEach((r, i) => {
    const id = String(r[mI] || '').trim();
    if (id) rowByMls[id] = i;
    if (canonStatus_(r[sI]) === 'ACTIVE') activesBefore++;
  });

  // v48.1 — every header row inside the paste re-maps the columns for the rows beneath it, so
  // exports with different field lists (e.g. an old 90-field pull stacked on a 129-field pull)
  // can be pasted together without shifting values into the wrong columns.
  let pCanon, pRaw, colMap, ownerI, remarksI, interiorI, pMlsI, pCityI, pStatusI;
  const pI = name => pCanon.indexOf(name);
  const condI = dI('Condition Flags');
  const blocks = [];
  const mapHeader_ = hdr => {
    pCanon = hdr.map(h => canonHeader_(String(h)));
    pRaw = hdr.map(h => String(h).replace(/\u00A0/g, ' ').trim().toLowerCase());
    colMap = dCanon.map(c => (c === 'Imported' || c === 'Data Flags' || c === 'Builder' || c === 'Builder Source' || c === 'Condition Flags' || c === 'Lat' || c === 'Lon' || c === 'GeoSource') ? -1 : pI(c));
    ownerI = pRaw.indexOf('owner'); remarksI = pRaw.indexOf('public remarks');
    interiorI = pRaw.indexOf('interior features');
    pMlsI = pI('MLS#'); pCityI = pI('City'); pStatusI = pI('Status');
    blocks.push({ canon: pCanon, n: 0, sig: pCanon.join('|') });
  };
  mapHeader_(pasteVals[headerRowIdx]);
  BUILDER_DICT_ = null; SECTION_MAP_CACHE_ = null;
  const stamp = new Date();
  let added = 0, updated = 0, skipped = 0, activesInPaste = 0;
  const cities = {}, seen = {}, hist = [];

  for (let i = headerRowIdx + 1; i < pasteVals.length; i++) {
    const row = pasteVals[i];
    if (row.every(c => String(c).trim() === '')) continue;
    if (classifyHeaderRow_(row)) { mapHeader_(row); continue; }
    blocks[blocks.length - 1].n++;
    const id = pMlsI > -1 ? String(row[pMlsI]).trim() : '';
    if (!id) { skipped++; continue; }
    if (pCityI > -1) { const c = String(row[pCityI]).trim(); if (c) cities[c] = (cities[c] || 0) + 1; }
    if (pStatusI > -1 && canonStatus_(row[pStatusI]) === 'ACTIVE' && !seen[id]) activesInPaste++;
    let target, prev = null;
    if (rowByMls[id] != null) {
      target = rows[rowByMls[id]];
      prev = { status: canonStatus_(target[sI]), lp: num_(target[lpI]) };
      if (!seen[id]) updated++;
    } else {
      target = dCanon.map(() => '');
      rows.push(target);
      rowByMls[id] = rows.length - 1;
      added++;
    }
    if (prev) {   // v49.0 — new Tax ID / address → look the parcel up again
      const tI = dI('Tax ID'), aI = dI('Address'), gI = dI('GeoSource'), ptI = pI('Tax ID'), paI = pI('Address');
      if (gI > -1 && ((tI > -1 && ptI > -1 && String(row[ptI]).trim() && String(row[ptI]).trim() !== String(target[tI]).trim()) ||
          (aI > -1 && paI > -1 && String(row[paI]).trim() && String(row[paI]).trim() !== String(target[aI]).trim()))) target[gI] = '';
    }
    for (let j = 0; j < dCanon.length; j++) {
      if (colMap[j] < 0) continue;
      const v = row[colMap[j]];
      target[j] = dCanon[j] === 'Status' ? canonStatus_(v) : dCanon[j] === 'Construction Status' ? csNorm_(v) : v;
    }
    // v48.1 — condition flags from remarks / interior features (the text itself is not stored)
    if (condI > -1 && (remarksI > -1 || interiorI > -1)) {
      target[condI] = conditionFlags_(remarksI > -1 ? row[remarksI] : '', interiorI > -1 ? row[interiorI] : '');
    }
    target[mI] = id;
    if (impI > -1) target[impI] = stamp;
    if (bldI > -1) assignBuilderRow_(target, dI, { owner: ownerI > -1 ? row[ownerI] : '', remarks: remarksI > -1 ? row[remarksI] : '' });
    if (!seen[id]) {
      const o = histObjFromRow_(target, dI);
      if (!prev) {
        const ev = deriveEvents_(o, 'import');
        if (!ev.length && o.status && o.status !== 'EXCLUDED') ev.push(histRow_(stamp, o, o.status, 'NEW (first seen)', 'import'));
        hist.push.apply(hist, ev);
      }
      else {
        if (prev.status !== o.status) {
          const when = (o.statusChange && o.statusChange <= stamp) ? o.statusChange : stamp;
          const st = /EXPIRED|CANCEL|WITHDRAWN/.test(o.status) ? 'OFF-MARKET' : o.status;
          hist.push(histRow_(when, o, st, (prev.status || '?') + '→' + o.status, 'import'));
          if (o.status === 'SOLD' && o.soldDate) hist.push(histRow_(o.soldDate, o, 'SOLD', 'SOLD', 'import'));
        }
        if (prev.lp && o.lp && prev.lp !== o.lp && o.status !== 'SOLD') {
          hist.push(histRow_(stamp, o, o.status, 'PRICE ' + prev.lp + '→' + o.lp, 'import'));
        }
      }
    }
    seen[id] = true;
  }

  // recompute Data Flags for every row; fill builder on new-con rows that don't have one yet
  rows.forEach(r => {
    if (flI > -1) r[flI] = rowFlags_(flagObjFromRow_(r, dI));
    if (bldI > -1 && !String(r[bldI] || '').trim()) assignBuilderRow_(r, dI, null);
  });

  if (rows.length) dataSh.getRange(2, 1, rows.length, width).setValues(rows);
  if (oldLen > rows.length) dataSh.getRange(2 + rows.length, 1, oldLen - rows.length, width).clearContent();
  enforceColumnFormats_(dataSh);

  let historyEvents = 0;
  try { historyEvents = appendHistory_(hist); } catch (e) { Logger.log('History append: ' + e.message); }
  // first import carrying actives on a sheet without a History start → inventory history starts this month
  if (activesInPaste > 0 && !props_().getProperty('HISTORY_FULL_FROM')) props_().setProperty('HISTORY_FULL_FROM', monthKeyOf_(stamp));
  const rawUrl = saveRawPaste_(pasteVals, headerRowIdx, stamp);
  src.clear();
  buildPasteBanner_(src);

  // v48.0 — first import on a market with no city list adopts the paste's cities
  // (no false "out-of-area" warnings on a brand-new market).
  let citiesAdopted = '';
  try {
    const L = locationObj_();
    if (L.farmName && !L.cities && oldLen === 0 && Object.keys(cities).length) {
      L.cities = Object.keys(cities).sort((a, b) => cities[b] - cities[a]);
      props_().setProperty('LOCATION', JSON.stringify(L));
      citiesAdopted = L.cities.join(', ');
    }
  } catch (e) {}
  const known = knownCities_();
  const totalCityRows = Object.keys(cities).reduce((sum, c) => sum + cities[c], 0);
  const boundaryFlags = totalCityRows
    ? Object.keys(cities).filter(c => !known.has(c.toLowerCase()) && cities[c] / totalCityRows < 0.5).map(c => c + ' (' + cities[c] + ')')
    : [];
  // v48.0 — paste warnings: WFRMLS 600-row cap, export missing model fields
  const pasteWarnings = [];
  const liveBlocks = blocks.filter(b => b.n > 0);
  const lacks = h => liveBlocks.some(b => b.canon.indexOf(h) === -1);
  const capped = liveBlocks.filter(b => b.n === 600).length;
  if (capped) pasteWarnings.push((liveBlocks.length > 1 ? capped + ' of ' + liveBlocks.length + ' pasted exports have' : 'Paste has') + ' exactly 600 rows — WFRMLS caps exports at 600, so that export was probably CUT OFF. Re-pull in smaller batches (e.g. by city or sold-date range) and paste each one.');
  if (liveBlocks.some(b => b.canon.indexOf('MLS#') === -1)) pasteWarnings.push('One pasted export has no MLS# column — its rows were skipped.');
  if (lacks('Sold Price')) pasteWarnings.push('Paste has no Sold Price column — looks like a showing/short export. Sold stats and models need the full residential data export.');
  else {
    const missingModel = ['Year Built', 'Main Floor Square Feet'].filter(lacks);
    if (missingModel.length) pasteWarnings.push('Paste has no ' + missingModel.join(' / ') + ' — the CMA model needs them; existing values were kept (merge-only), but new listings won\'t have them.');
  }
  const formats = {}; liveBlocks.forEach(b => { formats[b.sig] = 1; });
  const formatCount = Object.keys(formats).length;
  if (formatCount > 1) {
    const newFlds = ['Property Type', 'Elementary School', 'Sold Terms'];
    const short = liveBlocks.filter(b => newFlds.some(h => b.canon.indexOf(h) === -1)).reduce((a, b) => a + b.n, 0);
    pasteWarnings.push(formatCount + ' different export layouts in this paste — each was mapped by its own header row' + (short ? '; ' + short + ' row(s) came from a layout without the newer fields (school, sold terms…) and keep whatever was already on file for those' : '') + '.');
  }
  const result = { added, updated, skipped, rows: pasteVals.length - headerRowIdx - 1, cities, boundaryFlags,
    strayRemoved, activesInPaste, activesBefore, stamp, historyEvents, rawUrl, pasteWarnings, citiesAdopted };
  logRun_('Import', (pasteWarnings.length ? '⚠️ ' + pasteWarnings.join(' ⚠️ ') + ' · ' : '') + added + ' added · ' + updated + ' updated · ' + skipped + ' skipped' + (strayRemoved ? ' · ' + strayRemoved + ' stray headers removed' : '') + (rawUrl ? ' · raw: ' + rawUrl : ''), 'auto');
  return result;
}

function flagObjFromRow_(r, dI) {
  const g = n => { const i = dI(n); return i > -1 ? num_(r[i]) : null; };
  const t = n => { const i = dI(n); return i > -1 ? String(r[i] == null ? '' : r[i]) : ''; };
  const d = n => { const i = dI(n); return i > -1 ? toDate_(r[i]) : null; };
  const isSold = canonStatus_(t('Status')) === 'SOLD';
  return { soldDate: isSold ? d('Sold Date') : null, entry: d('Entry Date'), gar: g('Garage Capacity'), isSold,
    sp: g('Sold Price'), lp: g('List Price'), specialCond: t('Special Listing Conditions'), thirdParty: t('Offer Under 3rd Party Review') };
}

// v46.0 — saves the raw paste as CSV in Drive: MLS Exports/<market>/
function saveRawPaste_(vals, headerRowIdx, stamp) {
  if ((props_().getProperty('RAW_COPY') || 'on') === 'off') return '';
  try {
    const getOrCreate = (parent, name) => { const it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : parent.createFolder(name); };
    const folder = getOrCreate(getOrCreate(DriveApp.getRootFolder(), 'MLS Exports'), CONFIG.farmName);
    const cell = v => {
      const s = v instanceof Date ? Utilities.formatDate(v, tz_(), 'M/d/yyyy') : String(v == null ? '' : v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const csv = vals.slice(headerRowIdx).filter(r => r.some(c => String(c).trim() !== '')).map(r => r.map(cell).join(',')).join('\n');
    const name = CONFIG.farmShort.replace(/\s+/g, '-') + '_' + Utilities.formatDate(stamp, tz_(), 'yyyy-MM-dd_HHmm') + '.csv';
    return folder.createFile(name, csv, MimeType.CSV).getUrl();
  } catch (e) { Logger.log('Raw export copy failed (import still succeeded): ' + e.message); return ''; }
}
function toggleRawCopy() {
  const p = props_();
  const next = (p.getProperty('RAW_COPY') || 'on') === 'off' ? 'on' : 'off';
  p.setProperty('RAW_COPY', next);
  return 'Raw export copies are now ' + next.toUpperCase() + (next === 'on' ? ' (Drive → MLS Exports/' + CONFIG.farmName + '/)' : '');
}

// ============================================================
// ⚙️ LOOKUPS (hidden): A:C Subdivision → Section (auto-listed, you fill
// Section) · E:F Extra builder aliases (Office/Owner text → Builder)
// ============================================================
const LOOKUPS_TAB = '⚙️ Lookups';
function ensureLookups_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(LOOKUPS_TAB);
  if (sh && String(sh.getRange(1, 1).getValue()).trim() !== 'Subdivision') { ss.deleteSheet(sh); sh = null; } // v46 layout → rebuild
  if (!sh) {
    sh = ss.insertSheet(LOOKUPS_TAB);
    sh.getRange(1, 1, 1, 6).setValues([['Subdivision', 'Section (optional — groups subdivisions)', 'Rows', '',
      'Extra builder alias (exact Office or Owner text)', 'Builder name']])
      .setFontWeight('bold').setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream);
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 260).setColumnWidth(2, 240).setColumnWidth(3, 60).setColumnWidth(4, 20).setColumnWidth(5, 300).setColumnWidth(6, 200);
    try { sh.hideSheet(); } catch (e) {}
  }
  return sh;
}
let SECTION_MAP_CACHE_ = null;
function readSectionMap_() {
  if (SECTION_MAP_CACHE_) return SECTION_MAP_CACHE_;
  const map = {};
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(LOOKUPS_TAB);
    if (sh && sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(r => {
      const sub = String(r[0]).trim(); if (sub && String(r[1]).trim()) map[sub.toLowerCase()] = String(r[1]).trim();
    });
  } catch (e) {}
  SECTION_MAP_CACHE_ = map;
  return map;
}
function updateSubdivisionList_() {
  const sh = ensureLookups_();
  const raw = scanAll_();
  const counts = {};
  [].concat(raw.solds, raw.actives, raw.underContract, raw.backup).forEach(r => {
    const s = String(r.subdivision || '').trim(); if (s) counts[s] = (counts[s] || 0) + 1;
  });
  if (!Object.keys(counts).length) return 0;
  const sections = readSectionMap_();
  const rows = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map(s => [s, sections[s.toLowerCase()] || '', counts[s]]);
  const last = sh.getLastRow();
  if (last > 1) sh.getRange(2, 1, last - 1, 3).clearContent();
  sh.getRange(2, 1, rows.length, 3).setValues(rows);
  return rows.length;
}
// Neighborhood key for the CMA models: your Section mapping if set, else the subdivision itself.
function nbhdKey_(r) {
  const sub = String(r.subdivision || '').trim();
  if (!sub) return '';
  return readSectionMap_()[sub.toLowerCase()] || sub;
}

// ============================================================
// v47.0 — BUILDER DETECTION (new construction only)
// Shared list: built-in aliases (ported from the Townhome pipeline) +
// the Townhome sheet's 📇 Verified Builders / 📋 Builder Directory (live)
// + extra aliases in ⚙️ Lookups. A field only counts when it MATCHES a
// known builder — a generic brokerage is never treated as the builder.
// ============================================================
const TOWNHOME_SHEET_ID = '1S0hvR-NXNOopyuV0NFVA08qSABKf3Krnqjgxhjpnhuk';
const BUILDER_ALIASES_ = {
  'd r horton inc': 'D.R. Horton', 'd.r. horton inc': 'D.R. Horton', 'd.r. horton, inc': 'D.R. Horton',
  'dr horton': 'D.R. Horton', 'd.r. horton': 'D.R. Horton',
  'lennar': 'Lennar', 'lennar homes': 'Lennar', 'lennar homes of utah inc': 'Lennar', 'lennar sales corp': 'Lennar',
  'edgehomes': 'EDGEhomes', 'edge homes': 'EDGEhomes', 'edge realty': 'EDGEhomes',
  'revere homes llc': 'Revere Homes', 'revere homes, llc': 'Revere Homes', 'revere homes': 'Revere Homes',
  'visionary homes': 'Visionary Homes', 'visionary real estate': 'Visionary Homes',
  'keystone construction, ll': 'Keystone Construction', 'keystone construction': 'Keystone Construction', 'keystone brokerage llc': 'Keystone Construction',
  'mcarthur homes': 'McArthur Homes', 'mcarthur realty lc': 'McArthur Homes',
  'richmond american homes': 'Richmond American Homes', 'richmond american homes of utah inc': 'Richmond American Homes',
  'riding homes': 'Riding Homes',
  'salisbury': 'Salisbury Homes', 'salisbury homes': 'Salisbury Homes', 'salisbury homes real estate llc': 'Salisbury Homes',
  'oakwood homes': 'Oakwood Homes', 'flagship homes': 'Flagship Homes', 'georgetown development': 'Georgetown Development',
  'hamlet homes': 'Hamlet Homes', 'hyve homes': 'Hyve Homes', 'hyve homes real estate llc': 'Hyve Homes',
  'jack willam homes llc': 'Jack William Homes', 'jack william homes': 'Jack William Homes',
  'perry mulit-family inc': 'Perry Homes', 'perry multi-family inc': 'Perry Homes', 'perry realty inc': 'Perry Homes', 'perry homes': 'Perry Homes',
  'bori lindon townhomes llc': 'Bori Lindon Townhomes', 'brylee (estates) developm': 'Brylee Estates Development',
  'presidio real estate': 'Presidio Real Estate', 'river run development llc': 'Presidio Real Estate',
  'toll brothers': 'Toll Brothers', 'toll brothers real estate': 'Toll Brothers', 'ivory homes': 'Ivory Homes', 'ivory realty': 'Ivory Homes',
  'woodside homes': 'Woodside Homes', 'holmes homes': 'Holmes Homes', 'fieldstone homes': 'Fieldstone Homes',
  // v47.1
  'arive realty': 'Arive Homes', 'arive homes': 'Arive Homes', 'fieldstone realty llc': 'Fieldstone Homes', 'fieldstone realty': 'Fieldstone Homes',
  'symphony homes llc': 'Symphony Homes', 'symphony homes': 'Symphony Homes', 'edge homes utah llc': 'EDGEhomes',
  'perry multifamily inc': 'Perry Homes', 'perry multifamily': 'Perry Homes', 'ivory homes ltd': 'Ivory Homes'
};
// Phrases searched INSIDE longer text (Remarks, long office names). Specific on purpose.
const BUILDER_PHRASES_ = [
  ['lennar', 'Lennar'], ['d r horton', 'D.R. Horton'], ['dr horton', 'D.R. Horton'], ['edgehomes', 'EDGEhomes'], ['edge homes', 'EDGEhomes'],
  ['toll brothers', 'Toll Brothers'], ['ivory homes', 'Ivory Homes'], ['woodside homes', 'Woodside Homes'], ['holmes homes', 'Holmes Homes'],
  ['fieldstone homes', 'Fieldstone Homes'], ['richmond american', 'Richmond American Homes'], ['destination homes', 'Destination Homes'],
  ['oakwood homes', 'Oakwood Homes'], ['visionary homes', 'Visionary Homes'], ['sego homes', 'Sego Homes'], ['brighton homes', 'Brighton Homes'],
  ['hamlet homes', 'Hamlet Homes'], ['candlelight homes', 'Candlelight Homes'], ['perry homes', 'Perry Homes'], ['arive homes', 'Arive Homes'],
  ['henry walker homes', 'Henry Walker Homes'], ['garbett homes', 'Garbett Homes'], ['david weekley', 'David Weekley Homes'],
  ['pulte homes', 'Pulte Homes'], ['del webb', 'Del Webb'], ['century communities', 'Century Communities'], ['taylor morrison', 'Taylor Morrison'],
  ['revere homes', 'Revere Homes'], ['mcarthur homes', 'McArthur Homes'], ['salisbury homes', 'Salisbury Homes'], ['flagship homes', 'Flagship Homes'],
  ['hyve homes', 'Hyve Homes'], ['riding homes', 'Riding Homes'], ['jack william homes', 'Jack William Homes'], ['keystone construction', 'Keystone Construction'],
  ['symphony homes', 'Symphony Homes'], ['perry multifamily', 'Perry Homes'], ['perry multi family', 'Perry Homes']
];
function stripBuilderKey_(s) { return String(s || '').toLowerCase().replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim(); }

let BUILDER_DICT_ = null;
function builderDict_() {
  if (BUILDER_DICT_) return BUILDER_DICT_;
  const exact = {}, phrases = {}, names = {};
  const addExact = (k, name) => { const key = stripBuilderKey_(k); if (key && name) { exact[key] = name; names[name] = 1; } };
  const addPhrase = (p, name) => { const key = stripBuilderKey_(p); if (key.length >= 5 && name) { phrases[key] = name; names[name] = 1; } };
  Object.keys(BUILDER_ALIASES_).forEach(k => addExact(k, BUILDER_ALIASES_[k]));
  BUILDER_PHRASES_.forEach(p => addPhrase(p[0], p[1]));
  let source = 'built-in list', note = '';
  // shared Townhome sheet (cached 6h)
  let shared = null;
  try { const c = cache_().get('builderShared'); if (c) shared = JSON.parse(c); } catch (e) {}
  if (!shared) {
    try {
      const ts = SpreadsheetApp.openById(TOWNHOME_SHEET_ID);
      shared = { verified: [], dir: [] };
      const vb = ts.getSheetByName('📇 Verified Builders');
      if (vb && vb.getLastRow() > 1) shared.verified = vb.getRange(2, 1, vb.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean);
      const bd = ts.getSheetByName('📋 Builder Directory');
      if (bd && bd.getLastRow() > 1) shared.dir = bd.getRange(2, 1, bd.getLastRow() - 1, 5).getValues()
        .map(r => [String(r[0]).trim(), String(r[2]).trim(), String(r[3]).trim(), String(r[4]).trim()]).filter(r => r[0]);
      try { cache_().put('builderShared', JSON.stringify(shared), 21600); } catch (e) {}
    } catch (e) { note = 'Townhome sheet not reachable (' + e.message + ') — built-in list only'; }
  }
  if (shared) {
    source = 'built-in + Townhome sheet';
    const canon = n => { const k = stripBuilderKey_(n); return exact[k] || Object.keys(names).find(x => stripBuilderKey_(x) === k) || n; };
    const verified = {};
    shared.verified.forEach(n => { const c = canon(n); verified[stripBuilderKey_(c)] = c; names[c] = 1; addPhrase(n, c); });
    // Directory rows only count when the builder is a known/verified builder (keeps brokerages out)
    shared.dir.forEach(r => {
      const c = canon(r[0]);
      const known = verified[stripBuilderKey_(c)] || Object.keys(names).some(x => stripBuilderKey_(x) === stripBuilderKey_(c));
      if (!known) return;
      if (r[1]) addExact(r[1], c);
      if (r[2]) addExact(r[2], c);
    });
  }
  // ⚙️ Lookups extra aliases (E:F)
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(LOOKUPS_TAB);
    if (sh && sh.getLastRow() >= 2 && sh.getLastColumn() >= 6) sh.getRange(2, 5, sh.getLastRow() - 1, 2).getValues().forEach(r => {
      if (String(r[0]).trim() && String(r[1]).trim()) addExact(r[0], String(r[1]).trim());
    });
  } catch (e) {}
  const phraseList = Object.keys(phrases).sort((a, b) => b.length - a.length)
    .map(k => ({ re: new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)'), name: phrases[k] }));
  BUILDER_DICT_ = { exact, phraseList, source, note, nNames: Object.keys(names).length, nAliases: Object.keys(exact).length };
  return BUILDER_DICT_;
}
function matchBuilder_(text, allowExact) {
  const key = stripBuilderKey_(text);
  if (!key) return '';
  const d = builderDict_();
  if (allowExact && d.exact[key]) return d.exact[key];
  for (let i = 0; i < d.phraseList.length; i++) if (d.phraseList[i].re.test(key)) return d.phraseList[i].name;
  return '';
}
// o: {owner, office, remarks, soldOffice}. Returns {name, source}. Caller decides new-con.
function detectBuilder_(o) {
  const tries = [['Owner', o.owner, true], ['Office', o.office, true], ['Public Remarks', o.remarks, false], ['Sold Office', o.soldOffice, true]];
  for (let i = 0; i < tries.length; i++) {
    const hit = matchBuilder_(tries[i][1], tries[i][2]);
    if (hit) return { name: hit, source: tries[i][0] };
  }
  return { name: '', source: '' };
}
// Applies builder rules to one Data row (array) in place. extra = paste-only text (owner/remarks).
function assignBuilderRow_(r, dI, extra) {
  const bI = dI('Builder'), bsI = dI('Builder Source');
  if (bI < 0) return;
  const t = n => { const i = dI(n); return i > -1 ? String(r[i] == null ? '' : r[i]).trim() : ''; };
  if (!isNewCon_(num_(t('Year Built')), t('Construction Status'))) { r[bI] = ''; if (bsI > -1) r[bsI] = ''; return; }
  const det = detectBuilder_({ owner: extra && extra.owner, office: t('Office'), remarks: extra && extra.remarks, soldOffice: t('Sold Office') });
  if (det.name) { r[bI] = det.name; if (bsI > -1) r[bsI] = det.source; return; }
  // keep an earlier confident match (e.g. from Owner/Remarks on a previous paste)
  const cur = t('Builder');
  if (cur && cur !== 'Unknown builder' && !/\(unconfirmed\)$/.test(cur)) return;
  r[bI] = 'Unknown builder'; if (bsI > -1) r[bsI] = '';
}

// ============================================================
// 🗂 HISTORY (hidden, append-only)
// ============================================================
const HISTORY_TAB = '🗂 History';
const HISTORY_HEADERS = ['Event Date', 'Month', 'MLS#', 'Address', 'City', 'Status', 'List Price', 'Sold Price', 'Event', 'Source'];
function ensureHistory_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HISTORY_TAB);
  if (!sh) {
    sh = ss.insertSheet(HISTORY_TAB);
    sh.getRange(1, 1, 1, HISTORY_HEADERS.length).setValues([HISTORY_HEADERS])
      .setFontWeight('bold').setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream);
    sh.setFrozenRows(1);
    sh.getRange('B:B').setNumberFormat('@');
    sh.getRange('C:C').setNumberFormat('@');
    try { sh.hideSheet(); } catch (e) {}
  }
  return sh;
}
function histObjFromRow_(r, dI) {
  const g = n => { const i = dI(n); return i > -1 ? num_(r[i]) : null; };
  const t = n => { const i = dI(n); return i > -1 ? String(r[i] == null ? '' : r[i]).trim() : ''; };
  const d = n => { const i = dI(n); return i > -1 ? toDate_(r[i]) : null; };
  return { mls: t('MLS#'), address: t('Address'), city: t('City'), status: canonStatus_(t('Status')),
    lp: g('List Price'), sp: g('Sold Price'), entry: d('Entry Date'), soldDate: d('Sold Date'),
    dom: g('DOM'), tuc: g('Time Under Contract'), ucDate: d('Under Contract Date'), imported: d('Imported'),
    statusChange: d('Status Change Date'), canceled: d('Canceled Date'), reinstated: d('Reinstated Date') };
}
function histRow_(date, o, status, event, source) {
  return [date, monthKeyOf_(date), o.mls, o.address, o.city, status, o.lp || '', status === 'SOLD' ? (o.sp || '') : '', event, source];
}
// Listing timeline from what MLS already tells us: listed (Entry Date),
// went under contract (UC date, else Entry + DOM, else Sold − TUC), sold.
function deriveEvents_(o, source) {
  const ev = [];
  if (o.entry) ev.push(histRow_(o.entry, o, 'ACTIVE', 'LISTED', source));
  if (o.reinstated && (!o.entry || o.reinstated > o.entry)) ev.push(histRow_(o.reinstated, o, 'ACTIVE', 'REINSTATED', source));
  let contract = o.ucDate ||
    ((o.status === 'UNDER CONTRACT' || o.status === 'BACKUP') && o.statusChange ? o.statusChange : null) ||
    (o.entry && o.dom != null ? addDays_(o.entry, o.dom) : null) ||
    (o.soldDate && o.tuc != null ? addDays_(o.soldDate, -o.tuc) : null);
  if (contract && o.entry && contract < o.entry) contract = null;
  if (o.status === 'SOLD') {
    if (contract && (!o.soldDate || contract <= o.soldDate)) ev.push(histRow_(contract, o, 'UNDER CONTRACT', 'CONTRACT', source));
    if (o.soldDate) ev.push(histRow_(o.soldDate, o, 'SOLD', 'SOLD', source));
  } else if (o.status === 'UNDER CONTRACT' || o.status === 'BACKUP') {
    if (contract) ev.push(histRow_(contract, o, o.status, 'CONTRACT', source));
  } else if (/^OFF-MARKET/.test(o.status)) {
    const off = o.canceled || o.statusChange || (o.imported ? addDays_(o.imported, 1) : new Date());
    ev.push(histRow_(off, o, 'OFF-MARKET', o.canceled ? 'CANCELED' : 'OFF-MARKET (not in later export)', source));
  } else if (/EXPIRED|CANCEL|WITHDRAWN/.test(o.status)) {
    const off = o.canceled || o.statusChange || (o.imported ? addDays_(o.imported, 1) : new Date());
    ev.push(histRow_(off, o, 'OFF-MARKET', o.status, source));
  } else if (o.status === 'EXCLUDED') {
    return [];
  }
  return ev;
}
function appendHistory_(rows) {
  if (!rows || !rows.length) return 0;
  const sh = ensureHistory_();
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, HISTORY_HEADERS.length).setValues(rows);
  return rows.length;
}
// Seeds History once from every Data row (idempotent: only when empty).
function seedHistory_() {
  const sh = ensureHistory_();
  if (sh.getLastRow() > 1) return 0;
  const dataSh = SpreadsheetApp.getActive().getSheetByName('Data');
  if (!dataSh || dataSh.getLastRow() < 2) return 0;
  const v = dataSh.getDataRange().getValues();
  const dCanon = v[0].map(h => canonHeader_(String(h)));
  const dI = n => dCanon.indexOf(n);
  const mI = dI('MLS#'), sI = dI('Status');
  const out = [];
  let earliestActiveImport = null;
  for (let i = 1; i < v.length; i++) {
    if (isHeaderLikeRow_(v[i], mI, sI)) continue;
    const o = histObjFromRow_(v[i], dI);
    if (!o.mls) continue;
    if (o.status !== 'SOLD' && o.imported && (!earliestActiveImport || o.imported < earliestActiveImport)) earliestActiveImport = o.imported;
    deriveEvents_(o, 'seed').forEach(r => out.push(r));
  }
  out.sort((a, b) => a[0] - b[0]);
  if (out.length) sh.getRange(2, 1, out.length, HISTORY_HEADERS.length).setValues(out);
  props_().setProperty('HISTORY_FULL_FROM', earliestActiveImport ? monthKeyOf_(earliestActiveImport) : detectCurrentMonthKey_());
  return out.length;
}
function historyFullFrom_() { return props_().getProperty('HISTORY_FULL_FROM') || ''; }
function readHistory_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(HISTORY_TAB);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, HISTORY_HEADERS.length).getValues()
    .map((r, i) => ({ date: toDate_(r[0]), month: normMonth_(r[1]), mls: String(r[2]).trim(), city: String(r[4]).trim(),
      status: String(r[5]).trim().toUpperCase(), lp: num_(r[6]), event: String(r[8]), source: String(r[9]), seq: i }))
    .filter(e => e.date && e.mls);
}
// Active inventory as of a moment, reconstructed from History.
function activeAsOf_(asOf, cityFilter) {
  const ev = readHistory_();
  if (!ev.length) return null;
  const byMls = {};
  ev.forEach(e => {
    if (e.date >= asOf) return;
    if (cityFilter && cityFilter.length && !marketPred_(cityFilter)(e)) return;
    const cur = byMls[e.mls];
    if (!cur || e.date > cur.date || (e.date.getTime() === cur.date.getTime() && e.seq > cur.seq)) {
      byMls[e.mls] = { date: e.date, seq: e.seq, status: e.status, lp: e.lp != null ? e.lp : (cur ? cur.lp : null) };
    } else if (cur && cur.lp == null && e.lp != null) cur.lp = e.lp;
  });
  const act = Object.keys(byMls).map(k => byMls[k]).filter(x => x.status === 'ACTIVE');
  return { count: act.length, medList: median_(act.map(a => a.lp)) };
}
function priceCutsForMonth_(monthKey, cityFilter) {
  const from = historyFullFrom_();
  if (!from || monthKey < from) return null;
  const cuts = [];
  readHistory_().forEach(e => {
    if (e.month !== monthKey || e.source !== 'import' || e.event.indexOf('PRICE ') !== 0) return;
    if (cityFilter && cityFilter.length && !marketPred_(cityFilter)(e)) return;
    const m = e.event.match(/PRICE\s+([\d.]+)→([\d.]+)/);
    if (m && Number(m[2]) < Number(m[1])) cuts.push((Number(m[1]) - Number(m[2])) / Number(m[1]) * 100);
  });
  return { n: cuts.length, avgPct: cuts.length ? cuts.reduce((a, b) => a + b, 0) / cuts.length : 0 };
}

// ============================================================
// 🧹 STALE LISTINGS → OFF-MARKET (unconfirmed). Never deletes.
// "Stale" = Active/UC/Backup not touched within 6 hours of the newest
// import, so two exports pasted in the same session don't flag each other.
// ============================================================
function findStaleListings_(refTimeMs) {
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getValues();
  const col = mkCol_(v[0]);
  const stI = col('Status'), impI = col('Imported'), mI = col('MLS#');
  if (stI < 0 || impI < 0) return [];
  let ref = refTimeMs;
  if (!ref) {
    ref = 0;
    for (let i = 1; i < v.length; i++) {
      if (isHeaderLikeRow_(v[i], mI, stI)) continue;
      const d = toDate_(v[i][impI]);
      if (d && d.getTime() > ref) ref = d.getTime();
    }
  }
  if (!ref) return [];
  const windowMs = 6 * 60 * 60 * 1000;
  const stale = [];
  for (let i = 1; i < v.length; i++) {
    if (isHeaderLikeRow_(v[i], mI, stI)) continue;
    const st = canonStatus_(v[i][stI]);
    if (st !== 'ACTIVE' && st !== 'UNDER CONTRACT' && st !== 'BACKUP') continue;
    const d = toDate_(v[i][impI]);
    if (!d || d.getTime() < ref - windowMs) stale.push({ sheetRow: i + 1, mls: String(v[i][mI]).trim(), status: st });
  }
  return stale;
}
function applyStaleRelabel_(stale) {
  if (!stale.length) return 0;
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const dCanon = header.map(h => canonHeader_(String(h)));
  const dI = n => dCanon.indexOf(n);
  const stCol = dI('Status') + 1;
  const now = new Date();
  const hist = [];
  stale.forEach(x => {
    const row = sh.getRange(x.sheetRow, 1, 1, header.length).getValues()[0];
    sh.getRange(x.sheetRow, stCol).setValue('OFF-MARKET (unconfirmed)');
    const o = histObjFromRow_(row, dI);
    hist.push(histRow_(now, o, 'OFF-MARKET', x.status + '→OFF-MARKET (not in latest export)', 'import'));
  });
  try { appendHistory_(hist); } catch (e) {}
  return stale.length;
}
// (desktop) interactive version with confirmation
function refreshActiveSnapshot() {
  const ui = ui_();
  if (!ui) throw new Error('This one asks for confirmation — use a computer, or 🚀 Monthly Run (auto-refreshes on a full export).');
  const stale = findStaleListings_(0);
  if (!stale.length) { ui.alert('✅ No stale listings — every Active/UC/Backup row matches the most recent import.'); return 'none stale'; }
  const c = ui.alert('🧹 Refresh Active Snapshot',
    stale.length + ' Active/UC/Backup row(s) were NOT in the most recent import and may be off-market.\n\n' +
    'They will be relabeled "OFF-MARKET (unconfirmed)" and logged in 🗂 History — nothing is deleted.\n\nProceed?', ui.ButtonSet.YES_NO);
  if (c !== ui.Button.YES) return 'cancelled';
  const n = applyStaleRelabel_(stale);
  ui.alert('✅ ' + n + ' row(s) relabeled. Run 1. Import & Build (or 🚀 Monthly Run) to refresh the numbers.');
  return n + ' relabeled';
}

function setGithubToken() {
  const ui = ui_();
  if (!ui) throw new Error('Set the token from a computer.');
  const sp = sharedProps_();
  const r = ui.prompt('🔑 Set GitHub Token', 'Paste your GitHub fine-grained token (github_pat_…).\nNeeds: Repository access (All, or tm-market-update) + Contents: Read and write.\n' +
    (sp ? 'Library mode: saved ONCE for EVERY market sheet (library Script Properties).' : 'Saved in this sheet\'s Script Properties — never in a cell.'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const t = r.getResponseText().trim();
  if (!t) { ui.alert('Nothing saved — the box was empty.'); return; }
  const store = sp || props_();
  store.setProperty('GITHUB_TOKEN', t);
  store.deleteProperty('GITHUB_TOKEN_EXPIRES');
  if (sp) props_().deleteProperty('GITHUB_TOKEN');   // v48.0: a stale per-sheet token can't shadow the shared one
  let test = '';
  try { test = testGithubToken(); } catch (e) { test = 'test failed: ' + e.message; }
  ui.alert('Token saved (…' + t.slice(-4) + ')' + (sp ? ' for every market sheet' : '') + '.\n\nLive test: ' + test);
}

// ============================================================
// v48.1 — 🎥 VIDEO LINK PER REPORT MONTH. Stored as { 'yyyy-MM': url }. Each month's
// page uses its own link; a month with no link falls back to the channel.
// Phone-safe: paste the link in the 🎥 cell on the ▶ Run tab.
// ============================================================
function videoMap_() { try { return JSON.parse(props_().getProperty('VIDEO_URLS') || '{}') || {}; } catch (e) { return {}; } }
function videoUrlFor_(monthKey) { const m = videoMap_(); return (monthKey && m[monthKey]) || ''; }
function saveVideoUrl_(monthKey, url) {
  const m = videoMap_();
  if (url) m[monthKey] = url; else delete m[monthKey];
  props_().setProperty('VIDEO_URLS', JSON.stringify(m));
}
// saves the link for the live month and republishes that month; returns a status line
function setVideoForLiveMonth_(url) {
  const mk = detectFinalizedMonthKey_();
  saveVideoUrl_(mk, url);
  const what = (url ? 'Video link saved for ' : 'Video link cleared for ') + monthLabel_(mk);
  try { return what + ' · republished: ' + publishMonthReport_(mk, 'manual'); }
  catch (e) { return what + ' — ⚠️ but the republish failed: ' + e.message + ' → tick 🚀 Monthly Run to push it live'; }
}
function setVideoLink() {
  const ui = ui_();
  if (!ui) throw new Error('On a phone, paste the link into the 🎥 cell at the bottom of the ▶ Run tab instead.');
  const mk = detectFinalizedMonthKey_();
  const current = videoUrlFor_(mk);
  const r = ui.prompt('🎥 Video link — ' + monthLabel_(mk), 'Paste the video URL for the ' + monthLabel_(mk) + ' report. Leave blank to use your channel (' + CONFIG.youtubeUrl + ').\n' +
    'OK saves it for this month only and republishes the month.\n\n' + (current ? 'Currently: ' + current : 'Currently: channel link'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const url = r.getResponseText().trim();
  if (url && !/^https?:\/\/\S+$/i.test(url)) { ui.alert('That does not look like a link — paste the full https://… address.'); return 'cancelled'; }
  const res = setVideoForLiveMonth_(url);
  refreshVideoCell_();
  ui.alert('🎥 ' + res);
  return res;
}
// one-time: a v48.0 sheet-wide link becomes the link for the current live month
function applyVideoUrl_() {
  try {
    const p = props_(), v = p.getProperty('VIDEO_URL');
    if (!v) return;
    const mk = detectFinalizedMonthKey_();
    if (!videoUrlFor_(mk)) saveVideoUrl_(mk, v);
    p.deleteProperty('VIDEO_URL');
  } catch (e) {}
}
// ▶ Run tab — the 🎥 row sits one row below the last action
function videoRow_() { return 4 + RUN_ACTIONS.length + 1; }
function refreshVideoCell_() {
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName('▶ Run');
    if (!sh) return;
    const mk = detectFinalizedMonthKey_(), row = videoRow_();
    sh.getRange(row, 2).setValue('🎥 Video link — ' + monthLabel_(mk));
    sh.getRange(row, 3).setValue(videoUrlFor_(mk));
  } catch (e) {}
}
function handleVideoCell_(sh, range) {
  const raw = String(range.getValue() == null ? '' : range.getValue()).trim();
  const status = sh.getRange(videoRow_(), 4);
  if (raw && !/^https?:\/\/\S+$/i.test(raw)) { status.setValue('❌ That does not look like a link — paste the full https://… address'); return; }
  status.setValue('⏳ Saving and republishing…');
  SpreadsheetApp.flush();
  let res;
  try {
    adoptSingleMarket_(); ensureV46Migration_();
    res = setVideoForLiveMonth_(raw);
  } catch (err) { res = '❌ ' + err.message; }
  refreshVideoCell_();
  sh.getRange(videoRow_(), 4).setValue((/^❌/.test(res) ? '' : '✅ ') + new Date().toLocaleString() + '  →  ' + res);
  logRun_('🎥 Video link', res, 'cell');
}

function setChatLink() {
  const ui = ui_();
  if (!ui) throw new Error('Set the chat link from a computer.');
  const current = props_().getProperty('CURRENT_CHAT_URL') || '';
  const r = ui.prompt('💬 Set Claude Chat Link', 'Paste the claude.ai URL for this working session.\n\n' + (current ? 'Currently: ' + current : 'Currently: not set'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const url = r.getResponseText().trim();
  if (url) props_().setProperty('CURRENT_CHAT_URL', url); else props_().deleteProperty('CURRENT_CHAT_URL');
  return url ? 'chat link set' : 'chat link cleared';
}

// ============================================================
// 🆕 SET UP NEW MARKET (repurpose a DUPLICATED sheet)
// ============================================================
function setUpNewMarket() {
  // v48.0 — ONE BUTTON on a copied sheet. One question (the market name), no ERASE typing,
  // no per-tab YES/NO. The market is saved FIRST so the sheet is never left without one.
  const ui = ui_();
  if (!ui) throw new Error('🆕 New Market asks for the market name — run it from a computer (menu 📊 Market Report → 🆕 New Market).');
  const ss = SpreadsheetApp.getActive();
  const r = ui.prompt('🆕 New Market — for a COPIED sheet',
    'Market name for this sheet (e.g. Duchesne County). Presets: 1 Traverse Mountain · 2 Lehi · 3 Eagle Mountain · 4 Tooele · 5 West Jordan.\n\n' +
    'OK will: set the market · unlink + trash copied Google Forms · delete Form Responses / scratch / old report tabs · ' +
    'clear the OLD market\'s data, history, estimates and lookups · arm the Run-tab checkboxes · import 📥 Paste if it has data.\n' +
    'Keeps: code, GitHub token, Run Log, the 📥 Paste tab.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const name = r.getResponseText().trim();
  if (!name) { ui.alert('Nothing typed — nothing changed.'); return 'cancelled'; }
  const L = resolveLocation_(name, null);
  const p = props_();
  const done = [];

  // 1. market first
  p.setProperty('LOCATION', JSON.stringify(L));
  applyLocation_();
  done.push('market → ' + L.farmName);

  // 2. copied forms (unlink → trash) and every scratch / old-market tab
  try { const f = removeLinkedForms_(ss); if (f.removed) done.push(f.removed + ' copied form(s) unlinked + trashed'); if (f.problems.length) done.push('⚠️ ' + f.problems.join(' | ')); }
  catch (e) { done.push('⚠️ forms: ' + e.message); }
  const dropped = [];
  let tmp = null;
  try { tmp = ss.insertSheet('tmp_' + Date.now()); } catch (e) {}   // a spreadsheet can never lose its last tab
  ['Data', HISTORY_TAB, LISTING_EST_TAB_NAME_, ACCURACY_TAB, LOOKUPS_TAB, MARKETS_TAB, 'Dashboard', 'Script',
    '📐 CMA Adjustments', '🆚 Compare Script', 'Mid-Month Check'].forEach(n => {
    const sh = ss.getSheetByName(n);
    if (sh) { try { ss.deleteSheet(sh); dropped.push(n); } catch (e) { done.push('⚠️ ' + n + ': ' + e.message); } }
  });
  ss.getSheets().forEach(sh => {
    const n = sh.getName();
    if (isScratchTab_(n) && ss.getSheets().length > 1) { try { ss.deleteSheet(sh); dropped.push(n); } catch (e) { done.push('⚠️ ' + n + ': ' + e.message); } }
  });
  if (dropped.length) done.push('cleared/removed: ' + dropped.join(', '));

  // 3. old-market settings (token, Run Log, Paste kept)
  ['LEAD_FORM_URL', 'VIDEO_URL', 'VIDEO_URLS', 'ACCURACY_PUBLIC', 'DEALS_PUBLIC', 'MARKET_DIR_PUBLIC', 'LAST_VERDICT', 'HISTORY_FULL_FROM', 'LAST_PUBLISH_ACTIVES', 'LAST_CM_OK', 'CURRENT_CHAT_URL', 'MIGRATED_VERSION'].forEach(k => p.deleteProperty(k));
  CONFIG.videoUrl = '';
  try { cache_().remove('stats'); cache_().remove('logoUri'); } catch (e) {}
  try { ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'onLeadSubmit') ScriptApp.deleteTrigger(t); }); } catch (e) {}

  // 4. fresh workbook + armed checkboxes
  setupWorkbook();
  if (tmp) { try { ss.deleteSheet(tmp); } catch (e) {} }
  try {
    ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'onRunEdit') ScriptApp.deleteTrigger(t); });
    ScriptApp.newTrigger('onRunEdit').forSpreadsheet(ss).onEdit().create();
    done.push('Run-tab checkboxes armed');
  } catch (e) { done.push('⚠️ checkbox trigger: ' + e.message + ' — run 🔘 Install Run-Tab Trigger'); }
  p.setProperty('MIGRATED_VERSION', VERSION);
  buildRunTab_();

  // 5. import the paste if it's there
  let imported = '';
  const paste = ss.getSheetByName(PASTE_TAB);
  if (paste && paste.getLastRow() > 1) {
    try { imported = buildStats(); done.push('imported: ' + imported); }
    catch (e) { done.push('⚠️ import: ' + e.message); }
  }
  refreshRunTabHint_();
  const nameWarn = ss.getName().toLowerCase().indexOf(L.farmName.toLowerCase()) === -1 ? '\n• Rename this spreadsheet to include "' + L.farmName + '"' : '';
  ui.alert('🆕 ' + L.farmName + ' is ready.\n\n' + done.join('\n') +
    '\n\nPublishes to: https://' + CONFIG.github.owner + '.github.io/' + CONFIG.github.repo + '/' + CONFIG.github.path.replace(/index\.html$/, '') +
    '\n\nNEXT:' + nameWarn + '\n• ' + (imported ? 'Check the Dashboard, then tick 🚀 Monthly Run' : 'Paste the full residential export into 📥 Paste → tick 🚀 Monthly Run') +
    (tokenInfo_().token ? '' : '\n• 🔑 Set GitHub Token'));
  return L.farmName + ' ready · ' + done.join(' · ');
}

// v48.0 — tabs a copied sheet doesn't need
function isScratchTab_(name) {
  return /^Form Responses \d*$/i.test(name) || /^Copy of /i.test(name) || /^Sheet\d+$/i.test(name) || /^(Solds|Actives)$/i.test(name) ||
    // v48.1 — copied leftovers like "July 2026 of Script", "July 2026of 🆚 Compare Script", "Sept 2026 data", "git hub"
    /^[A-Za-z]{3,9}\.? \d{4}\s*of\b/i.test(name) || /^[A-Za-z]{3,9}\.? \d{4} data$/i.test(name) || /^git\s*-?\s*hub$/i.test(name);
}
// v48.0 — unlink every linked Google Form (restoring it from Trash first if needed) and trash it.
// A tab can't be deleted while a form is linked to it.
function removeLinkedForms_(ss) {
  let removed = 0;
  const problems = [];
  ss.getSheets().forEach(sh => {
    let url = null;
    try { url = sh.getFormUrl(); } catch (e) { url = null; }
    if (!url) return;
    try {
      const m = String(url).match(/\/forms\/d\/(?!e\/)([a-zA-Z0-9_-]{20,})/);
      const id = m ? m[1] : null;
      let file = null;
      if (id) { try { file = DriveApp.getFileById(id); } catch (e) { file = null; } }
      if (file && file.isTrashed()) file.setTrashed(false);
      const form = id ? FormApp.openById(id) : FormApp.openByUrl(url);
      form.removeDestination();
      if (!file) { try { file = DriveApp.getFileById(form.getId()); } catch (e) { file = null; } }
      if (file) file.setTrashed(true);
      removed++;
    } catch (e) { problems.push(sh.getName() + ': ' + e.message); }
  });
  SpreadsheetApp.flush();
  if (removed) Utilities.sleep(1500);
  return { removed, problems };
}

// ---------- token exposure scan ----------
function scanForExposedTokens_() {
  const ss = SpreadsheetApp.getActive();
  const pattern = /gh[po]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{20,}/;
  const hits = [];
  ss.getSheets().forEach(sh => {
    const name = sh.getName();
    if (name === RUN_LOG_TAB || name === HISTORY_TAB || name === 'Data') return;
    const lastRow = sh.getLastRow(), lastCol = sh.getLastColumn();
    if (lastRow < 1 || lastCol < 1) return;
    const vals = sh.getRange(1, 1, Math.min(lastRow, 200), lastCol).getValues();
    for (let r = 0; r < vals.length; r++) for (let c = 0; c < vals[r].length; c++) {
      if (pattern.test(String(vals[r][c]))) hits.push({ sheet: name, a1: sh.getRange(r + 1, c + 1).getA1Notation() });
    }
  });
  return hits;
}

// ============================================================
// ✅ CHECK SETUP
// ============================================================
function checkSetup() {
  ensureDataHeaderCurrent_();
  const p = props_();
  const ss = SpreadsheetApp.getActive();
  let tokenLine;   // v48.0 — live token test (not just "saved")
  try { tokenLine = testGithubToken(); } catch (e) { tokenLine = '✗ test failed: ' + e.message; }
  const form = p.getProperty('LEAD_FORM_URL') || '';
  const trig = triggerNames_();
  let dataLine, citiesLine = '', covLine = '', flagLine = '', builderLine = '', featLines = [], hasSolds = false;
  try {
    const d = scanAll_();
    const mix = {};
    d.solds.forEach(r => { const c = r.city || '?'; mix[c] = (mix[c] || 0) + 1; });
    citiesLine = Object.keys(mix).sort((a, b) => mix[b] - mix[a]).slice(0, 3).map(c => c + ' ' + Math.round(mix[c] / d.solds.length * 100) + '%').join(' · ');
    const newest = d.solds.reduce((m, r) => r.date && (!m || r.date > m) ? r.date : m, null);
    dataLine = d.solds.length + ' solds (newest ' + (newest ? Utilities.formatDate(newest, tz_(), 'MMM d, yyyy') : '—') + ') · ' +
      d.actives.length + ' actives · ' + d.underContract.length + ' UC · ' + d.backup.length + ' backup';
    const cut = new Date(); cut.setMonth(cut.getMonth() - 24);
    const pool = d.solds.filter(r => r.date && r.date >= cut);
    const pct = f => pool.length ? Math.round(pool.filter(f).length / pool.length * 100) + '%' : '—';
    const nc = pool.filter(r => r.isNewCon);
    covLine = 'Field coverage (24-mo solds, n=' + pool.length + '): Main Floor ' + pct(r => r.l1 > 0) + ' · Subdivision ' + pct(r => r.subdivision) +
      ' · Under Contract Date ' + pct(r => r.ucDate) + ' · Concessions ' + pct(r => r.conc != null) +
      ' · Construction Status ' + pct(r => r.constructionStatus) + ' · ADU ' + pct(r => r.aduKnown) +
      ' · Builder (new con) ' + (nc.length ? Math.round(nc.filter(r => r.builder && r.builder !== 'Unknown builder').length / nc.length * 100) + '%' : '—') +
      '\nNew-export fields (v48.1): Property Type ' + pct(r => r.propertyType) + ' · Elementary School ' + pct(r => r.elem) + ' · Sold Terms ' + pct(r => r.soldTerms) +
      ' · Condition flags ' + pct(r => r.condKnown) + ' · Garage/Parking ' + pct(r => r.parkKnown) + ' · Primary Bedroom Floor ' + pct(r => r.primaryKnown) + ' · Lot Facts ' + pct(r => r.lotKnown);
    hasSolds = d.solds.length > 0;
    flagLine = 'Data quality: ' + d.meta.flagged + ' flagged sold row(s) (excluded from models) · ' + d.meta.strayHeaders + ' stray header row(s)' +
      (d.meta.strayHeaders ? ' ⚠️ run 1. Import & Build to remove' : '');
    const allRows = [].concat(d.solds, d.actives, d.underContract, d.backup);
    const unk = {};
    allRows.forEach(r => { if (r.isNewCon && (!r.builder || r.builder === 'Unknown builder')) { const o = r.office || '(no office)'; unk[o] = (unk[o] || 0) + 1; } });
    const uk = Object.keys(unk).sort((a, b) => unk[b] - unk[a]);
    const ncSold24 = pool.filter(r => r.isNewCon).length;
    // v48.0: skip the unmatched-builder list when new construction is too thin to matter
    if (uk.length && ncSold24 >= GATES_.builderListMinN) builderLine = '🏗️ Unmatched new-construction offices (add to the Townhome 📋 Builder Directory or ⚙️ Lookups E:F): ' + uk.slice(0, 10).map(k => k + ' (' + unk[k] + ')').join(', ');
    const cs = {};
    allRows.forEach(r => { if (r.constructionStatus) cs[r.constructionStatus] = (cs[r.constructionStatus] || 0) + 1; });
    if (Object.keys(cs).length) builderLine += (builderLine ? '\n' : '') + 'Construction Status values: ' + Object.keys(cs).sort((a, b) => cs[b] - cs[a]).map(k => csLabel_(k) + ' (' + cs[k] + ')').join(' · ');
    try {
      const st = computeStats_();
      featLines = featureStatus_(st, d).map(f => (f.on ? '✅ ' : '⏳ ') + f.name + ' — ' + f.detail);
    } catch (e) { featLines = ['(features unavailable: ' + e.message + ')']; }
  } catch (e) { dataLine = '✗ ' + e.message; }
  const histSh = ss.getSheetByName(HISTORY_TAB);
  const lines = [
    'Pipeline: ' + VERSION + (isLibraryMode_() ? ' · Library mode (MarketLib)' : ' · Bound script'),
    'Current finalized report month: ' + monthLabel_(detectFinalizedMonthKey_()) + ' (auto-detected)',
    'Video link: ' + (videoUrlFor_(detectFinalizedMonthKey_()) ? '✓ set for ' + monthLabel_(detectFinalizedMonthKey_()) : '— ' + monthLabel_(detectFinalizedMonthKey_()) + ' uses the channel link (paste one in the 🎥 cell on ▶ Run)'),
    hasLocation_()
      ? 'Market: ' + CONFIG.farmName + ' (set ✓) → https://' + CONFIG.github.owner + '.github.io/' + CONFIG.github.repo + '/' + CONFIG.github.path.replace(/index\.html$/, '') +
        (pathPrefix_() ? '  🧪 TEST MODE' : '')
      : 'Market: ⚠️ NOT SET — publishing blocked. Copied sheet → 🆕 New Market; otherwise 📍 Set Location',
    'Scope: ' + (CONFIG.scopeNote || '—') + (locationObj_().cities ? ' · cities: ' + locationObj_().cities.join(', ') : ''),
    'GitHub token: ' + tokenLine,
    'Run-tab trigger: ' + (trig.indexOf('onRunEdit') > -1 ? '✓ installed' : '✗ MISSING — run 🔘 Install Run-Tab Trigger (checkboxes do nothing without it)')
  ];
  if (form) lines.push('Lead form: ✓ live · alert trigger ' + (trig.indexOf('onLeadSubmit') > -1 ? '✓' : '✗ MISSING — rerun 📝 Setup Lead Form'));   // v48.0: no nag when unused
  lines.push(
    'History: ' + (histSh ? Math.max(histSh.getLastRow() - 1, 0) + ' events · month-accurate inventory from ' + (historyFullFrom_() || '—') : '✗ not created'),
    'Raw export copies: ' + ((p.getProperty('RAW_COPY') || 'on') === 'off' ? 'OFF' : 'ON → Drive/MLS Exports/' + CONFIG.farmName),
    'Data: ' + dataLine
  );
  if (citiesLine) lines.push('Data cities: ' + citiesLine);
  if (covLine) lines.push(covLine);
  if (flagLine) lines.push(flagLine);
  if (builderLine) lines.push(builderLine);
  if (featLines.length) { lines.push('— FEATURES (turn on automatically as data arrives) —'); featLines.forEach(l => lines.push(l)); }
  try {
    const markets = readMarkets_();
    if (markets.length) {
      lines.push('Markets: ' + markets.map(m => m.name + ' (' + m.cities.join('/') + ')').join(', '));
      const un = unassignedCities_();
      if (un.length) lines.push('⚠️ UNASSIGNED CITIES: ' + un.map(c => c.city + ' (' + c.count + ')').join(', '));
    }
  } catch (e) {}
  const missingTabs = expectedTabs_().filter(n => !ss.getSheetByName(n));
  if (missingTabs.length) lines.push('⚠️ MISSING TABS: ' + missingTabs.join(', ') + ' — run ⚙️ Setup Workbook (safe, keeps data).');
  const legacy = ss.getSheets().map(sh => sh.getName()).filter(n => isScratchTab_(n) || ['Stats', 'ReadMe', 'Pricing Model', 'Import Log'].indexOf(n) > -1);
  if (legacy.length) lines.push('🧹 Leftover tabs: ' + legacy.join(', ') + (hasSolds
    ? ' — safe to delete by hand (for a Form Responses tab: Tools → Manage form → Unlink form first). Do NOT run 🆕 New Market on this sheet — it has live data and that would erase it'
    : (legacy.some(n => /^Form Responses/i.test(n)) ? ' — copied sheet? 🆕 New Market removes them (forms included)' : ' — safe to delete')));
  try {
    const hits = scanForExposedTokens_();
    if (hits.length) lines.push('🔴 SECURITY: GitHub token text in visible cells at ' + hits.map(h => h.sheet + '!' + h.a1).join(', ') + ' — delete now.');
  } catch (e) {}
  const nm = ss.getName().toLowerCase();
  const nameWords = [CONFIG.farmShort, CONFIG.farmName].concat(String(CONFIG.farmName).split(/\s+/).filter(w => w.length >= 4 && !/^(county|city|mountain|market)$/i.test(w)));   // v48.0: 'Duchesne' matches 'Duchesne County'
  if (hasLocation_() && !nameWords.some(w => nm.indexOf(String(w).toLowerCase()) > -1)) {
    lines.push('⚠️ SHEET NAME MISMATCH: "' + ss.getName() + '" vs config ' + CONFIG.farmName + ' — verify before publishing!');
  }
  return lines.join('\n');
}
// v47.0 — every smart feature: ON / WAITING with the coverage it found.
function featureStatus_(s, raw) {
  const pct = x => Math.round((x || 0) * 100) + '%';
  const all = [].concat(raw.solds, raw.actives, raw.underContract, raw.backup);
  const cov = f => all.length ? all.filter(f).length / all.length : 0;
  const out = [];
  const b = s.builders || {};
  let dict = { source: '—', note: '' };
  try { dict = builderDict_(); } catch (e) {}
  out.push({ name: 'Builder breakdown on report', on: !!b.on, detail: pct(b.coverage) + ' of ' + (b.n || 0) + ' new-con sales identified (needs ' + pct(GATES_.builderCoverage) + ', ' + GATES_.builderMinN + '+ sales) · list: ' + dict.source + (dict.note ? ' — ' + dict.note : '') });
  out.push({ name: 'Construction Status in new-con test', on: cov(r => r.constructionStatus) > 0, detail: pct(cov(r => r.constructionStatus)) + ' of rows (Year Built used otherwise)' });
  out.push({ name: 'Exact dates in 🗂 History', on: cov(r => r.statusChange) > 0, detail: pct(cov(r => r.statusChange)) + ' of rows have Status Change Date (estimated otherwise)' });
  [['SFH', s.cm, GATES_.sfhMinN], ['Attached', s.cmTH, GATES_.thMinN], ['Manufactured', s.cmMFG, GATES_.mfgMinN]].forEach(([lbl, m, need]) => {
    if (!m || !m.ok) { out.push({ name: 'Model (' + lbl + ')', on: false, detail: 'not built — ' + (m ? m.n : 0) + ' of ' + need + ' usable resale sales' }); return; }
    if (m.extra && Object.keys(m.extra).length) out.push({ name: 'Type/feature adjustments (' + lbl + ')', on: true, detail: Object.keys(m.extra).map(k => EXTRA_DEFS_[k].label).join(' · ') });
    const sel = m.selection || {};
    out.push({ name: 'Neighborhood controls (' + lbl + ')', on: /neighborhood/.test(m.spec), detail: sel.nbhd ? pct(sel.nbhd.coverage) + ' Subdivision coverage, ' + sel.nbhd.groups + ' areas with ' + GATES_.nbhdMinGroupN + '+ sales' + (sel.nbhd.eligible ? (/neighborhood/.test(m.spec) ? ' — selected' : ' — eligible, base model won the holdout') : ' — needs ' + pct(GATES_.nbhdCoverage) + ' and 2+ areas') : '' });
    out.push({ name: 'ADU premium (' + lbl + ')', on: /ADU/.test(m.spec), detail: sel.adu ? pct(sel.adu.coverage) + ' ADU coverage, ' + sel.adu.n + ' ADU sales' + (sel.adu.eligible ? (/ADU/.test(m.spec) ? ' — selected' : ' — eligible, not selected') : ' — needs ' + pct(GATES_.aduCoverage) + ' and ' + GATES_.aduMinN + '+ ADU sales') : '' });
    // v48.1 — every other candidate the selection can test
    const wait = [];
    if (sel.elem && !sel.elem.eligible) wait.push('school area (' + pct(sel.elem.coverage) + ' have a school)');
    if (sel.zip && !sel.zip.eligible) wait.push('zip (' + pct(sel.zip.coverage) + ' have a zip)');
    Object.keys(sel.flags || {}).forEach(k => { const fl = sel.flags[k]; if (!fl.eligible) wait.push(EXTRA_DEFS_[k].short + ' (' + pct(fl.coverage) + ' known, ' + fl.n + ' sales)'); });
    if (wait.length) out.push({ name: 'Model candidates waiting for data (' + lbl + ')', on: false, detail: wait.join(' · ') + ' — each needs ' + pct(GATES_.flagCoverage) + '+ coverage and ' + GATES_.flagMinN + '+ sales' });
    out.push({ name: 'Model selection (' + lbl + ')', on: true, detail: selectionNote_(m) });
    if (m.rules) out.push({ name: 'Pricing rules (' + lbl + ')', on: true, detail: rulesLine_(m) });
  });
  const c = s.concessions || {};
  out.push({ name: 'Seller concessions on report', on: !!c.on, detail: pct(c.coverage) + ' of 3-mo sales report concessions (needs ' + pct(GATES_.concCoverage) + ')' });
  const t = s.timeline || {};
  out.push({ name: 'Deal timeline on report', on: !!t.on, detail: 'to-contract ' + pct(t.covContract) + ' · to-close ' + pct(t.covClose) + ' coverage (needs ' + pct(GATES_.timelineCoverage) + ')' });
  const a = s.accuracy || {};
  out.push({ name: 'Public track-record line on cma-rates', on: accuracyPublic_() && !!(a.all && a.all.n >= GATES_.accuracyMinN),
    detail: (accuracyPublic_() ? 'switched ON' : 'switched OFF (private — tick 📊 Toggle Public Accuracy Line to show it)') + ' · ' + ((a.all && a.all.n) || 0) + ' tracked listings closed (needs ' + GATES_.accuracyMinN + ')' });
  let dl = s.deals || (LAST_DEALS_ ? { n: LAST_DEALS_.list.length, pool: LAST_DEALS_.pool } : null);
  if (!dl) { try { const c = JSON.parse(cache_().get('stats') || 'null'); if (c && c.deals) dl = c.deals; } catch (e) {} }
  out.push({ name: 'Worth-a-look listings (private)', on: !!(dl && dl.n), detail: (dl ? dl.n + ' of ' + dl.pool + ' active listings priced well below the model — see the ' + DEALS_TAB_ + ' tab and the Registry report card' : 'run 1. Import & Build to refresh') +
    ' · public count ' + (dealsPublic_() ? 'ON' : 'OFF (tick 🟢 Toggle Public Deal Count to show the count on the report)') });
  let md = null; try { md = marketDirection_(s); } catch (e) {}
  out.push({ name: 'Market direction', on: !!(md && md.code !== 'NA'), detail: (md ? md.label + ' — ' + md.text : 'not available') +
    ' · public section ' + (marketDirPublic_() ? 'ON' : 'OFF (tick 🧭 Toggle Public Market Direction to show it under the Market Index)') + ' · detail on the ' + REPORT_CARD_SHEET_ + ' tab' });
  out.push({ name: 'Guardrails', on: true, detail: (s.cm && s.cm.guards ? Object.keys(s.cm.guards).length : 0) + ' SFH rate(s) flagged' });
  return out;
}
function checkSetupAlert() {
  const result = runLogged_('checkSetup');
  alertIfDesktop_('✅ CHECK SETUP — ' + marketLabel_() + ' (' + VERSION + ')\n\n' + result);
}

// ============================================================
// REGRESSION SOLVERS
// ============================================================
const RIDGE_K = 0.02;
// v48.1 — same math as before (standardized predictors, small L2 penalty, rates rescaled
// back to $/unit), rewritten with plain loops so cross-validation stays fast.
// v48.2 — ridge regression with PRICING RULES built in.
// cons (all optional): chain = column indexes ordered from the highest allowed rate to the
// lowest (main ≥ upper ≥ finished basement ≥ unfinished basement ≥ 0); nonneg / nonpos =
// columns whose rate may not go below / above zero; zero = columns switched off.
// A rule that binds is solved exactly at its limit (the fit is re-solved without that
// freedom), not clipped afterwards — so the other rates adjust to it.
function regressRidge_(rows, n, cons) {
  const m = rows.length;
  if (!m) return null;
  cons = cons || {};
  const chain = cons.chain || [];
  const chainPos = {};
  chain.forEach((c, i) => { chainPos[c] = i; });
  // work columns: chain column i carries the SUM of chain columns 0..i (so its coefficient
  // is the amount by which rate i exceeds rate i+1)
  const zOf = (x, out) => {
    for (let j = 0; j < n; j++) out[j] = x[j];
    let run = 0;
    for (let i = 0; i < chain.length; i++) { run += x[chain[i]]; out[chain[i]] = run; }
    return out;
  };
  const means = new Array(n).fill(0), sds = new Array(n).fill(1);
  const w = new Array(n);
  for (let i = 0; i < m; i++) { zOf(rows[i].x, w); for (let j = 1; j < n; j++) means[j] += w[j]; }
  for (let j = 1; j < n; j++) means[j] /= m;
  const vs = new Array(n).fill(0);
  let ybar = 0;
  for (let i = 0; i < m; i++) {
    zOf(rows[i].x, w);
    for (let j = 1; j < n; j++) { const d = w[j] - means[j]; vs[j] += d * d; }
    ybar += rows[i].y;
  }
  ybar /= m;
  for (let j = 1; j < n; j++) sds[j] = Math.sqrt(vs[j] / m) || 1;
  const A = [];
  for (let a = 0; a < n; a++) A.push(new Array(n + 1).fill(0));
  const z = new Array(n);
  for (let i = 0; i < m; i++) {
    zOf(rows[i].x, w);
    const yc = rows[i].y - ybar;
    z[0] = 1;
    for (let j = 1; j < n; j++) z[j] = (w[j] - means[j]) / sds[j];
    for (let a = 0; a < n; a++) {
      const za = z[a];
      if (za === 0) continue;
      const Aa = A[a];
      Aa[n] += za * yc;
      for (let c = a; c < n; c++) Aa[c] += za * z[c];
    }
  }
  for (let a = 0; a < n; a++) {
    for (let c = 0; c < a; c++) A[a][c] = A[c][a];
    if (a > 0) A[a][a] += RIDGE_K * m;
  }
  const sign = new Array(n).fill(0);
  chain.forEach(c => { sign[c] = 1; });
  (cons.nonneg || []).forEach(c => { if (chainPos[c] == null) sign[c] = 1; });
  (cons.nonpos || []).forEach(c => { sign[c] = -1; });
  const off = new Array(n).fill(false);
  (cons.zero || []).forEach(c => { if (c > 0 && chainPos[c] == null) off[c] = true; });
  const held = [];
  let betaZ = null;
  for (let pass = 0; pass <= n; pass++) {
    const idx = [];
    for (let j = 0; j < n; j++) if (!off[j]) idx.push(j);
    const k = idx.length;
    const S = idx.map(a => { const r = idx.map(c => A[a][c]); r.push(A[a][n]); return r; });
    gaussJordan_(S, k);
    betaZ = new Array(n).fill(0);
    let bad = false;
    for (let q = 0; q < k; q++) { const v = S[q][k] / S[q][q]; if (!isFinite(v)) bad = true; betaZ[idx[q]] = v; }
    if (bad) return null;
    let worst = -1, worstV = 1e-12;
    for (let j = 1; j < n; j++) {
      if (off[j] || !sign[j]) continue;
      const viol = -sign[j] * betaZ[j];
      if (viol > worstV) { worstV = viol; worst = j; }
    }
    if (worst < 0) break;
    off[worst] = true; held.push(worst);
  }
  const g = [0];
  for (let j = 1; j < n; j++) g[j] = betaZ[j] / sds[j];
  g[0] = ybar - g.slice(1).reduce((s, bb, i) => s + bb * means[i + 1], 0);
  const beta = g.slice();
  let run = 0;
  for (let i = chain.length - 1; i >= 0; i--) { run += g[chain[i]]; beta[chain[i]] = run; }
  const out = fitStats_(rows, beta, ybar);
  out.held = held;
  return out;
}
function regress_(rows, n) {
  const XtX = [], Xty = [];
  for (let a = 0; a < n; a++) {
    Xty[a] = rows.reduce((s, r) => s + r.x[a] * r.y, 0);
    XtX[a] = [];
    for (let c = 0; c < n; c++) XtX[a][c] = rows.reduce((s, r) => s + r.x[a] * r.x[c], 0);
  }
  const A = XtX.map((row, i) => row.concat([Xty[i]]));
  gaussJordan_(A, n);
  const beta = A.map((row, i) => row[n] / row[i]);
  if (beta.some(v => !isFinite(v))) return null;
  return fitStats_(rows, beta, rows.reduce((s, r) => s + r.y, 0) / rows.length);
}
function gaussJordan_(A, n) {
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    const tmp = A[c]; A[c] = A[p]; A[p] = tmp;
    for (let r = 0; r < n; r++) {
      if (r !== c && A[c][c]) {
        const f = A[r][c] / A[c][c];
        for (let k = 0; k <= n; k++) A[r][k] -= f * A[c][k];
      }
    }
  }
}
function fitStats_(rows, beta, ybar) {
  const preds = rows.map(r => r.x.reduce((s, x, i) => s + x * beta[i], 0));
  const errs = rows.map((r, i) => Math.abs(r.y - preds[i]) / r.y * 100).sort((a, b) => a - b);
  const ssRes = rows.reduce((s, r, i) => s + Math.pow(r.y - preds[i], 2), 0);
  const ssTot = rows.reduce((s, r) => s + Math.pow(r.y - ybar, 2), 0);
  return { beta, r2: 1 - ssRes / ssTot, medErr: errs[Math.floor(errs.length / 2)] };
}
function corr_(xs, ys) {
  const n = xs.length;
  if (n < 2) return 0;
  const mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { const dx = xs[i] - mx, dy = ys[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
  const denom = Math.sqrt(sxx * syy);
  return denom ? sxy / denom : 0;
}

// ============================================================
// 📐 CMA ADJUSTMENT ENGINE (month-anchored; flagged rows excluded)
// v47.0 — MODEL SELECTION: base model vs. candidates (each only when its data
// clears the coverage gate). v48.1 — scored by CROSS-VALIDATION on every sale
// (not a 3-month holdout); candidates are added one at a time while they help.
// ============================================================
const MONTH_MS_ = 1000 * 60 * 60 * 24 * 30.4368;
const bathUnits_ = r => (r.fb || 0) + 0.75 * (r.tq || 0) + 0.5 * (r.hb || 0);
// v48.1 — model target. Training on price NET of seller concessions was tested on TM and Lehi
// and did not predict better than the sold price itself, so the target stays the sold price
// (which is also what the scorecard compares against). Concessions are recorded per sale instead.
function netPrice_(r) { return r.sp; }
const CMA_SPECS_ = {
  SFH: { names: ['base', 'l1', 'up', 'fin', 'unf', 'acre', 'walk', 'gar', 'age', 'bath', 'time'],
    x: (r, yNow, mAgo) => [1, r.l1, r.up || 0, r.bs * r.bf / 100, r.bs * (1 - r.bf / 100), r.acres || 0, r.walk ? 1 : 0,
      r.gar || 0, yNow - r.yb, bathUnits_(r), mAgo] },
  TH: { names: ['base', 'ag', 'fin', 'unf', 'gar', 'age', 'bath', 'time'],
    x: (r, yNow, mAgo) => [1, r.ag, r.bs * (r.bf || 0) / 100, r.bs * (1 - (r.bf || 0) / 100), r.gar || 0, yNow - r.yb, bathUnits_(r), mAgo] },
  // v48.0 — manufactured / mobile: total living sqft + lot size carry most of the value
  MFG: { names: ['base', 'sqft', 'acre', 'gar', 'age', 'bath', 'time'],
    x: (r, yNow, mAgo) => [1, mfgSqft_(r), r.acres || 0, r.gar || 0, yNow - r.yb, bathUnits_(r), mAgo] }
};
function mfgSqft_(r) { return r.sqft || ((r.ag || 0) + (r.bs || 0)) || 0; }
// v48.0 — structural add-ons a model always carries when its data supports them
// (property-type and feature adjustments). fn() reads a scanAll_ row or a listing.
// v48.1 — entries with `known` are CANDIDATES: each is tested by cross-validation and
// kept only when it lowers the error. sign: 1 = must come out positive to be kept.
const EXTRA_DEFS_ = {
  condo: { label: 'Condo (vs. townhome)', kind: 'flat', fn: r => r.ptype === 'CONDO' ? 1 : 0 },
  twin: { label: 'Twin home (vs. townhome)', kind: 'flat', fn: r => r.ptype === 'TWIN' ? 1 : 0 },
  condoUpper: { label: 'Condo — middle/top floor (vs. main level)', kind: 'flat', fn: r => (r.ptype === 'CONDO' && /middle|top|upper/i.test(r.style || '')) ? 1 : 0 },
  hoa: { label: 'HOA fee (per $1 of monthly fee)', kind: 'per', sign: -1, fn: r => (r.hoaM != null ? r.hoaM : r.hoa) || 0 },
  cabin: { label: 'Cabin (vs. standard home)', kind: 'flat', fn: r => r.ptype === 'CABIN' ? 1 : 0 },
  // v48.1 candidates
  view: { label: 'Valley / lake / city view (vs. none or mountain-only)', short: 'view', kind: 'flat', sign: 1, fn: r => r.viewPrem ? 1 : 0, known: r => r.lotKnown },
  culdesac: { label: 'Cul-de-sac lot', short: 'cul-de-sac', kind: 'flat', sign: 1, fn: r => r.culdesac ? 1 : 0, known: r => r.lotKnown },
  corner: { label: 'Corner lot', short: 'corner lot', kind: 'flat', fn: r => r.corner ? 1 : 0, known: r => r.lotKnown },
  rv: { label: 'RV parking', short: 'RV parking', kind: 'flat', sign: 1, fn: r => r.rv ? 1 : 0, known: r => r.parkKnown },
  updated: { label: 'Updated / remodeled (per listing remarks)', short: 'updated', kind: 'flat', sign: 1, fn: r => r.updated ? 1 : 0, known: r => r.condKnown },
  pool: { label: 'Private pool', short: 'private pool', kind: 'flat', sign: 1, fn: r => r.privPool ? 1 : 0, known: r => r.poolKnown },
  primaryMain: { label: 'Primary bedroom on the main floor', short: 'main-floor primary', kind: 'flat', fn: r => r.primaryMain ? 1 : 0, known: r => r.primaryKnown },
  daylight: { label: 'Daylight-only basement (difference from the walkout rate)', short: 'daylight basement', kind: 'flat', fn: r => r.daylightOnly ? 1 : 0, known: r => !!r.bs },
  bsmtEntrance: { label: 'Basement entrance', short: 'basement entrance', kind: 'flat', fn: r => r.bsmtEntrance ? 1 : 0, known: r => !!r.bs },
  // v48.2 — the straight-line time trend cannot see a recent turn in the market; this candidate measures
  // how far the last 3 months of sales sit above/below that trend. Listings being priced today count as "recent".
  recent: { label: 'Recent market shift (sales in the last 3 months vs. the long-run trend)', short: 'recent 3-month shift', kind: 'flat', fn: r => recentFlag_(r), known: r => true },
  senior: { label: '55+ community', short: '55+', kind: 'flat', fn: r => r.senior ? 1 : 0, known: r => r.seniorKnown }
};
let RECENT_REF_ = null;   // set by cmaRowsFor_ to the model's reference date
function recentFlag_(r) {
  if (!(r.status === 'SOLD' && r.date && r.sp)) return 1;   // a listing being priced now
  return RECENT_REF_ && (RECENT_REF_ - r.date) / MONTH_MS_ <= 3 ? 1 : 0;
}
const FLAG_CANDS_ = {
  SFH: ['recent', 'view', 'culdesac', 'corner', 'rv', 'updated', 'pool', 'primaryMain', 'daylight', 'bsmtEntrance', 'senior'],
  TH: ['recent', 'view', 'updated', 'primaryMain', 'senior'],
  MFG: []
};
// v48.1 — location controls: neighborhood (subdivision / your Section map), elementary-school area, zip
const LOC_KINDS_ = [
  { opt: 'groups', out: 'nbhd', outN: 'nbhdN', label: 'neighborhood', keyFn: r => nbhdKey_(r) },
  { opt: 'elemGroups', out: 'elem', outN: 'elemN', label: 'school area', keyFn: r => String(r.elem || '').trim() },
  { opt: 'zipGroups', out: 'zipAdj', outN: 'zipN', label: 'zip', keyFn: r => String(r.zip || '').trim() }
];
function cmaRowsFor_(data, type, refDate, opts) {
  const yNow = refDate.getFullYear();
  RECENT_REF_ = refDate.getTime();
  return data.map(r => {
    const x = CMA_SPECS_[type].x(r, yNow, (refDate - r.date) / MONTH_MS_);
    if (opts.adu) x.push(r.adu ? 1 : 0);
    LOC_KINDS_.forEach(L => { if (opts[L.opt]) { const k = L.keyFn(r); opts[L.opt].forEach(g => x.push(k === g ? 1 : 0)); } });
    (opts.extra || []).forEach(k => x.push(EXTRA_DEFS_[k].fn(r)));   // v48.0
    return { y: netPrice_(r), x };
  });
}
// v48.1 — column names in the same order cmaRowsFor_ builds them
function specLayout_(type, opts) {
  const names = CMA_SPECS_[type].names.slice();
  if (opts.adu) names.push('adu');
  LOC_KINDS_.forEach(L => (opts[L.opt] || []).forEach(g => names.push(L.out + ':' + g)));
  (opts.extra || []).forEach(k => names.push('x:' + k));
  return names;
}
// v48.0 — sum of a model's extra adjustments for one property
function extraValue_(m, prop) {
  return Object.keys(m.extra || {}).reduce((sum, k) => sum + m.extra[k] * EXTRA_DEFS_[k].fn(prop), 0);
}
// v48.1 — sum of a model's location adjustments for one property
function locValue_(m, prop) {
  return LOC_KINDS_.reduce((sum, L) => sum + ((m[L.out] || {})[L.keyFn(prop)] || 0), 0);
}
// v48.2 — PRICING RULES, built into every fit (dollar and percent models alike):
//  1. order: main floor ≥ upper floors ≥ finished basement ≥ unfinished basement ≥ $0
//     (attached: above-grade ≥ finished basement ≥ unfinished basement ≥ $0)
//  2. anything that adds to a home (lot, walkout, garage, baths, ADU, view, updated, pool …) is never negative
//  3. age is never positive; any other negative must survive the reliability test in settleModel_
const CHAIN_ = { SFH: ['l1', 'up', 'fin', 'unf'], TH: ['ag', 'fin', 'unf'], MFG: [] };
const NONNEG_ = ['acre', 'walk', 'gar', 'bath', 'sqft', 'adu'];
function consFor_(type, opts) {
  const names = specLayout_(type, opts);
  const ix = nm => names.indexOf(nm);
  const pos = a => a.map(ix).filter(i => i > 0);
  const nonneg = pos(NONNEG_);
  const nonpos = pos(['age']);
  names.forEach((nm, i) => {
    if (nm.indexOf('x:') !== 0) return;
    const sg = EXTRA_DEFS_[nm.slice(2)].sign;
    if (sg === 1) nonneg.push(i); else if (sg === -1) nonpos.push(i);   // v48.2.2: a higher HOA fee never ADDS value
  });
  return { chain: pos(CHAIN_[type] || []), nonneg, nonpos, zero: pos(opts.zero || []) };
}
function fitCmaSpec_(data, type, refDate, opts) {
  if (!data.length) return null;
  const rows = cmaRowsFor_(data, type, refDate, opts);
  const f = regressRidge_(rows, rows[0].x.length, consFor_(type, opts));
  return f ? Object.assign(f, { opts }) : null;
}
// v48.1 — CROSS-VALIDATION. Sales are dealt into k rotating groups; each group is
// predicted by a model fit on the others, so every sale is scored out-of-sample.
// mode 'lin' = dollar model, 'log' = percent-based model. Returns the median
// absolute % error and the k sets of rates (used for the trust ranges).
function cvFolds_(n) { return n < 400 ? 10 : 5; }
function cvScore_(data, type, refDate, opts, mode) {
  const k = Math.min(cvFolds_(data.length), data.length);
  if (k < 2) return null;
  const all = cmaRowsFor_(data, type, refDate, opts);
  const p = all[0].x.length;
  const cons = consFor_(type, opts);
  const errs = new Array(all.length), signed = new Array(all.length), betas = [];
  for (let f = 0; f < k; f++) {
    const train = [], hold = [], holdIdx = [];
    for (let i = 0; i < all.length; i++) { if (i % k === f) { hold.push(all[i]); holdIdx.push(i); } else train.push(all[i]); }
    const tr = mode === 'log' ? train.map(r => ({ y: Math.log(r.y), x: r.x })) : train;
    const fit = regressRidge_(tr, p, cons);
    if (!fit) return null;
    const b = fit.beta;
    for (let h = 0; h < hold.length; h++) {
      let xb = 0;
      const x = hold[h].x;
      for (let j = 0; j < p; j++) xb += x[j] * b[j];
      const pred = mode === 'log' ? Math.exp(xb) : xb;
      errs[holdIdx[h]] = Math.abs(hold[h].y - pred) / hold[h].y * 100;
      signed[holdIdx[h]] = pred ? (hold[h].y - pred) / pred * 100 : 0;   // + = sold above the prediction
    }
    betas.push(b);
  }
  return { err: median_(errs), betas, k, rowErrs: errs, rowSigned: signed, ys: all.map(r => r.y) };
}
// groups with locMinGroupN+ sales; when they cover ~everything the largest becomes the reference
function locGroups_(data, keyFn) {
  const counts = {};
  data.forEach(r => { const k = keyFn(r); if (k) counts[k] = (counts[k] || 0) + 1; });
  let groups = Object.keys(counts).filter(k => counts[k] >= GATES_.locMinGroupN).sort((a, b) => counts[b] - counts[a]);
  const covered = groups.reduce((s, g) => s + counts[g], 0);
  // the pooled "everything else" reference needs locMinGroupN sales too — otherwise the largest group becomes the reference
  if (groups.length && data.length - covered < GATES_.locMinGroupN) groups = groups.slice(1);
  return { groups, counts, coverage: data.filter(r => keyFn(r)).length / data.length };
}
function selectCmaSpec_(data, type, cutoff, baseExtra) {
  const n = data.length;
  RECENT_REF_ = cutoff.getTime();   // v48.2.1 — must be set BEFORE the candidates are counted (was set later → "0 recent sales")
  const loc = {};
  LOC_KINDS_.forEach(L => { loc[L.out] = locGroups_(data, L.keyFn); });
  const nbhdCov = data.filter(r => r.subdivision).length / n;
  const nbhdOk = nbhdCov >= GATES_.nbhdCoverage && loc.nbhd.groups.length >= 2;
  const elemOk = loc.elem.coverage >= GATES_.nbhdCoverage && loc.elem.groups.length >= 1;
  const zipOk = loc.zipAdj.coverage >= GATES_.nbhdCoverage && loc.zipAdj.groups.length >= 1;
  const aduCov = data.filter(r => r.aduKnown).length / n;
  const aduN = data.filter(r => r.adu).length;
  const aduOk = aduCov >= GATES_.aduCoverage && aduN >= GATES_.aduMinN && n - aduN >= GATES_.aduMinN;
  const extra = baseExtra || [];   // v48.0: every candidate carries the type/feature adjustments
  const base = { extra };

  // candidate list — each one is { label, col (the coefficient to sign-check), merge(opts) }
  const cands = [];
  const withOpt = (k, v) => o => Object.assign({}, o, { [k]: v });
  if (nbhdOk) cands.push({ label: 'neighborhood', merge: withOpt('groups', loc.nbhd.groups) });
  if (elemOk) cands.push({ label: 'school area', merge: withOpt('elemGroups', loc.elem.groups) });
  if (zipOk) cands.push({ label: 'zip', merge: withOpt('zipGroups', loc.zipAdj.groups) });
  if (aduOk) cands.push({ label: 'ADU', col: 'adu', sign: 1, merge: withOpt('adu', true) });
  const flagInfo = {};
  (FLAG_CANDS_[type] || []).forEach(k => {
    const d = EXTRA_DEFS_[k];
    const known = data.filter(d.known).length / n, yes = data.filter(r => d.fn(r)).length;
    const ok = known >= GATES_.flagCoverage && yes >= GATES_.flagMinN && n - yes >= GATES_.flagMinN;
    flagInfo[k] = { eligible: ok, coverage: known, n: yes };
    if (ok) cands.push({ label: d.short, col: 'x:' + k, sign: d.sign || 0, merge: o => Object.assign({}, o, { extra: (o.extra || []).concat([k]) }) });
  });

  // only the counts of real groups are kept (keeps the cached stats small)
  const bigCounts = c => { const o = {}; Object.keys(c).forEach(k => { if (c[k] >= GATES_.locMinGroupN) o[k] = c[k]; }); return o; };
  const info = { nbhd: { eligible: nbhdOk, coverage: nbhdCov, groups: loc.nbhd.groups.length, counts: bigCounts(loc.nbhd.counts) },
    elem: { eligible: elemOk, coverage: loc.elem.coverage, groups: loc.elem.groups.length, counts: bigCounts(loc.elem.counts) },
    zip: { eligible: zipOk, coverage: loc.zipAdj.coverage, groups: loc.zipAdj.groups.length, counts: bigCounts(loc.zipAdj.counts) },
    adu: { eligible: aduOk, coverage: aduCov, n: aduN }, flags: flagInfo, candidates: [], chosen: 'base', holdoutN: 0, note: '' };

  const medY = median_(data.map(r => r.sp)) || 0;
  // a single-coefficient candidate (ADU, view, …) must have the required sign, the SAME
  // sign in every cross-validation group, and a plausible size (≤ flagMaxShare of the median price)
  const coefOk = (opts, c, cvRes) => {
    if (!c.col) return '';
    const f = fitCmaSpec_(data, type, cutoff, opts);
    if (!f) return 'no fit';
    const i = specLayout_(type, opts).indexOf(c.col);
    if (i < 0) return 'no fit';
    const b = f.beta[i];
    if (c.sign && b * c.sign <= 0) return 'effect not positive';
    if (cvRes && cvRes.betas && cvRes.betas.some(fb => fb[i] * b <= 0)) return 'unstable (changes sign between groups)';
    if (medY && Math.abs(b) > GATES_.flagMaxShare * medY) return 'implausibly large';
    return '';
  };
  let cur = base, curErr = null, cv = cvScore_(data, type, cutoff, base, 'lin');
  const kept = [];
  if (cv) {
    curErr = cv.err;
    info.candidates.push({ label: 'base', err: cv.err, rejected: '' });
    // pass 1 — each candidate alone against base
    cands.forEach(c => {
      const o = c.merge(base);
      const r = cvScore_(data, type, cutoff, o, 'lin');
      c.err = r ? r.err : null;
      c.gain = c.err == null ? -1 : cv.err - c.err;
      if (c.err != null && c.gain > 0) { const why = coefOk(o, c, r); if (why) c.rejected = why; }
    });
    // pass 2 — add them in order of gain; each must still improve the running model
    cands.filter(c => c.err != null && !c.rejected && c.gain > 0).sort((a, b) => b.gain - a.gain).forEach(c => {
      const o = c.merge(cur);
      const r = cvScore_(data, type, cutoff, o, 'lin');
      if (r && r.err != null && curErr - r.err >= GATES_.cvMinGainPts && !coefOk(o, c, r)) { cur = o; curErr = r.err; c.kept = true; kept.push(c.label); }
    });
    cands.forEach(c => info.candidates.push({ label: '+ ' + c.label, err: c.err, rejected: c.rejected || '', kept: !!c.kept }));
    info.note = 'cross-validated — every sale predicted by a model that never saw it (' + cv.k + ' rotating groups, ' + n + ' sales); a candidate must cut the error by ' + GATES_.cvMinGainPts + '+ points';
  } else {
    info.note = 'too few sales to cross-validate — using base';
  }
  info.chosen = 'base' + kept.map(l => ' + ' + l).join('');
  info.cvBase = cv ? cv.err : null;
  info.cvChosen = curErr;
  return { opts: cur, label: info.chosen, info, cvErr: curErr };
}
function cmaExtras_(f, type, sel) {
  const out = { adu: null, nbhd: {}, nbhdN: {}, elem: {}, elemN: {}, zipAdj: {}, zipN: {}, extra: {} };
  const names = specLayout_(type, sel.opts);
  names.forEach((nm, i) => {
    if (nm === 'adu') { out.adu = f.beta[i]; return; }
    if (nm.indexOf('x:') === 0) { out.extra[nm.slice(2)] = f.beta[i]; return; }
    LOC_KINDS_.forEach(L => {
      if (nm.indexOf(L.out + ':') !== 0) return;
      const g = nm.slice(L.out.length + 1);
      out[L.out][g] = f.beta[i];
      out[L.outN][g] = (sel.info[L.out === 'zipAdj' ? 'zip' : L.out].counts || {})[g];
    });
  });
  return out;
}
// v48.2 — RELIABILITY TEST. After selection the model is re-fit until every secondary rate
// (lot, walkout, garage, age, baths, ADU, each type/feature adjustment, each neighborhood /
// school / zip figure) is one the data can defend:
//   · its "likely" range (rate ± 2 standard errors) must not cross zero, and
//   · it must keep the same sign in every cross-validation group.
// A rate that fails is LEFT OUT of the model (so the table, the listing estimates and the
// percent model all agree) and shown as "don't adjust". Square-footage rates are never
// dropped — they obey the order rule instead.
function testableRate_(nm) {
  return ['acre', 'walk', 'gar', 'age', 'bath', 'adu'].indexOf(nm) > -1 || nm.indexOf('x:') === 0 ||
    LOC_KINDS_.some(L => nm.indexOf(L.out + ':') === 0);
}
function settleModel_(data, type, cutoff, sel) {
  RECENT_REF_ = cutoff.getTime();
  let opts = Object.assign({}, sel.opts, { zero: (sel.opts.zero || []).slice() });
  const dropped = [], rough = {};
  const m$ = v => (v < 0 ? '−$' : '$') + Math.round(Math.abs(v)).toLocaleString();
  let f = null, cv = null, se = {}, names = [];
  for (let pass = 0; pass < 6; pass++) {
    f = fitCmaSpec_(data, type, cutoff, opts);
    if (!f) return null;
    cv = cvScore_(data, type, cutoff, opts, 'lin');
    names = specLayout_(type, opts);
    se = {};
    if (!cv) break;
    const k = cv.k;
    names.forEach((nm, j) => {
      const vals = cv.betas.map(b => b[j]);
      const mean = vals.reduce((a, v) => a + v, 0) / k;
      se[nm] = Math.sqrt((k - 1) / k * vals.reduce((a, v) => a + (v - mean) * (v - mean), 0));
    });
    const fails = [];
    names.forEach((nm, j) => {
      if (!testableRate_(nm) || opts.zero.indexOf(nm) > -1 || rough[nm]) return;
      const b = f.beta[j];
      if (b === 0) { fails.push({ nm, why: nm === 'age' ? 'older homes did not sell for less here' : nm === 'x:hoa' ? 'a higher fee did not lower the price here — it tracks newer complexes with more amenities, not the fee itself' : 'the sales show no added value for it', was: null }); return; }
      const lo = b - 2 * se[nm], hi = b + 2 * se[nm];
      if (lo < 0 && hi > 0) fails.push({ nm, why: 'its likely range crosses zero (' + m$(lo) + ' to ' + m$(hi) + ')', was: b });
      else if (cv.betas.some(fb => fb[j] * b <= 0)) fails.push({ nm, why: 'it changes sign between test groups', was: b });
    });
    // A POSITIVE rate with a wide range is kept (and labelled "rough") when leaving it out makes
    // unseen-sale pricing clearly worse — it is doing real work even if its exact size is uncertain.
    // A NEGATIVE rate never gets that pass: it must be clean or it is left out (rule 3).
    const isLocNm = nm => LOC_KINDS_.some(K => nm.indexOf(K.out + ':') === 0);
    // positive area figures are judged together: if pooling them all away prices unseen sales worse, they stay (rough)
    const locPos = fails.filter(x => isLocNm(x.nm) && x.was > 0);
    if (locPos.length) {
      const o2 = Object.assign({}, opts);
      LOC_KINDS_.forEach(K => { if (o2[K.opt]) o2[K.opt] = o2[K.opt].filter(g => !locPos.some(x => x.nm === K.out + ':' + g)); });
      const without = cvScore_(data, type, cutoff, o2, 'lin');
      if (without && without.err - cv.err >= GATES_.roughKeepPts) locPos.forEach(x => {
        const j = names.indexOf(x.nm);
        rough[x.nm] = { lo: f.beta[j] - 2 * se[x.nm], hi: f.beta[j] + 2 * se[x.nm], errWith: cv.err, errWithout: without.err };
      });
    }
    const drops = fails.filter(x => {
      if (rough[x.nm]) return false;
      if (isLocNm(x.nm) || x.was == null || x.was <= 0) return true;
      const without = cvScore_(data, type, cutoff, Object.assign({}, opts, { zero: opts.zero.concat([x.nm]) }), 'lin');
      if (without && without.err - cv.err >= GATES_.roughKeepPts) {
        const j = names.indexOf(x.nm);
        rough[x.nm] = { lo: f.beta[j] - 2 * se[x.nm], hi: f.beta[j] + 2 * se[x.nm], errWith: cv.err, errWithout: without.err };
        return false;
      }
      return true;
    });
    if (!drops.length || pass === 5) break;
    opts = Object.assign({}, opts, { zero: opts.zero.slice() });
    drops.forEach(x => {
      dropped.push(x);
      const L = LOC_KINDS_.filter(K => x.nm.indexOf(K.out + ':') === 0)[0];
      if (L) opts[L.opt] = (opts[L.opt] || []).filter(g => g !== x.nm.slice(L.out.length + 1));
      else opts.zero.push(x.nm);
    });
  }
  const held = (f.held || []).map(i => names[i]).filter(nm => (CHAIN_[type] || []).indexOf(nm) > -1);
  // the unconstrained rates, only for the "what the raw fit said" note when a rule binds
  let free = null;
  if (held.length) {
    try {
      const rows = cmaRowsFor_(data, type, cutoff, opts);
      const c = consFor_(type, opts);
      const ff = regressRidge_(rows, rows[0].x.length, { zero: c.zero });
      if (ff) { free = {}; (CHAIN_[type] || []).forEach(nm => { free[nm] = ff.beta[names.indexOf(nm)]; }); }
    } catch (e) {}
  }
  return { f, cv, opts, se, dropped, rough, held, free, names };
}
// plain-English name of a rate key (spec name)
function rateLabel_(nm) {
  const base = { l1: 'Main floor', up: 'Upper floors', ag: 'Above-grade', fin: 'Finished basement', unf: 'Unfinished basement', sqft: 'Living area',
    acre: 'Lot', walk: 'Walkout', gar: 'Garage', age: 'Age', bath: 'Baths', adu: 'ADU' };
  if (base[nm]) return base[nm];
  if (nm.indexOf('x:') === 0) return (EXTRA_DEFS_[nm.slice(2)] || {}).short || (EXTRA_DEFS_[nm.slice(2)] || {}).label || nm;
  const L = LOC_KINDS_.filter(K => nm.indexOf(K.out + ':') === 0)[0];
  return L ? L.label + ' ' + nm.slice(L.out.length + 1) : nm;
}
// what the pricing rules did to this model — read by the tables, ✅ Check Setup and the Registry
function rulesOf_(type, st, counts) {
  const chain = CHAIN_[type] || [];
  const heldTxt = st.held.map(nm => {
    const i = chain.indexOf(nm);
    return i === chain.length - 1 ? rateLabel_(nm) + ' held at $0' : rateLabel_(chain[i + 1]) + ' held at the ' + rateLabel_(nm).toLowerCase() + ' rate';
  });
  const drop = {};
  st.dropped.forEach(d => { drop[d.nm] = { why: d.why, was: d.was, n: (counts || {})[d.nm] }; });
  const checked = st.names.filter(nm => chain.indexOf(nm) > -1 || testableRate_(nm)).length + st.dropped.filter(d => st.names.indexOf(d.nm) < 0).length;
  const failed = st.dropped.length + st.held.length;
  return { held: st.held, heldTxt, drop, rough: st.rough || {}, checked, passed: checked - failed, free: st.free, k: st.cv ? st.cv.k : null };
}
function rulesLine_(m) {
  const r = m && m.rules;
  if (!r) return '';
  const left = Object.keys(r.drop).map(rateLabel_);
  return r.passed + ' of ' + r.checked + ' rates passed' + (r.heldTxt.length ? ' · held at a limit: ' + r.heldTxt.join('; ') : '') +
    (left.length ? ' · left out (not reliable): ' + left.join(', ') : '') +
    (Object.keys(r.rough || {}).length ? ' · kept but rough: ' + Object.keys(r.rough).map(rateLabel_).join(', ') : '');
}
// out-of-sample bias by sold-price band — shows whether the model itself runs high or low in a price range
function bandBias_(cv) {
  if (!cv || !cv.rowSigned) return [];
  const bands = [['Under $500K', 0, 500000], ['$500–750K', 500000, 750000], ['$750K–1M', 750000, 1000000], ['$1M+', 1000000, Infinity]];
  return bands.map(([label, lo, hi]) => {
    const v = cv.rowSigned.filter((e, i) => cv.ys[i] >= lo && cv.ys[i] < hi);
    return { band: label, n: v.length, bias: v.length ? Math.round(median_(v) * 10) / 10 : null };
  }).filter(x => x.n);
}
// v48.1 — trust ranges and the percent-based (log) model for Listing Estimates when it
// beats the dollar model. v48.2 — both come from the settled (rule-checked) model.
function finishModel_(m, data, type, cutoff, sel, wide, st) {
  const opts = st ? st.opts : sel.opts;
  const cvErr = st && st.cv ? st.cv.err : sel.cvErr;
  m.cvErr = cvErr;
  m.rng = st ? st.se : {};
  m.bandBias = st ? bandBias_(st.cv) : [];
  // v48.2.2 — how the last 3 months of sales sit against the model's own trend line (unseen-sale lean)
  m.recentLean = null;
  if (st && st.cv && st.cv.rowSigned) {
    const v = st.cv.rowSigned.filter((e, i) => data[i] && data[i].date && (cutoff - data[i].date) / MONTH_MS_ <= 3);
    if (v.length) m.recentLean = { n: v.length, bias: Math.round(median_(v) * 10) / 10 };
    // same 3 months a year earlier (the model has no seasonal term, so a normal fall dip shows up here too)
    const y = st.cv.rowSigned.filter((e, i) => { const a = data[i] && data[i].date ? (cutoff - data[i].date) / MONTH_MS_ : -1; return a > 12 && a <= 15; });
    if (m.recentLean && y.length >= 10) { m.recentLean.yoyN = y.length; m.recentLean.yoyBias = Math.round(median_(y) * 10) / 10; }
  }
  m.est = { kind: 'lin', cvLin: cvErr, cvLog: null, maxPrice: GATES_.maxModelPrice };
  try {
    // percent-based model, trained on the wider sample (≤ maxEstPrice); judged on the same
    // ≤ maxModelPrice homes the dollar model is judged on
    const w = (wide && wide.length >= data.length) ? wide : data;
    const cvLog = cvScore_(w, type, cutoff, opts, 'log');
    if (cvLog) {
      const sub = cvLog.rowErrs.filter((e, i) => cvLog.ys[i] <= GATES_.maxModelPrice);
      m.est.cvLog = median_(sub);
      m.est.cvLogAll = cvLog.err;
      if (cvErr != null && m.est.cvLog != null && cvErr - m.est.cvLog >= GATES_.logMinGainPts) {
        const rows = cmaRowsFor_(w, type, cutoff, opts).map(r => ({ y: Math.log(r.y), x: r.x }));
        const f = regressRidge_(rows, rows[0].x.length, consFor_(type, opts));
        if (f) m.est = { kind: 'log', beta: f.beta, opts: opts, refTime: cutoff.getTime(), n: w.length,
          cvLin: cvErr, cvLog: m.est.cvLog, cvLogAll: cvLog.err, maxPrice: w === wide ? GATES_.maxEstPrice : GATES_.maxModelPrice };
      }
    }
  } catch (e) { Logger.log('finishModel_ (' + type + '): ' + e.message); }
  return m;
}
// rate ± 2 standard errors as a "likely" range; key = spec name (e.g. 'l1', 'x:view')
function rngNote_(m, key, rate, perSqft) {
  const se = m && m.rng ? m.rng[key] : null;
  if (se == null || rate == null || !isFinite(se)) return '';
  // v48.2 — square-footage rates cannot go below $0 (rule 2), so their range is not shown below it either
  const lo = perSqft ? Math.max(0, rate - 2 * se) : rate - 2 * se, hi = rate + 2 * se;
  const f = v => perSqft ? (v < 0 ? '−$' : '$') + Math.round(Math.abs(v)) : (v < 0 ? '−$' : '$') + Math.round(Math.abs(v)).toLocaleString();
  return ' · likely ' + f(lo) + ' to ' + f(hi);
}
// v48.0 — which type/feature adjustments a sample can support
function pickExtras_(data, type) {
  const n = k => data.filter(r => EXTRA_DEFS_[k].fn(r)).length;
  const out = [];
  if (type === 'TH') {
    const others = k => data.length - n(k);
    if (n('condo') >= GATES_.attTypeMinN && others('condo') >= GATES_.attTypeMinN) out.push('condo');
    if (n('twin') >= GATES_.attTypeMinN && others('twin') >= GATES_.attTypeMinN) out.push('twin');
    if (out.indexOf('condo') > -1 && n('condoUpper') >= GATES_.attTypeMinN && n('condo') - n('condoUpper') >= GATES_.attTypeMinN) out.push('condoUpper');
    if (data.filter(r => r.hoa != null && r.hoa > 0).length / data.length >= GATES_.hoaCoverage) out.push('hoa');
  }
  if (type === 'SFH' && n('cabin') >= GATES_.cabinMinN) out.push('cabin');
  return out;
}
// v48.1 — one fit per model/cutoff/sample within a run (stats, estimates and Check Setup share it)
const MODEL_MEMO_ = {};
function memoModel_(type, cutoff, data, build) {
  const key = type + '|' + Math.floor(cutoff.getTime() / 864e5) + '|' + data.length + '|' + Math.round(data.reduce((s, r) => s + r.sp, 0));
  if (!MODEL_MEMO_[key]) MODEL_MEMO_[key] = build();
  return MODEL_MEMO_[key];
}
const byDate_ = (a, b) => a.date - b.date;

function cmaModel_(solds, asOfDate) {
  const cutoff = asOfDate || new Date();
  const data = solds.filter(r =>
    r.yb && !r.isNewCon && bucketOf_(r) === 'Site-Built SFH' && r.l1 && r.l1 >= 300 &&
    r.bf != null && r.sp <= GATES_.maxEstPrice && r.date && r.date < cutoff && !r.flags && (r.acres || 0) <= GATES_.maxModelAcres).sort(byDate_);
  const wide = data.slice();
  for (let i = data.length - 1; i >= 0; i--) if (data[i].sp > GATES_.maxModelPrice) data.splice(i, 1);
  if (data.length < GATES_.sfhMinN) return { ok: false, n: data.length, need: GATES_.sfhMinN };
  return memoModel_('SFH', cutoff, data, () => {
    const sel = selectCmaSpec_(data, 'SFH', cutoff, pickExtras_(data, 'SFH'));
    const st = settleModel_(data, 'SFH', cutoff, sel);
    if (!st) return { ok: false, n: data.length };
    const f = st.f, b = f.beta;
    const withB = data.filter(r => r.bs);
    const bathVals = data.map(bathUnits_);
    const ybar = data.reduce((s, r) => s + r.sp, 0) / data.length;
    const timeTrendPerMonth = -b[10];
    const m = Object.assign({
      ok: true, n: data.length, r2: f.r2, medErr: f.medErr, medPrice: median_(data.map(r => r.sp)),
      base: b[0], l1: b[1], up: b[2], fin: b[3], finRaw: st.free ? st.free.fin : b[3], finCapFired: st.held.indexOf('up') > -1,
      unf: b[4], acre: b[5], walk: b[6], gar: b[7], age: b[8],
      bsmtFootCorr: withB.length >= 20 ? corr_(withB.map(r => r.l1), withB.map(r => r.bs)) : null,
      bathRate: b[9], fb: b[9], tq: b[9] * 0.75, hb: b[9] * 0.5,
      bathSizeCorr: corr_(bathVals, data.map(r => r.l1 + (r.up || 0))), bathGarCorr: corr_(bathVals, data.map(r => r.gar || 0)),
      timeTrendPerMonth, timeTrendPctPerYear: ybar ? (timeTrendPerMonth * 12 / ybar) * 100 : null,
      spec: sel.label, selection: sel.info
    }, cmaExtras_(f, 'SFH', { opts: st.opts, info: sel.info }));
    m.rules = rulesOf_('SFH', st, dropCounts_(st, sel, data));
    m.guards = guardrails_(m, 'SFH');
    return finishModel_(m, data, 'SFH', cutoff, sel, wide, st);
  });
}
// sale counts behind each left-out rate (for the "don't adjust" notes)
function dropCounts_(st, sel, data) {
  const out = {};
  st.dropped.forEach(d => {
    const L = LOC_KINDS_.filter(K => d.nm.indexOf(K.out + ':') === 0)[0];
    if (L) { const g = d.nm.slice(L.out.length + 1); out[d.nm] = data.filter(r => L.keyFn(r) === g).length; }
    else if (d.nm.indexOf('x:') === 0) out[d.nm] = data.filter(r => EXTRA_DEFS_[d.nm.slice(2)].fn(r)).length;
    else if (d.nm === 'adu') out[d.nm] = data.filter(r => r.adu).length;
    else if (d.nm === 'walk') out[d.nm] = data.filter(r => r.walk).length;
  });
  return out;
}
function cmaTHModel_(solds, asOfDate) {
  const cutoff = asOfDate || new Date();
  const data = solds.filter(r =>
    r.yb && !r.isNewCon && r.isTH && r.ag && r.ag >= 400 && r.sp <= GATES_.maxEstPrice && r.date && r.date < cutoff && !r.flags).sort(byDate_);
  const wide = data.slice();
  for (let i = data.length - 1; i >= 0; i--) if (data[i].sp > GATES_.maxModelPrice) data.splice(i, 1);
  if (data.length < GATES_.thMinN) return { ok: false, n: data.length, need: GATES_.thMinN };
  return memoModel_('TH', cutoff, data, () => {
    const sel = selectCmaSpec_(data, 'TH', cutoff, pickExtras_(data, 'TH'));
    const st = settleModel_(data, 'TH', cutoff, sel);
    if (!st) return { ok: false, n: data.length };
    const f = st.f, b = f.beta;
    const bathVals = data.map(bathUnits_);
    const ybar = data.reduce((s, r) => s + r.sp, 0) / data.length;
    const timeTrendPerMonth = -b[7];
    const m = Object.assign({
      ok: true, n: data.length, r2: f.r2, medErr: f.medErr, medPrice: median_(data.map(r => r.sp)),
      base: b[0], ag: b[1], fin: b[2], finRaw: st.free ? st.free.fin : b[2], finCapFired: st.held.indexOf('ag') > -1,
      unf: b[3], gar: b[4], age: b[5], bathRate: b[6], fb: b[6], tq: b[6] * 0.75, hb: b[6] * 0.5,
      bathSizeCorr: corr_(bathVals, data.map(r => r.ag)), bathGarCorr: corr_(bathVals, data.map(r => r.gar || 0)),
      timeTrendPerMonth, timeTrendPctPerYear: ybar ? (timeTrendPerMonth * 12 / ybar) * 100 : null,
      spec: sel.label, selection: sel.info
    }, cmaExtras_(f, 'TH', { opts: st.opts, info: sel.info }));
    m.typeN = {}; ATT_TYPES_.forEach(t => { m.typeN[t] = data.filter(r => r.ptype === t).length; });
    m.types = ATT_TYPES_.map(t => ATT_LABEL_[t] + ' ' + m.typeN[t]).join(' · ');
    m.rules = rulesOf_('TH', st, dropCounts_(st, sel, data));
    m.guards = guardrails_(m, 'TH');
    return finishModel_(m, data, 'TH', cutoff, sel, wide, st);
  });
}
// v48.0 — MANUFACTURED / MOBILE model (resale, ≤ maxModelAcres)
function cmaMFGModel_(solds, asOfDate) {
  const cutoff = asOfDate || new Date();
  const data = solds.filter(r =>
    r.yb && !r.isNewCon && r.isMfg && mfgSqft_(r) >= 400 && r.sp <= GATES_.maxModelPrice && r.date && r.date < cutoff && !r.flags &&
    (r.acres || 0) <= GATES_.maxModelAcres).sort(byDate_);
  if (data.length < GATES_.mfgMinN) return { ok: false, n: data.length, need: GATES_.mfgMinN };
  return memoModel_('MFG', cutoff, data, () => {
    const sel = selectCmaSpec_(data, 'MFG', cutoff, []);
    const st = settleModel_(data, 'MFG', cutoff, sel);
    if (!st) return { ok: false, n: data.length, need: GATES_.mfgMinN };
    const f = st.f, b = f.beta;
    const bathVals = data.map(bathUnits_);
    const ybar = data.reduce((s, r) => s + r.sp, 0) / data.length;
    const timeTrendPerMonth = -b[6];
    const m = Object.assign({
      ok: true, n: data.length, r2: f.r2, medErr: f.medErr, medPrice: median_(data.map(r => r.sp)),
      base: b[0], sqft: b[1], acre: b[2], gar: b[3], age: b[4], bathRate: b[5], fb: b[5], tq: b[5] * 0.75, hb: b[5] * 0.5,
      bathSizeCorr: corr_(bathVals, data.map(mfgSqft_)), bathGarCorr: corr_(bathVals, data.map(r => r.gar || 0)),
      timeTrendPerMonth, timeTrendPctPerYear: ybar ? (timeTrendPerMonth * 12 / ybar) * 100 : null,
      spec: sel.label, selection: sel.info
    }, cmaExtras_(f, 'MFG', { opts: st.opts, info: sel.info }));
    m.rules = rulesOf_('MFG', st, dropCounts_(st, sel, data));
    m.guards = guardrails_(m, 'MFG');
    return finishModel_(m, data, 'MFG', cutoff, sel, null, st);
  });
}

// v47.0 — GUARDRAILS: flag implausible rates with a plain reason. Never hidden.
function guardrails_(m, type) {
  const g = {};
  const mp = m.medPrice || 0;
  const $ = v => '$' + Math.round(Math.abs(v)).toLocaleString();
  const nbhdOn = m.nbhd && Object.keys(m.nbhd).length;
  if (mp && m.age != null && Math.abs(m.age) * 10 > 0.15 * mp) {
    g.age = '🟠 LARGE: 10 years of age = ' + $(m.age * 10) + ' (' + Math.round(Math.abs(m.age) * 10 / mp * 100) + '% of median price) — likely absorbing location/quality differences' +
      (nbhdOn ? '' : '; neighborhood controls switch on automatically once Subdivision coverage reaches ' + Math.round(GATES_.nbhdCoverage * 100) + '%');
  }
  (type === 'SFH' ? ['l1', 'up', 'fin', 'gar', 'acre', 'walk', 'bathRate'] : type === 'MFG' ? ['sqft', 'acre', 'gar', 'bathRate'] : ['ag', 'fin', 'gar', 'bathRate']).forEach(k => {
    if (m[k] != null && m[k] < 0) g[k] = '🔴 NEGATIVE — not a reliable rate in this sample; don\'t use it';
  });
  if (m.unf != null && m.fin != null && m.unf > m.fin) g.unf = '🟠 unfinished above finished basement — thin basement data; treat both as rough';
  if (type === 'SFH' && mp && m.acre != null && m.acre * 0.1 > 0.2 * mp) g.acre = '🟠 LARGE: 0.1 acre = ' + $(m.acre * 0.1) + ' — lot size is probably tracking view/location';
  if (m.extra && m.extra.hoa != null && m.extra.hoa > 0) g.hoa = '🟠 POSITIVE — higher HOA showing as higher price usually means amenities/newer complexes, not the fee itself';
  if (m.adu != null && m.adu < 0) g.adu = '🔴 NEGATIVE — not reliable yet';
  return g;
}
function bathConfidence_(cm) {
  const maxCorr = Math.max(Math.abs(cm.bathSizeCorr || 0), Math.abs(cm.bathGarCorr || 0));
  const rTxt = 'r=' + maxCorr.toFixed(2) + ' vs sqft/garage';
  if (maxCorr > 0.6) return { flag: '🟡', note: rTxt + ' — highly correlated with size; likely inflated, verify against real comps' };
  if (maxCorr > 0.4) return { flag: '🟡', note: rTxt + ' — some overlap with size; use with a bit of caution' };
  return { flag: '🟢', note: rTxt + ' — reasonably independent of size/garage' };
}
function guardNote_(m, key, note) { return (m.guards && m.guards[key]) ? m.guards[key] + ' · ' + note : note; }
function nbhdSummary_(m, top) {
  const keys = Object.keys(m.nbhd || {});
  if (!keys.length) return '';
  return keys.sort((a, b) => m.nbhd[b] - m.nbhd[a]).slice(0, top || keys.length)
    .map(k => k + ' ' + (m.nbhd[k] >= 0 ? '+' : '−') + '$' + Math.round(Math.abs(m.nbhd[k])).toLocaleString() + ' (n=' + m.nbhdN[k] + ')').join(' · ');
}
function selectionNote_(m) {
  const sel = m.selection || {};
  const c = (sel.candidates || []).map(x => x.label + (x.err != null ? ' ±' + x.err.toFixed(1) + '%' : ' (no fit)') + (x.kept ? ' ✓' : '') + (x.rejected ? ' (' + x.rejected + ')' : '')).join(' · ');
  const est = m.est ? ' · Listing estimates use the ' + (m.est.kind === 'log' ? 'percent-based model' : 'dollar model') +
    (m.est.cvLog != null && m.est.cvLin != null ? ' (out-of-sample error: dollar ±' + m.est.cvLin.toFixed(1) + '% vs percent ±' + m.est.cvLog.toFixed(1) + '%)' : '') : '';
  return 'Using: ' + (m.spec || 'base') + (c ? ' — out-of-sample error ' + c : '') + (sel.note ? ' (' + sel.note + ')' : '') + est;
}
// ============================================================
// v48.2 — how the pricing rules show up in the tables
// ============================================================
const $K_ = v => (v < 0 ? '−$' : '+$') + Math.round(Math.abs(v)).toLocaleString();
const $R_ = v => (v < 0 ? '−$' : '$') + Math.round(Math.abs(v)).toLocaleString();
const RULES_TEXT_ = 'Rule 1: a basement never prices above above-grade space, and unfinished never above finished. ' +
  'Rule 2: nothing that adds to a home is ever negative. Rule 3: a negative is shown only when the sales justify it ' +
  '(a reason for the direction, negative in every test group, a range that stays below zero). A rate that fails is left out of the model and shown as "don\'t adjust".';
// one table row with the rule outcome applied: left out → "don't adjust"; kept-but-rough → flagged
function ruleRow_(m, key, label, valText, note) {
  const r = m.rules || {};
  const d = (r.drop || {})[key];
  if (d) return [label, '$0 — don\'t adjust', '⚪ NOT RELIABLE in this market — ' + d.why + (d.was != null ? ' (raw fit ' + $K_(d.was) + ')' : '') +
    (d.n != null ? ' · ' + d.n + ' sales' : '') + '. Left out of the model, so the listing estimates do not use it either.'];
  const g = (r.rough || {})[key];
  if (g) return [label, valText, '🟠 ROUGH — its likely range (' + $R_(g.lo) + ' to ' + $R_(g.hi) + ') reaches zero, so treat the size as approximate. Kept because leaving it out priced unseen sales worse (±' +
    g.errWithout.toFixed(1) + '% vs ±' + g.errWith.toFixed(1) + '%).'];
  return [label, valText, note];
}
// plain-English note on every negative rate that passed: why, how to use it in a CMA, the evidence
const NEG_WHY_ = {
  'x:condo': 'condos sell for less than townhomes of the same size, age and garage',
  'x:condoUpper': 'middle- and top-floor condos sell for less than main-level condos (stairs)',
  'x:cabin': 'cabins sell for less than standard homes of the same size and age',
  'x:daylight': 'a daylight-only basement is worth less than a full walkout',
  'x:corner': 'corner lots sold for less than interior lots here (more street exposure)',
  'x:senior': '55+ communities sold for less than open-market homes of the same size here',
  'x:twin': 'twin homes sell for less than townhomes of the same size here'
};
function negNote_(m, key, v) {
  if (v == null || v >= 0 || ((m.rules || {}).drop || {})[key]) return '';
  const a = n => '$' + Math.round(Math.abs(v) * n).toLocaleString();
  const k = m.rules && m.rules.k;
  const ev = ' EVIDENCE: ' + m.n + ' sales in the model' + (k ? ' · negative in all ' + k + ' test groups' : '') + ' · its range stays below zero.';
  if (key === 'age') return ' — WHY NEGATIVE: each extra year of age lowers the price' + (Object.keys(m.nbhd || {}).length ? ' (neighborhood already accounted for)' : '') +
    '. IN A CMA: comp is 10 years OLDER than the subject → add ' + a(10) + ' to the comp; comp is newer → subtract.' + ev;
  if (key === 'x:hoa') return ' — WHY NEGATIVE: each extra $1 of monthly HOA fee lowers the price. IN A CMA: comp\'s fee is $50/mo HIGHER than the subject\'s → add ' + a(50) + ' to the comp; lower → subtract.' + ev;
  if (key === 'x:recent') return ' — WHY NEGATIVE: sales in the last 3 months closed below the long-run trend line — the market has softened. IN A CMA: a comp that sold MORE than 3 months ago → subtract ' + a(1) +
    ' from it (on top of the time trend); comps from the last 3 months need no adjustment.' + ev;
  return ' — WHY NEGATIVE: ' + (NEG_WHY_[key] || 'homes with this sold for less than similar homes without it') + '. IN A CMA: the comp HAS it and the subject does not → add ' + a(1) +
    ' to the comp; the subject has it and the comp does not → subtract ' + a(1) + '; both or neither → no adjustment.' + ev;
}
// basement rows — priced as a share of the above-grade rate, under rule 1
function bsmtRows_(m, topKey, topLabel) {
  const r = m.rules || {}, held = r.held || [], top = m[topKey];
  const share = v => top ? Math.round(v / top * 100) + '% of the ' + topLabel + ' rate' : '';
  const finHeldKey = topKey === 'l1' ? 'up' : 'ag';
  const freeFin = r.free && r.free.fin != null ? ' (the unconstrained fit said $' + Math.round(r.free.fin) + '/sqft)' : '';
  const finNote = held.indexOf(finHeldKey) > -1
    ? '🟠 HELD at the ' + (topKey === 'l1' ? 'upper-floor' : 'above-grade') + ' rate — rule 1: a basement never prices above above-grade space' + freeFin + ' · ' + share(m.fin)
    : '🟢 ' + share(m.fin) + rngNote_(m, 'fin', m.fin, true);
  let unfNote;
  if (held.indexOf('unf') > -1) unfNote = '⚪ the sales show no measurable value for unfinished basement space — don\'t adjust';
  else if (held.indexOf('fin') > -1) unfNote = '🟠 HELD at the finished-basement rate — rule 1: unfinished never prices above finished. The sales here do not separate the two; treat as rough · ' + share(m.unf);
  else unfNote = (m.fin && m.unf > 0.6 * m.fin
    ? '🟠 high for unfinished space (' + Math.round(m.unf / m.fin * 100) + '% of finished)' + (m.bsmtFootCorr != null && m.bsmtFootCorr > 0.7
      ? ' — basement size tracks the main-floor footprint here (r=' + m.bsmtFootCorr.toFixed(2) + '), so part of this figure is footprint value; check it against paired sales' : ' — check it against paired sales')
    : '🟢') + ' · ' + share(m.unf) + rngNote_(m, 'unf', m.unf, true);
  return [
    ['Finished basement sqft', '$' + Math.round(m.fin) + '/sqft', guardNote_(m, 'fin', finNote)],
    ['Unfinished basement sqft', '$' + Math.round(m.unf) + '/sqft', guardNote_(m, 'unf', unfNote)]
  ];
}
// full neighborhood / school-area / zip tables (every area, with its sale count and range)
function locRows_(m) {
  const rows = [];
  const drop = (m.rules || {}).drop || {};
  const titles = { nbhd: 'NEIGHBORHOOD ADJUSTMENTS', elem: 'SCHOOL-AREA ADJUSTMENTS (elementary)', zipAdj: 'ZIP-CODE ADJUSTMENTS' };
  LOC_KINDS_.forEach(L => {
    const d = m[L.out] || {}, nn = m[L.outN] || {};
    const ks = Object.keys(d).sort((a, b) => d[b] - d[a]);
    const out = Object.keys(drop).filter(nm => nm.indexOf(L.out + ':') === 0);
    if (!ks.length && !out.length) return;
    rows.push([titles[L.out], ks.length + ' area' + (ks.length === 1 ? '' : 's') + ' with their own figure' + (out.length ? ' · ' + out.length + ' not reliable' : ''),
      'Each figure = how much more (+) or less (−) a home sells for there than a like-for-like home in the rest of ' + CONFIG.farmName +
      ' (every area without its own line, pooled). IN A CMA: adjust by the DIFFERENCE between the comp\'s figure and the subject\'s — comp\'s area is higher → subtract the difference from the comp; lower → add it. ' +
      'Same area → no adjustment; an area that is not listed counts as $0. A minus sign means the area sells below the pooled rest; it is shown only because it held in every test group and its range stays on one side of zero.']);
    const rough = (m.rules || {}).rough || {};
    ks.forEach(k => rows.push(['   ' + k, $K_(d[k]), (rough[L.out + ':' + k] ? '🟠 ROUGH (range reaches zero; kept because pooling these areas priced unseen sales worse) · ' : '') +
      (nn[k] || '?') + ' sales' + rngNote_(m, L.out + ':' + k, d[k], false)]));
    out.forEach(nm => { const x = drop[nm];
      rows.push(['   ' + nm.slice(L.out.length + 1), '$0 — don\'t adjust', '⚪ ' + (x.n != null ? x.n + ' sales · ' : '') + 'not reliable — ' + x.why + (x.was != null ? ' (raw fit ' + $K_(x.was) + ')' : '') + ' · counted with the pooled rest']); });
  });
  return rows;
}
function cmaRows_(cm, pm) {
  const bc = bathConfidence_(cm);
  const nbhdOn = Object.keys(cm.nbhd || {}).length;
  const held = (cm.rules || {}).held || [];
  const trendNote = cm.timeTrendPctPerYear != null
    ? (cm.timeTrendPctPerYear >= 0 ? '📈 +' : '📉 ') + cm.timeTrendPctPerYear.toFixed(1) + '%/yr — already reflected in every rate above' : '';
  const bathDrop = ((cm.rules || {}).drop || {}).bath;
  const rows = [
    ['L1 (main floor) sqft', '$' + Math.round(cm.l1) + '/sqft', guardNote_(cm, 'l1', '🟢 main-level space typically worth more than upper (rambler premium)') + rngNote_(cm, 'l1', cm.l1, true)],
    ['L2/L3/L4 (upper) sqft', '$' + Math.round(cm.up) + '/sqft', guardNote_(cm, 'up', held.indexOf('l1') > -1 ? '🟠 HELD at the main-floor rate — rule 1 order (upper never above main)' : '🟢') + rngNote_(cm, 'up', cm.up, true)]
  ].concat(bsmtRows_(cm, 'l1', 'main-floor'), [
    ruleRow_(cm, 'walk', 'Walkout/daylight basement', $K_(cm.walk) + ' flat', guardNote_(cm, 'walk', '🟢 applies once') + rngNote_(cm, 'walk', cm.walk, false)),
    ruleRow_(cm, 'gar', 'Garage capacity', $K_(cm.gar) + ' per bay', guardNote_(cm, 'gar', '🟢') + rngNote_(cm, 'gar', cm.gar, false)),
    ruleRow_(cm, 'acre', 'Acres (lot)', $K_(cm.acre) + ' per acre', guardNote_(cm, 'acre', '🟢') + rngNote_(cm, 'acre', cm.acre, false)),
    ruleRow_(cm, 'age', 'Year built', $K_(cm.age) + ' per year of age', guardNote_(cm, 'age', nbhdOn ? '🟢 neighborhood-controlled — measures age itself, not location' : '🟡 use for ±10-yr gaps only') + rngNote_(cm, 'age', cm.age, false) + negNote_(cm, 'age', cm.age)),
    ruleRow_(cm, 'bath', 'Full baths', $K_(cm.fb), guardNote_(cm, 'bathRate', bc.flag + ' ' + bc.note) + rngNote_(cm, 'bath', cm.fb, false)),
    ['¾ baths', bathDrop ? '$0 — don\'t adjust' : $K_(cm.tq), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.75 × full-bath rate'],
    ['½ baths', bathDrop ? '$0 — don\'t adjust' : $K_(cm.hb), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.50 × full-bath rate'],
    ['Bedrooms', '$0', '🔴 do NOT adjust — beds are priced inside sqft']
  ]);
  if (cm.adu != null) rows.push(ruleRow_(cm, 'adu', 'ADU (separate living unit)', $K_(cm.adu) + ' flat', guardNote_(cm, 'adu', '🟢 fit on ' + (cm.selection && cm.selection.adu ? cm.selection.adu.n : '?') + ' ADU sales — applies once') + rngNote_(cm, 'adu', cm.adu, false)));
  extraRows_(cm).forEach(r => rows.push(r));
  rows.push(['Market time trend', cm.timeTrendPctPerYear != null ? (cm.timeTrendPctPerYear >= 0 ? '+' : '') + cm.timeTrendPctPerYear.toFixed(1) + '%/yr' : '—', trendNote]);
  locRows_(cm).forEach(r => rows.push(r));
  return rows;
}
// v48.0 — rows for type/feature adjustments a model carries · v48.2 — rule outcome + negative-value notes
function extraRows_(m) {
  return Object.keys(m.extra || {}).map(k => {
    const d = EXTRA_DEFS_[k], v = m.extra[k], key = 'x:' + k;
    const val = $K_(v) + (d.kind === 'per' ? ' per $1' : ' flat');
    let note = (d.kind === 'per' ? guardNote_(m, k, '🟡 fees are converted to a monthly amount — use only between similar complexes')
      : guardNote_(m, k, d.known ? '🟢 applies once · kept because it lowered the out-of-sample error' : '🟢 applies once')) + rngNote_(m, key, v, false) + negNote_(m, key, v);
    if (k === 'recent' && v > 0) note += ' — sales in the last 3 months closed ABOVE the long-run trend line. IN A CMA: a comp that sold more than 3 months ago → add ' + $R_(v) + ' to it (on top of the time trend).';
    return ruleRow_(m, key, d.label, val, note);
  });
}
// v48.0 — manufactured / mobile table
function cmaRowsMFG_(m) {
  const bc = bathConfidence_(m);
  const bathDrop = ((m.rules || {}).drop || {}).bath;
  const rows = [
    ['Living sqft', '$' + Math.round(m.sqft) + '/sqft', guardNote_(m, 'sqft', '🟢 total finished sqft') + rngNote_(m, 'sqft', m.sqft, true)],
    ruleRow_(m, 'acre', 'Acres (lot)', $K_(m.acre) + ' per acre', guardNote_(m, 'acre', '🟢 land carries much of the value here') + rngNote_(m, 'acre', m.acre, false)),
    ruleRow_(m, 'gar', 'Garage capacity', $K_(m.gar) + ' per bay', guardNote_(m, 'gar', '🟢') + rngNote_(m, 'gar', m.gar, false)),
    ruleRow_(m, 'age', 'Year built', $K_(m.age) + ' per year of age', guardNote_(m, 'age', '🟡 use for ±10-yr gaps') + rngNote_(m, 'age', m.age, false) + negNote_(m, 'age', m.age)),
    ruleRow_(m, 'bath', 'Full baths', $K_(m.fb), guardNote_(m, 'bathRate', bc.flag + ' ' + bc.note) + rngNote_(m, 'bath', m.fb, false)),
    ['¾ baths', bathDrop ? '$0 — don\'t adjust' : $K_(m.tq), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.75 × full-bath rate'],
    ['½ baths', bathDrop ? '$0 — don\'t adjust' : $K_(m.hb), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.50 × full-bath rate'],
    ['Bedrooms', '$0', '🔴 do NOT adjust — beds are priced inside sqft']
  ];
  if (m.adu != null) rows.push(ruleRow_(m, 'adu', 'ADU (separate living unit)', $K_(m.adu) + ' flat', guardNote_(m, 'adu', '🟢 applies once')));
  rows.push(['Market time trend', m.timeTrendPctPerYear != null ? (m.timeTrendPctPerYear >= 0 ? '+' : '') + m.timeTrendPctPerYear.toFixed(1) + '%/yr' : '—', '📈📉 already reflected above']);
  locRows_(m).forEach(r => rows.push(r));
  return rows;
}
// v48.0 — "not enough data yet" line instead of a missing table
function modelWaitNote_(m, what, ppsf, salesInMarket) {
  if (!salesInMarket) return '';
  return what + ': ' + ((m && m.n) || 0) + ' of ' + ((m && m.need) || '?') + ' usable resale sales needed for reliable adjustment rates' +
    (ppsf ? ' — for now use the recent ' + what.toLowerCase() + ' rate of $' + Math.round(ppsf) + '/sqft from the market report' : '') + '.';
}
// v46.0 — this tab now also holds the Pricing Model (old Pricing Model tab removed).
function buildCmaTab_(cm, pm, cmTH, cmMFG, s) {
  const ss = SpreadsheetApp.getActive();
  const b = CONFIG.brand;
  const sh = ss.getSheetByName('📐 CMA Adjustments') || ss.insertSheet('📐 CMA Adjustments');
  sh.clear();
  sh.getRange('A1:C1').merge().setValue('📐 ' + CONFIG.farmName.toUpperCase() + ' CMA ADJUSTMENTS + PRICING MODEL — refits every build · ' + VERSION)
    .setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold').setHorizontalAlignment('center');
  const rows = [];
  if (!cm || !cm.ok) {
    rows.push(['CMA MODEL', 'Not enough model data (' + (cm ? cm.n : 0) + ' usable resale SFH rows; need 60+)', 'Paste more history / check floor sqft coverage in ✅ Check Setup']);
  } else {
    rows.push(['CMA FIELD', 'ADJUSTMENT', 'CONFIDENCE / NOTE']);
    cmaRows_(cm, pm).forEach(r => rows.push(r));
    rows.push(['', '', ''], ['CMA MODEL', 'R² ' + cm.r2.toFixed(3) + ' · median error ±' + cm.medErr.toFixed(1) + '%', cm.n + ' resale SFH sales (flagged rows excluded)']);
    rows.push(['OUT-OF-SAMPLE CHECK', cm.cvErr != null ? 'median error ±' + cm.cvErr.toFixed(1) + '% on sales the model never saw' : '—',
      'the honest accuracy number — each sale predicted by a model fit without it']);
    rows.push(['MODEL SELECTION', cm.spec || 'base', selectionNote_(cm)]);
    rows.push(['LISTING-ESTIMATE MODEL', cm.est && cm.est.kind === 'log' ? 'Percent-based (trained on ' + cm.est.n + ' sales up to $' + (cm.est.maxPrice / 1e6) + 'M)' : 'Dollar model (same as the rates above)',
      cm.est && cm.est.cvLog != null ? 'out-of-sample error on homes ≤ $' + (GATES_.maxModelPrice / 1e6) + 'M: dollar ±' + (cm.est.cvLin != null ? cm.est.cvLin.toFixed(1) : '—') + '% · percent ±' + cm.est.cvLog.toFixed(1) + '% — CMA rates above always stay in fixed dollars' : '']);
    rows.push(['PRICING RULES', rulesLine_(cm), RULES_TEXT_]);
    if ((cm.bandBias || []).length) rows.push(['LEAN BY PRICE (unseen sales)', cm.bandBias.map(x => x.band + ' ' + (x.bias >= 0 ? '+' : '') + x.bias.toFixed(1) + '% (n=' + x.n + ')').join(' · '),
      '+ = homes sold ABOVE the model in that price range, − = below. Shows whether the model itself runs high or low somewhere.']);
  }
  rows.push(['', '', '']);
  if (cm && cm.ok) rows.push(['ANCHOR ESTIMATE', '≈ ' + anchorText_(cm), 'The table above written as one formula — the same model on every page (the separate 5-component model is retired). Typical error ±' +
    (cm.cvErr != null ? cm.cvErr : cm.medErr).toFixed(1) + '% on sales it never saw.']);
  rows.push(['SCOPE', 'Resale single-family ≤ $1.5M, ≤ ' + GATES_.maxModelAcres + ' acres, in ' + CONFIG.farmName + ' only — not luxury' + (cmTH && cmTH.ok ? '' : ', attached homes,') + ' or other areas', 'refits monthly']);
  if (cmTH && cmTH.ok) {
    rows.push(['', '', ''], ['ATTACHED MODEL — townhome / condo / twin (resale)', 'R² ' + cmTH.r2.toFixed(3) + ' · median error ±' + cmTH.medErr.toFixed(1) + '%', cmTH.n + ' sales · ' + (cmTH.types || '')]);
    rows.push(['MODEL SELECTION (attached)', cmTH.spec || 'base', selectionNote_(cmTH)]);
    rows.push(['PRICING RULES (attached)', rulesLine_(cmTH), RULES_TEXT_]);
    cmaRowsTH_(cmTH).forEach(r => rows.push(r));
  } else if (s && s.attSales12) {
    rows.push(['', '', ''], ['ATTACHED MODEL', '⏳ ' + modelWaitNote_(cmTH, 'Attached homes', s.attPpsf12, s.attSales12), '']);
  }
  // v48.0 — manufactured / mobile
  if (cmMFG && cmMFG.ok) {
    rows.push(['', '', ''], ['MANUFACTURED / MOBILE MODEL (resale)', 'R² ' + cmMFG.r2.toFixed(3) + ' · median error ±' + cmMFG.medErr.toFixed(1) + '%', cmMFG.n + ' sales · ≤ ' + GATES_.maxModelAcres + ' acres']);
    rows.push(['MODEL SELECTION (manufactured)', cmMFG.spec || 'base', selectionNote_(cmMFG)]);
    rows.push(['PRICING RULES (manufactured)', rulesLine_(cmMFG), RULES_TEXT_]);
    cmaRowsMFG_(cmMFG).forEach(r => rows.push(r));
  } else if (s && s.mfgSales12) {
    rows.push(['', '', ''], ['MANUFACTURED / MOBILE MODEL', '⏳ ' + modelWaitNote_(cmMFG, 'Manufactured / mobile', s.mfgPpsf12, s.mfgSales12), '']);
  }
  sh.getRange(3, 1, rows.length, 3).setValues(rows);
  sh.getRange(3, 1, 1, 3).setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold');
  for (let i = 1; i < rows.length; i++) {
    if (i % 2 === 0) sh.getRange(3 + i, 1, 1, 3).setBackground(b.cream);
    if (/^(CMA MODEL|PRICING MODEL|ATTACHED|MANUFACTURED|ANCHOR|MODEL SELECTION|OUT-OF-SAMPLE|LISTING-ESTIMATE|PRICING RULES|LEAN BY PRICE|NEIGHBORHOOD ADJ|SCHOOL-AREA ADJ|ZIP-CODE ADJ)/.test(rows[i][0])) sh.getRange(3 + i, 1).setFontWeight('bold');
  }
  sh.setColumnWidth(1, 240).setColumnWidth(2, 360).setColumnWidth(3, 440);
  sh.getRange(3, 3, rows.length, 1).setWrap(true);
}

function buildCmaHtml_(s) {
  const b = CONFIG.brand, cm = s.cm, pm = s.pm;
  const logo = getLogoDataUri_() || LOGO_PUBLIC_URL_;
  const leadUrl = leadFormUrl_() || `mailto:${CONFIG.agentEmail}?subject=CMA request — ${CONFIG.farmName}`;
  const rowsHtml = cmaRows_(cm, pm).map(r => `<div class="kv-row"><span>${r[0]}</span><span><b>${r[1]}</b></span></div><div class="note">${r[2]}</div>`).join('');
  return `<!DOCTYPE html><html><head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${CONFIG.farmName} CMA Adjustment Table | ${CONFIG.agentName}</title>
  <meta name="description" content="What each feature is actually worth in ${CONFIG.farmName} — CMA adjustment rates fit on ${cm.n} resale sales.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="The ${CONFIG.farmShort} Adjustment Table">
  <meta property="og:description" content="Field-by-field CMA rates for ${CONFIG.farmName}, refit on every publish.">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <style>
    :root{--terra:${b.terracotta};--olive:${b.olive};--navy:${b.navy};--camel:${b.camel};--cream:${b.cream}}${contactCss_()}
    *{box-sizing:border-box;margin:0}
    body{font-family:Georgia,serif;background:var(--cream);color:var(--navy)}
    .wrap{max-width:640px;margin:0 auto;padding:20px}
    header{text-align:center;padding:24px 0;border-bottom:3px solid var(--terra)}
    header img{max-height:70px}
    h1{font-size:1.4em;margin-top:10px}
    .updated{color:var(--olive);font-size:.85em;font-style:italic}
    .card{background:#fff;border-radius:12px;padding:18px;margin:16px 0;border-top:4px solid var(--navy)}
    .kicker{font-size:.72em;letter-spacing:.13em;color:var(--olive);font-weight:bold}
    .kv-row{display:flex;justify-content:space-between;gap:10px;font-size:.85em;padding:6px 0 0;border-top:1px solid rgba(107,122,58,.15)}
    .note{font-size:.68em;color:var(--olive);font-style:italic;padding:2px 0 6px}
    .warn{margin-top:12px;border:2px solid var(--terra);border-radius:8px;padding:10px;font-size:.78em;background:rgba(244,237,228,.5)}
    .model-caption{font-size:.65em;color:var(--olive);font-style:italic;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(107,122,58,.3)}
    .cta{display:block;background:var(--terra);color:var(--cream);text-align:center;padding:14px;border-radius:10px;text-decoration:none;margin:12px 0}
    footer{text-align:center;font-size:.72em;color:var(--olive);padding:18px 0}
    .stamp{font-size:.9em;opacity:.75;margin-top:8px;display:block}
  </style></head><body><div class="wrap">
  <header>
    ${logo ? `<img src="${logo}" alt="${CONFIG.agentBrand}">` : ''}
    <h1>The ${CONFIG.farmShort} Adjustment Table</h1>
    <div class="updated">What each feature is actually worth in ${CONFIG.farmName} · fit on ${cm.n} resale sales · Updated ${s.updated}</div>
  </header>
  ${contactTopHtml_()}
  <div class="card">
    <div class="kicker">FIELD-BY-FIELD ADJUSTMENTS (resale single-family)</div>
    ${rowsHtml}
    <div class="model-caption">Rates reflect all sales through ${s.reportMonth} — this month's own fit, preserved in the archive for comparison.</div>
  </div>
  ${s.cmTH && s.cmTH.ok ? `<div class="card">
    <div class="kicker">ATTACHED HOMES — TOWNHOME / CONDO / TWIN (resale)</div>
    ${cmaRowsTH_(s.cmTH).map(r => `<div class="kv-row"><span>${r[0]}</span><span><b>${r[1]}</b></span></div><div class="note">${r[2]}</div>`).join('')}
    <div class="note">Model: R² ${s.cmTH.r2.toFixed(2)} · median error ±${s.cmTH.medErr.toFixed(1)}% · ${s.cmTH.n} resale attached sales${s.cmTH.types ? ' (' + s.cmTH.types + ')' : ''}</div>
  </div>` : (s.attSales12 ? `<div class="card"><div class="kicker">ATTACHED HOMES — TOWNHOME / CONDO / TWIN</div>
    <div class="note" style="font-size:.8em">⏳ ${modelWaitNote_(s.cmTH, 'Attached homes', s.attPpsf12, s.attSales12)}</div></div>` : '')}
  ${s.cmMFG && s.cmMFG.ok ? `<div class="card">
    <div class="kicker">MANUFACTURED / MOBILE HOMES (resale)</div>
    ${cmaRowsMFG_(s.cmMFG).map(r => `<div class="kv-row"><span>${r[0]}</span><span><b>${r[1]}</b></span></div><div class="note">${r[2]}</div>`).join('')}
    <div class="note">Model: R² ${s.cmMFG.r2.toFixed(2)} · median error ±${s.cmMFG.medErr.toFixed(1)}% · ${s.cmMFG.n} resale manufactured/mobile sales · parcels ≤ ${GATES_.maxModelAcres} acres</div>
  </div>` : (s.mfgSales12 ? `<div class="card"><div class="kicker">MANUFACTURED / MOBILE HOMES</div>
    <div class="note" style="font-size:.8em">⏳ ${modelWaitNote_(s.cmMFG, 'Manufactured / mobile', s.mfgPpsf12, s.mfgSales12)}</div></div>` : '')}
  ${cm && cm.ok ? `<div class="card">
    <div class="kicker">📐 ANCHOR ESTIMATE FORMULA</div>
    <div class="kv-row"><span>Value ≈</span><span><b>${anchorText_(cm)}</b></span></div>
    <div class="note">The table above written as one formula — the same model on every page. Anchor the estimate first, then adjust each comp to the subject with the table.</div>
  </div>` : ''}
  <div class="card">
    <div class="kicker">MODEL QUALITY & SCOPE</div>
    ${s.modelFallback && s.modelFallback.cm ? `<div class="warn">⚠️ Not enough ${CONFIG.farmName}-only resale sales yet — this table uses the full combined data pool.</div>` : ''}
    <div class="kv-row"><span>Accuracy</span><span><b>R² ${cm.r2.toFixed(2)} · median error ±${cm.medErr.toFixed(1)}%</b></span></div>
    <div class="kv-row"><span>Sample</span><span><b>${cm.n} resale SFH sales · rolling window</b></span></div>
    <div class="kv-row"><span>Model used</span><span><b>${cm.spec || 'base'}</b></span></div>
    <div class="note">${selectionNote_(cm)}</div>
    ${cm.rules ? `<div class="kv-row"><span>Pricing rules</span><span><b>${cm.rules.passed} of ${cm.rules.checked} rates passed</b></span></div>
    <div class="note">${rulesLine_(cm)}. ${RULES_TEXT_}</div>` : ''}
    ${accuracyPublic_() && s.accuracy && s.accuracy.all && s.accuracy.all.n >= GATES_.accuracyMinN ? `<div class="kv-row"><span>Track record</span><span><b>Estimates within ±${(s.accuracy.recent.n ? s.accuracy.recent : s.accuracy.all).medAbs.toFixed(1)}% of the actual sold price (median)</b></span></div>
    <div class="note">Every active listing gets an estimate each month BEFORE it sells; ${s.accuracy.all.n} have since closed. Bias ${(s.accuracy.all.bias >= 0 ? '+' : '') + s.accuracy.all.bias.toFixed(1)}% (+ = sold above estimate).</div>` : ''}
    ${cm.timeTrendPctPerYear != null ? `<div class="kv-row"><span>Market trend</span><span><b>${cm.timeTrendPctPerYear >= 0 ? '📈 +' : '📉 '}${cm.timeTrendPctPerYear.toFixed(1)}%/yr</b> — fit into every rate above</span></div>` : ''}
    <div class="warn">🚫 Scope: resale ≤ $1.5M and ≤ ${GATES_.maxModelAcres} acres in ${CONFIG.farmName} only. Do not stretch to luxury, ranch/farm parcels${s.cmTH && s.cmTH.ok ? '' : ', attached homes'}${s.cmMFG && s.cmMFG.ok ? '' : ', manufactured homes'} or other areas. Rates refit monthly from MLS sold data.</div>
  </div>
  <a class="cta" href="../">← Full ${CONFIG.farmName} market report</a>
  <a class="cta" style="background:var(--olive)" href="${leadUrl}">Need the exact number? Request a CMA →</a>
  ${contactMidHtml_('Pricing a home in ' + CONFIG.farmName + '? Get the exact number from ' + contactInfo_().first + '.')}
  ${contactCardHtml_(leadUrl)}
  <footer>Model-derived adjustment rates — not an appraisal. Utah is a non-disclosure state; sold data from MLS records available to licensed agents. · Equal Housing Opportunity
  <span class="stamp">${buildStamp_()}</span></footer>
  </div>${contactStickyHtml_()}</body></html>`;
}

function cmaRowsTH_(m) {
  const bc = bathConfidence_(m);
  const nbhdOn = Object.keys(m.nbhd || {}).length;
  const bathDrop = ((m.rules || {}).drop || {}).bath;
  const rows = [
    ['Above-grade sqft', '$' + Math.round(m.ag) + '/sqft', guardNote_(m, 'ag', '🟢') + rngNote_(m, 'ag', m.ag, true)]
  ].concat(bsmtRows_(m, 'ag', 'above-grade'), [
    ruleRow_(m, 'gar', 'Garage capacity', $K_(m.gar) + ' per bay', guardNote_(m, 'gar', '🟢 garages matter in TH') + rngNote_(m, 'gar', m.gar, false)),
    ruleRow_(m, 'age', 'Year built', $K_(m.age) + ' per year of age', guardNote_(m, 'age', nbhdOn ? '🟢 neighborhood-controlled' : '🟡 use for ±10-yr gaps') + rngNote_(m, 'age', m.age, false) + negNote_(m, 'age', m.age)),
    ruleRow_(m, 'bath', 'Full baths', $K_(m.fb), guardNote_(m, 'bathRate', bc.flag + ' ' + bc.note) + rngNote_(m, 'bath', m.fb, false)),
    ['¾ baths', bathDrop ? '$0 — don\'t adjust' : $K_(m.tq), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.75 × full-bath rate'],
    ['½ baths', bathDrop ? '$0 — don\'t adjust' : $K_(m.hb), bathDrop ? '⚪ follows the full-bath rate' : bc.flag + ' = 0.50 × full-bath rate'],
    ['Bedrooms', '$0', '🔴 do NOT adjust — beds are priced inside sqft']
  ]);
  if (m.adu != null) rows.push(ruleRow_(m, 'adu', 'ADU (separate living unit)', $K_(m.adu) + ' flat', guardNote_(m, 'adu', '🟢 applies once')));
  extraRows_(m).forEach(r => rows.push(r));   // v48.0: condo / twin / floor / HOA
  rows.push(['Market time trend', m.timeTrendPctPerYear != null ? (m.timeTrendPctPerYear >= 0 ? '+' : '') + m.timeTrendPctPerYear.toFixed(1) + '%/yr' : '—', '📈📉 already reflected above']);
  locRows_(m).forEach(r => rows.push(r));
  return rows;
}

// ============================================================
// 🎯 LISTING ESTIMATES — monthly estimate for every Active/UC/Backup,
// closed out automatically when the property sells.
// v46.0: Report Month stored as TEXT and compared normalized, so a
// re-run in the same month updates instead of duplicating.
// ============================================================
const LISTING_EST_TAB_NAME_ = '🎯 Listing Estimates';
const LISTING_EST_TAB = LISTING_EST_TAB_NAME_;
const LISTING_EST_HEADERS = ['MLS#', 'Address', 'City', 'Market', 'Status', 'Style', 'Report Month', 'Run Date',
  'Beds', 'Baths', 'SqFt', 'Year Built', 'List Price', 'Estimated Value', 'Model', 'Model R²', 'Note',
  'Estimate vs List $', 'Estimate vs List %',
  'Change vs Prior Month $', 'Change vs Prior Month %', 'Change vs Original $', 'Change vs Original %',
  'Original Estimate', 'Original Report Month',
  'Final Sold Price', 'Final Sold Date', 'Variance vs Original at Sale %', 'Variance vs Most Recent Estimate at Sale %',
  // v48.1 — appended (never reordered): which pipeline version / model made this estimate, and the sale's concessions
  'Model Version', 'Estimate Basis', 'Final Concessions',
  // v48.2.2 — appended: 🟢 when an ACTIVE listing is priced well below the model's value (see the 🟢 Worth a Look tab)
  'Deal Flag'];
const LE_FINAL_COLS_ = ['Final Sold Price', 'Final Sold Date', 'Variance vs Original at Sale %', 'Variance vs Most Recent Estimate at Sale %', 'Final Concessions'];

function styleBucket_(styleText) {
  // v48.0 — driven by propType_ (twins now count as attached; cabins stay in the SFH model with a cabin adjustment)
  const t = propType_(styleText);
  if (t === 'MFG') return 'Manufactured/Mobile';
  if (isAttType_(t)) return 'Townhouse/Condo';
  return 'Site-Built SFH';
}

// v48.1 — the percent-based model's value for one property (null when that model isn't in use)
function logEstimate_(m, type, prop) {
  if (!m || !m.est || m.est.kind !== 'log') return null;
  try {
    const ref = new Date(m.est.refTime);
    const row = cmaRowsFor_([Object.assign({}, prop, { date: ref, sp: 1, conc: null })], type, ref, m.est.opts)[0];
    let xb = 0;
    for (let i = 0; i < row.x.length; i++) xb += (row.x[i] || 0) * m.est.beta[i];
    const v = Math.exp(xb);
    return isFinite(v) && v > 0 ? v : null;
  } catch (e) { return null; }
}
function estimateValue_(prop, cm, cmTH, cmMFG) {
  const yNow = new Date().getFullYear();
  const bucket = bucketOf_(prop);
  if (prop.isNewCon) return { value: null, model: 'none', r2: null, note: 'not modeled — new construction' };
  if ((prop.acres || 0) > GATES_.maxModelAcres) return { value: null, model: 'none', r2: null, note: 'not modeled — over ' + GATES_.maxModelAcres + ' acres (ranch/farm parcel)' };
  const bf = prop.bf != null ? prop.bf : 0, bs = prop.bs || 0;
  const bath = (prop.fb || 0) + 0.75 * (prop.tq || 0) + 0.5 * (prop.hb || 0);
  // v48.1 — use the percent-based value when that model won the test; flag values past the model's range
  const finish = (m, type, dollarValue, model, note) => {
    const lg = logEstimate_(m, type, prop);
    const value = Math.round(lg != null ? lg : dollarValue);
    const maxP = (m.est && m.est.maxPrice) || GATES_.maxModelPrice;
    const range = value > maxP ? 'above the model\'s price range ($' + (maxP / 1e6) + 'M) — rough' : '';
    return { value, model, r2: m.r2, basis: lg != null ? 'percent' : 'dollar', note: [note, range].filter(Boolean).join(' · ') };
  };
  if (bucket === 'Manufactured/Mobile') {   // v48.0
    if (!cmMFG || !cmMFG.ok) return { value: null, model: 'none', r2: null, note: 'not modeled — manufactured/mobile model needs ' + GATES_.mfgMinN + ' sales (' + ((cmMFG && cmMFG.n) || 0) + ' so far)' };
    if (mfgSqft_(prop) < 400) return { value: null, model: 'none', r2: null, note: 'not modeled — missing sqft' };
    if (!prop.yb) return { value: null, model: 'none', r2: null, note: 'not modeled — missing year built' };
    const value = cmMFG.base + cmMFG.sqft * mfgSqft_(prop) + cmMFG.acre * (prop.acres || 0) + cmMFG.gar * (prop.gar || 0) +
      cmMFG.age * (yNow - prop.yb) + cmMFG.bathRate * bath + (cmMFG.adu || 0) * (prop.adu ? 1 : 0) + locValue_(cmMFG, prop);
    return finish(cmMFG, 'MFG', value, 'MFG', '');
  }
  if (bucket === 'Site-Built SFH') {
    if (!cm || !cm.ok) return { value: null, model: 'none', r2: null, note: 'not modeled — CMA model unavailable' };
    if (!prop.l1 || prop.l1 < 300) return { value: null, model: 'none', r2: null, note: 'not modeled — missing main floor sqft' };
    if (!prop.yb) return { value: null, model: 'none', r2: null, note: 'not modeled — missing year built' };
    const value = cm.base + cm.l1 * prop.l1 + cm.up * (prop.up || 0) + cm.fin * (bs * bf / 100) + cm.unf * (bs * (1 - bf / 100)) +
      cm.acre * (prop.acres || 0) + cm.walk * (prop.walk ? 1 : 0) + cm.gar * (prop.gar || 0) + cm.age * (yNow - prop.yb) + cm.bathRate * bath +
      (cm.adu || 0) * (prop.adu ? 1 : 0) + locValue_(cm, prop) + extraValue_(cm, prop);
    return finish(cm, 'SFH', value, 'SFH', prop.isCabin && !(cm.extra && cm.extra.cabin != null) ? 'cabin priced as a standard home — too few cabin sales for a cabin adjustment' : '');
  }
  if (!cmTH || !cmTH.ok) return { value: null, model: 'none', r2: null, note: 'not modeled — attached model needs ' + GATES_.thMinN + ' sales (' + ((cmTH && cmTH.n) || 0) + ' so far)' };
  if (!prop.ag || prop.ag < 400) return { value: null, model: 'none', r2: null, note: 'not modeled — missing above-grade sqft' };
  if (!prop.yb) return { value: null, model: 'none', r2: null, note: 'not modeled — missing year built' };
  const value = cmTH.base + cmTH.ag * prop.ag + cmTH.fin * (bs * bf / 100) + cmTH.unf * (bs * (1 - bf / 100)) +
    cmTH.gar * (prop.gar || 0) + cmTH.age * (yNow - prop.yb) + cmTH.bathRate * bath +
    (cmTH.adu || 0) * (prop.adu ? 1 : 0) + locValue_(cmTH, prop) + extraValue_(cmTH, prop);
  return finish(cmTH, 'TH', value, 'TH', '');
}

function ensureListingEstTab_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(LISTING_EST_TAB);
  if (sh) {
    if (String(sh.getRange(1, 1).getValue()).trim() === 'MLS#') {
      // v48.1 — new columns are appended to an existing tab (data stays put)
      const W = LISTING_EST_HEADERS.length;
      if (sh.getMaxColumns() < W) sh.insertColumnsAfter(sh.getMaxColumns(), W - sh.getMaxColumns());
      if (String(sh.getRange(1, W).getValue()).trim() !== LISTING_EST_HEADERS[W - 1]) {
        sh.getRange(1, 1, 1, W).setValues([LISTING_EST_HEADERS])
          .setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
      }
      return sh;
    }
    ss.deleteSheet(sh);
  }
  sh = ss.insertSheet(LISTING_EST_TAB);
  sh.setTabColor(CONFIG.brand.terracotta);
  sh.getRange(1, 1, 1, LISTING_EST_HEADERS.length).setValues([LISTING_EST_HEADERS])
    .setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
  sh.setFrozenRows(1);
  return sh;
}
function leMonthColsAsText_(sh) {
  const rows = Math.max(sh.getMaxRows() - 1, 1);
  ['Report Month', 'Original Report Month'].forEach(h => {
    sh.getRange(2, LISTING_EST_HEADERS.indexOf(h) + 1, rows, 1).setNumberFormat('@');
  });
}

function updateListingEstimates_(market) {
  const sh = ensureListingEstTab_();
  leMonthColsAsText_(sh);
  const headers = LISTING_EST_HEADERS;
  const ci = {}; headers.forEach((h, i) => ci[h] = i);
  const raw = scanAll_();
  const cityFilter = market && market.cities && market.cities.length ? market.cities : null;
  const inCities = marketPred_(cityFilter);   // v49.2
  const solds = cityFilter ? raw.solds.filter(inCities) : raw.solds;
  const actives = cityFilter ? raw.actives.filter(inCities) : raw.actives;
  const underContract = cityFilter ? raw.underContract.filter(inCities) : raw.underContract;
  const backup = cityFilter ? raw.backup.filter(inCities) : raw.backup;
  let cm = cmaModel_(solds); if (!cm.ok && cityFilter) cm = cmaModel_(raw.solds);
  let cmTH = cmaTHModel_(solds); if (!cmTH.ok && cityFilter) cmTH = cmaTHModel_(raw.solds);
  let cmMFG = cmaMFGModel_(solds); if (!cmMFG.ok && cityFilter) cmMFG = cmaMFGModel_(raw.solds);
  const marketName = market ? market.name : (hasLocation_() ? CONFIG.farmName : '');
  const monthKey = detectFinalizedMonthKey_();
  const now = new Date();

  const lastRow = sh.getLastRow();
  const existing = lastRow > 1 ? sh.getRange(2, 1, lastRow - 1, headers.length).getValues() : [];
  const rowsByMls = {};
  existing.forEach((r, i) => {
    const mls = String(r[ci['MLS#']] || '').trim();
    if (!mls) return;
    (rowsByMls[mls] = rowsByMls[mls] || []).push({ sheetRow: i + 2, data: r, month: normMonth_(r[ci['Report Month']]) });
  });
  const bathStr = p => (p.fb || 0) + 'F/' + (p.tq || 0) + 'Q/' + (p.hb || 0) + 'H';
  const toUpdate = [], toAppend = [];
  const tagged = actives.map(p => Object.assign({}, p, { status: 'ACTIVE' }))
    .concat(underContract.map(p => Object.assign({}, p, { status: 'UNDER CONTRACT' })))
    .concat(backup.map(p => Object.assign({}, p, { status: 'BACKUP' })));

  const deals = [];
  let dealPool = 0;
  const thrOf = (m, basis) => m && m.ok ? dealThreshold_({ model: m === cm ? 'SFH' : m === cmTH ? 'TH' : 'MFG', basis: basis }, cm, cmTH, cmMFG) : null;
  tagged.forEach(prop => {
    const est = estimateValue_(prop, cm, cmTH, cmMFG);
    const deal = dealFor_(prop, est, cm, cmTH, cmMFG);
    if (deal) { dealPool++; if (deal.flagged) deals.push(deal); }
    const mlsRows = rowsByMls[prop.mls] || [];
    const thisMonthRow = mlsRows.find(r => r.month === monthKey);
    const priorRows = mlsRows.filter(r => r.month && r.month < monthKey).sort((a, b) => a.month.localeCompare(b.month));
    const mostRecentPrior = priorRows.length ? priorRows[priorRows.length - 1] : null;
    const originalRow = mlsRows.filter(r => r.month).reduce((a, c) => (!a || c.month < a.month) ? c : a, null);
    const origEstimate = originalRow ? (originalRow.data[ci['Original Estimate']] || originalRow.data[ci['Estimated Value']] || '') : (est.value != null ? est.value : '');
    const origMonth = originalRow ? (normMonth_(originalRow.data[ci['Original Report Month']]) || originalRow.month) : monthKey;
    const priorVal = mostRecentPrior ? Number(mostRecentPrior.data[ci['Estimated Value']]) : null;
    const origNum = Number(origEstimate) || null;
    const pct = (a, b) => Math.round((a - b) / b * 1000) / 10;
    const rowArr = headers.map(() => '');
    rowArr[ci['MLS#']] = prop.mls; rowArr[ci['Address']] = prop.address; rowArr[ci['City']] = prop.city;
    rowArr[ci['Market']] = marketName; rowArr[ci['Status']] = prop.status; rowArr[ci['Style']] = prop.style;
    rowArr[ci['Report Month']] = monthKey; rowArr[ci['Run Date']] = now;
    rowArr[ci['Beds']] = prop.bd; rowArr[ci['Baths']] = bathStr(prop); rowArr[ci['SqFt']] = prop.sqft;
    rowArr[ci['Year Built']] = prop.yb; rowArr[ci['List Price']] = prop.lp;
    rowArr[ci['Estimated Value']] = est.value != null ? est.value : '';
    rowArr[ci['Model']] = est.model; rowArr[ci['Model R²']] = est.r2 != null ? Math.round(est.r2 * 1000) / 1000 : '';
    rowArr[ci['Model Version']] = est.value != null ? VERSION : ''; rowArr[ci['Estimate Basis']] = est.basis || '';   // v48.1
    rowArr[ci['Note']] = est.note;
    rowArr[ci['Deal Flag']] = deal && deal.flagged ? dealFlagText_(deal) : '';
    rowArr[ci['Estimate vs List $']] = (est.value != null && prop.lp) ? est.value - prop.lp : '';
    rowArr[ci['Estimate vs List %']] = (est.value != null && prop.lp) ? pct(est.value, prop.lp) : '';
    rowArr[ci['Change vs Prior Month $']] = (est.value != null && priorVal) ? est.value - priorVal : '';
    rowArr[ci['Change vs Prior Month %']] = (est.value != null && priorVal) ? pct(est.value, priorVal) : '';
    rowArr[ci['Change vs Original $']] = (est.value != null && origNum) ? est.value - origNum : '';
    rowArr[ci['Change vs Original %']] = (est.value != null && origNum) ? pct(est.value, origNum) : '';
    rowArr[ci['Original Estimate']] = origEstimate; rowArr[ci['Original Report Month']] = origMonth;
    if (thisMonthRow) {
      LE_FINAL_COLS_.forEach(h => { rowArr[ci[h]] = thisMonthRow.data[ci[h]]; });
      toUpdate.push({ sheetRow: thisMonthRow.sheetRow, rowArr });
    } else toAppend.push(rowArr);
  });
  toUpdate.forEach(u => sh.getRange(u.sheetRow, 1, 1, headers.length).setValues([u.rowArr]));
  if (toAppend.length) sh.getRange(sh.getLastRow() + 1, 1, toAppend.length, headers.length).setValues(toAppend);

  // close the loop — once per property
  let closedCount = 0;
  solds.forEach(sp => {
    const mlsRows = rowsByMls[sp.mls];
    if (!mlsRows || !mlsRows.length) return;
    if (mlsRows.some(r => r.data[ci['Final Sold Price']])) return;
    const mostRecent = mlsRows.reduce((a, c) => (c.month || '') > (a.month || '') ? c : a);
    const origEstimate = Number(mostRecent.data[ci['Original Estimate']]) || null;
    const recentEstimate = Number(mostRecent.data[ci['Estimated Value']]) || null;
    const varOrig = (origEstimate && sp.sp) ? Math.round((sp.sp - origEstimate) / origEstimate * 1000) / 10 : '';
    const varRecent = (recentEstimate && sp.sp) ? Math.round((sp.sp - recentEstimate) / recentEstimate * 1000) / 10 : '';
    sh.getRange(mostRecent.sheetRow, ci['Final Sold Price'] + 1, 1, 4).setValues([[sp.sp, sp.date || '', varOrig, varRecent]]);
    if (sp.conc != null) sh.getRange(mostRecent.sheetRow, ci['Final Concessions'] + 1).setValue(sp.conc);   // v48.1
    closedCount++;
  });
  // v48.2.2 — 🟢 worth-a-look: green rows on this month's flagged listings + the 🟢 Worth a Look tab
  deals.sort((a, b) => (b.fresh - a.fresh) || (b.gapPct - a.gapPct));   // fresh leads first
  const D = { list: deals, pool: dealPool, month: monthKey,
    thr: { SFH: thrOf(cm, cm && cm.est && cm.est.kind === 'log' ? 'percent' : 'dollar'), TH: thrOf(cmTH, cmTH && cmTH.est && cmTH.est.kind === 'log' ? 'percent' : 'dollar') } };
  LAST_DEALS_ = D;
  try {
    const n = sh.getLastRow() - 1;
    if (n > 0) {
      const v = sh.getRange(2, 1, n, headers.length).getValues();
      const bg = v.map(r => { const on = normMonth_(r[ci['Report Month']]) === monthKey && String(r[ci['Deal Flag']] || '').trim() !== '';
        return headers.map(() => on ? '#DDEBD0' : null); });
      sh.getRange(2, 1, n, headers.length).setBackgrounds(bg);
      sh.setColumnWidth(ci['Deal Flag'] + 1, 280);
    }
  } catch (e) { Logger.log('Deal highlight: ' + e.message); }
  try { buildDealsTab_(D); } catch (e) { Logger.log('Worth a Look tab: ' + e.message); }
  return { tracked: toUpdate.length + toAppend.length, updated: toUpdate.length, added: toAppend.length, closed: closedCount, deals: deals.length, dealPool };
}

// v46.0 migration — one row per MLS# per month, final-sale columns kept
// only on the latest month row for each property.
function dedupeListingEstimates_() {
  const sh0 = SpreadsheetApp.getActive().getSheetByName(LISTING_EST_TAB);
  if (!sh0 || sh0.getLastRow() < 2) return 0;
  const sh = ensureListingEstTab_();   // v48.1: widen to the current header first
  const H = LISTING_EST_HEADERS, ci = {}; H.forEach((h, i) => ci[h] = i);
  const v = sh.getRange(2, 1, sh.getLastRow() - 1, H.length).getValues();
  const keep = {}, order = [];
  v.forEach(r => {
    const mls = String(r[ci['MLS#']] || '').trim();
    if (!mls) return;
    r[ci['Report Month']] = normMonth_(r[ci['Report Month']]);
    r[ci['Original Report Month']] = normMonth_(r[ci['Original Report Month']]);
    const key = mls + '|' + r[ci['Report Month']];
    if (!keep[key]) { keep[key] = r; order.push(key); return; }
    const cur = keep[key];
    const rd = toDate_(r[ci['Run Date']]), cd = toDate_(cur[ci['Run Date']]);
    const winner = (rd && (!cd || rd >= cd)) ? r : cur, loser = winner === r ? cur : r;
    LE_FINAL_COLS_.forEach(h => { if (!winner[ci[h]] && loser[ci[h]]) winner[ci[h]] = loser[ci[h]]; });
    keep[key] = winner;
  });
  const out = order.map(k => keep[k]);
  const finals = {};
  out.forEach(r => { if (r[ci['Final Sold Price']]) (finals[r[ci['MLS#']]] = finals[r[ci['MLS#']]] || []).push(r); });
  Object.keys(finals).forEach(m => {
    const arr = finals[m].sort((a, b) => String(a[ci['Report Month']]).localeCompare(String(b[ci['Report Month']])));
    arr.slice(0, -1).forEach(r => LE_FINAL_COLS_.forEach(h => { r[ci[h]] = ''; }));
  });
  const removed = v.length - out.length;
  sh.getRange(2, 1, v.length, H.length).clearContent();
  leMonthColsAsText_(sh);
  if (out.length) sh.getRange(2, 1, out.length, H.length).setValues(out);
  return removed;
}

// ============================================================
// v48.2.2 — 🟢 WORTH A LOOK: active listings priced well below the model's value.
// "Well below" = more than 2× the model's typical miss on unseen sales (so the gap is
// outside its normal margin of error). A gap is a LEAD, not a verdict — the model cannot
// see condition, a busy road or a short sale. Private by default (sheet + Registry);
// the public page can show the COUNT only, behind its own switch.
// ============================================================
const DEALS_TAB_ = '🟢 Worth a Look';
let LAST_DEALS_ = null;
function dealsPublic_() { try { return props_().getProperty('DEALS_PUBLIC') === 'on'; } catch (e) { return false; } }
function toggleDealsPublic() {
  const next = dealsPublic_() ? 'off' : 'on';
  props_().setProperty('DEALS_PUBLIC', next);
  return 'Public "priced below model value" COUNT is now ' + next.toUpperCase() + (next === 'on' ? ' — it appears on the next publish (count only, never addresses)' : ' — the list stays private (sheet + Registry)');
}
function menuToggleDealsPublic() { const r = runLogged_('toggleDealsPublic'); alertIfDesktop_('🟢 ' + r); }
// the gap a listing must clear, in % of the estimate, for the model that priced it
function dealThreshold_(est, cm, cmTH, cmMFG) {
  const m = est.model === 'SFH' ? cm : est.model === 'TH' ? cmTH : est.model === 'MFG' ? cmMFG : null;
  if (!m || !m.ok) return null;
  const err = est.basis === 'percent' && m.est && m.est.cvLog != null ? m.est.cvLog : m.cvErr;
  return err != null ? Math.max(GATES_.dealMinGapPct, GATES_.dealErrMultiple * err) : null;
}
function dealFor_(prop, est, cm, cmTH, cmMFG) {
  if (prop.status !== 'ACTIVE' || est.value == null || !prop.lp || est.note || prop.flags) return null;
  if (prop.lp > GATES_.maxModelPrice || est.value > GATES_.maxModelPrice) return null;
  const thr = dealThreshold_(est, cm, cmTH, cmMFG);
  if (thr == null) return null;
  // v48.2.5 — take out the market's current lean first, so a soft market doesn't manufacture "deals"
  const m = est.model === 'SFH' ? cm : est.model === 'TH' ? cmTH : null;
  const lean = m && m.ok && m.recentLean && m.recentLean.n >= 10 && Math.abs(m.recentLean.bias) >= 1 ? m.recentLean.bias : 0;
  const adj = est.value * (1 + lean / 100);
  const gapPct = (adj - prop.lp) / adj * 100;
  if (gapPct < thr) return { eligible: true };
  return { eligible: true, flagged: true, mls: prop.mls, address: prop.address, lp: prop.lp, est: est.value, adj, lean, gapPct, gapAmt: adj - prop.lp, thr,
    fresh: prop.dom != null && prop.dom <= GATES_.dealFreshDays,
    dom: prop.dom, cutPct: (prop.olp && prop.olp > prop.lp) ? (prop.olp - prop.lp) / prop.olp * 100 : 0, subdivision: prop.subdivision || '',
    yb: prop.yb, sqft: prop.sqft, model: est.model, basis: est.basis,
    conf: prop.lp > 0.8 * GATES_.maxModelPrice ? 'lower — near the top of the model\'s price range' : (est.model === 'SFH' && (prop.acres || 0) > 1) ? 'lower — large lot' : 'normal' };
}
function dealFlagText_(d) {
  return (d.fresh ? '🟢 Worth a look · Fresh' : '⏳ Worth a look · Sitting') + ' · −' + d.gapPct.toFixed(1) + '% · $' + Math.round(d.gapAmt).toLocaleString() + ' under';
}
function dealDetail_(d) {
  return (d.fresh ? 'FRESH · ' : 'SITTING — the market has passed on it so far; find out why · ') + d.address + ' · list $' + Math.round(d.lp).toLocaleString() + ' vs. estimate $' + Math.round(d.adj).toLocaleString() +
    (d.lean ? ' (market-adjusted ' + (d.lean > 0 ? '+' : '') + d.lean.toFixed(1) + '% from $' + Math.round(d.est).toLocaleString() + ')' : '') + ' ($' + Math.round(d.gapAmt).toLocaleString() + ' under)' +
    (d.dom != null ? ' · ' + Math.round(d.dom) + ' days on market' : '') + (d.cutPct ? ' · price cut ' + d.cutPct.toFixed(1) + '% from original' : ' · no price cut') +
    (d.subdivision ? ' · ' + d.subdivision : '') + (d.yb ? ' · built ' + d.yb : '') + (d.sqft ? ' · ' + Math.round(d.sqft).toLocaleString() + ' sqft' : '') + ' · confidence: ' + d.conf;
}
function buildDealsTab_(D) {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(DEALS_TAB_) || ss.insertSheet(DEALS_TAB_);
  const b = CONFIG.brand;
  sh.clear();
  const head = ['Fresh / Sitting', 'Address', 'List price', 'Our estimate (market-adjusted)', 'Gap %', '$ under', 'Days on market', 'Price cut %', 'Neighborhood', 'Built', 'SqFt', 'Model', 'Confidence', 'MLS#'];
  const W = head.length;
  sh.getRange(1, 1, 1, W).merge().setValue('🟢 ' + CONFIG.farmShort + ' — WORTH A LOOK: active listings priced well below the model\'s value · ' + VERSION + ' · ' +
    Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy h:mm a')).setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold');
  sh.getRange(2, 1, 1, W).merge().setValue(D.list.length + ' of ' + D.pool + ' active listings the model can price are listed more than its normal margin of error below its estimate' +
    ' (single-family ' + (D.thr.SFH != null ? D.thr.SFH.toFixed(0) + '%' : '—') + ' · attached ' + (D.thr.TH != null ? D.thr.TH.toFixed(0) + '%' : '—') + ').' +
    ' Estimates are adjusted for the market\'s current lean first. 🟢 FRESH (on the market ' + GATES_.dealFreshDays + ' days or less) = the real leads; ⏳ SITTING = priced below the model but the market has passed on it so far — usually there is a reason. A gap is a LEAD, not a verdict: it is either a real deal or something the model cannot see (condition, a busy road, layout, a short sale). Long days on market with a big gap usually has a reason. ' +
    'Not included: new construction, homes over $' + (GATES_.maxModelPrice / 1e6) + 'M, parcels over ' + GATES_.maxModelAcres + ' acres, rows with data flags. PRIVATE — these are other agents\' listings; do not publish addresses without your broker\'s OK.').setWrap(true);
  sh.setRowHeight(2, 84);
  const rows = [head].concat(D.list.map(d => [d.fresh ? '🟢 Fresh (≤' + GATES_.dealFreshDays + ' days)' : '⏳ Sitting', d.address, d.lp, Math.round(d.adj), Math.round(d.gapPct * 10) / 10, Math.round(d.gapAmt), d.dom != null ? d.dom : '', d.cutPct ? Math.round(d.cutPct * 10) / 10 : 0,
    d.subdivision, d.yb || '', d.sqft || '', d.model + (d.basis ? ' (' + d.basis + ')' : ''), d.conf, d.mls]));
  if (rows.length === 1) rows.push(['No active listing clears the bar right now.'].concat(new Array(W - 1).fill('')));
  sh.getRange(4, 1, rows.length, W).setValues(rows);
  sh.getRange(4, 1, 1, W).setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold');
  if (D.list.length) { sh.getRange(5, 3, D.list.length, 2).setNumberFormat('$#,##0'); sh.getRange(5, 6, D.list.length, 1).setNumberFormat('$#,##0');
    sh.getRange(5, 1, D.list.length, W).setBackgrounds(D.list.map(d => new Array(W).fill(d.fresh ? '#DDEBD0' : null))); }
  sh.setFrozenRows(4);
  sh.setColumnWidth(1, 140).setColumnWidth(2, 240).setColumnWidth(9, 190).setColumnWidth(13, 260);
  try { sh.setTabColor(b.olive); } catch (e) {}
}

// ============================================================
// 📊 MODEL ACCURACY (automatic every build)
// ============================================================
const ACCURACY_TAB = '📊 Model Accuracy';
function ensureAccuracyTab_() {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(ACCURACY_TAB) || ss.insertSheet(ACCURACY_TAB);
}
// v48.1 — the public track-record line on cma-rates is OFF unless switched on
function accuracyPublic_() { try { return props_().getProperty('ACCURACY_PUBLIC') === 'on'; } catch (e) { return false; } }
function toggleAccuracyPublic() {
  const next = accuracyPublic_() ? 'off' : 'on';
  props_().setProperty('ACCURACY_PUBLIC', next);
  return 'Public track-record line on the rates page is now ' + next.toUpperCase() + (next === 'on' ? ' — it appears on the next publish (needs ' + GATES_.accuracyMinN + '+ closed listings)' : ' — the scorecard stays private (sheet + Registry)');
}
// One record per closed, tracked listing: the last estimate made BEFORE it sold vs. the sold price.
// v48.1 — adds the model version, first estimate, list price, concessions and a list-price baseline.
function accuracyRecords_() {
  const sh0 = SpreadsheetApp.getActive().getSheetByName(LISTING_EST_TAB);
  if (!sh0 || sh0.getLastRow() < 2) return [];
  const sh = ensureListingEstTab_();
  const H = LISTING_EST_HEADERS, ci = {}; H.forEach((h, i) => ci[h] = i);
  const v = sh.getRange(2, 1, sh.getLastRow() - 1, H.length).getValues();
  const best = {};
  v.forEach(r => {
    const sold = num_(r[ci['Final Sold Price']]), est = num_(r[ci['Estimated Value']]);
    if (!sold || !est) return;
    const mls = String(r[ci['MLS#']]).trim(), month = normMonth_(r[ci['Report Month']]);
    if (!best[mls] || month > best[mls].month) best[mls] = { r, month };
  });
  let subByMls = {}, stlFactor = null;
  try {
    const solds = scanAll_().solds;
    solds.forEach(s => { subByMls[s.mls] = s.subdivision; });
    // list-price baseline: the market's typical sold-to-list ratio over the last 12 months
    const cut12 = new Date(); cut12.setMonth(cut12.getMonth() - 12);
    stlFactor = median_(solds.filter(s => s.date && s.date >= cut12 && s.lp && s.sp).map(s => s.sp / s.lp));
  } catch (e) { subByMls = {}; }
  const sections = readSectionMap_();
  return Object.keys(best).map(mls => {
    const r = best[mls].r;
    const sold = num_(r[ci['Final Sold Price']]), est = num_(r[ci['Estimated Value']]), orig = num_(r[ci['Original Estimate']]);
    const soldDate = toDate_(r[ci['Final Sold Date']]);
    const yb = num_(r[ci['Year Built']]);
    const age = (yb && soldDate) ? soldDate.getFullYear() - yb : null;
    const sub = subByMls[mls] || '';
    const lp = num_(r[ci['List Price']]), conc = num_(r[ci['Final Concessions']]);
    const base = (lp && stlFactor) ? lp * stlFactor : null;
    return {
      mls, address: String(r[ci['Address']]), model: String(r[ci['Model']]), est, orig, sold, soldDate, month: best[mls].month,
      version: String(r[ci['Model Version']] || '').trim() || 'before v48.1', basis: String(r[ci['Estimate Basis']] || '').trim(),
      origMonth: normMonth_(r[ci['Original Report Month']]), lp, conc,
      err: (sold - est) / est, origErr: orig ? (sold - orig) / orig : null,
      baseErr: base ? (sold - base) / base : null,
      closeMonth: soldDate ? monthKeyOf_(soldDate) : '(no sold date)',
      band: sold < 500000 ? 'Under $500K' : sold < 750000 ? '$500–750K' : sold < 1000000 ? '$750K–1M' : '$1M+',
      ageBand: age == null ? 'unknown' : age <= 5 ? '0–5 yrs' : age <= 15 ? '6–15 yrs' : '16+ yrs',
      section: sections[String(sub).toLowerCase()] || sub || '(no subdivision yet)'
    };
  });
}
function summarizeAcc_(recs) {
  if (!recs.length) return { n: 0, medAbs: 0, bias: 0, medBias: 0, w5: 0, w10: 0, baseMed: null };
  const abs = recs.map(r => Math.abs(r.err) * 100);
  const baseAbs = recs.filter(r => r.baseErr != null).map(r => Math.abs(r.baseErr) * 100);
  return {
    n: recs.length, medAbs: median_(abs), bias: recs.reduce((s, r) => s + r.err * 100, 0) / recs.length,
    medBias: median_(recs.map(r => r.err * 100)),   // v48.2.5 — the typical lean; one or two outliers can't swing it
    w5: Math.round(abs.filter(a => a <= 5).length / recs.length * 100), w10: Math.round(abs.filter(a => a <= 10).length / recs.length * 100),
    baseMed: baseAbs.length ? median_(baseAbs) : null
  };
}
function accuracySummary_() {
  const recs = accuracyRecords_();
  const cut = new Date(); cut.setMonth(cut.getMonth() - 6);
  return { all: summarizeAcc_(recs), recent: summarizeAcc_(recs.filter(r => r.soldDate && r.soldDate >= cut)) };
}
function groupAcc_(recs, key) {
  const m = {};
  recs.forEach(r => { (m[r[key]] = m[r[key]] || []).push(r); });
  return Object.keys(m).sort().map(k => ({ key: k, s: summarizeAcc_(m[k]) }));
}
function buildAccuracyTab_(s) {
  const recs = accuracyRecords_();
  const cut = new Date(); cut.setMonth(cut.getMonth() - 6);
  const recent = recs.filter(r => r.soldDate && r.soldDate >= cut);
  const all = summarizeAcc_(recs), rec = summarizeAcc_(recent);
  const sh = ensureAccuracyTab_();
  const b = CONFIG.brand;
  const W = 8;
  sh.clear();
  sh.getRange(1, 1, 1, W).merge().setValue('📊 ' + CONFIG.farmShort + ' MODEL SCORECARD — estimate made BEFORE the sale vs. actual sold price · ' + VERSION + ' · ' +
    Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy h:mm a'))
    .setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold').setHorizontalAlignment('center');
  const fmt = x => [x.n, x.n ? '±' + x.medAbs.toFixed(1) + '%' : '—', x.n ? (x.bias >= 0 ? '+' : '') + x.bias.toFixed(1) + '%' : '—', x.n ? x.w5 + '%' : '—', x.n ? x.w10 + '%' : '—',
    x.baseMed != null ? '±' + x.baseMed.toFixed(1) + '%' : '—'];
  const pad = r => { while (r.length < W) r.push(''); return r; };
  const rows = [['GROUP', 'VALUE', 'CLOSED SALES', 'MEDIAN |ERROR|', 'BIAS (+ = sold above estimate)', 'WITHIN 5%', 'WITHIN 10%', 'LIST PRICE |ERROR| (reference)']];
  rows.push(['Overall', 'Last 6 months'].concat(fmt(rec)));
  rows.push(['Overall', 'All time'].concat(fmt(all)));
  const group = (label, key, desc) => {
    const g = groupAcc_(recs, key);
    if (desc) g.reverse();
    g.forEach(x => rows.push([label, x.key].concat(fmt(x.s))));
  };
  group('Closing month', 'closeMonth', true);      // v48.1 — the month-by-month scorecard
  group('Model version', 'version');               // v48.1 — did a new version actually help?
  group('Model', 'model'); group('Price band', 'band'); group('Age at sale', 'ageBand'); group('Section / subdivision', 'section');
  rows.push(pad(['']));
  if (s && s.cm && s.cm.ok) rows.push(pad(['Model selection (SFH)', s.cm.spec || 'base', selectionNote_(s.cm)]));
  if (s && s.cmTH && s.cmTH.ok) rows.push(pad(['Model selection (attached)', s.cmTH.spec || 'base', selectionNote_(s.cmTH)]));
  if (s && s.cmMFG && s.cmMFG.ok) rows.push(pad(['Model selection (manufactured)', s.cmMFG.spec || 'base', selectionNote_(s.cmMFG)]));
  rows.push(pad(['HOW TO READ', 'Each row scores the LAST estimate made before the home sold against the sold price. LIST PRICE (reference) = the error from simply taking the list price × the market\'s usual sold-to-list ratio. An agent who has walked the home sets that price, so expect it to be closer than any model — the goal is to narrow the gap month over month, and to see WHERE the model misses (a biased group points at a rate to fix). Needs ~20+ closings per group before it means much.']));
  sh.getRange(3, 1, rows.length, W).setValues(rows);
  sh.getRange(3, 1, 1, W).setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold');
  const detailStart = 3 + rows.length + 1;
  const pc = v => v != null ? Math.round(v * 1000) / 10 : '';
  const dHead = ['MLS#', 'Address', 'Model', 'Model version', 'Basis', 'First estimate', 'First month', 'Last estimate', 'Last month', 'List price',
    'Sold price', 'Sold date', 'Concessions', 'Error vs last %', 'Error vs first %', 'List price error % (reference)', 'Section'];
  const sorted = recs.slice().sort((a, c) => (c.soldDate || 0) - (a.soldDate || 0));
  const det = [dHead].concat(sorted.map(r => [r.mls, r.address, r.model, r.version, r.basis, r.orig || '', r.origMonth || '', r.est, r.month, r.lp || '',
    r.sold, r.soldDate || '', r.conc != null ? r.conc : '', pc(r.err), pc(r.origErr), pc(r.baseErr), r.section]));
  sh.getRange(detailStart, 1, det.length, dHead.length).setValues(det);
  sh.getRange(detailStart, 1, 1, dHead.length).setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold');
  sh.getRange(detailStart + 1, 7, Math.max(det.length - 1, 1), 1).setNumberFormat('@');
  sh.getRange(detailStart + 1, 9, Math.max(det.length - 1, 1), 1).setNumberFormat('@');
  sh.setColumnWidth(1, 160).setColumnWidth(2, 220).setColumnWidth(5, 220);
  LAST_CARD_OK_ = false;
  try { pushScorecardToRegistry_(recs, { all, recent: rec }, dHead, sorted, s); } catch (e) { Logger.log('Scorecard → Registry: ' + e.message); }
  // v48.2.3 — the sheet's own 📈 Report Card tab is built even when the Registry cannot be reached
  if (!LAST_CARD_OK_) { try { buildReportCardTab_(reportCardRows_(s, recs, { all, recent: rec }, {}, registryMarket_(), new Date()), LAST_VERDICT_); } catch (e) { Logger.log('Report Card tab: ' + e.message); } }
  return { all, recent: rec };
}

// ============================================================
// v48.1 — PROJECT REGISTRY: 📊 Model Scorecard · 📊 Scorecard Detail · 📐 Rate History
// One private place (all markets) that can be read without opening each market sheet.
// Every write replaces only THIS market's rows.
// ============================================================
function registryMarket_() { return CONFIG.farmName + (pathPrefix_() ? ' [TEST]' : ''); }
// keep(row) → true for rows that belong to other markets (or other months) and must stay
function registryReplace_(tabName, head, keep, newRows) {
  const ss = SpreadsheetApp.openById(TRACKER_SHEET_ID);
  const sh = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
  const lastRow = sh.getLastRow();
  const old = lastRow > 1 ? sh.getRange(2, 1, lastRow - 1, head.length).getValues().filter(r => String(r[0]).trim() !== '' && keep(r)) : [];
  const out = [head].concat(old, newRows);
  if (sh.getMaxColumns() < head.length) sh.insertColumnsAfter(sh.getMaxColumns(), head.length - sh.getMaxColumns());
  if (lastRow > out.length) sh.getRange(out.length + 1, 1, lastRow - out.length, head.length).clearContent();
  sh.getRange(1, 1, out.length, head.length).setValues(out);
  sh.getRange(1, 1, 1, head.length).setFontWeight('bold');
  sh.setFrozenRows(1);
  return newRows.length;
}
// rows of a Registry tab (below the header), padded to `width` columns; [] when the tab is missing
function registryRows_(tabName, width) {
  try {
    const sh = SpreadsheetApp.openById(TRACKER_SHEET_ID).getSheetByName(tabName);
    if (!sh || sh.getLastRow() < 2) return [];
    const w = Math.min(width, sh.getLastColumn());
    return sh.getRange(2, 1, sh.getLastRow() - 1, w).getValues().map(r => { while (r.length < width) r.push(''); return r; });
  } catch (e) { return []; }
}
const REPORT_CARD_TAB_ = '📈 Model Report Card', REPORT_CARD_HIST_TAB_ = '📈 Report Card History';
const REPORT_CARD_HEAD_ = ['Market', 'Section', 'Item', 'Value', 'Detail', 'Cause (you fill in)', 'Updated'];
// v48.2 — the "Cause" you type next to a miss survives every rebuild. It is read back from the
// Report Card (5 biggest misses) and from Scorecard Detail (every closed home), keyed by MLS#.
function readCauses_(market, detailWidth) {
  const causes = {};
  registryRows_('📊 Scorecard Detail', detailWidth).forEach(r => {
    if (String(r[0]) === market && String(r[detailWidth - 1]).trim()) causes[String(r[1]).trim()] = String(r[detailWidth - 1]).trim();
  });
  registryRows_(REPORT_CARD_TAB_, REPORT_CARD_HEAD_.length).forEach(r => {
    if (String(r[0]) === market && /Biggest misses/.test(String(r[1])) && String(r[5]).trim()) causes[String(r[2]).trim()] = String(r[5]).trim();
  });
  return causes;
}
function pushScorecardToRegistry_(recs, sum, dHead, sorted, s) {
  if (!hasLocation_()) return 0;
  const market = registryMarket_(), now = new Date();
  const line = (grp, val, x) => [market, grp, val, x.n, x.n ? Math.round(x.medAbs * 10) / 10 : '', x.n ? Math.round(x.bias * 10) / 10 : '',
    x.n ? x.w5 : '', x.n ? x.w10 : '', x.baseMed != null ? Math.round(x.baseMed * 10) / 10 : '', VERSION, now];
  const sHead = ['Market', 'Group', 'Value', 'Closed Sales', 'Median Abs Error %', 'Bias % (+ = sold above estimate)', 'Within 5% (share)', 'Within 10% (share)',
    'List Price Abs Error % (reference)', 'Pipeline Version', 'Updated'];
  const sRows = [line('Overall', 'Last 6 months', sum.recent), line('Overall', 'All time', sum.all)];
  groupAcc_(recs, 'closeMonth').reverse().forEach(x => sRows.push(line('Closing month', x.key, x.s)));
  groupAcc_(recs, 'version').forEach(x => sRows.push(line('Model version', x.key, x.s)));
  groupAcc_(recs, 'model').forEach(x => sRows.push(line('Model', x.key, x.s)));
  groupAcc_(recs, 'band').forEach(x => sRows.push(line('Price band', x.key, x.s)));
  registryReplace_('📊 Model Scorecard', sHead, r => String(r[0]) !== market, sRows);
  const detHead = ['Market'].concat(dHead, ['Updated', 'Cause (you fill in)']);
  const causes = readCauses_(market, detHead.length);
  const pc = v => v != null ? Math.round(v * 1000) / 10 : '';
  const dRows = sorted.map(r => [market, r.mls, r.address, r.model, r.version, r.basis, r.orig || '', r.origMonth || '', r.est, r.month, r.lp || '',
    r.sold, r.soldDate || '', r.conc != null ? r.conc : '', pc(r.err), pc(r.origErr), pc(r.baseErr), r.section, now, causes[r.mls] || '']);
  registryReplace_('📊 Scorecard Detail', detHead, r => String(r[0]) !== market, dRows);
  let card = 0;
  try { card = pushReportCard_(s, recs, sum, causes, market, now); } catch (e) { Logger.log('Report card → Registry: ' + e.message); }
  return sRows.length + dRows.length + card;
}
// ============================================================
// v48.2 — 📈 MODEL REPORT CARD (Registry): one short page per market — how the estimates
// are doing against real sold prices, where they miss, and what to look at next.
// Rewritten on every build; "📈 Report Card History" keeps one row per market per month.
// ============================================================
// ============================================================
// v48.2.3 — MARKET DIRECTION ("the canary") + MODEL GRADE.
// Two separate answers, worded the same on every surface (sheet, Registry, public page, video):
//   MARKET DIRECTION — facts about the market only. Each measure is compared with the SAME
//     3 MONTHS A YEAR AGO, so the normal fall/winter slowdown is not mistaken for a shift.
//     Resale homes only (builder pricing and pre-sold new construction distort these).
//       · asking price: sold price vs. the FIRST asking price, and how many sellers had to cut
//         (the final list price hides price cuts, so it is not used)
//       · days on market
//       · recent sales vs. the long-run price trend (does not depend on any list price)
//     Softening / heating up needs 2 of those 3 groups to agree with none pointing the other way.
//   MODEL GRADE — how our own pre-sale estimates did (private).
// ============================================================
const MD_LABEL_ = { SOFT: '🔴 Market softening', HOT: '🔴 Market heating up', STEADY: '🟢 Market steady', MIXED: '🟡 Mixed signals', NA: '⚪ Not enough sales to call a direction' };
function marketSignalsCore_(s) {
  const out = [];
  const g = (s && s.signals) || {};
  const now = g.now || {}, yoy = g.yoy || {}, y12 = g.y12 || {}, prev = g.prev || {};
  const MIN = 8;
  const pct = v => (Math.round(Math.abs(v) * 10) / 10).toString().replace(/\.0$/, '') + '%';
  const in10 = v => Math.round(v * 10) + ' in 10';
  // 1 — sold price vs. first asking price
  if (now.disc != null && now.nOrig >= MIN) {
    const say = (d, tense) => Math.abs(d) < 0.25 ? (tense === 'now' ? 'Homes sold right at their first asking price.' : 'they sold right at it.')
      : tense === 'now' ? 'Homes sold for ' + pct(d) + (d > 0 ? ' less' : ' more') + ' than their first asking price.' : 'it was ' + pct(d) + (d > 0 ? ' less' : ' more') + '.';
    const ref = (yoy.disc != null && yoy.nOrig >= MIN) ? { v: yoy.disc, lab: 'A year ago ' } : (y12.disc != null && y12.nOrig >= MIN) ? { v: y12.disc, lab: 'Over the last 12 months ' } : null;
    const d = ref ? now.disc - ref.v : 0;
    out.push({ key: 'price', group: 'asking', name: 'Sold price vs. first asking price', dir: !ref ? 0 : d >= 1 ? -1 : d <= -1 ? 1 : 0, counts: !!ref,
      text: say(now.disc, 'now') + (ref ? ' ' + ref.lab + say(ref.v, 'then') : '') });
  }
  // 2 — how many sellers cut their price, and by how much
  if (now.cutShare != null && now.nOrig >= MIN) {
    const ref = (yoy.cutShare != null && yoy.nOrig >= MIN) ? { v: yoy.cutShare, lab: 'A year ago it was ' } : (y12.cutShare != null && y12.nOrig >= MIN) ? { v: y12.cutShare, lab: 'Over the last 12 months it was ' } : null;
    const d = ref ? now.cutShare - ref.v : 0;
    out.push({ key: 'cuts', group: 'asking', name: 'Sellers who cut their price', dir: !ref ? 0 : d >= 0.1 ? -1 : d <= -0.1 ? 1 : 0, counts: !!ref,
      text: in10(now.cutShare) + ' sellers cut their price before selling.' + (ref ? ' ' + ref.lab + in10(ref.v) + '.' : '') +
        (now.cutSize != null ? ' The typical cut was ' + pct(now.cutSize) + '.' : '') });
  }
  // 3 — days on market
  if (now.dom != null && now.n >= MIN) {
    const ref = (yoy.dom != null && yoy.n >= MIN) ? { v: yoy.dom, lab: 'A year ago it was ' } : (prev.dom != null && prev.n >= MIN) ? { v: prev.dom, lab: 'In the 3 months before it was ' } : null;
    const d = ref ? now.dom - ref.v : 0, bar = ref ? Math.max(7, 0.2 * ref.v) : 0;
    out.push({ key: 'dom', group: 'dom', name: 'Days to sell', dir: !ref ? 0 : d >= bar ? -1 : d <= -bar ? 1 : 0, counts: !!ref,
      text: 'The typical home took ' + Math.round(now.dom) + ' days to sell.' + (ref ? ' ' + ref.lab + Math.round(ref.v) + '.' : '') });
  }
  // 4 — recent sales vs. the long-run price trend
  [['', s && s.cm], ['attached ', s && s.cmTH]].forEach(([lbl, m]) => {
    const r = m && m.ok ? m.recentLean : null;
    if (!r || r.n < 10) return;
    const say = b => Math.abs(b) < 0.5 ? 'right on' : 'about ' + pct(b) + (b < 0 ? ' under' : ' over');
    const soft = r.bias <= -2 && (r.yoyBias == null || r.bias - r.yoyBias <= -1.5);
    const hot = r.bias >= 2 && (r.yoyBias == null || r.bias - r.yoyBias >= 1.5);
    out.push({ key: lbl ? 'trendTH' : 'trend', group: 'trend', name: 'Recent ' + lbl + 'sales vs. the long-run price trend', dir: soft ? -1 : hot ? 1 : 0, counts: true,
      text: 'Recent ' + lbl + 'sales closed ' + say(r.bias) + ' the long-run price trend.' + (r.yoyBias != null ? ' A year ago they were ' + say(r.yoyBias) + '.' : '') });
  });
  return out;
}
// the market-only verdict — identical wording on the sheet, the Registry, the public page and the video script
function marketDirection_(s) {
  const signals = marketSignalsCore_(s);
  const groups = {};
  signals.filter(x => x.counts).forEach(x => { (groups[x.group] = groups[x.group] || []).push(x.dir); });
  const gdir = Object.keys(groups).map(k => { const a = groups[k]; const sf = a.some(d => d < 0), ht = a.some(d => d > 0); return sf && !ht ? -1 : ht && !sf ? 1 : 0; });
  const soft = gdir.filter(d => d < 0).length, hot = gdir.filter(d => d > 0).length, avail = gdir.length;
  const code = avail < 2 ? 'NA' : (soft >= 2 && !hot) ? 'SOFT' : (hot >= 2 && !soft) ? 'HOT' : (soft && hot) ? 'MIXED' : 'STEADY';
  const where = CONFIG.farmName;
  const text = {
    SOFT: soft + ' of ' + avail + ' measures point to a softer market than a year ago, and none point the other way.',
    HOT: hot + ' of ' + avail + ' measures point to a stronger market than a year ago, and none point the other way.',
    STEADY: (soft || hot) ? 'One measure has moved, the others have not — ' + where + ' looks much like it did a year ago.' : where + ' looks much like it did a year ago.',
    MIXED: 'The measures point in different directions this month — no clear shift.',
    NA: 'Too few resale sales in the last 3 months to compare with a year ago.' }[code];
  const sellers = { SOFT: 'Price to the last 90 days of sales, not last spring — the homes that start too high are the ones taking the cuts.',
    HOT: 'Well-priced homes are moving faster than a year ago — the first two weeks on the market matter most.',
    STEADY: 'Conditions are close to a year ago — price to recent sales and expect a normal timeline.',
    MIXED: 'Price to the most recent sales and watch the first two weeks of showings closely.', NA: '' }[code];
  const buyers = { SOFT: 'You have more room to negotiate than a year ago, and more time to decide.',
    HOT: 'Be ready to move on a well-priced home — there is less room to negotiate than a year ago.',
    STEADY: 'Conditions are close to a year ago — negotiate on the home, not on the market.',
    MIXED: 'Judge each home on how long it has been listed and whether it has already been cut.', NA: '' }[code];
  return { code, label: MD_LABEL_[code], text, sellers, buyers, signals, soft, hot, avail };
}
function marketDirPublic_() { try { return props_().getProperty('MARKET_DIR_PUBLIC') === 'on'; } catch (e) { return false; } }
function toggleMarketDirection() {
  const next = marketDirPublic_() ? 'off' : 'on';
  props_().setProperty('MARKET_DIR_PUBLIC', next);
  return 'Public "Market direction" section is now ' + next.toUpperCase() + (next === 'on' ? ' — it appears under the Market Index on the next publish (market facts only; nothing about our estimates)' : ' — it stays private (📈 Report Card tab + Registry)');
}
function menuToggleMarketDirection() { const r = runLogged_('toggleMarketDirection'); alertIfDesktop_('🧭 ' + r); }
// the public section — one headline, the plain numbers, one line each for sellers and buyers
function marketDirHtml_(s) {
  let D;
  try { D = marketDirection_(s); } catch (e) { return ''; }
  if (!D.signals.length) return '';
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const arrow = d => d < 0 ? '▼' : d > 0 ? '▲' : '■';
  return `
  <div class="mos-card" style="text-align:left">
    <div class="mos-kicker" style="text-align:center">MARKET DIRECTION — vs. the same months a year ago</div>
    <div style="text-align:center;font-size:1.45em;font-weight:800;color:var(--navy);margin:8px 0 4px">${esc(D.label)}</div>
    <div style="text-align:center;font-size:.85em;color:var(--navy);margin-bottom:12px">${esc(D.text)}</div>
    ${D.signals.map(x => `<div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid rgba(107,122,58,.18);font-size:.9em;line-height:1.4;color:var(--navy)"><span style="flex:0 0 1.2em;color:${x.dir < 0 ? 'var(--terra)' : x.dir > 0 ? 'var(--olive)' : 'var(--camel)'}">${arrow(x.dir)}</span><span>${esc(x.text)}</span></div>`).join('')}
    ${D.sellers ? `<div style="margin-top:12px;font-size:.9em;line-height:1.45;color:var(--navy)"><b>Sellers:</b> ${esc(D.sellers)}</div>
    <div style="margin-top:6px;font-size:.9em;line-height:1.45;color:var(--navy)"><b>Buyers:</b> ${esc(D.buyers)}</div>` : ''}
    <div class="model-caption">Resale homes only, last 3 months ending ${esc(s.reportMonth)}, compared with the same 3 months a year earlier so the normal seasonal slowdown is not counted as a shift. ▼ softer · ▲ stronger · ■ about the same.</div>
  </div>`;
}
// 30–45 second script for Instagram / TikTok — every number comes straight from the report
function shortScript_(s) {
  const D = marketDirection_(s);
  const where = CONFIG.farmName, month = String(s.reportMonth || '').split(' — ')[0];
  const want = D.code === 'SOFT' ? -1 : D.code === 'HOT' ? 1 : 0;
  const order = ['price', 'cuts', 'dom', 'trend', 'trendTH'];
  const ranked = D.signals.slice().sort((a, c) => ((c.dir === want && want) ? 1 : 0) - ((a.dir === want && want) ? 1 : 0) || order.indexOf(a.key) - order.indexOf(c.key));
  const picks = ranked.slice(0, 3).sort((a, c) => order.indexOf(a.key) - order.indexOf(c.key));
  const k = picks.length, word = ['Zero', 'One', 'Two', 'Three'][k], nums = ['One', 'Two', 'Three'];
  const hook = { SOFT: `Is ${where}'s market cooling off? ${word} number${k === 1 ? ' says' : 's say'} yes.`,
    HOT: `Is ${where} heating back up? ${word} number${k === 1 ? ' says' : 's say'} yes.`,
    STEADY: `Is ${where}'s market changing? ${word} number${k === 1 ? '' : 's'} — and the answer is: not much.`,
    MIXED: `${where}'s market is sending mixed signals. ${word} number${k === 1 ? '' : 's'} to know.`,
    NA: `Not enough homes sold in ${where} to call a direction this month — here's what we do know.` }[D.code];
  const body = picks.map((x, i) => nums[i] + ': ' + x.text.charAt(0).toLowerCase() + x.text.slice(1)).join('\n');
  const advice = D.sellers ? `\nSellers: ${D.sellers}\nBuyers: ${D.buyers}` : '';
  const script = `${hook}\n${body}${advice}\nFull ${month} report at the link in my bio. I'm ${CONFIG.agentName} — Local with Lance.`;
  const onScreen = [D.label.replace(/^\S+\s/, '').toUpperCase() + ' — ' + where.toUpperCase()].concat(picks.map(x => {
    const m = x.text.split('. ')[0].replace(/\.$/, '');
    return m.length > 70 ? m.slice(0, 67) + '…' : m;
  })).concat(['vs. the same months a year ago', 'Full report → link in bio']).join('\n');
  const tag = t => '#' + String(t).replace(/[^A-Za-z0-9]/g, '');
  const caption = `${where} market direction, ${month}: ${D.label.replace(/^\S+\s/, '').toLowerCase()}. ${D.text} Full report at the link in my bio.\n` +
    [tag(where), tag(where + ' Utah'), '#UtahRealEstate', '#MarketUpdate', '#LocalWithLance', '#HousingMarket'].join(' ');
  return { script, onScreen, caption, D };
}
// MODEL GRADE (private) — our own pre-sale estimates against what the homes sold for
function modelVerdict_(s, recs) {
  const key = s && s.reportMonthKey;
  const start = key ? monthStartDate_(addMonthsToKey_(key, -2)) : (() => { const d = new Date(); d.setMonth(d.getMonth() - 3); return d; })();
  const recent = recs.filter(r => r.soldDate && r.soldDate >= start);
  const R = summarizeAcc_(recent);
  const M = marketDirection_(s);
  const MINN = 5, groups = [];
  const base = recent.length >= 15 ? recent : recs;
  [['Price band', 'band'], ['Age at sale', 'ageBand'], ['Neighborhood', 'section']].forEach(([lab, k]) => {
    const m = {};
    base.forEach(r => { (m[r[k]] = m[r[k]] || []).push(r); });
    Object.keys(m).forEach(g => {
      if (m[g].length < MINN || /^\(|unknown/i.test(g)) return;
      const rest = base.filter(r => r[k] !== g);
      groups.push({ lab: lab + ' ' + g, s: summarizeAcc_(m[g]), rest: summarizeAcc_(rest) });
    });
  });
  const pm1 = v => '±' + v.toFixed(1) + '%';
  const how = !recent.length ? 'No tracked listings have closed in the last 3 months yet.'
    : recent.length + ' tracked listing' + (recent.length === 1 ? '' : 's') + ' closed in the last 3 months. Typical miss ' + pm1(R.medAbs) + '; ' +
      recent.filter(r => r.err < 0).length + ' of ' + recent.length + ' sold below our estimate' + (R.baseMed != null ? ' (list price alone was off by ' + pm1(R.baseMed) + ')' : '') + '.';
  const best = groups.slice().sort((a, c) => a.s.medAbs - c.s.medAbs)[0];
  const worst = groups.slice().sort((a, c) => c.s.medAbs - a.s.medAbs)[0];
  const lean1 = x => Math.abs(x.medBias).toFixed(1) + '% ' + (x.medBias < 0 ? 'below' : 'above');
  const good = best ? best.lab + ': typical miss ' + pm1(best.s.medAbs) + ', ' + best.s.w10 + '% within 10% (' + best.s.n + ' closings).' : 'No group has ' + MINN + '+ closings yet — nothing to single out.';
  const bad = (worst && worst !== best && worst.s.medAbs >= 6)
    ? worst.lab + ': typical miss ' + pm1(worst.s.medAbs) + '; typically sold ' + lean1(worst.s) + ' estimate (' + worst.s.n + ' closings).'
    : 'Nothing stands out as a weak spot' + (groups.length ? '.' : ' yet (too few closings per group).');
  // a group is a MODEL problem only when it leans hard AND the rest of the homes do not share that lean
  const shared = g => g.rest.n >= MINN && Math.sign(g.rest.medBias) === Math.sign(g.s.medBias) && Math.abs(g.rest.medBias) >= Math.max(4, Math.abs(g.s.medBias) / 2);
  const lop = groups.filter(x => Math.abs(x.s.medBias) >= 8 && !shared(x)).sort((a, c) => Math.abs(c.s.medBias) - Math.abs(a.s.medBias))[0];
  const L = R.medBias || 0;
  // groups that lean the OTHER way from the overall lean (e.g. $1M+ underpriced while the rest ran high)
  const against = groups.filter(x => Math.abs(x.s.medBias) >= 8 && Math.sign(x.s.medBias) !== Math.sign(L) && Math.abs(L) >= 4)
    .sort((a, c) => Math.abs(c.s.medBias) - Math.abs(a.s.medBias))[0];
  const exception = against ? ' Exception: ' + against.lab + ' typically sold ' + lean1(against.s) + ' estimate (' + against.s.n + ' closings) — ' + (against.s.medBias > 0 ? 'underpriced' : 'overpriced') + ' there.' : '';
  let code, label, text, next;
  if (recent.length < 8) { code = 'TOO-FEW'; label = '⚪ Too few closings to grade';
    text = 'Only ' + recent.length + ' tracked listing' + (recent.length === 1 ? '' : 's') + ' closed in the last 3 months; it takes 8 to grade the estimates.';
    next = 'Nothing to change — keep running the report monthly so the closings add up.'; }
  else if (Math.abs(L) >= 4 && ((M.code === 'SOFT' && L < 0) || (M.code === 'HOT' && L > 0))) { code = 'MARKET'; label = '🟠 Estimates running ' + (L < 0 ? 'high' : 'low') + ' — the market moved';
    text = 'Most homes sold ' + Math.abs(L).toFixed(1) + '% ' + (L < 0 ? 'below' : 'above') + ' estimate, across price ranges, in step with the market ' + (M.code === 'SOFT' ? 'softening' : 'heating up') + ' — not a fault in one rate. Estimates will stay ' + (L < 0 ? 'high' : 'low') + ' until the price trend catches up.' + exception;
    next = (L < 0 ? 'Shade estimates and CMA values down' : 'Lean estimates and CMA values up') + ' by about ' + Math.round(Math.abs(L)) + '% for now, and price new listings to the last 90 days of sales.' + (against ? ' Model review: ' + against.lab + '.' : ''); }
  else if (lop) { code = 'MODEL'; label = '🟡 Model issue';
    text = 'The misses are concentrated in ' + lop.lab + ' (typically sold ' + lean1(lop.s) + ' estimate, ' + lop.s.n + ' closings) while the other homes did not lean that way (typical ' + (lop.rest.medBias >= 0 ? '+' : '') + lop.rest.medBias.toFixed(1) + '%). That points at a rate to fix.';
    next = 'Model review: start with ' + lop.lab + '.'; }
  else if (Math.abs(L) >= 4) { code = 'MODEL'; label = '🟡 Model issue';
    text = 'Most homes sold ' + Math.abs(L).toFixed(1) + '% ' + (L < 0 ? 'below' : 'above') + ' estimate across the board, and the market measures do not explain it. Most likely the time trend or the mix of homes that closed.' + exception;
    next = 'Model review: check the time trend first.'; }
  else { code = 'OK'; label = '🟢 On track';
    text = 'Misses are ' + (R.medAbs <= 7 ? 'small' : 'moderate') + ' (' + pm1(R.medAbs) + ') and go both ways.' + (against ? '' : '');
    next = 'Nothing to change this month.'; }
  if (code !== 'MARKET' && (M.code === 'SOFT' || M.code === 'HOT')) next += ' Market is ' + (M.code === 'SOFT' ? 'softening' : 'heating up') + ': price new listings to the last 90 days of sales.';
  return { market: M, code, label, text, next, how, good, bad, recentN: recent.length };
}
let LAST_VERDICT_ = null;
function saveVerdict_(V, s) {
  LAST_VERDICT_ = V;
  try { props_().setProperty('LAST_VERDICT', JSON.stringify({ market: V.market.label, grade: V.label, month: (s && s.reportMonthKey) || '', name: registryMarket_() })); } catch (e) {}
}
function verdictLine_() {
  try { const v = JSON.parse(props_().getProperty('LAST_VERDICT') || 'null');
    return v ? v.market + ' · model: ' + v.grade + (v.month ? ' (' + monthLabel_(v.month) + ')' : '') : ''; } catch (e) { return ''; }
}
// ============================================================
// v48.2.3 — 📈 REPORT CARD tab in the market sheet (same content as the Registry, rebuilt every run).
// Top: six plain lines. Then the market measures. Then the detail.
// ============================================================
const REPORT_CARD_SHEET_ = '📈 Report Card';
function buildReportCardTab_(rows, V) {
  const ss = SpreadsheetApp.getActive(), b = CONFIG.brand;
  let sh = ss.getSheetByName(REPORT_CARD_SHEET_);
  if (!sh) sh = ss.insertSheet(REPORT_CARD_SHEET_, 1);   // right after ▶ Run
  sh.clear();
  try { sh.getRange(1, 1, sh.getMaxRows(), 4).breakApart(); } catch (e) {}
  const out = [], fmt = [];
  const push = (r, f) => { out.push(r); fmt.push(f || ''); };
  push(['📈 ' + CONFIG.farmShort + ' REPORT CARD · ' + VERSION + ' · ' + Utilities.formatDate(new Date(), tz_(), 'MMM d, yyyy h:mm a'), '', '', ''], 'title');
  push(['MARKET DIRECTION', V.market.label + ' — ' + V.market.text, '', ''], 'big');
  push(['MODEL GRADE', V.label + ' — ' + V.text, '', ''], 'big');
  push(['How we did', V.how, '', ''], 'line');
  push(['What was good', V.good, '', ''], 'line');
  push(['What was bad', V.bad, '', ''], 'line');
  push(['What to do next', V.next, '', ''], 'line');
  push(['', '', '', '']);
  push(['THE MARKET MEASURES', 'What the sales say (resale homes, last 3 months vs. the same months a year ago)', '', 'Direction'], 'head');
  V.market.signals.forEach(x => push([x.name, x.text, '', x.dir < 0 ? '▼ softer' : x.dir > 0 ? '▲ stronger' : '■ about the same'], 'sig'));
  if (V.market.sellers) { push(['For sellers', V.market.sellers, '', ''], 'sig'); push(['For buyers', V.market.buyers, '', ''], 'sig'); }
  push(['', '', '', '']);
  push(['THE DETAIL', 'Item', 'Value', 'What it says'], 'head');
  rows.filter(r => !/^0 · Summary/.test(r[1]) || /priced well below/.test(r[2])).forEach(r => push([String(r[1]).replace(/^0 · Summary$/, 'Signal'), r[2], r[3], r[4]], 'det'));
  sh.getRange(1, 1, out.length, 4).setValues(out).setVerticalAlignment('top').setWrap(true).setFontSize(10).setFontColor(b.navy);
  fmt.forEach((f, i) => {
    const row = i + 1;
    if (f === 'title') sh.getRange(row, 1, 1, 4).merge().setBackground(b.navy).setFontColor(b.cream).setFontWeight('bold').setFontSize(12);
    else if (f === 'big') { sh.getRange(row, 2, 1, 3).merge().setFontSize(13).setFontWeight('bold'); sh.getRange(row, 1).setFontWeight('bold').setFontColor(b.terracotta).setFontSize(11); sh.getRange(row, 1, 1, 4).setBackground(b.cream); }
    else if (f === 'line') { sh.getRange(row, 2, 1, 3).merge().setFontSize(11); sh.getRange(row, 1).setFontWeight('bold').setFontColor(b.olive).setFontSize(11); }
    else if (f === 'head') sh.getRange(row, 1, 1, 4).setBackground(b.olive).setFontColor(b.cream).setFontWeight('bold');
    else if (f === 'sig') { sh.getRange(row, 2, 1, 2).merge(); sh.getRange(row, 1).setFontWeight('bold'); }
  });
  sh.setColumnWidth(1, 150).setColumnWidth(2, 210).setColumnWidth(3, 110).setColumnWidth(4, 330);
  sh.setFrozenRows(1);
  try { sh.setTabColor(b.terracotta); } catch (e) {}
}
function reportCardRows_(s, recs, sum, causes, market, now) {
  const rows = [];
  const add = (sec, item, val, det, cause) => rows.push([market, sec, item, val, det, cause || '', now]);
  const pm = x => '±' + x.medAbs.toFixed(1) + '%';
  const sg = v => (v >= 0 ? '+' : '') + v.toFixed(1) + '%';
  const lean = b => Math.abs(b) < 1 ? 'no lean' : b < 0 ? 'estimates ran HIGH — homes sold ' + Math.abs(b).toFixed(1) + '% below estimate'
    : 'estimates ran LOW — homes sold ' + b.toFixed(1) + '% above estimate';
  const det = x => x.n + ' closed · ' + lean(x.medBias) + ' · within 5%: ' + x.w5 + '% · within 10%: ' + x.w10 + '%' +
    (x.baseMed != null ? ' · list-price reference ±' + x.baseMed.toFixed(1) + '%' : '');
  // 0 — plain-English summary + verdict (v48.2.2)
  const V = modelVerdict_(s, recs);
  saveVerdict_(V, s);
  add('0 · Summary', 'MARKET DIRECTION', V.market.label, V.market.text);
  add('0 · Summary', 'MODEL GRADE', V.label, V.text);
  add('0 · Summary', 'How we did', V.recentN + ' closed', V.how);
  add('0 · Summary', 'What was good', '', V.good);
  add('0 · Summary', 'What was bad', '', V.bad);
  add('0 · Summary', 'What to do next', '', V.next);
  V.market.signals.forEach(x => add('0 · Summary', 'Signal: ' + x.name, x.dir < 0 ? '▼ softer' : x.dir > 0 ? '▲ stronger' : '■ about the same', x.text));
  if (V.market.sellers) { add('0 · Summary', 'For sellers', '', V.market.sellers); add('0 · Summary', 'For buyers', '', V.market.buyers); }
  const D = LAST_DEALS_;
  if (D) add('0 · Summary', 'Signal: listings priced well below estimate', D.list.length + ' of ' + D.pool,
    D.list.length + ' of ' + D.pool + ' active listings the model can price are listed more than its normal margin of error below its estimate. A count that keeps growing month to month means sellers are pricing under the model — a softening sign.');
  // 1 — grade
  if (!recs.length) add('1 · Grade', 'Estimates vs. solds', 'no closings yet', 'Every open listing gets an estimate each month; results appear here as those homes close.');
  else {
    add('1 · Grade', 'Typical miss — last 6 months', sum.recent.n ? pm(sum.recent) : '—', sum.recent.n ? det(sum.recent) : 'no closings in the last 6 months');
    add('1 · Grade', 'Typical miss — all time', pm(sum.all), det(sum.all));
  }
  // 2 — trend
  const months = groupAcc_(recs, 'closeMonth').filter(x => /^\d{4}-\d{2}$/.test(x.key)).reverse().slice(0, 3);
  months.forEach((x, i) => {
    const prev = months[i + 1] && months[i + 1].key === addMonthsToKey_(x.key, -1) ? months[i + 1] : null;   // only the month right before
    const arrow = !prev ? '' : x.s.medAbs < prev.s.medAbs - 0.05 ? '▲ better than ' + prev.key : x.s.medAbs > prev.s.medAbs + 0.05 ? '▼ worse than ' + prev.key : '■ same as ' + prev.key;
    add('2 · Trend by closing month', x.key, pm(x.s), x.s.n + ' closed · ' + lean(x.s.medBias) + (arrow ? ' · ' + arrow : '') + (x.s.n < 5 ? ' · fewer than 5 sales — read loosely' : ''));
  });
  // 3 — did a new version help?
  groupAcc_(recs, 'version').forEach(x => add('3 · By model version', x.key, pm(x.s),
    x.s.n + ' closed · ' + lean(x.s.medBias) + ' · within 10%: ' + x.s.w10 + '%' + (x.s.n < 10 ? ' · fewer than 10 closings — too early to judge this version' : '')));
  // 4 — where we miss (groups with enough sales to mean something)
  const MINN = 5, groups = [];
  [['Price band', 'band'], ['Age at sale', 'ageBand'], ['Neighborhood', 'section']].forEach(([lab, key]) =>
    groupAcc_(recs, key).forEach(x => { if (x.s.n >= MINN && !/^\(|unknown/i.test(x.key)) groups.push({ lab: lab + ': ' + x.key, s: x.s }); }));
  if (!groups.length) add('4 · Where we miss', '—', '—', 'no price band, age group or neighborhood has ' + MINN + '+ closings yet');
  else groups.slice().sort((a, c) => c.s.medAbs - a.s.medAbs).slice(0, 3).forEach(g => add('4 · Where we miss', g.lab, pm(g.s), g.s.n + ' closed · ' + lean(g.s.medBias)));
  // 5 — biggest misses (a cause typed in the last column is optional and is kept)
  const cut = new Date(); cut.setMonth(cut.getMonth() - 6);
  const recent = recs.filter(r => r.soldDate && r.soldDate >= cut);
  const pool = recent.length >= 5 ? recent : recs;
  pool.slice().sort((a, c) => Math.abs(c.err) - Math.abs(a.err)).slice(0, 5).forEach(r => add('5 · Biggest misses', r.mls, sg(r.err * 100),
    r.address + ' · estimate $' + Math.round(r.est).toLocaleString() + ' → sold $' + Math.round(r.sold).toLocaleString() +
    (r.soldDate ? ' on ' + Utilities.formatDate(r.soldDate, tz_(), 'MMM d, yyyy') : '') + ' · ' + r.model + ' · ' + r.version, causes[r.mls]));
  // 6 — model health
  [['SFH', s && s.cm], ['Attached', s && s.cmTH], ['Manufactured', s && s.cmMFG]].forEach(([lbl, m]) => {
    if (!m || !m.ok) { if (lbl !== 'Manufactured') add('6 · Model health', lbl, 'not built', ((m && m.n) || 0) + ' of ' + ((m && m.need) || '?') + ' usable resale sales'); return; }
    add('6 · Model health', lbl + ' — error on unseen sales', m.cvErr != null ? '±' + m.cvErr.toFixed(1) + '%' : '—', m.n + ' sales · ' + (m.spec || 'base') + ' · listing estimates use the ' +
      (m.est && m.est.kind === 'log' ? 'percent' : 'dollar') + ' model' + (m.est && m.est.cvLog != null && m.est.cvLin != null ? ' (dollar ±' + m.est.cvLin.toFixed(1) + '% vs percent ±' + m.est.cvLog.toFixed(1) + '%)' : ''));
    if (m.rules) add('6 · Model health', lbl + ' — pricing rules', m.rules.passed + ' of ' + m.rules.checked + ' passed', rulesLine_(m));
    if ((m.bandBias || []).length) add('6 · Model health', lbl + ' — lean by price on unseen sales', '', m.bandBias.map(x => x.band + ' ' + sg(x.bias) + ' (n=' + x.n + ')').join(' · ') + ' · + = sold above the model');
  });
  // 7 — next look (what the numbers show; the cause comes from you)
  const looks = groups.filter(g => Math.abs(g.s.medBias) >= 5).sort((a, c) => Math.abs(c.s.medBias) - Math.abs(a.s.medBias)).slice(0, 2);
  looks.forEach(g => add('7 · Next look', g.lab, sg(g.s.medBias), 'typically sold ' + Math.abs(g.s.medBias).toFixed(1) + '% ' + (g.s.medBias < 0 ? 'BELOW' : 'ABOVE') + ' estimate across ' + g.s.n +
    ' closings — the model review checks what these homes have in common'));
  [['SFH', s && s.cm], ['Attached', s && s.cmTH]].forEach(([lbl, m]) => {
    const v = m && m.ok && m.extra ? m.extra.recent : null;
    if (v) add('7 · Next look', lbl + ' market', $K_(v), 'sales in the last 3 months closed ' + (v < 0 ? 'BELOW' : 'ABOVE') + ' the long-run trend — now built into the ' + lbl + ' estimates');
  });
  // 8 — worth a look (private): active listings priced well below the model's value
  if (D) {
    if (!D.list.length) add('8 · Worth a look', '—', '0 of ' + D.pool, 'no active listing is priced beyond the model\'s margin of error below its estimate right now');
    D.list.slice(0, 10).forEach(d => add('8 · Worth a look', d.mls, (d.fresh ? '🟢 Fresh ' : '⏳ Sitting ') + '−' + d.gapPct.toFixed(1) + '%', dealDetail_(d)));
    if (D.list.length > 10) add('8 · Worth a look', '…', '+' + (D.list.length - 10) + ' more', 'full list on the market sheet tab ' + DEALS_TAB_);
  }
  if (!rows.some(r => /Next look/.test(r[1]))) add('7 · Next look', '—', '—', recs.length ? 'no group with ' + MINN + '+ closings is off by 5% or more' : 'waiting for closings');
  return rows;
}
let LAST_CARD_OK_ = false;
function pushReportCard_(s, recs, sum, causes, market, now) {
  const rows = reportCardRows_(s, recs, sum, causes, market, now);
  try { buildReportCardTab_(rows, LAST_VERDICT_); LAST_CARD_OK_ = true; } catch (e) { Logger.log('Report Card tab: ' + e.message); }
  registryReplace_(REPORT_CARD_TAB_, REPORT_CARD_HEAD_, r => String(r[0]) !== market, rows);
  try {
    const sh = SpreadsheetApp.openById(TRACKER_SHEET_ID).getSheetByName(REPORT_CARD_TAB_);
    sh.setColumnWidth(1, 150).setColumnWidth(2, 190).setColumnWidth(3, 230).setColumnWidth(4, 110).setColumnWidth(5, 560).setColumnWidth(6, 240);
    sh.getRange(1, 5, Math.max(sh.getLastRow(), 1), 2).setWrap(true);
    // the verdict line of each market stands out
    const all = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), REPORT_CARD_HEAD_.length).getValues();
    sh.getRange(1, 1, all.length, REPORT_CARD_HEAD_.length).setFontWeight('normal').setBackground(null);
    sh.getRange(1, 1, 1, REPORT_CARD_HEAD_.length).setFontWeight('bold');
    all.forEach((r, i) => { if (r[2] === 'MARKET DIRECTION' || r[2] === 'MODEL GRADE') sh.getRange(i + 1, 1, 1, REPORT_CARD_HEAD_.length).setFontWeight('bold').setBackground(CONFIG.brand.cream); });
  } catch (e) {}
  if (!(s && s.reportMonthKey)) return rows.length;   // no stats yet → nothing to log for a month
  const month = s.reportMonthKey;
  const r1 = v => v == null ? '' : Math.round(v * 10) / 10;
  const cnt = (m, k) => m && m.ok && m.rules ? (k === 'held' ? m.rules.held.length : Object.keys(m.rules.drop).length) : 0;
  const models = [s && s.cm, s && s.cmTH, s && s.cmMFG];
  const hHead = ['Market', 'Report Month', 'Pipeline Version', 'Closed (all time)', 'Typical miss % (all time)', 'Bias % (all time)', 'Within 10% (all time)',
    'Closed (6 mo)', 'Typical miss % (6 mo)', 'Bias % (6 mo)', 'List price reference %', 'SFH unseen-sale error %', 'Attached unseen-sale error %',
    'Rates held at a limit', 'Rates left out', 'Updated', 'Verdict', 'Worth-a-look listings', 'Active listings priced by the model'];
  const a = sum.all, b = sum.recent;
  registryReplace_(REPORT_CARD_HIST_TAB_, hHead, r => !(String(r[0]) === market && normMonth_(r[1]) === month), [[market, month, VERSION,
    a.n, a.n ? r1(a.medAbs) : '', a.n ? r1(a.bias) : '', a.n ? a.w10 : '', b.n, b.n ? r1(b.medAbs) : '', b.n ? r1(b.bias) : '', r1(a.baseMed),
    s && s.cm && s.cm.ok ? r1(s.cm.cvErr) : '', s && s.cmTH && s.cmTH.ok ? r1(s.cmTH.cvErr) : '',
    models.reduce((t, m) => t + cnt(m, 'held'), 0), models.reduce((t, m) => t + cnt(m, 'drop'), 0), now,
    LAST_VERDICT_ ? LAST_VERDICT_.market.label + ' · model: ' + LAST_VERDICT_.label : '', LAST_DEALS_ ? LAST_DEALS_.list.length : '', LAST_DEALS_ ? LAST_DEALS_.pool : '']]);
  return rows.length + 1;
}
// every rate with its trust range and what the pricing rules did to it — one row per feature
function rateList_(m, type) {
  if (!m || !m.ok) return [];
  const rules = m.rules || { drop: {}, rough: {}, held: [], heldTxt: [] };
  const chain = CHAIN_[type] || [];
  const ruleOf = key => {
    if (rules.drop[key]) return 'left out — ' + rules.drop[key].why;
    if (rules.rough && rules.rough[key]) return 'kept, rough (range reaches zero)';
    const i = chain.indexOf(key);
    if (i > 0 && rules.held.indexOf(chain[i - 1]) > -1) return 'held at the ' + rateLabel_(chain[i - 1]).toLowerCase() + ' rate (rule 1)';
    if (i === chain.length - 1 && i > -1 && rules.held.indexOf(key) > -1) return 'held at $0';
    return 'ok';
  };
  const R = (label, key, rate) => rate == null ? null : { label, rate, se: m.rng ? m.rng[key] : null, rule: ruleOf(key) };
  const base = type === 'SFH'
    ? [R('Main floor $/sqft', 'l1', m.l1), R('Upper floors $/sqft', 'up', m.up), R('Finished basement $/sqft', 'fin', m.fin), R('Unfinished basement $/sqft', 'unf', m.unf),
       R('Lot $/acre', 'acre', m.acre), R('Walkout/daylight basement $', 'walk', m.walk), R('Garage $/bay', 'gar', m.gar), R('Age $/year', 'age', m.age), R('Full bath $', 'bath', m.bathRate)]
    : type === 'TH'
      ? [R('Above-grade $/sqft', 'ag', m.ag), R('Finished basement $/sqft', 'fin', m.fin), R('Unfinished basement $/sqft', 'unf', m.unf),
         R('Garage $/bay', 'gar', m.gar), R('Age $/year', 'age', m.age), R('Full bath $', 'bath', m.bathRate)]
      : [R('Living $/sqft', 'sqft', m.sqft), R('Lot $/acre', 'acre', m.acre), R('Garage $/bay', 'gar', m.gar), R('Age $/year', 'age', m.age), R('Full bath $', 'bath', m.bathRate)];
  if (m.adu != null) base.push(R('ADU $', 'adu', m.adu));
  Object.keys(m.extra || {}).forEach(k => base.push(R(EXTRA_DEFS_[k].label, 'x:' + k, m.extra[k])));
  LOC_KINDS_.forEach(L => Object.keys(m[L.out] || {}).forEach(g => base.push(R(L.label + ': ' + g, L.out + ':' + g, m[L.out][g]))));
  Object.keys(rules.drop).forEach(key => { if (LOC_KINDS_.some(L => key.indexOf(L.out + ':') === 0)) base.push({ label: rateLabel_(key), rate: 0, se: null, rule: ruleOf(key) }); });
  return base.filter(Boolean);
}
// called on each LIVE publish: this month's rates → Registry "📐 Rate History"
function pushRateHistory_(s) {
  if (!hasLocation_()) return 0;
  const market = registryMarket_(), now = new Date(), month = s.reportMonthKey;
  const head = ['Market', 'Report Month', 'Model', 'Feature', 'Rate', 'Likely Low', 'Likely High', 'Sales (n)', 'R²', 'In-sample Error %',
    'Out-of-sample Error %', 'Spec', 'Listing-Estimate Model', 'Pipeline Version', 'Updated', 'Pricing Rule'];
  const rows = [];
  [['SFH', s.cm], ['Attached', s.cmTH], ['Manufactured', s.cmMFG]].forEach(([lbl, m]) => {
    const type = lbl === 'SFH' ? 'SFH' : lbl === 'Attached' ? 'TH' : 'MFG';
    rateList_(m, type).forEach(x => rows.push([market, month, lbl, x.label, Math.round(x.rate * 100) / 100,
      x.se != null ? Math.round((x.rate - 2 * x.se) * 100) / 100 : '', x.se != null ? Math.round((x.rate + 2 * x.se) * 100) / 100 : '',
      m.n, Math.round(m.r2 * 1000) / 1000, Math.round(m.medErr * 10) / 10, m.cvErr != null ? Math.round(m.cvErr * 10) / 10 : '',
      m.spec || 'base', m.est ? (m.est.kind === 'log' ? 'percent' : 'dollar') : '', VERSION, now, x.rule]));
  });
  if (!rows.length) return 0;
  return registryReplace_('📐 Rate History', head, r => !(String(r[0]) === market && normMonth_(r[1]) === month), rows);
}

// ============================================================
// 🏙️ MARKETS (multi-city sheets only — tab created on first use)
// ============================================================
const MARKETS_TAB = '🏙️ Markets';
const MARKETS_HEADERS = ['Market Name', 'Cities', 'GitHub Path', 'Scope Note', 'Boundary'];   // v49.2: Boundary = KML file#placemark name (blank = whole cities)
function ensureMarketsTab_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(MARKETS_TAB);
  if (sh && String(sh.getRange(1, 1).getValue()).trim() === 'Market Name') {
    if (String(sh.getRange(1, 5).getValue()).trim() !== 'Boundary')   // v49.2 — add the column, keep the rows
      sh.getRange(1, 5).setValue('Boundary').setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
    return sh;
  }
  if (sh) ss.deleteSheet(sh);
  sh = ss.insertSheet(MARKETS_TAB);
  sh.setTabColor(CONFIG.brand.olive);
  sh.getRange(1, 1, 1, MARKETS_HEADERS.length).setValues([MARKETS_HEADERS]).setBackground(CONFIG.brand.navy).setFontColor(CONFIG.brand.cream).setFontWeight('bold');
  sh.setFrozenRows(1);
  return sh;
}
function listDistinctCities_() {
  const raw = scanAll_();
  const counts = {};
  [].concat(raw.solds, raw.actives, raw.underContract, raw.backup).forEach(r => {
    const c = String(r.city || '').trim(); if (c) counts[c] = (counts[c] || 0) + 1;
  });
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map(c => ({ city: c, count: counts[c] }));
}
function readMarkets_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(MARKETS_TAB);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, MARKETS_HEADERS.length).getValues().filter(r => String(r[0]).trim()).map((r, i) => {
    const m = { sheetRow: i + 2, name: String(r[0]).trim(), cities: String(r[1]).split(',').map(s => s.trim()).filter(Boolean),
      githubPath: String(r[2]).trim(), scopeNote: String(r[3]).trim(), boundary: String(r[4] || '').trim() };
    if (m.boundary) { m.cities = m.cities.slice(); m.cities.area = { spec: m.boundary, name: m.name }; }   // v49.2 — rides along with the city list
    return m;
  });
}
function upsertMarket_(name, cities, githubPath, scopeNote) {
  const sh = ensureMarketsTab_();
  const existing = readMarkets_().find(m => m.name.toLowerCase() === name.toLowerCase());
  const row = [name, cities.join(', '), githubPath, scopeNote];
  if (existing) sh.getRange(existing.sheetRow, 1, 1, 4).setValues([row]);   // Boundary (col 5) is left as typed
  else sh.getRange(sh.getLastRow() + 1, 1, 1, 4).setValues([row]);
}
function unassignedCities_() {
  const assigned = new Set();
  readMarkets_().forEach(m => m.cities.forEach(c => assigned.add(c.toLowerCase())));
  return listDistinctCities_().filter(c => !assigned.has(c.city.toLowerCase()));
}
function setOrAddMarket() {
  const ui = ui_();
  if (!ui) throw new Error('Set/Add Market needs a computer (dialog).');
  const cityList = listDistinctCities_();
  if (!cityList.length) { ui.alert('No cities found yet — paste data first.'); return 'no cities'; }
  const r1 = ui.prompt('📍 Set/Add Market', 'Market name (existing name = edit, new name = create):', ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const name = r1.getResponseText().trim();
  if (!name) return 'cancelled';
  const existing = readMarkets_().find(m => m.name.toLowerCase() === name.toLowerCase());
  const listText = cityList.map((c, i) => (i + 1) + ' — ' + c.city + ' (' + c.count + ' rows)').join('\n');
  const r2 = ui.prompt('🏙️ Cities for "' + name + '"', 'Leave BLANK for ALL cities — or type the numbers to include, comma-separated (replaces the full list):\n\n' + listText +
    (existing ? '\n\nCurrently: ' + existing.cities.join(', ') : ''), ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const typed = r2.getResponseText().trim();
  const nums = typed ? typed.split(',').map(s => parseInt(s.trim(), 10)).filter(n => n >= 1 && n <= cityList.length)
    : cityList.map((c, i) => i + 1);   // v48.0: blank = every city
  if (!nums.length) { ui.alert('No valid numbers — nothing saved.'); return 'cancelled'; }
  const cities = Array.from(new Set(nums.map(n => cityList[n - 1].city)));
  let githubPath = existing ? existing.githubPath : null, scopeNote = existing ? existing.scopeNote : null;
  if (!existing) {
    githubPath = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '/index.html';
    const r3 = ui.prompt('📝 Scope note for "' + name + '"', 'One line describing what this market covers (blank = "All of ' + name + '"):', ui.ButtonSet.OK_CANCEL);
    scopeNote = (r3.getSelectedButton() === ui.Button.OK && r3.getResponseText().trim()) ? r3.getResponseText().trim() : 'All of ' + name;
  }
  upsertMarket_(name, cities, githubPath, scopeNote);
  const adopted = adoptSingleMarket_();   // v48.0: first market on a sheet with no location becomes its location
  if (adopted) buildRunTab_();
  ui.alert('✅ "' + name + '" now includes: ' + cities.join(', ') + '\nPublishes to: ' + githubPath + (adopted ? '\n\n📍 Also set as this sheet\'s market (🚀 Monthly Run publishes it).' : ''));
  return name + ': ' + cities.join(', ');
}
function setOrAddMarketAlert() { runLogged_('setOrAddMarket'); }

function runReportForMarket() {
  const ui = ui_();
  const markets = readMarkets_();
  if (!markets.length) {
    // v48.1 — a sheet whose market was set with 📍 Location / 🆕 New Market publishes with 🚀 Monthly Run
    const msg = hasLocation_()
      ? 'This sheet has ONE market (' + CONFIG.farmName + ') — publish it with 🚀 Monthly Run. ▶ Run Report for Market is only for sheets with a 🏙️ Markets list.'
      : 'No markets defined yet — run 📍 Set/Add Market first (computer).';
    alertIfDesktop_(msg);
    return msg;
  }
  let market;
  if (markets.length === 1) market = markets[0];   // v48.0: one market → no dialog → phone-safe
  else {
    if (!ui) throw new Error('This sheet has ' + markets.length + ' markets — pick one from a computer (menu ▶ Run Report for Market).');
    const r = ui.prompt('▶ Run Report for Market', 'Pick a market:\n\n' + markets.map((m, i) => (i + 1) + ' — ' + m.name + ' (' + m.cities.join(', ') + ')').join('\n'), ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
    const idx = parseInt(r.getResponseText().trim(), 10);
    if (!idx || idx < 1 || idx > markets.length) { ui.alert('Not a valid number.'); return 'cancelled'; }
    market = markets[idx - 1];
  }
  // v49.0 — month picker (blank = the live month). Earlier months are backfills: history only.
  const monthKeys = ui ? pickMonths_(ui, '🗓 ' + market.name + ' — which month(s)?',
    'Leave BLANK for the live month — or type numbers separated by commas (e.g. 3,4,5) to backfill. About 4–5 months per run (6-minute limit).')
    : [detectFinalizedMonthKey_()];
  if (!monthKeys) return 'cancelled';
  applyMarket_(market);
  GH_STATS_ = { put: 0, same: 0, retried: 0 };
  const results = monthKeys.map(mk => {
    try { return publishMonthReport_(mk, 'market', null, market); } catch (e) { return market.name + ' ' + monthLabel_(mk) + ' — ❌ ' + e.message; }
  });
  const gh = 'GitHub: ' + GH_STATS_.put + ' written, ' + GH_STATS_.same + ' unchanged' + (GH_STATS_.retried ? ', ' + GH_STATS_.retried + ' retries' : '');
  alertIfDesktop_('▶ ' + market.name + ':\n\n' + results.join('\n') + '\n\n' + gh);
  return results.join(' | ') + ' · ' + gh;
}

// ============================================================
// 📍 LOCATION PICKER (stored per sheet, survives code updates)
// ============================================================
const LOC_PRESETS = {
  '1': { farmName: 'Traverse Mountain', farmShort: 'TM', areaLine: 'all of Traverse Mountain',
    scopeNote: 'the Traverse Mountain community of Lehi only', numbersLine: "Here's the mountain in numbers.",
    agentTagline: 'Data-driven real estate in Traverse Mountain', path: 'index.html' },
  '2': { farmName: 'Lehi', farmShort: 'Lehi', areaLine: 'all of Lehi', scopeNote: 'all of Lehi city limits — includes Traverse Mountain',
    numbersLine: "Here's Lehi in numbers.", agentTagline: 'Data-driven real estate in Lehi', path: 'lehi/index.html' },
  '3': { farmName: 'Eagle Mountain', farmShort: 'EM', areaLine: 'all of Eagle Mountain', scopeNote: 'Eagle Mountain city limits',
    numbersLine: "Here's Eagle Mountain in numbers.", agentTagline: 'Data-driven real estate in Eagle Mountain', path: 'eagle-mountain/index.html' },
  '4': { farmName: 'Tooele', farmShort: 'Tooele', areaLine: 'all of Tooele', scopeNote: 'Tooele city only — excludes Erda, Grantsville, Stansbury Park',
    numbersLine: "Here's Tooele in numbers.", agentTagline: 'Data-driven real estate in Tooele', path: 'tooele/index.html' },
  '5': { farmName: 'West Jordan', farmShort: 'West Jordan', areaLine: 'all of West Jordan', scopeNote: 'West Jordan city limits only',
    numbersLine: "Here's West Jordan in numbers.", agentTagline: 'Data-driven real estate in West Jordan', path: 'west-jordan/index.html' }
};
function applyLocation_() {
  try {
    const raw = props_().getProperty('LOCATION');
    if (!raw) return;
    const L = JSON.parse(raw);
    CONFIG.farmName = L.farmName; CONFIG.farmShort = L.farmShort; CONFIG.areaLine = L.areaLine; CONFIG.scopeNote = L.scopeNote;
    CONFIG.numbersLine = L.numbersLine; CONFIG.agentTagline = L.agentTagline;
    CONFIG.github.path = L.path ? pathPrefix_() + L.path : '';   // v48.0: 🧪 test folder prefix
  } catch (e) { Logger.log('applyLocation: ' + e); }
}
// v48.0 — a sheet with no location and exactly ONE market in 🏙️ Markets adopts
// that market as its location (e.g. Duchesne). Runs at the start of every action
// (after setContext in library mode), never at load time.
function adoptSingleMarket_() {
  try {
    if (props_().getProperty('LOCATION')) return '';
    const ms = readMarkets_();
    if (ms.length !== 1) return '';
    const m = ms[0];
    const L = { farmName: m.name, farmShort: m.name, areaLine: 'all of ' + m.name, scopeNote: m.scopeNote || m.cities.join(', '),
      numbersLine: "Here's " + m.name + ' in numbers.', agentTagline: 'Data-driven real estate in ' + m.name,
      path: m.githubPath, cities: m.cities };
    props_().setProperty('LOCATION', JSON.stringify(L));
    applyLocation_();
    logRun_('📍 Location adopted', m.name + ' (the only market in ' + MARKETS_TAB + ') → ' + m.githubPath, 'auto');
    return m.name;
  } catch (e) { return ''; }
}
function resolveLocation_(t, ui) {
  if (!t) return null;
  let L = LOC_PRESETS[t];
  if (!L) Object.keys(LOC_PRESETS).forEach(k => {
    const pz = LOC_PRESETS[k];
    if (!L && (pz.farmName.toLowerCase() === t.toLowerCase() || pz.farmShort.toLowerCase() === t.toLowerCase())) L = pz;
  });
  if (!L) {
    const name = t.replace(/\b\w/g, c => c.toUpperCase());
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    let scope = 'all of ' + name;
    if (ui) {
      const s = ui.prompt('📍 Scope for ' + name, 'One line: exactly what this market includes/excludes.', ui.ButtonSet.OK_CANCEL);
      if (s.getSelectedButton() === ui.Button.OK && s.getResponseText().trim()) scope = s.getResponseText().trim();
    }
    L = { farmName: name, farmShort: name, areaLine: 'all of ' + name, scopeNote: scope,
      numbersLine: "Here's " + name + ' in numbers.', agentTagline: 'Data-driven real estate in ' + name, path: slug + '/index.html' };
  }
  return L;
}
function setLocation() {
  const ui = ui_();
  if (!ui) throw new Error('Set Location needs a computer (dialog).');
  const r = ui.prompt('📍 Set Location for THIS sheet', '1 — Traverse Mountain\n2 — Lehi\n3 — Eagle Mountain\n4 — Tooele\n5 — West Jordan\n\nOr type any other area name.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const t = r.getResponseText().trim();
  if (!t) return;
  const L = resolveLocation_(t, ui);
  if (!L) return;
  props_().setProperty('LOCATION', JSON.stringify(L));
  applyLocation_();
  buildRunTab_();
  ui.alert('📍 This sheet is now: ' + L.farmName + '\nScope: ' + L.scopeNote + '\nPublishes to: https://' + CONFIG.github.owner + '.github.io/' +
    CONFIG.github.repo + '/' + L.path.replace(/index\.html$/, ''));
}

// ============================================================
// PROJECT REGISTRY TRACKER
// ============================================================
const TRACKER_SHEET_ID = '1gtsQwS67i2spgtwgH-MeiFO_qqJJZtkSkw18BZHZ3Sg';
const TRACKER_COLUMNS = ['Timestamp', 'Project', 'Type', 'Pipeline', 'Area', 'Version', 'Source URL', 'Published URL', 'Record Count',
  'Status', 'Last Error', 'Data Source / Language', 'Script / Project Link', 'Change Notes', 'Environment', 'Claude Chat Link', 'Past Reports URL'];
const TRACKER_KEY_COLS = ['Project', 'Pipeline', 'Area'];
function ensureTrackerHeaderCurrent_(sh, columns) {
  if (!sh) return;
  const currentHeader = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0].map(String);
  const missing = columns.filter(c => currentHeader.indexOf(c) === -1);
  if (!missing.length) return;
  const newHeader = currentHeader.filter(Boolean).concat(missing);
  sh.getRange(1, 1, 1, newHeader.length).setValues([newHeader]);
}
function registerToTracker_(data) {
  try {
    const ss = SpreadsheetApp.openById(TRACKER_SHEET_ID);
    const dash = ss.getSheetByName('Dashboard'), hist = ss.getSheetByName('History'), archive = ss.getSheetByName('Archive');
    [dash, hist, archive].forEach(sh => ensureTrackerHeaderCurrent_(sh, TRACKER_COLUMNS));
    const chatLink = data.chatLink || props_().getProperty('CURRENT_CHAT_URL') || '';
    const map = { 'Timestamp': new Date(), 'Project': data.project, 'Type': data.type, 'Pipeline': data.pipeline, 'Area': data.area,
      'Version': data.version, 'Source URL': data.sourceUrl, 'Published URL': data.publishedUrl, 'Record Count': data.recordCount ?? '',
      'Status': data.status || 'Live', 'Last Error': data.lastError, 'Data Source / Language': data.dataSource,
      'Script / Project Link': data.scriptLink, 'Change Notes': data.changeNotes, 'Environment': data.environment || 'Production',
      'Claude Chat Link': chatLink, 'Past Reports URL': data.pastReportsUrl };
    const row = TRACKER_COLUMNS.map(c => map[c] == null ? '' : map[c]);
    hist.appendRow(row);
    const dashData = dash.getDataRange().getValues();
    const hi = {}; TRACKER_COLUMNS.forEach((c, i) => hi[c] = i);
    let matchRow = -1;
    for (let i = 1; i < dashData.length; i++) {
      if (TRACKER_KEY_COLS.every(k => (dashData[i][hi[k]] || '') === (row[hi[k]] || ''))) { matchRow = i + 1; break; }
    }
    if (matchRow === -1) dash.appendRow(row);
    else {
      const existingVersion = dashData[matchRow - 1][hi['Version']];
      if (existingVersion && existingVersion !== row[hi['Version']]) archive.appendRow(dashData[matchRow - 1]);
      dash.getRange(matchRow, 1, 1, row.length).setValues([row]);
    }
  } catch (e) { Logger.log('registerToTracker_ failed: ' + e.message); }
}

// ============================================================
// v46.0 ONE-TIME MIGRATION (runs automatically before the first action)
// ============================================================
function normalizeDataTab_() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  if (!sh || sh.getLastRow() < 2) return 0;
  ensureDataHeaderCurrent_(sh);
  const width = sh.getLastColumn();
  const dCanon = sh.getRange(1, 1, 1, width).getValues()[0].map(h => canonHeader_(String(h)));
  const dI = n => dCanon.indexOf(n);
  const mI = dI('MLS#'), sI = dI('Status'), flI = dI('Data Flags');
  const oldLen = sh.getLastRow() - 1;
  let removed = 0;
  const rows = sh.getRange(2, 1, oldLen, width).getValues().filter(r => { if (isHeaderLikeRow_(r, mI, sI)) { removed++; return false; } return true; });
  const bI = dI('Builder'), csI = dI('Construction Status');
  BUILDER_DICT_ = null;
  rows.forEach(r => {
    if (csI > -1) r[csI] = csNorm_(r[csI]);   // v48.1: repair 12/31/1899 artifacts
    if (flI > -1) r[flI] = rowFlags_(flagObjFromRow_(r, dI));
    if (bI > -1) { const cur = String(r[bI] || ''); if (!cur || /\(unconfirmed\)$/.test(cur)) { r[bI] = ''; assignBuilderRow_(r, dI, null); } }
  });
  if (rows.length) sh.getRange(2, 1, rows.length, width).setValues(rows);
  if (oldLen > rows.length) sh.getRange(2 + rows.length, 1, oldLen - rows.length, width).clearContent();
  enforceColumnFormats_(sh);
  return removed;
}
function ensureV46Migration_() { // (name kept; migrates to the current VERSION)
  const p = props_();
  if (p.getProperty('MIGRATED_VERSION') === VERSION) return '';
  const ss = SpreadsheetApp.getActive();
  const log = [];
  try { const n = normalizeDataTab_(); log.push('Data tab: new columns added' + (n ? ', ' + n + ' stray header row(s) removed' : '') + ', flags computed'); }
  catch (e) { log.push('Data normalize skipped: ' + e.message); }
  const il = ss.getSheetByName('Import Log');
  if (il) {
    try {
      const v = il.getDataRange().getValues().slice(1).filter(r => r[0] !== '' && r[0] != null);
      const rl = ensureRunLog_();
      if (v.length) {
        const rows = v.map(r => [r[0] instanceof Date ? Utilities.formatDate(r[0], tz_(), 'MMM d, yyyy h:mm:ss a') : String(r[0]),
          'Import (legacy log)', 'migrated', 'added ' + r[1] + ' / updated ' + r[2] + ' / skipped ' + r[3]]);
        rl.getRange(rl.getLastRow() + 1, 1, rows.length, 4).setValues(rows);
      }
      ss.deleteSheet(il);
      log.push('Import Log merged into Run Log (' + v.length + ' rows)');
    } catch (e) { log.push('Import Log merge skipped: ' + e.message); }
  }
  ['Stats', 'ReadMe', 'Pricing Model'].forEach(n => { const sh = ss.getSheetByName(n); if (sh) { ss.deleteSheet(sh); log.push(n + ' removed'); } });
  try {
    const tokenTabs = new Set(scanForExposedTokens_().map(h => h.sheet));
    tokenTabs.forEach(n => {
      if (/^\s*git\s*-?\s*hub\s*$/i.test(n)) { const sh = ss.getSheetByName(n); if (sh) { ss.deleteSheet(sh); log.push('"' + n + '" tab (exposed token) deleted'); } }
    });
  } catch (e) {}
  try { const d = dedupeListingEstimates_(); if (d) log.push(d + ' duplicate Listing Estimates rows removed'); } catch (e) { log.push('LE cleanup skipped: ' + e.message); }
  try { const h = seedHistory_(); if (h) log.push('🗂 History seeded: ' + h + ' events (month-accurate inventory from ' + historyFullFrom_() + ')'); } catch (e) { log.push('History seed skipped: ' + e.message); }
  try { ensureLookups_(); updateSubdivisionList_(); } catch (e) {}
  try { ensureAccuracyTab_(); buildAccuracyTab_(); } catch (e) {}
  try { ensureListingEstTab_(); ensureRunLog_(); } catch (e) {}
  buildRunTab_();
  arrangeTabs_();
  p.setProperty('MIGRATED_VERSION', VERSION);
  const msg = log.join(' · ') || 'nothing to migrate';
  logRun_(VERSION + ' migration', msg, 'auto');
  return msg;
}

// ============================================================
// v49.0 — WEBSITE DATA (data.json schema 2), areas.json, GUARDS, PARCEL GPS,
// MONTH PICKER FOR ▶ Run Report for Market, comps.csv (private repo, off until set up).
// Spec: lwl-handoffs/specs/pipeline-v49-data.md v1.1. Rules: data.json only ADDS fields.
// ============================================================

// ---------- index bands (same numbers idxLabel_ uses — read here, never changed) ----------
const INDEX_BANDS_ = { buyers: 35, leaningBuyers: 45, balancedMax: 55, leaningSellers: 65 };
const DEFAULT_PRICE_BANDS_ = [0, 500000, 750000, 1000000];
const MARKET_PRICE_BANDS_ = { 'traverse mountain': [0, 600000, 800000, 1100000] };
function priceBands_() {
  try {
    const p = props_().getProperty('PRICE_BANDS');
    if (p) { const a = JSON.parse(p); if (Array.isArray(a) && a.length >= 2) return a.map(Number); }
  } catch (e) {}
  return MARKET_PRICE_BANDS_[String(CONFIG.farmName).toLowerCase()] || DEFAULT_PRICE_BANDS_;
}
function bandLabel_(bands, i) {
  const k = v => v >= 1000000 ? (Math.round(v / 100000) / 10).toString().replace(/\.0$/, '') + 'm' : Math.round(v / 1000) + 'k';
  return i === bands.length - 1 ? k(bands[i]) + '+' : (bands[i] === 0 ? '0' : k(bands[i])) + '-' + k(bands[i + 1]);
}
function bandIndex_(bands, price) {
  if (price == null || !(price > 0)) return -1;
  let idx = 0;
  for (let i = 0; i < bands.length; i++) if (price >= bands[i]) idx = i;
  return idx;
}
const STYLE49_ = { SFH: 'single-family', TOWN: 'townhome', CONDO: 'condo', TWIN: 'twin-home', MFG: 'manufactured', CABIN: 'cabin' };
function style49_(r) { return STYLE49_[r.ptype] || 'single-family'; }
function round1_(v) { return v == null || isNaN(v) ? null : Math.round(v * 10) / 10; }
function round0_(v) { return v == null || isNaN(v) ? null : Math.round(v); }
function ymd_(d) { return d ? Utilities.formatDate(d, tz_(), 'yyyy-MM-dd') : null; }

// Extra stats for data.json v2 — called from computeStatsForMonth_ (adds fields, changes nothing else)
function computeExtras49_(c) {
  const { solds, actives, last12, last3, anchorEnd, monthKey, raw, cityFilter, isMidMonth } = c;
  const ppsfOf = rs => median_(rs.filter(r => r.sqft).map(r => r.sp / r.sqft));
  const inMarket = marketPred_(cityFilter);   // v49.2

  // monthly counts (12 months), resale vs new construction
  const by = {};
  last12.forEach(r => { const k = monthKeyOf_(r.date); const o = by[k] = by[k] || { month: k, n: 0, resale: 0, newConstruction: 0 }; o.n++; if (r.isNewCon) o.newConstruction++; else o.resale++; });
  const monthly = Object.keys(by).sort().map(k => by[k]);

  // price-band segments (Option B): type × style × band; MOI on a trailing 6-month band pace
  const bands = priceBands_();
  const six = new Date(anchorEnd); six.setMonth(six.getMonth() - 6);
  const last6 = solds.filter(r => r.date && r.date >= six && r.date < anchorEnd);
  const seg = {};
  const key = (type, style, b) => type + '|' + style + '|' + b;
  const get = (type, style, b) => seg[key(type, style, b)] = seg[key(type, style, b)] || { type, style, band: bandLabel_(bands, b), bi: b, sold: [], sold6: 0, active: 0 };
  last12.forEach(r => { const b = bandIndex_(bands, r.sp); if (b < 0) return; get(r.isNewCon ? 'new-construction' : 'resale', style49_(r), b).sold.push(r); });
  last6.forEach(r => { const b = bandIndex_(bands, r.sp); if (b < 0) return; get(r.isNewCon ? 'new-construction' : 'resale', style49_(r), b).sold6++; });
  actives.forEach(r => { const b = bandIndex_(bands, r.lp); if (b < 0) return; get(isNewCon_(r.yb, r.constructionStatus) ? 'new-construction' : 'resale', style49_(r), b).active++; });
  const typeOrder = { 'resale': 0, 'new-construction': 1 };
  const segmentsByBand = Object.keys(seg).map(k => seg[k]).map(x => {
    const n = x.sold.length, pace = x.sold6 / 6;
    return { type: x.type, style: x.style, band: x.band, sold12: n, medPrice: round0_(median_(x.sold.map(r => r.sp))),
      ppsf: round0_(ppsfOf(x.sold)), active: x.active, moi: pace > 0 ? round1_(x.active / pace) : null, n, smallSample: n < 5, _o: [typeOrder[x.type], x.style, x.bi] };
  }).sort((a, b) => a._o[0] - b._o[0] || (a._o[1] < b._o[1] ? -1 : a._o[1] > b._o[1] ? 1 : 0) || a._o[2] - b._o[2])
    .map(x => { delete x._o; return x; });

  // prior-edition comparison (same windows, one month earlier) → unusual changes
  const prevEnd = new Date(anchorEnd); prevEnd.setMonth(prevEnd.getMonth() - 1);
  const prevStart = new Date(prevEnd); prevStart.setMonth(prevStart.getMonth() - 3);
  const prev3e = solds.filter(r => r.date && r.date >= prevStart && r.date < prevEnd);
  const cmp = [
    ['medPrice3', median_(last3.map(r => r.sp)), median_(prev3e.map(r => r.sp))],
    ['medPpsf3', ppsfOf(last3), ppsfOf(prev3e)],
    ['sales3', last3.length, prev3e.length]
  ];
  const unusualChanges = cmp.filter(m => m[1] != null && m[2]).map(m => ({ metric: m[0], changePct: round1_((m[1] - m[2]) / m[2] * 100), note: 'vs prior edition' }))
    .filter(m => Math.abs(m.changePct) >= 15);

  // geo (aggregate only) + match counts, for this market's rows
  const all = [].concat(raw.solds, raw.actives, raw.underContract, raw.backup).filter(inMarket);
  const pts = all.filter(r => r.lat != null && r.lon != null && (r.geoSource === 'parcel' || r.geoSource === 'address'));
  const geoMatched = all.filter(r => r.geoSource === 'parcel' || r.geoSource === 'address').length;   // on the parcel itself
  const geoApprox = all.filter(r => /^(plat|subdivision|school)$/.test(r.geoSource || '')).length;   // area centre only
  let geo = null;
  if (pts.length >= 10) {
    const q = (arr, p) => { const a = arr.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.max(0, Math.floor(p * (a.length - 1))))]; };
    const la = pts.map(r => r.lat), lo = pts.map(r => r.lon);
    const r5 = v => Math.round(v * 100000) / 100000;
    geo = { centroid: [r5(median_(la)), r5(median_(lo))], bbox: [r5(q(la, 0.02)), r5(q(lo, 0.02)), r5(q(la, 0.98)), r5(q(lo, 0.98))] };
  }
  const areaQ = cityFilter && cityFilter.area ? areaQuality_(cityFilter) : null;   // v49.2
  const excludedRows = (raw.meta.excludedByCity ? Object.keys(raw.meta.excludedByCity).filter(cn => inMarket({ city: cn })).reduce((s, cn) => s + raw.meta.excludedByCity[cn], 0) : 0);

  // completeness: data must reach the end of the report month; mid-month reports are never complete
  const monthEnd = new Date(anchorEnd.getTime() - 864e5);
  const dt = raw.meta.dataThrough;
  const complete = !isMidMonth && !!dt && dt >= new Date(monthEnd.getFullYear(), monthEnd.getMonth(), monthEnd.getDate() - 2) && !raw.meta.strayHeaders;

  return { monthly, segmentsByBand, priceBands: bands, unusualChanges, geo, geoMatched, geoApprox, geoUnmatched: all.length - geoMatched - geoApprox, excludedRows, complete,
    dataThrough: dt ? ymd_(dt) : null, monthKey, areaQ };
}

// direction block (resale only, vs the same months a year ago) — wording identical to the report
function direction49_(s) {
  let D;
  try { D = marketDirection_(s); } catch (e) { return null; }
  const g = s.signals || {}, now = g.now || {}, yoy = g.yoy || {};
  const trendOf = d => d < 0 ? 'softer' : d > 0 ? 'stronger' : 'same';
  const verdict = { SOFT: 'softening', HOT: 'strengthening', STEADY: 'steady', MIXED: 'mixed', NA: 'insufficient' }[D.code];
  const measures = D.signals.map(x => {
    if (x.key === 'price') return { key: 'saleToOriginalList', now: round1_(now.disc != null ? -now.disc : null), yearAgo: round1_(yoy.disc != null ? -yoy.disc : null), unit: 'pct', trend: trendOf(x.dir), n: now.nOrig, nYearAgo: yoy.nOrig };
    if (x.key === 'cuts') return { key: 'priceCutShare', now: round1_(now.cutShare), yearAgo: round1_(yoy.cutShare), unit: 'share', typicalCutPct: round1_(now.cutSize), trend: trendOf(x.dir), n: now.nOrig, nYearAgo: yoy.nOrig };
    if (x.key === 'dom') return { key: 'daysToSell', now: round0_(now.dom), yearAgo: round0_(yoy.dom), unit: 'days', trend: trendOf(x.dir), n: now.n, nYearAgo: yoy.n };
    const m = x.key === 'trendTH' ? s.cmTH : s.cm, r = m && m.recentLean;
    return { key: x.key === 'trendTH' ? 'vsPriceTrendAttached' : 'vsPriceTrend', now: round1_(r && r.bias), yearAgo: round1_(r && r.yoyBias), unit: 'pct', trend: trendOf(x.dir), n: r ? r.n : null, nYearAgo: null };
  });
  return { verdict, headline: String(D.label || '').replace(/^[^A-Za-z]+/, ''), summary: D.text, measures, sellers: D.sellers, buyers: D.buyers };
}

// v49.0 — the added data.json blocks (spec A0–A11)
function data49_(s) {
  const x = s.x49 || {};
  const mk = s.reportMonthKey;
  const segLabel = l => {
    const t = /^New Construction/.test(l) ? 'new-construction' : /^Resale/.test(l) ? 'resale' : 'all';
    const st = /Single Family/.test(l) ? 'single-family' : /Townhome/.test(l) ? 'townhome' : /Condo/.test(l) ? 'condo' : /Twin/.test(l) ? 'twin-home'
      : /Manufactured/.test(l) ? 'manufactured' : /Cabin/.test(l) ? 'cabin' : 'attached';
    return { type: t, style: st };
  };
  const tm = s.timeline || {}, cc = s.concessions || {};
  return {
    schemaVersion: 2, pipelineVersion: VERSION, dataThrough: x.dataThrough || null,
    period: { reportMonth: mk, window3: { start: addMonthsToKey_(mk, -2), end: mk }, window12: { start: addMonthsToKey_(mk, -11), end: mk },
      comparison: { start: addMonthsToKey_(mk, -14), end: addMonthsToKey_(mk, -12), basis: 'resale only' } },
    labels: { indexBands: INDEX_BANDS_, indexLabel: idxLabel_(s.index), supplyLabel: s.moiRating, bottomLine: bottomLine_(s), priceBands: x.priceBands || priceBands_() },
    direction: direction49_(s),
    supply: { active: s.activeCount, salesPerMonth3: round1_(s.sales3 / 3), moi3: round1_(s.moi3), salesPerMonth12: round1_(s.sales12 / 12), moi12: round1_(s.moi12), basis: 'all', activesSource: s.activesSource },
    deal: { listToContractDays: tm.toContract != null ? round1_(tm.toContract) : null, contractToCloseDays: tm.toClose != null ? round1_(tm.toClose) : null,
      concessionShare: cc.on ? round1_(cc.pctWith / 100 * 100) / 100 : null, typicalConcession: cc.on ? round0_(cc.medAmt) : null,
      typicalConcessionPct: cc.on ? round1_(cc.medPct) : null, n: s.sales3, basis: 'all' },
    ppsfBySegment: (s.segments || []).map(g => Object.assign({ label: g.label }, segLabel(g.label), { ppsf: round0_(g.medPpsf), n: g.n })),
    monthly: x.monthly || [],
    quality: { smallSampleMonth: s.sales30 < GATES_.sampleSmallN, smallSample3: s.sales3 < GATES_.sampleSmallN, unusualChanges: x.unusualChanges || [],
      complete: !!x.complete, geoMatched: x.geoMatched || 0, geoApprox: x.geoApprox || 0, geoUnmatched: x.geoUnmatched || 0, excludedRows: x.excludedRows || 0,
      ...(x.areaQ ? { area: x.areaQ.name, areaAssigned: x.areaQ.assigned, areaFlagged: x.areaQ.flagged, nearBoundary: x.areaQ.near } : {}) },
    segmentsByBand: x.segmentsByBand || [],
    geo: x.geo || null,
    videoUrl: videoUrlFor_(mk) || ''
  };
}

// ---------- C1 label guard ----------
function labelGuard_(s) {
  const B = INDEX_BANDS_, i = s.index;
  const want = i >= B.leaningSellers ? "Strong seller's market" : i > B.balancedMax ? 'Leaning sellers' : i >= B.leaningBuyers ? 'Balanced' : i >= B.buyers ? 'Leaning buyers' : "Buyer's market";
  const errs = [];
  if (idxLabel_(i) !== want) errs.push('Index label "' + idxLabel_(i) + '" does not match index ' + i);
  if (s.moi != null) {
    const sup = s.moi < 4 ? "Seller's Market" : s.moi <= 6 ? 'Balanced Market' : "Buyer's Market";
    if (s.moiRating !== sup) errs.push('Supply label "' + s.moiRating + '" does not match ' + s.moi.toFixed(1) + ' months');
  }
  return errs;
}

// ---------- C4/C5 GitHub: idempotent + retry ----------
// Timestamps that change on every run are blanked before comparing, so a re-run with no new data makes no commit.
function normForCompare_(t) {
  return String(t || '')
    .replace(/(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4} at \d{1,2}:\d{2} ?[AP]M/g, '<T>')
    .replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?/g, '<T>')
    .replace(/<lastmod>[^<]*<\/lastmod>/g, '<lastmod/>')
    .replace(/\(as of [A-Z][a-z]{2} \d{1,2}\)/g, '(as of <T>)');
}
let GH_STATS_ = { put: 0, same: 0, retried: 0 };
function ghFetch_(url, opt) {
  let last = null;
  for (let a = 0; a < 4; a++) {
    try {
      const res = UrlFetchApp.fetch(url, Object.assign({ muteHttpExceptions: true }, opt));
      const code = res.getResponseCode();
      if (code >= 500 || code === 429) { last = new Error('GitHub ' + code); }
      else return res;
    } catch (e) { last = e; }   // "Address unavailable" and other connection blips
    if (a < 3) { GH_STATS_.retried++; Utilities.sleep(1500 * Math.pow(2, a)); }
  }
  throw new Error('GitHub unreachable after 3 retries — ' + (last ? last.message : '') + ' (rerun this month; it is safe)');
}
function ghGetFile_(g, token, path) {
  const url = `https://api.github.com/repos/${g.owner}/${g.repo}/contents/${path}?ref=${g.branch}`;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  const probe = ghFetch_(url, { headers });
  if (probe.getResponseCode() !== 200) return null;
  const j = JSON.parse(probe.getContentText());
  let text = null;
  if (j.content && j.encoding === 'base64') text = Utilities.newBlob(Utilities.base64Decode(j.content.replace(/\n/g, ''))).getDataAsString('UTF-8');
  else {
    const raw = ghFetch_(url, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github.raw' } });
    if (raw.getResponseCode() === 200) text = raw.getContentText('UTF-8');
  }
  return { sha: j.sha, text };
}

// ---------- PARCEL GPS (spec D) ----------
// UGRC per-county parcel layers (the statewide Parcels_Utah service is Utah County only).
// The whole county layer is paged (2,000 parcels a page, 8 pages at a time) and matched in memory:
// Tax ID → address → same plat → subdivision → elementary school; else GeoSource = none. Never guessed.
const GEO_SVC_ = 'https://services1.arcgis.com/99lidPhWCzftIe9K/ArcGIS/rest/services/';
const GEO_COLS_ = ['Lat', 'Lon', 'GeoSource'];
const GEO_FINAL_ = { parcel: 1, address: 1 };
function geoCountySvc_(county) {
  const words = String(county || '').replace(/county/i, '').trim().split(/\s+/).filter(Boolean);
  return words.length ? 'Parcels_' + words.map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('') : '';
}
function geoId_(v) {
  const s = String(v == null ? '' : v).trim().toUpperCase();
  if (!s || /^(NULL|N\/?A|NONE|PENDING|TBD|0+)$/.test(s)) return '';
  return s.replace(/[^0-9A-Z]/g, '');
}
function geoPlat_(id) { return id && id.length >= 7 ? id.slice(0, id.length - 4) : ''; }
const GEO_WORDS_ = { NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W', STREET: 'ST', DRIVE: 'DR', LANE: 'LN', AVENUE: 'AVE', CIRCLE: 'CIR',
  COURT: 'CT', ROAD: 'RD', CYN: 'CANYON', PLACE: 'PL', BOULEVARD: 'BLVD', PARKWAY: 'PKWY', TRAIL: 'TRL', COVE: 'CV' };
function geoAddr_(v) {
  return String(v == null ? '' : v).toUpperCase().replace(/#.*$/, '').replace(/\b(UNIT|APT|STE|BLDG)\b.*$/, '').replace(/[.,]/g, ' ')
    .split(/\s+/).filter(Boolean).map(w => GEO_WORDS_[w] || w).join(' ');
}
function geoMedian_(pts) {
  if (!pts.length) return null;
  return [median_(pts.map(p => p[0])), median_(pts.map(p => p[1]))];
}

// budgetMs: time this step may use. Returns a one-line summary.
function geoFill_(budgetMs) {
  const t0 = Date.now();
  budgetMs = budgetMs || 200000;
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Data');
  if (!sh || sh.getLastRow() < 2) return 'no data';
  ensureDataHeaderCurrent_(sh);
  const width = sh.getLastColumn(), n = sh.getLastRow() - 1;
  const hdr = sh.getRange(1, 1, 1, width).getValues()[0].map(h => canonHeader_(String(h)));
  const ci = h => hdr.indexOf(h);
  const need = ['Tax ID', 'Address', 'City', 'County', 'Subdivision', 'Elementary School', 'Lat', 'Lon', 'GeoSource', 'MLS#'];
  const col = {}; need.forEach(h => { col[h] = ci(h); });
  if (col['Lat'] < 0 || col['Lon'] < 0 || col['GeoSource'] < 0) return 'Lat/Lon/GeoSource columns missing';
  const read = h => col[h] > -1 ? sh.getRange(2, col[h] + 1, n, 1).getValues().map(r => r[0]) : new Array(n).fill('');
  const V = {}; need.forEach(h => { V[h] = read(h); });
  const lat = V['Lat'].slice(), lon = V['Lon'].slice(), src = V['GeoSource'].map(x => String(x || '').trim());

  const month = monthKeyOf_(new Date());
  const byCounty = {};
  for (let i = 0; i < n; i++) {
    if (!String(V['MLS#'][i] || '').trim()) continue;
    if (GEO_FINAL_[src[i]] && lat[i] !== '' && lon[i] !== '') continue;
    const svc = geoCountySvc_(V['County'][i] || CONFIG.county || '');
    if (!svc) { src[i] = 'none'; continue; }
    (byCounty[svc] = byCounty[svc] || []).push(i);
  }
  const notes = [];
  let stoppedEarly = false;
  Object.keys(byCounty).forEach(svc => {
    const rows = byCounty[svc];
    const fresh = rows.filter(i => !src[i]).length;
    const last = props_().getProperty('GEO_LAST_SCAN_' + svc) || '';
    if (!fresh && last === month) { notes.push(svc.replace('Parcels_', '') + ': ' + rows.length + ' still unmatched (rescanned monthly)'); return; }
    if (Date.now() - t0 > budgetMs - 15000) { stoppedEarly = true; return; }
    const wantId = {}, wantAddr = {}, wantPlat = {};
    rows.forEach(i => {
      const id = geoId_(V['Tax ID'][i]);
      if (id) { wantId[id] = 1; if (id.length === 9) wantId['0' + id] = 1; const p = geoPlat_(id); if (p) wantPlat[p] = 1; }
      const a = geoAddr_(V['Address'][i]); if (a) wantAddr[a] = 1;
    });
    const hitId = {}, hitAddr = {}, hitPlat = {};
    const base = GEO_SVC_ + svc + '/FeatureServer/0/query';
    // v49.1 — only this sheet's cities (a whole county can be 286k parcels)
    const cityList = Array.from(new Set(rows.map(i => String(V['City'][i] || '').trim().toUpperCase().replace(/'/g, "''")).filter(Boolean)));
    let where = cityList.length ? "UPPER(PARCEL_CITY) IN ('" + cityList.join("','") + "')" : '1=1';
    const countOf = w => { try { return JSON.parse(UrlFetchApp.fetch(base + '?where=' + encodeURIComponent(w) + '&returnCountOnly=true&f=json', { muteHttpExceptions: true }).getContentText()).count || 0; } catch (e) { return 0; } };
    let count = countOf(where);
    if (!count && where !== '1=1') { where = '1=1'; count = countOf(where); }
    const resumeKey = 'GEO_RESUME_' + svc + '_' + Utilities.base64EncodeWebSafe(where).slice(0, 40);
    if (!count) { notes.push(svc.replace('Parcels_', '') + ': parcel layer not reachable — try again later'); return; }
    const pages = Math.ceil(count / 2000);
    const resume = Math.min(Number(props_().getProperty(resumeKey) || 0), Math.max(pages - 1, 0));
    const order = [];
    for (let p = resume; p < pages; p++) order.push(p);
    for (let p = 0; p < Math.min(resume, pages); p++) order.push(p);
    let done = 0;
    for (let w = 0; w < order.length; w += 8) {
      if (Date.now() - t0 > budgetMs - 10000) { stoppedEarly = true; props_().setProperty(resumeKey, String(order[w])); break; }
      const wave = order.slice(w, w + 8);
      try { SpreadsheetApp.getActive().toast('📍 ' + svc.replace('Parcels_', '') + ' parcels: page ' + (w + 1) + ' of ' + pages, '📍 Fill Parcel GPS', 10); } catch (e) {}
      const reqs = wave.map(p => ({ url: base + '?where=' + encodeURIComponent(where) + '&outFields=PARCEL_ID,PARCEL_ADD,PARCEL_CITY&returnCentroid=true&returnGeometry=false&outSR=4326' +
        '&orderByFields=OBJECTID&resultOffset=' + (p * 2000) + '&resultRecordCount=2000&f=json', muteHttpExceptions: true }));
      let res;
      try { res = UrlFetchApp.fetchAll(reqs); } catch (e) { res = []; }
      wave.forEach((p, k) => {
        let j = null;
        for (let a = 0; a < 3 && !j; a++) {
          try {
            const r = a === 0 && res[k] ? res[k] : UrlFetchApp.fetch(reqs[k].url, { muteHttpExceptions: true });
            const o = JSON.parse(r.getContentText());
            if (o.features) j = o; else Utilities.sleep(1000 * (a + 1));
          } catch (e) { Utilities.sleep(1000 * (a + 1)); }
        }
        if (!j) return;
        done++;
        j.features.forEach(f => {
          if (!f.centroid) return;
          const at = f.attributes || {}, pt = [f.centroid.y, f.centroid.x];
          const id = geoId_(at.PARCEL_ID);
          if (id && wantId[id] && !hitId[id]) hitId[id] = pt;
          const a = geoAddr_(at.PARCEL_ADD);
          if (a && wantAddr[a]) (hitAddr[a] = hitAddr[a] || []).push({ pt, city: String(at.PARCEL_CITY || '').toUpperCase() });
          const pl = geoPlat_(id);
          if (pl && wantPlat[pl]) (hitPlat[pl] = hitPlat[pl] || []).push(pt);
        });
      });
    }
    const full = done === pages && !stoppedEarly;
    if (full) { props_().deleteProperty(resumeKey); props_().setProperty('GEO_LAST_SCAN_' + svc, month); }
    let nId = 0, nAddr = 0;
    rows.forEach(i => {
      const id = geoId_(V['Tax ID'][i]);
      const hit = id && (hitId[id] || (id.length === 9 && hitId['0' + id]));
      if (hit) { lat[i] = hit[0]; lon[i] = hit[1]; src[i] = 'parcel'; nId++; return; }
      const a = geoAddr_(V['Address'][i]), cands = a ? hitAddr[a] : null;
      if (cands && cands.length) {
        const city = String(V['City'][i] || '').toUpperCase();
        const same = cands.filter(c => c.city === city);
        const use = same.length ? same : cands;
        const m = geoMedian_(use.map(c => c.pt));
        const spread = Math.max.apply(null, use.map(c => Math.abs(c.pt[0] - m[0]) + Math.abs(c.pt[1] - m[1])));
        if (spread < 0.005) { lat[i] = m[0]; lon[i] = m[1]; src[i] = 'address'; nAddr++; return; }
      }
      if (full) { const pl = geoPlat_(id); const m = pl && hitPlat[pl] ? geoMedian_(hitPlat[pl]) : null; if (m) { lat[i] = m[0]; lon[i] = m[1]; src[i] = 'plat'; } }
    });
    notes.push(svc.replace('Parcels_', '') + ': ' + nId + ' by Tax ID, ' + nAddr + ' by address' + (full ? '' : ' (partial scan — run 📍 Fill Parcel GPS again)'));
  });

  // subdivision → school fallbacks (from matched rows only)
  const grp = (key) => {
    const g = {};
    for (let i = 0; i < n; i++) if (GEO_FINAL_[src[i]] && lat[i] !== '') {
      const k = key(i); if (k) (g[k] = g[k] || []).push([Number(lat[i]), Number(lon[i])]);
    }
    return g;
  };
  const sub = grp(i => String(V['Subdivision'][i] || '').trim().toUpperCase() + '|' + String(V['City'][i] || '').toUpperCase());
  const sch = grp(i => String(V['Elementary School'][i] || '').trim().toUpperCase());
  let nSub = 0, nSch = 0, nNone = 0;
  for (let i = 0; i < n; i++) {
    if (!String(V['MLS#'][i] || '').trim() || GEO_FINAL_[src[i]] || src[i] === 'plat') continue;
    if (src[i] === '' && stoppedEarly) continue;   // not scanned yet — leave for the next run
    const sk = String(V['Subdivision'][i] || '').trim().toUpperCase();
    const s1 = sk && sub[sk + '|' + String(V['City'][i] || '').toUpperCase()];
    if (s1 && s1.length >= 3) { const m = geoMedian_(s1); lat[i] = m[0]; lon[i] = m[1]; src[i] = 'subdivision'; nSub++; continue; }
    const s2 = sch[String(V['Elementary School'][i] || '').trim().toUpperCase()];
    if (s2 && s2.length >= 5) { const m = geoMedian_(s2); lat[i] = m[0]; lon[i] = m[1]; src[i] = 'school'; nSch++; continue; }
    lat[i] = ''; lon[i] = ''; src[i] = 'none'; nNone++;
  }
  const r6 = v => v === '' || v == null ? '' : Math.round(Number(v) * 1e6) / 1e6;
  sh.getRange(2, col['Lat'] + 1, n, 1).setValues(lat.map(v => [r6(v)])).setNumberFormat('0.000000');
  sh.getRange(2, col['Lon'] + 1, n, 1).setValues(lon.map(v => [r6(v)])).setNumberFormat('0.000000');
  sh.getRange(2, col['GeoSource'] + 1, n, 1).setValues(src.map(v => [v])).setNumberFormat('@');
  const tally = {}; src.forEach((v, i) => { if (String(V['MLS#'][i] || '').trim()) tally[v || 'blank'] = (tally[v || 'blank'] || 0) + 1; });
  const total = Object.keys(tally).reduce((a, k) => a + tally[k], 0);
  const matched = (tally.parcel || 0) + (tally.address || 0);
  return '📍 GPS ' + matched + ' of ' + total + ' rows on the parcel (' + Math.round(matched / Math.max(total, 1) * 100) + '%) · ' +
    ['plat', 'subdivision', 'school', 'none', 'blank'].filter(k => tally[k]).map(k => k + ' ' + tally[k]).join(' · ') +
    (notes.length ? ' · ' + notes.join(' · ') : '') + (stoppedEarly ? ' · ⏱ stopped for time — run 📍 Fill Parcel GPS again' : '');
}
function fillParcelGps() { return geoFill_(210000); }   // v49.1: well under Google's 6-minute limit
function menuFillParcelGps() { const r = runLogged_('fillParcelGps'); alertIfDesktop_(r); }

// ---------- areas.json (spec B) ----------
function areaSlug_(folder) { const f = String(folder || '').replace(/\/+$/, ''); return f ? f.split('/').pop() : 'traverse-mountain'; }
function updateAreas_(g, token, entries) {
  if (pathPrefix_()) return 'test mode — areas.json not touched';
  const url = `https://api.github.com/repos/${g.owner}/${g.repo}/contents/areas.json`;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  for (let a = 0; a < 3; a++) {
    const cur = ghGetFile_(g, token, 'areas.json');
    let list = [];
    try { list = cur && cur.text ? JSON.parse(cur.text) : []; } catch (e) { list = []; }
    if (!Array.isArray(list)) list = [];
    entries.forEach(e => {
      const i = list.findIndex(x => x.slug === e.slug);
      if (i > -1) list[i] = Object.assign({}, list[i], e); else list.push(e);
    });
    list.sort((x, y) => (x.status === 'tool') - (y.status === 'tool') || String(x.name).localeCompare(String(y.name)));
    const text = JSON.stringify(list, null, 1) + '\n';
    if (cur && cur.text != null && normForCompare_(cur.text) === normForCompare_(text)) { GH_STATS_.same++; return 'areas.json unchanged'; }
    const payload = { message: 'areas.json — ' + entries.map(e => e.slug).join(', ') + ' (' + VERSION + ')',
      content: Utilities.base64Encode(text, Utilities.Charset.UTF_8), branch: g.branch };
    if (cur) payload.sha = cur.sha;
    const res = ghFetch_(url, { method: 'put', headers, contentType: 'application/json', payload: JSON.stringify(payload) });
    const code = res.getResponseCode();
    if (code === 200 || code === 201) { GH_STATS_.put++; return 'areas.json updated'; }
    if (code !== 409 && code !== 422) throw new Error('areas.json write failed (' + code + '): ' + res.getContentText().slice(0, 150));
    Utilities.sleep(1000 * (a + 1));   // someone else wrote it — re-read and merge again
  }
  throw new Error('areas.json: write conflict 3 times — rerun');
}
function areaEntry_(s, folder, latestMonth, months) {
  const loc = locationObj_();
  const mainFolder = String(loc.path || '').replace(/index\.html$/, '');
  const parent = mainFolder && mainFolder !== folder ? areaSlug_(mainFolder) : null;
  return { slug: areaSlug_(folder), name: CONFIG.farmName, path: folder, county: (s.x49 && s.x49.county) || null, parent,
    latestMonth: latestMonth || null, months: (months || []).slice().sort(), hasVideo: !!videoUrlFor_(latestMonth), status: 'live' };
}

// ---------- market context (▶ Run Report for Market) ----------
function applyMarket_(market) {
  CONFIG.farmName = market.name; CONFIG.farmShort = market.name; CONFIG.scopeNote = market.scopeNote;
  CONFIG.areaLine = 'all of ' + market.name; CONFIG.numbersLine = "Here's " + market.name + ' in numbers.';
  CONFIG.agentTagline = 'Data-driven real estate in ' + market.name; CONFIG.github.path = pathPrefix_() + market.githubPath;
}
// month picker shared by 🗓 Run Report for Month and ▶ Run Report for Market
function pickMonths_(ui, title, intro) {
  const months = availableMonths_();
  if (!months.length) { ui.alert('No sold data found — paste an export and run 1. Import & Build first.'); return null; }
  const desc = months.slice().reverse();
  const list = desc.map((k, i) => (i + 1) + ' — ' + monthLabel_(k) + (k === detectFinalizedMonthKey_() ? '  ← LIVE month' : '')).join('\n');
  const r = ui.prompt(title, intro + '\n\n' + list, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return null;
  const txt = r.getResponseText().trim();
  if (!txt) return [detectFinalizedMonthKey_()];
  const nums = txt.split(',').map(x => parseInt(x.trim(), 10)).filter(k => k >= 1 && k <= desc.length);
  if (!nums.length) { ui.alert('Not a valid number.'); return null; }
  return Array.from(new Set(nums.map(k => desc[k - 1]))).sort();
}

// ---------- comps.csv → private market-data repo (spec E). OFF until the repo + its own token exist ----------
const MARKET_DATA_REPO_ = 'market-data';
function marketDataToken_() { try { return props_().getProperty('MARKET_DATA_TOKEN') || ''; } catch (e) { return ''; } }
function setMarketDataToken() {
  const ui = ui_();
  if (!ui) throw new Error('🔑 Set Market-Data Token needs a computer (dialog).');
  const r = ui.prompt('🔑 Market-Data Token', 'Paste the fine-grained GitHub token that can write ONLY to the private "' + MARKET_DATA_REPO_ +
    '" repo (Contents: Read and write). Blank = turn comps.csv off.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return 'cancelled';
  const t = r.getResponseText().trim();
  if (!t) { props_().deleteProperty('MARKET_DATA_TOKEN'); ui.alert('comps.csv is OFF.'); return 'comps.csv off'; }
  props_().setProperty('MARKET_DATA_TOKEN', t);
  const res = UrlFetchApp.fetch('https://api.github.com/repos/' + CONFIG.github.owner + '/' + MARKET_DATA_REPO_,
    { headers: { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json' }, muteHttpExceptions: true });
  let msg;
  if (res.getResponseCode() !== 200) msg = '⚠️ Saved, but the token cannot see ' + MARKET_DATA_REPO_ + ' (' + res.getResponseCode() + ') — check the repo exists and the token covers it.';
  else msg = JSON.parse(res.getContentText()).private ? '✓ Saved — ' + MARKET_DATA_REPO_ + ' is private. comps.csv is ON (written on every live run).'
    : '🛑 ' + MARKET_DATA_REPO_ + ' is PUBLIC — comps.csv stays OFF until the repo is private.';
  ui.alert(msg);
  return msg;
}
function menuSetMarketDataToken() { runLogged_('setMarketDataToken'); }
const COMPS_COLS_ = [
  ['MLS#'], ['Status'], ['Address'], ['City'], ['Zip'], ['Subdivision'], ['Tax ID'], ['Lat'], ['Lon'], ['GeoSource'], ['Elementary School'], ['Market slug', 'slug'],
  ['List Price'], ['Original List Price'], ['Sold Price'], ['Concessions', 'Sold Concessions'], ['NET', 'net'], ['Entry Date'], ['Under Contract Date'], ['Sold Date'],
  ['Price Reduction Date'], ['Canceled Date'], ['Withdrawn Date'], ['Expiration Date'], ['DOM'], ['Sold Terms'],
  ['Property Type'], ['Style'], ['Style group', 'styleGroup'], ['Year Built'], ['Effective Year Built'], ['GLA', 'gla'], ['Total Square Feet'],
  ['Main Floor Square Feet'], ['Second Floor Square Feet'], ['Basement Square Feet'], ['Basement type', 'Basement'], ['Basement Finished %', 'Basement Finished'],
  ['Walkout', 'walkout'], ['Beds', 'Total Bedrooms'], ['Baths', 'Total Bathrooms'], ['Garage Capacity'], ['Total Kitchens'], ['Basement Kitchen'],
  ['ADU On Property'], ['ADU Type'], ['ADU Square Feet'], ['ADU Beds'], ['ADU Baths'], ['ADU Separate Kitchen'],
  ['Acres (MLS)', 'Acres'], ['Assessor Acres'], ['Water Rights', 'blank'], ['Solar Ownership'], ['New Construction', 'newcon'], ['Data-quality flag', 'Data Flags']
];
function styleGroup_(style) {
  const s = String(style || '').toLowerCase();
  return /rambler|ranch/.test(s) ? 'rambler' : /split[\s-]*entry|bi-?level/.test(s) ? 'split-entry' : /tri|multi|split[\s-]*level/.test(s) ? 'multi-level' : /2\s*story|two|3\s*story/.test(s) ? '2-story' : '';
}
function writeCompsCsv_(slug, cities) {
  const token = marketDataToken_();
  if (!token) return '';
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const v = sh.getDataRange().getValues();
  const hdr = v[0].map(h => canonHeader_(String(h)));
  const ci = h => hdr.indexOf(h);
  const now = new Date(), y3 = new Date(now), y1 = new Date(now);
  y3.setFullYear(y3.getFullYear() - 3); y1.setFullYear(y1.getFullYear() - 1);
  const inC = c => !cities || !cities.length || cities.some(x => String(x).toLowerCase() === String(c || '').toLowerCase());
  const cell = (row, h) => { const i = ci(h); return i > -1 ? row[i] : ''; };
  const out = [COMPS_COLS_.map(c => c[0])];
  for (let r = 1; r < v.length; r++) {
    const row = v[r];
    if (!String(cell(row, 'MLS#')).trim() || !inC(cell(row, 'City'))) continue;
    if (cities && cities.area && !areaMembers_(cities.area).set.has(String(cell(row, 'MLS#')).trim())) continue;   // v49.2
    const st = canonStatus_(cell(row, 'Status'));
    const dSold = toDate_(cell(row, 'Sold Date'));
    const dOff = toDate_(cell(row, 'Status Change Date')) || toDate_(cell(row, 'Canceled Date')) || toDate_(cell(row, 'Withdrawn Date'));
    const keep = st === 'SOLD' ? (dSold && dSold >= y3)
      : /ACTIVE|UNDER CONTRACT|BACKUP|CONTINGENT/.test(st) ? true
      : /EXPIRED|WITHDRAWN|CANCEL/.test(st) ? (dOff && dOff >= y1) : false;
    if (!keep) continue;
    const sp = num_(cell(row, 'Sold Price')), conc = num_(cell(row, 'Sold Concessions')) || 0;
    out.push(COMPS_COLS_.map(c => {
      const k = c[1] || c[0];
      if (k === 'slug') return slug;
      if (k === 'net') return sp ? sp - conc : '';
      if (k === 'styleGroup') return styleGroup_(cell(row, 'Style'));
      if (k === 'gla') return cell(row, 'Gross Living Area (GLA)') || ((num_(cell(row, 'Main Floor Square Feet')) || 0) + (num_(cell(row, 'Second Floor Square Feet')) || 0) + (num_(cell(row, 'Third Floor Square Feet')) || 0) || '');
      if (k === 'walkout') return /walkout/i.test(String(cell(row, 'Basement'))) ? 'Y' : '';
      if (k === 'newcon') return isNewCon_(num_(cell(row, 'Year Built')), csNorm_(cell(row, 'Construction Status'))) ? 'Y' : '';
      if (k === 'blank') return '';
      const val = cell(row, k);
      return val instanceof Date ? ymd_(val) : val;
    }));
  }
  const esc = x => { const s = String(x == null ? '' : x); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const csv = out.map(r => r.map(esc).join(',')).join('\n') + '\n';
  const g = { owner: CONFIG.github.owner, repo: MARKET_DATA_REPO_, branch: 'main', path: '' };
  if (csv.length > 45 * 1024 * 1024) return '⚠️ comps.csv over 45 MB — not written (split by city needed)';
  const r = ghPut_(g, token, slug + '/comps.csv', csv, slug + ' comps ' + (out.length - 1) + ' rows (' + VERSION + ')');
  return '🔒 comps.csv ' + (out.length - 1) + ' rows (' + r + ')';
}

// ---------- compare page data source: areas.json (falls back to the old list) ----------
function compareLocations_() {
  try {
    const res = UrlFetchApp.fetch(`https://${CONFIG.github.owner}.github.io/${CONFIG.github.repo}/areas.json`, { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      const a = JSON.parse(res.getContentText()).filter(x => x.status === 'live').map(x => ({ path: x.path, label: x.name }));
      if (a.length) return a;
    }
  } catch (e) {}
  return COMPARE_LOCATIONS;
}

// ============================================================
// v49.2 — AREA MARKETS (boundary polygons from a KML file)
// Boundary cell: "<file.kml>#<Placemark name>" (file in the repo's assets/boundaries/) or a full https URL#name.
// ============================================================
let AREA_CACHE_ = {};
function marketPred_(cityFilter) {
  const cities = cityFilter && cityFilter.length ? cityFilter.map(c => String(c).toLowerCase()) : null;
  const set = cityFilter && cityFilter.area ? areaMembers_(cityFilter.area).set : null;
  return r => (!cities || cities.indexOf(String(r.city || '').toLowerCase()) > -1) && (!set || set.has(String(r.mls || '').trim()));
}
function areaPolygon_(spec) {
  const k = 'poly:' + spec;
  if (AREA_CACHE_[k]) return AREA_CACHE_[k];
  const hash = spec.lastIndexOf('#');
  if (hash < 1) throw new Error('Boundary "' + spec + '" — write it as file.kml#Area Name');
  const file = spec.slice(0, hash).trim(), want = spec.slice(hash + 1).trim().toLowerCase();
  const g = CONFIG.github;
  const url = /^https?:/.test(file) ? file : `https://raw.githubusercontent.com/${g.owner}/${g.repo}/${g.branch}/assets/boundaries/${file}`;
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Boundary file not found (' + res.getResponseCode() + '): ' + url);
  const kml = res.getContentText();
  const marks = kml.split('<Placemark').slice(1);
  const hit = marks.find(m => { const n = (m.match(/<name>([^<]*)<\/name>/) || [])[1] || ''; return n.trim().toLowerCase() === want; });
  if (!hit) throw new Error('No area named "' + spec.slice(hash + 1) + '" in ' + file);
  const coords = ((hit.match(/<coordinates>([\s\S]*?)<\/coordinates>/) || [])[1] || '').trim().split(/\s+/)
    .map(t => t.split(',').map(Number)).filter(p => p.length >= 2 && !isNaN(p[0]) && !isNaN(p[1])).map(p => [p[1], p[0]]);   // [lat, lon]
  if (coords.length < 3) throw new Error('Area "' + spec + '" has no polygon');
  return AREA_CACHE_[k] = coords;
}
function pointInPoly_(lat, lon, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const yi = poly[i][0], xi = poly[i][1], yj = poly[j][0], xj = poly[j][1];
    if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function metersToEdge_(lat, lon, poly) {   // flat-earth distance — fine at city scale
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  let best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = (poly[j][1] - lon) * kx, ay = (poly[j][0] - lat) * ky, bx = (poly[i][1] - lon) * kx, by = (poly[i][0] - lat) * ky;
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    let t = L ? -(ax * dx + ay * dy) / L : 0; t = Math.max(0, Math.min(1, t));
    best = Math.min(best, Math.hypot(ax + t * dx, ay + t * dy));
  }
  return best;
}
// Members of an area, from every Data row: parcel/address points by polygon; approximate points by their
// subdivision's majority (≥3 placed homes, ≥80% in this area); anything else is left out and counted.
function areaMembers_(area) {
  const k = 'mem:' + area.spec;
  if (AREA_CACHE_[k]) return AREA_CACHE_[k];
  const poly = areaPolygon_(area.spec);
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const v = sh.getDataRange().getValues();
  const hdr = v[0].map(h => canonHeader_(String(h)));
  const c = h => hdr.indexOf(h);
  const iM = c('MLS#'), iLa = c('Lat'), iLo = c('Lon'), iG = c('GeoSource'), iS = c('Subdivision');
  if (iLa < 0 || iLo < 0) throw new Error('Area markets need parcel GPS — run 📍 Fill Parcel GPS first');
  const set = new Set(), subIn = {}, subAll = {}, pending = [];
  let near = 0, flagged = 0;
  for (let r = 1; r < v.length; r++) {
    const mls = String(v[r][iM] || '').trim(); if (!mls) continue;
    const src = String(v[r][iG] || ''), sub = String(v[r][iS] || '').trim().toUpperCase();
    const lat = Number(v[r][iLa]), lon = Number(v[r][iLo]);
    if ((src === 'parcel' || src === 'address') && lat && lon) {
      const inside = pointInPoly_(lat, lon, poly);
      if (sub) { subAll[sub] = (subAll[sub] || 0) + 1; if (inside) subIn[sub] = (subIn[sub] || 0) + 1; }
      if (inside) { set.add(mls); if (metersToEdge_(lat, lon, poly) < 50) near++; }
    } else pending.push({ mls, sub });
  }
  pending.forEach(p => {
    const all = subAll[p.sub] || 0, inn = subIn[p.sub] || 0;
    if (p.sub && all >= 3 && inn / all >= 0.8) set.add(p.mls);
    else if (!(p.sub && all >= 3 && inn / all <= 0.2)) flagged++;   // clearly the other side = not ours, not flagged
  });
  return AREA_CACHE_[k] = { set, near, flagged, name: area.name };
}
function areaQuality_(cityFilter) {
  const m = areaMembers_(cityFilter.area);
  return { name: m.name, assigned: m.set.size, flagged: m.flagged, near: m.near };
}

// Applied on every load (bound mode). In library mode setContext() re-applies per sheet.
applyLocation_();
applyVideoUrl_();
