import type { Stop, TripOverview } from "@/app/types";

// ---------------------------------------------------------------------------
// SEED ROUTE DATA — the researched default itinerary.
// Portland, OR -> Brownsville/Starbase, TX -> Franklin, TN
// 37 stops. Ids are assigned in seed.ts. User edits live in
// localStorage; this seed is only restored via the app's "Reset" button.
// ---------------------------------------------------------------------------

export type RawStop = Omit<Stop, "id">;

export const rawStops: RawStop[] = [
  {
    "name": "Portland, OR",
    "state": "OR",
    "lat": 45.5152,
    "lon": -122.6784,
    "driveFromPrevHours": 0,
    "driveFromPrevMiles": 0,
    "planetFitness": {
      "available": true,
      "note": "Multiple Planet Fitness clubs across the Portland metro — pick one near your departure point for a morning shower before you roll out."
    },
    "overnight": [
      {
        "type": "city/other",
        "name": "Departure point (Portland)",
        "location": "Portland, OR",
        "restroom": false,
        "allowsOvernight": "yes",
        "notes": "Trip origin — your own starting location."
      }
    ],
    "dogPotty": "Any Portland park before departure.",
    "cautions": "Trip start. Top off fuel, water, and solar charge. Plan to clear the Portland metro before rush hour.",
    "sources": []
  },
  {
    "name": "Eugene, OR",
    "state": "OR",
    "lat": 44.0521,
    "lon": -123.0868,
    "driveFromPrevHours": 1.9,
    "driveFromPrevMiles": 111,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Eugene (West 11)",
      "address": "2370 West 11th Avenue, Eugene, OR 97402",
      "open24h": "yes",
      "lat": 44.0466,
      "lon": -123.1345,
      "milesFromStop": 3.5,
      "note": "Open 24 hours Mon-Thu (great for a late/early shower); Fri closes 10pm, Sat/Sun 7am-7pm. Phone (541) 465-9000. A second Eugene club at 1560 Coburg Rd is NOT 24h. Confirm hours before relying on overnight access."
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "TravelCenters of America (TA) Coburg",
        "location": "33320 Van Duyn Rd, Coburg, OR 97408 - I-5 Exit 199, ~7 mi N of downtown Eugene",
        "lat": 44.1385,
        "lon": -123.0668,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Full-service TA with ~100 truck spaces, 24h restrooms, showers, food, fuel. Major chains (TA/Love's/Pilot) generally permit overnight for RVs/vans/cars; park at the edge away from truck lanes and go inside to ask/buy something. Best free option on this segment. Verify current policy with the desk."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop (Coburg/Eugene area, I-5)",
        "location": "I-5 Coburg exit vicinity, N of Eugene (verify exact exit on arrival)",
        "lat": 44.14,
        "lon": -123.065,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Love's typically allows overnight in car/RV spots; 24h restrooms and showers. Backup to TA Coburg if TA lot is full. Confirm at register."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - W 11th, Eugene (DO NOT rely on)",
        "location": "4550 W 11th Ave, Eugene, OR 97402",
        "lat": 44.0466,
        "lon": -123.1618,
        "restroom": true,
        "allowsOvernight": "no",
        "notes": "Listed only as a warning: this Eugene Walmart has BANNED overnight parking per store management. Do not stay here. Cabela's in Springfield also prohibits overnight (mall-owned lot). Use the Coburg truck stops instead."
      }
    ],
    "dogPotty": "Alton Baker Park, Eugene (Day Island Rd off Coburg Rd) - large riverfront park with off-leash dog area and Willamette River paths, ~5 min from downtown and on the way from the Coburg truck stops. At TA Coburg there are grassy strips along Van Duyn Rd for a quick leg-stretch.",
    "cautions": "Short, easy ~2h/111mi drive down I-5 through Salem/Albany. July highs in the Willamette Valley are typically 80s-low 90s and much milder than the desert, but NEVER leave the dog in the van in afternoon sun - crack roof vents and use shade. Eugene Walmart and Springfield Cabela's both forbid overnight parking, so plan on the Coburg truck stops (or push to the coast's Three Rivers Casino in Florence, ~60mi W, if you want a casino lot). The 24h Planet Fitness hours shrink on weekends - time your shower accordingly.",
    "sources": [
      "https://www.planetfitness.com/gyms/eugene-west-11-or/",
      "https://www.planetfitness.com/gyms/eugene-coburg-or/",
      "https://www.ta-petro.com/location/or/ta-coburg/",
      "https://rvlife.com/blogs-stopping-overnight-in-eugene/",
      "https://www.parkadvisor.com/us/oregon/springfield/390017/Cabelas+Springfield+OR+034",
      "https://weretherussos.com/overnight-parking-truck-stops/"
    ]
  },
  {
    "name": "Canyonville, OR (Seven Feathers Casino)",
    "state": "OR",
    "lat": 42.9271,
    "lon": -123.2809,
    "driveFromPrevHours": 1.6,
    "driveFromPrevMiles": 96,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Roseburg",
      "address": "2100 NW Stewart Pkwy, Ste 120, Roseburg, OR 97471",
      "lat": 43.2436,
      "lon": -123.3646,
      "milesFromStop": 26,
      "open24h": "no",
      "note": "Right off I-5 Exit 125 in Roseburg, which you pass through ~26 mi BEFORE reaching Canyonville - stop and work out/shower en route, then continue south to sleep. Open 24h Tue/Wed/Thu; Mon 5a-12a, Fri 12a-9p, Sat/Sun 7a-7p. Phone (541) 537-4392. This is the only PF in the corridor between Eugene and Medford, so plan your gym stop while passing Roseburg."
    },
    "overnight": [
      {
        "type": "casino",
        "name": "Seven Feathers Casino Resort - free dry RV lot",
        "location": "146 Chief Miwaleta Ln, Canyonville, OR 97417 (I-5 Exits 98 & 99); dedicated free dry lot below/behind the casino",
        "lat": 42.9236,
        "lon": -123.2803,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Well-known van/RV-friendly free overnight. Large, level paved dry lot with pull-through and back-in spots; no player's card and no check-in with security required; ~5-night max. Security patrols the lot. Restrooms, food, and water inside the 24h casino. Best confirmed free stop in this whole segment. No hookups."
      },
      {
        "type": "casino",
        "name": "Seven Feathers - south casino parking lot (overflow)",
        "location": "South end of the main casino lot, 146 Chief Miwaleta Ln, Canyonville, OR",
        "lat": 42.9245,
        "lon": -123.2795,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "If the dedicated dry lot is full, the south main lot is commonly used for overnighting. Level, lit, patrolled. Use the dry lot first as it is the sanctioned spot."
      }
    ],
    "dogPotty": "Grass strips and a pet-relief area around the Seven Feathers dry lot/RV resort. For a real walk, Canyonville City Park (Pine St, ~1 mi north) has grass, shade, and trash cans; South Umpqua River access is nearby. Walk the dog early morning/evening - inland southern Oregon is hot in July.",
    "cautions": "JULY HEAT: Umpqua Valley routinely hits mid-90s F; never leave the dog in the van - interior temps become lethal within minutes even in shade. The dry lot has little shade, so park to catch morning shade and crack roof/windows only while you are present. Wildfire smoke is common in this corridor in mid-to-late summer - check air quality. The drive south from Canyonville immediately climbs Canyon Creek/Stage Road grades, so top off fuel here.",
    "sources": [
      "https://www.planetfitness.com/gyms/roseburg-or/",
      "https://www.campendium.com/seven-feathers-casino-resort",
      "https://ioverlander.com/places/86125-seven-feathers-casino-parking",
      "https://www.rvparky.com/location/seven-feathers-casino"
    ]
  },
  {
    "name": "Medford, OR",
    "state": "OR",
    "lat": 42.3265,
    "lon": -122.8756,
    "driveFromPrevHours": 1.2,
    "driveFromPrevMiles": 71,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - South Medford",
      "address": "1341 Center Dr, Ste A, Medford, OR 97501",
      "lat": 42.3126,
      "lon": -122.879,
      "milesFromStop": 2,
      "open24h": "no",
      "note": "South Medford club, just off I-5 Exit 27, open 24h Tue/Wed/Thu (staffed-hour access other days). Phone (541) 897-6323. A second club (North Medford, 3655 Crater Lake Hwy, not 24h) is also in town if the south one is closed."
    },
    "overnight": [
      {
        "type": "casino",
        "name": "Ko-Kwel Casino Resort Medford",
        "location": "2375 S Pacific Hwy, Medford, OR 97501 (former Roxy Ann lanes; opened Jan 2025)",
        "lat": 42.3078,
        "lon": -122.873,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Newest and most promising free option in Medford - casinos commonly permit lot overnighting and there is an adjacent hotel plus 24h restrooms/security. No published RV policy yet, so CALL FIRST: (541) 772-7171. Ask for the far edge of the lot."
      },
      {
        "type": "city/other",
        "name": "Sportsman's Warehouse - Medford (edge of lot)",
        "location": "1710 Delta Waters Rd, Medford, OR 97504",
        "lat": 42.3894,
        "lon": -122.856,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Large retail lot near I-5 Exit 30; often used by vans for a quiet night at the far edge, but no official policy - ask a manager. No public overnight restroom. Arrive late, leave early, stay low-profile."
      },
      {
        "type": "city/other",
        "name": "Medford host-lot / Safe Parking (per Medford Muni Code 5.557)",
        "location": "Medford, OR - various church/business lots enrolled in the city program",
        "lat": 42.3265,
        "lon": -122.8756,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Medford ordinance 5.557 lets a business/church host up to 3 overnight vehicles IF sanitary facilities are provided. This is the legal framework, not a walk-up spot - you must arrange it. AVOID the Medford & Grants Pass Walmarts and the Central Point Pilot: all three actively ban/ tow non-truck overnighters and Medford PD cites offenders."
      }
    ],
    "dogPotty": "Bear Creek Greenway - a paved multi-use path with grass and shade runs through Medford near Bear Creek (accessible from S Pacific Hwy/Ko-Kwel area and from Hawthorne Park, 501 E Main St). Prescott Park and Fichtner-Mainwaring Park are also good grassy walks. Walk at dawn/dusk to beat the heat.",
    "cautions": "DANGEROUS JULY HEAT: The Rogue Valley (Medford/Grants Pass) is one of the hottest spots in Oregon - highs routinely 95-102 F, and pavement/van interiors get deadly fast. NEVER leave the dog in the van, even 'just for a workout'; do the PF stop when you can leave the dog with airflow or take turns. Carry extra water for the dog. Free overnighting in Medford is genuinely tight due to a city ordinance + active police/Walmart enforcement, so verify a spot before dark or fall back to Seven Feathers (Canyonville) / the Manzanita rest area (I-5 MM 62.8, 5 mi N of Grants Pass) as backups. Mountain grades: Canyonville-to-Grants Pass crosses Stage Rd/Sexton/Smith Hill summits - watch the T1N coolant temp on the climbs and use lower gears descending. Late-summer wildfire smoke can spike AQI here.",
    "sources": [
      "https://www.planetfitness.com/gyms/south-medford-or/",
      "https://medford.municipal.codes/Code/5.557",
      "https://www.kokwelresorts.com/medford/",
      "https://stores.sportsmans.com/sportsmans-warehouse/us/or/medford/1710-delta-waters-rd",
      "https://www.irv2.com/forums/f42/medford-oregon-parking-ban-247404.html"
    ]
  },
  {
    "name": "Weed / Mt Shasta, CA (I-5)",
    "state": "CA",
    "lat": 41.4227,
    "lon": -122.3861,
    "driveFromPrevHours": 1.9,
    "driveFromPrevMiles": 112,
    "planetFitness": {
      "available": false,
      "note": "No Planet Fitness in the Weed/Mt Shasta/Yreka corridor. Nearest clubs are Planet Fitness Medford, OR (approx 112 mi north, back at your previous stop) and Planet Fitness Redding, CA at 1725 Hilltop Dr (approx 75 mi south, tomorrow's stop). Plan to shower/work out in Medford before leaving or wait until Redding. Mt Shasta City Park has a famous free spring-water spigot if you want to refill jugs here.",
      "name": "Planet Fitness Redding (nearest south)",
      "address": "1725 Hilltop Dr, Redding, CA 96002",
      "open24h": "no",
      "lat": 40.5782,
      "lon": -122.3624,
      "milesFromStop": 75
    },
    "overnight": [
      {
        "type": "rest area",
        "name": "Weed Airport / Collier Rest Area (I-5)",
        "location": "I-5 near Weed Airport, approx MM 753, Weed, CA",
        "lat": 41.4808,
        "lon": -122.4383,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Popular free overnight stop with restrooms, picnic tables, water. Posted CA rest-area limit is 8 hours and a 'no overnight' sign is reported, but travelers routinely rest here without being bothered. Arrive before ~7pm as it fills. Enforcement varies - keep low profile, no camp setup outside the van."
      },
      {
        "type": "truck stop",
        "name": "Pilot Travel Center #0137, Weed",
        "location": "I-5 Exit 748, 4051 Highway 97, Weed, CA 96094",
        "lat": 41.4256,
        "lon": -122.3808,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stop with showers, restrooms, fuel and food; overnight parking generally tolerated for RVs/vans. Park in RV/auto area, not truck lanes. Good all-night fallback if the rest area is full."
      },
      {
        "type": "city/other",
        "name": "Dispersed BLM / National Forest roads east of Weed",
        "location": "Forest roads off Hwy 97 / Military Pass Rd toward Mt Shasta NE flank",
        "lat": 41.45,
        "lon": -122.25,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Free dispersed camping on Shasta-Trinity NF / public land; no facilities, higher elevation and cooler. Check current fire restrictions (July fire season) and road conditions before committing; no cell in spots."
      }
    ],
    "dogPotty": "Weed Airport Rest Area has grass strips and a pet-walk area. In town, Bel Air Park (Weed) or Mt Shasta City Park (approx 10 mi south) have open grass and shade for a proper walk.",
    "cautions": "Siskiyou Pass and the Weed grade are steep - manage the T1N's temps and use engine braking on descents. Afternoon crosswinds around Weed are notorious. Elevation approx 3,500 ft: cool nights (can dip to 50s even in July) - comfortable for the dog. Watch for July wildfire smoke/closures in Shasta-Trinity NF."
  },
  {
    "name": "Redding, CA",
    "state": "CA",
    "lat": 40.5865,
    "lon": -122.3917,
    "driveFromPrevHours": 1.2,
    "driveFromPrevMiles": 75,
    "planetFitness": {
      "available": true,
      "note": "Confirmed open club. NOT 24-hour: approx Mon-Thu 4am-12am, Fri 4am-10pm, Sat-Sun 7am-7pm. Verify hours on arrival. Right off I-5 in the Hilltop/Dana shopping district.",
      "name": "Planet Fitness Redding",
      "address": "1725 Hilltop Dr, Redding, CA 96002",
      "open24h": "no",
      "lat": 40.5782,
      "lon": -122.3624,
      "milesFromStop": 2
    },
    "overnight": [
      {
        "type": "casino",
        "name": "Win-River Resort & Casino",
        "location": "2100 Redding Rancheria Rd, Redding, CA 96001",
        "lat": 40.5072,
        "lon": -122.3936,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Tribal casino with large flat lot; casinos commonly allow self-contained RV/van overnight - call security to confirm and ask where to park. 24h restrooms inside. Quieter, well-lit. Roughly 8 mi south of downtown off I-5 Exit 665."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter #2537",
        "location": "1515 Dana Dr, Redding, CA 96003",
        "lat": 40.5943,
        "lon": -122.3533,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Conflicting reports - some sources say no overnight, others say it may be allowed. CALL store management (530-221-2800) and get a spot before dark. 24h restrooms/water inside. Close to Planet Fitness."
      },
      {
        "type": "rest area",
        "name": "Anderson / Cottonwood I-5 Rest Areas (south of Redding)",
        "location": "I-5 southbound approx 15-20 mi south of Redding",
        "lat": 40.36,
        "lon": -122.29,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "State rest areas with restrooms if casino/Walmart don't pan out; CA 8-hour posted limit, enforcement varies. Adds a short backtrack but keeps you off private lots."
      }
    ],
    "dogPotty": "Turtle Bay Exploration Park trails and the Sacramento River Trail (near Sundial Bridge) have shaded riverside grass - best in early morning/evening. At Win-River there are landscaped edges for a quick potty. Caldwell Park along the river is another good walk.",
    "cautions": "DANGEROUS JULY HEAT: Redding regularly hits 100-110F+ in July. Never leave the dog in the van - interior temps become lethal in minutes even with windows cracked. Walk the dog only at dawn/dusk, carry water, and check hot pavement with your hand before walking (burns paws). Plan your Planet Fitness/shower for midday when you'd otherwise be parked in heat, and choose a shaded overnight spot. Run your van's ventilation/fans and consider descending to the river for cooler air."
  },
  {
    "name": "Sacramento, CA (West Sacramento / I-5 corridor)",
    "state": "CA",
    "lat": 38.5816,
    "lon": -121.4944,
    "driveFromPrevHours": 2.6,
    "driveFromPrevMiles": 162,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - West Sacramento",
      "address": "1270 W Capitol Ave, West Sacramento, CA 95691",
      "open24h": "yes",
      "lat": 38.5783,
      "lon": -121.5306,
      "milesFromStop": 3,
      "note": "Open & staffed 24/7 per planetfitness.com; closest club to the I-5/Hwy 50 interchange with easy van parking. Other 24h Sacramento clubs: Country Club 2400 Watt Ave 95825, Stockton Blvd 5138 Stockton Blvd 95820, Mack Rd 6051 Mack Rd 95823, Natomas 4750 Natomas Blvd 95835. If overnighting NE at Cabela's/Thunder Valley, use the Rocklin/Roseville PF instead."
    },
    "overnight": [
      {
        "type": "casino",
        "name": "Thunder Valley Casino Resort - RV/overnight lot",
        "location": "1200 Athens Ave, Lincoln, CA 95648 (far east side of lot near the railroad tracks; ~30 mi NE of downtown Sac via I-80/Hwy 65)",
        "lat": 38.8739,
        "lon": -121.2831,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Best CONFIRMED free option. Up to 72 hrs free; register with security for a windshield permit. Large, paved, level, well-lit, patrolled lot; free casino Wi-Fi reaches the lot; shuttle available. Casino restrooms 24h inside. No fires/BBQ/tents; pets must not be left unattended outside vehicle. It is a detour off I-5 but the most reliably van-legal spot in the metro."
      },
      {
        "type": "Cabelas/Bass Pro",
        "name": "Cabela's Rocklin",
        "location": "5472 Crossings Dr, Rocklin, CA 95677 (off I-80, ~20 mi NE of downtown Sac)",
        "lat": 38.7962,
        "lon": -121.2338,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Outdoor-retail lots commonly permit one-night RV/van stays, but policy is per-store — go inside and ask a manager or call (916) 251-3800 to confirm before settling in. Store restrooms available during business hours only. Keep it low-key: no slides/awnings/camp setup."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter West Sacramento",
        "location": "755 Riverpoint Ct, West Sacramento, CA 95605 (right off I-80/Hwy 50, closest to I-5)",
        "lat": 38.5905,
        "lon": -121.5476,
        "restroom": true,
        "allowsOvernight": "no",
        "notes": "Listed as a NO-overnight-parking Walmart, and West Sac/Sacramento actively enforce oversized-vehicle ordinances. Fine for a daytime resupply/restroom stop, but do NOT sleep here — call to verify only if desperate. Sacramento has broad anti-camping/parking rules citywide, so avoid street parking too."
      }
    ],
    "dogPotty": "At Thunder Valley: landscaped grass strips around the RV lot perimeter and a walking path toward the tracks/open ground on the east edge. At Cabela's Rocklin: grassy retail-center margins and adjacent Crossings/commercial landscaping. In West Sac: William Land or river-levee greenbelts nearby, but the casino/Cabela's grounds are the practical potty spots for whichever lot you choose. Walk on-leash, bag waste, and go out early morning/after dark to avoid pavement heat.",
    "cautions": "JULY CENTRAL VALLEY EXTREME HEAT: Redding, Red Bluff, Willows and Sacramento routinely hit 100-108F this month. NEVER leave the dog in the van for even a few minutes — interior temps become lethal fast. Drive early morning; run A/C or park in shade; carry extra water for you and the dog; asphalt can burn paws, so test with your hand and walk the dog on grass at dawn/dusk. Confirmed van-legal free overnights (Thunder Valley, and likely Cabela's) sit ~20-30 mi NE of the I-5 line via I-80 — factor that short detour into the day (still well under the 3-hr limit). Sacramento proper has strict anti-camping and oversized-vehicle parking enforcement, so do not rely on Walmart or city streets."
  },
  {
    "name": "Modesto, CA",
    "state": "CA",
    "lat": 37.6391,
    "lon": -120.9969,
    "driveFromPrevHours": 1.25,
    "driveFromPrevMiles": 75,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Modesto West",
      "address": "2045 W Briggsmore Ave, Ste B14, Modesto, CA 95350",
      "lat": 37.6797,
      "lon": -121.0175,
      "milesFromStop": 2.5,
      "open24h": "yes",
      "note": "Open 24h Mon-Thu per PF listings; verify weekend hours. Second option: Modesto East, 2401 E Orangeburg Ave Ste 400, Modesto 95355 (~4 mi), also lists 24h weekdays. Both have showers."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (McHenry Ave)",
        "location": "3848 McHenry Ave, Modesto, CA 95356",
        "lat": 37.6862,
        "lon": -121.0018,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Corporate policy permits mgr-approved RV overnights; call store and ask for a manager (not the service desk) same day. Large lot, restrooms inside during open hours. Park at edge of lot, arrive late/leave early, no slide-outs or chairs out."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Plaza Pkwy / S Modesto)",
        "location": "2225 Plaza Pkwy, Modesto, CA 95350",
        "lat": 37.6188,
        "lon": -120.9944,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Alternate Modesto Walmart, closer to Hwy 99 south side. Same verify-with-manager caveat. Reports of inconsistent enforcement, so confirm before dark."
      },
      {
        "type": "truck stop",
        "name": "Love's / Pilot along Hwy 99 corridor (Ripon/Salida area)",
        "location": "I-5/Hwy 99 truck stops just north (Ripon Love's, ~15 mi) or Salida",
        "lat": 37.7411,
        "lon": -121.1244,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stops generally allow overnight in truck/RV area; 24h restrooms. Backup if Walmart says no. Park in RV/auto section, not numbered truck stalls."
      }
    ],
    "dogPotty": "Grassy landscaped strips at the edge of the Walmart lot; for a real walk, Dry Creek Regional Trail / Beyer Park (~2-3 mi) has shaded paths and open grass. Tuolumne River Regional Park is also nearby.",
    "cautions": "July Central Valley heat routinely hits 95-105F+; NEVER leave the dog in the van. Idle/run A/C or use the gym/errands while dog is with you, and walk the dog early AM or after sundown. CA rest areas legally limit stays to 8 hours, so Walmart/truck stop is the safer overnight here. Hwy 99 is fast, busy, and has rough truck-worn pavement."
  },
  {
    "name": "Fresno, CA",
    "state": "CA",
    "lat": 36.7378,
    "lon": -119.7871,
    "driveFromPrevHours": 1.5,
    "driveFromPrevMiles": 95,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Fresno (N Blackstone Ave)",
      "address": "3756 N Blackstone Ave, Fresno, CA 93726",
      "lat": 36.7975,
      "lon": -119.7906,
      "milesFromStop": 3,
      "open24h": "yes",
      "note": "Blackstone club lists 24h. Alternates: 741 E Barstow Ave (near Fresno State, lists 24h) and 4938 E Cesar Chavez/Kings Canyon Rd (24h Tue-Thu). All have showers. Pick the one nearest your chosen overnight."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter #2985 (N Ingram / Herndon)",
        "location": "7065 N Ingram Ave, Fresno, CA 93650",
        "lat": 36.8407,
        "lon": -119.8106,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "RVParky community reports this store has a very large lot and is gracious to overnight RVers. Still confirm with a manager same day (559-431-0107). North Fresno, close to Hwy 99. Restrooms inside during hours."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop / Pilot (S Fresno, Hwy 99)",
        "location": "Hwy 99 & American Ave / Central Ave exits, south Fresno",
        "lat": 36.6588,
        "lon": -119.7727,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-chain truck stops on the 99 corridor allow overnight in RV/auto area with 24h restrooms, fuel, food. Good backup. Can be noisy; park away from reefer trucks."
      },
      {
        "type": "casino",
        "name": "Table Mountain Casino (Friant) - RV lot",
        "location": "8184 Table Mountain Rd, Friant, CA 93626 (~20 mi NE of Fresno)",
        "lat": 36.9997,
        "lon": -119.7106,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Many CA casinos permit free overnight RV parking; call players/security desk to confirm current policy and where to park. Farther off-corridor but quieter than the valley floor."
      }
    ],
    "dogPotty": "Woodward Regional Park (N Fresno, ~5 mi from Ingram Walmart) has large shaded lawns, a dog park, and river trails - best early-AM or evening walk. Landscaped lot edges work for quick potty breaks.",
    "cautions": "Peak July Fresno heat is severe (highs 100-108F, warm nights); this is a genuine heat-danger zone for the dog. Do all walks at dawn/dusk, carry water, check pavement temp for paws, and NEVER leave the dog in a parked van even briefly. Confirm Walmart overnight with a manager before dark since valley stores vary. Watch for aggressive panhandling at some south-Fresno lots; the north Ingram/Herndon area is generally calmer."
  },
  {
    "name": "Bakersfield, CA",
    "state": "CA",
    "lat": 35.3733,
    "lon": -119.0187,
    "driveFromPrevHours": 1.9,
    "driveFromPrevMiles": 110,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness (Airport Dr)",
      "address": "731 Airport Dr, Bakersfield, CA 93308",
      "open24h": "yes",
      "lat": 35.4185,
      "lon": -119.0503,
      "milesFromStop": 4,
      "note": "Open & staffed 24/7, closest club to the Hwy 99 north-side approach into town (easy pull-off coming from Fresno). Other 24h Bakersfield clubs: California Ave (4001 California Ave, 93309), Niles St (6151 Niles St, 93306), Seven Oaks (11425 Stockdale Hwy, 93311), Panama & Ashe (6300 Ashe Rd, 93313). Any of them works for shower + workout."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Fashion Plaza / Mt. Vernon)",
        "location": "2601 Fashion Plaza Dr, Bakersfield, CA 93306 (off SR-178 & Mt. Vernon Ave)",
        "lat": 35.3846,
        "lon": -118.9538,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Most frequently reported RV-friendly Walmart in Bakersfield per traveler forums, but permission is manager-dependent and CA stores vary. CALL THE STORE the day of arrival to confirm. Park at the far edge away from entrances, arrive late/leave early, no slide-outs/chairs. Restrooms inside during store hours."
      },
      {
        "type": "truck stop",
        "name": "Flying J / Pilot Travel Center, Bakersfield",
        "location": "Off Hwy 99 / Buck Owens Blvd area, Bakersfield, CA (verify exact lot on arrival)",
        "lat": 35.3866,
        "lon": -119.0466,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-chain truck stops generally permit overnight parking in marked/RV or auto-overflow spots; 24h restrooms, fuel, and often showers for purchase. Use a non-truck spot so you don't take a trucker's rest slot. Verify signage; big-rig noise and idling all night."
      },
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops, Bakersfield",
        "location": "8080 Rosedale Hwy, Bakersfield, CA 93312",
        "lat": 35.3777,
        "lon": -119.1256,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Bass Pro/Cabela's chains are traditionally RV-overnight friendly, but individual stores and local ordinances differ - call to confirm before counting on it. Large flat lot, restrooms inside during hours."
      }
    ],
    "dogPotty": "Yokuts Park and the Kern River Parkway trail (along Truxtun Ave / Empire Dr, ~1-2 mi from the Airport Dr and Buck Owens/Hwy 99 area) offer grass, shade trees, and a long riverside walking path - best early-morning/after-dark dog walk to beat the heat. For the Fashion Plaza Walmart, the landscaped edges plus nearby Beale Memorial / neighborhood streets work for a quick potty.",
    "cautions": "EXTREME JULY HEAT: the southern San Joaquin Valley routinely hits 100-107°F afternoons and stays hot into the evening - NEVER leave the dog in the van, even 'for a minute'; a parked van becomes lethal in minutes. Do the drive and any errands early or late, and walk the dog only at dawn/dusk on shaded surfaces (asphalt burns paws). Bakersfield also has some of the worst summer air quality/ozone in the US - limit strenuous midday dog exercise. Hwy 99 through Tulare/Delano is heavy fast truck traffic; watch agricultural traffic and sudden slowdowns. Confirm every overnight lot by phone the day-of - CA overnight policies change store-to-store."
  },
  {
    "name": "Castaic / Santa Clarita, CA",
    "state": "CA",
    "lat": 34.4897,
    "lon": -118.6216,
    "driveFromPrevHours": 1.4,
    "driveFromPrevMiles": 68,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Santa Clarita",
      "address": "19150 Soledad Canyon Rd, Santa Clarita, CA 91351",
      "lat": 34.4193,
      "lon": -118.483,
      "open24h": "yes",
      "milesFromStop": 11,
      "note": "Confirmed 24/7 staffed club, ~11 mi SE of the Castaic truck stop off Soledad Canyon Rd. Full showers. A second club at 27716 McBean Pkwy, Valencia is closer (~7 mi) but NOT reliably 24h, so use the Soledad Canyon location for a late/early workout+shower."
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Pilot Travel Center - Castaic",
        "location": "31642 Castaic Rd, Castaic, CA 91384 (I-5 exit 176, immediately after the Grapevine descent)",
        "lat": 34.4897,
        "lon": -118.6216,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major 24h Pilot with showers, restrooms, food. Truck-stop overnighting is broadly tolerated for self-contained vans; park away from the reserved big-rig rows in the auto/RV area. First safe, legal stop after coming down the mountain. Verify with the cashier on arrival."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - Santa Clarita",
        "location": "26471 Carl Boyer Dr, Santa Clarita, CA 91350",
        "lat": 34.4207,
        "lon": -118.5178,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Backup only. Santa Clarita Walmarts have posted 3-hour-limit / no-overnight signs in recent years and enforcement varies. Call the store manager before relying on it. Restrooms only during store hours."
      }
    ],
    "dogPotty": "Grass and dirt shoulders around the Pilot perimeter for a quick leash walk. For a real walk, the Santa Clara River Trail and Central Park (27150 Bouquet Canyon Rd) are ~10 min south in Santa Clarita. Go early AM or after sunset - see heat note.",
    "cautions": "The Tejon/Grapevine grade (I-5) tops out near 4,140 ft with long 5-6% descents - use low gears, watch brake and coolant temps on the old T1N. JULY HEAT: Grapevine and the Santa Clarita valley routinely hit 95-105F; never leave the dog in the van, run the workout/shower during the hottest part of the day and walk the dog at dawn/dusk. Fuel and water up before the climb."
  },
  {
    "name": "Redlands / San Bernardino, CA",
    "state": "CA",
    "lat": 34.0664,
    "lon": -117.283,
    "driveFromPrevHours": 2.4,
    "driveFromPrevMiles": 108,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - San Bernardino (Hospitality Lane)",
      "address": "435 E Hospitality Ln, San Bernardino, CA 92408",
      "lat": 34.0664,
      "lon": -117.283,
      "open24h": "yes",
      "milesFromStop": 1,
      "note": "Confirmed 24/7 club right off I-10 at the Hospitality Ln exit, adjacent to shopping/food. A Redlands club (Grant St, Redlands 92373) also exists but is not confirmed 24h - use the Hospitality Ln location for guaranteed late-night access and showers."
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Pilot / Flying J & Love's cluster - Colton/Fontana (I-10 corridor)",
        "location": "Pilot Flying J and Love's travel centers along I-10 in Colton/Fontana, ~8-12 mi west of the Hospitality Ln PF",
        "lat": 34.0546,
        "lon": -117.3703,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Most van-legal/reliable choice in this metro. 24h fuel, restrooms, showers. Park in the auto/RV area, not reserved truck rows. Inland Empire truck stops fill up at night - arrive by early evening. Verify exact lot with staff."
      },
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops - Rancho Cucamonga (Victoria Gardens)",
        "location": "7777 Victoria Gardens Ln, Rancho Cucamonga, CA 91739 (~18 mi NW via I-210)",
        "lat": 34.1085,
        "lon": -117.536,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Bass Pro lots are often RV/overnight-friendly and this is a big, calm lot. It's a detour back west, so only use if the truck stops are full. Call the store to confirm current policy; restrooms only during store hours."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - Redlands",
        "location": "2050 W Redlands Blvd, Redlands, CA 92373",
        "lat": 34.0449,
        "lon": -117.2432,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Last-resort backup. Travelers report unfriendly security and possible local no-overnight ordinances here. Ask the manager in person before settling in; restrooms only during store hours."
      }
    ],
    "dogPotty": "Landscaped strips and grass around the Hospitality Ln / Waterman Ave commercial blocks for quick relief. For a proper walk, the Santa Ana River Trail (access near Waterman Ave & the river, ~2 mi south) or Redlands' Ford Park (Redlands) work well. Walk at dawn/dusk only.",
    "cautions": "Route goes I-5 south to I-210 EAST across the top of the LA basin (Sylmar-Pasadena-Glendora-San Dimas) then I-10/I-210 into San Bernardino - AVOID afternoon rush; leave Castaic mid-morning or you'll blow past the 2.5-hr estimate in gridlock. SR-2/210 through the foothills is hot and smoggy. JULY DESERT-EDGE HEAT: the Inland Empire regularly exceeds 100-108F in July with poor air quality - this is dangerous-heat territory for the dog. NEVER leave the dog in the van even briefly; do the PF shower/workout midday while the van is parked and you're with the dog only when it's climate-controlled or walking it in shade at dawn/dusk. Carry extra water for both of you."
  },
  {
    "name": "Indio, CA",
    "state": "CA",
    "lat": 33.7206,
    "lon": -116.2156,
    "driveFromPrevHours": 1.4,
    "driveFromPrevMiles": 82,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Coachella",
      "address": "50249 Cesar Chavez St, Coachella, CA 92236",
      "open24h": "yes",
      "lat": 33.6803,
      "lon": -116.1693,
      "milesFromStop": 6,
      "note": "Confirmed open (Yelp updated July 2026, phone 760-398-8888) and listed as 24-hour. About 6 mi SE of central Indio via Hwy 111/Jackson St. This is the only true Planet Fitness in the Coachella Valley on this corridor; the Indio 'Jackson St' club is a 24 Hour Fitness (different chain, NOT actually 24h, ~5am-9pm). Verify overnight/early hours by phone since desert clubs sometimes cut 24h in peak summer."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter Indio",
        "location": "42975 Jackson St, Indio, CA 92203",
        "lat": 33.7492,
        "lon": -116.2158,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Large lot, 24h store with restrooms inside. Corporate policy allows overnight but City of Indio/Riverside County can restrict; park at edge of lot away from entrances, arrive late, leave early, no slide-outs/chairs. Call store manager (760-772-9204) to confirm. Best free, restroom-adjacent option in Indio."
      },
      {
        "type": "casino",
        "name": "Fantasy Springs Resort Casino",
        "location": "84245 Indio Springs Pkwy, Indio, CA 92203",
        "lat": 33.7381,
        "lon": -116.2637,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Tribal casino with large flat lots; many casinos permit self-contained overnight if you check in with security first. 24h restrooms/food inside. Not formally advertised for RV overnight like Morongo, so stop at security desk and ask for permission before settling in."
      },
      {
        "type": "casino",
        "name": "Spotlight 29 Casino",
        "location": "46200 Harrison Pl, Coachella, CA 92236",
        "lat": 33.7003,
        "lon": -116.1611,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Tribal casino ~5 mi SE, close to the Planet Fitness. Large lot, 24h interior restrooms. Ask security for overnight permission on arrival. Handy if you want to be next to the gym for a morning shower."
      }
    ],
    "dogPotty": "For the Walmart: a landscaped desert margin/vacant parcel along Jackson St just north of the lot works for a quick leashed potty. Better dedicated walk: Miles Avenue Park (dog-friendly grass, ~2 mi west at Miles Ave & Monroe St) or the shaded turf at Indio Community Center. At the casinos, use the grassy perimeter landscaping. Walk the dog at dawn or after dark ONLY.",
    "cautions": "EXTREME JULY DESERT HEAT - Coachella Valley routinely hits 108-118F daytime in July and can stay in the high 80s-90s overnight. This is the single biggest danger on this trip. NEVER leave the dog in the van even for a few minutes - interior temps become lethal almost instantly. Walk the dog only at dawn/after dark, carry water, and check pavement with your hand (it can burn paw pads). For your own sleep, boondocking without hookups means no A/C - a Walmart/casino asphalt lot can be brutally hot at night; a casino near an entrance may be marginally cooler/patrolled. Consider timing this leg early morning and running the gym A/C midday. The drive itself is easy: ~82 mi / ~1h20m on I-10 E through Banning Pass (steady grade, gusty winds common through the San Gorgonio wind-farm gap - watch crosswinds in the high-profile Sprinter) then Hwy 111 into Indio. Well within the 2-3 hr limit, so no intermediate stop needed. Top off fuel/water before leaving the San Bernardino area; services thin between Beaumont and Cabazon."
  },
  {
    "name": "Blythe, CA",
    "state": "CA",
    "lat": 33.6178,
    "lon": -114.5885,
    "driveFromPrevHours": 1.5,
    "driveFromPrevMiles": 92,
    "planetFitness": {
      "available": false,
      "note": "No Planet Fitness in Blythe. The two nearest are both ~70-90 mi away, so plan your PF workout/shower on the SAME driving day rather than a side trip. Best: hit the Palm Desert PF (72250 Highway 111, Palm Desert, CA 92260, open 24h, ~(760) 797-7196) BEFORE leaving the Coachella Valley this morning - it is ~75-85 mi back west and directly on your prior route. Eastbound alternative is Planet Fitness Yuma, AZ (1232 S Castle Dome Ave, Yuma, AZ 85365, lat 32.665, lon -114.636) but that is ~55 mi SOUTH of Blythe off I-10 via CA-78/US-95, an out-of-corridor detour. In Blythe itself, only local gyms exist (e.g., Body Zone, 24-hr keycard) - not PF. Recommend showering at Palm Desert PF before departure.",
      "name": "Planet Fitness (Palm Desert - use before departure)",
      "address": "72250 Highway 111, Palm Desert, CA 92260",
      "lat": 33.7223,
      "lon": -116.3712,
      "open24h": "yes",
      "milesFromStop": 82
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Love's Travel Stop #Blythe (I-10 Exit 17, Hobson Way)",
        "location": "17970 W Hobson Way, Blythe, CA 92225 (I-10 Exit 17)",
        "lat": 33.606,
        "lon": -114.688,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Major 24-hr truck stop right on I-10 west edge of Blythe. Truck/RV overnight parking, restrooms, showers available for purchase, water, fuel, snacks. Park at the far/RV end away from idling reefer trucks. Best all-around option for a hot July night - lit, staffed 24h, and you can buy a paid shower here if you skipped the Palm Desert PF. Verify current parking signage on arrival."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter Blythe",
        "location": "Off W Hobson Way / I-10 Exit 17 area, Blythe, CA 92225 (confirm exact lot address on arrival)",
        "lat": 33.611,
        "lon": -114.653,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Blythe Walmart Supercenter has historically been RV/van friendly (inland desert store, not a coastal-restricted CA location). Overnight is manager's discretion - go inside and ask customer service, park at the lot edge away from entrances, one night only, no slide-outs/chairs. Restrooms inside during store hours only. Mark verify: confirm with a manager."
      },
      {
        "type": "rest area",
        "name": "Wiley's Well Safety Roadside Rest Area (I-10 WB/EB)",
        "location": "I-10 near Wiley Well Rd, ~20-25 mi west of Blythe, CA",
        "lat": 33.62,
        "lon": -114.905,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Caltrans rest area with restrooms and shade ramadas if you want to stop short of Blythe. California allows rest-area stops but posts an 8-hour max (no 'camping') - fine for a legal overnight sleep, but do not set up camp. Very remote/dark; you would still need to reach Blythe/Love's for services. Nearby BLM land off Wiley Well Rd (Coon Hollow / dispersed) is also a free primitive option but has NO facilities, no water, and brutal July heat."
      }
    ],
    "dogPotty": "At Love's, there is open desert scrub/dirt behind and beside the lot along Hobson Way - walk the dog on-leash there (watch for goatheads/burrs, broken glass, and rattlesnakes near brush at dusk). For a real leg-stretch, Mayflower County Park and Miller Park are along the Colorado River on the NE side of Blythe (~5-6 mi) with grass and shade - great early-morning/late-evening dog walk by the water. Todd Park in town also has grass.",
    "cautions": "EXTREME JULY DESERT HEAT: Blythe regularly hits 110-120F daytime and can stay 90F+ well after dark - one of the hottest spots in the US. NEVER leave the dog in the van, even for minutes; interior temps become lethal almost instantly. Walk the dog only at dawn/after dusk and carry water for both of you; pavement/sand will burn paws midday. Drive with A/C and monitor coolant temp - the T1N can run hot on the long grade/heat; carry extra water and coolant. This is a remote corridor: fuel up in Indio and again in Blythe, as services between are sparse. Cell coverage is thin in gaps west of Blythe. If overnighting without shore power, plan for a hot night - park nose-into any breeze, use fans, roof vent, and reflectix; consider the Love's for its lighting and 24h staff over the darker BLM/rest-area options."
  },
  {
    "name": "Goodyear, AZ",
    "state": "AZ",
    "lat": 33.4353,
    "lon": -112.3576,
    "driveFromPrevHours": 2.4,
    "driveFromPrevMiles": 150,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Goodyear (Cotton Lane)",
      "address": "515 S Cotton Ln, Goodyear, AZ 85338",
      "lat": 33.4283,
      "lon": -112.436,
      "open24h": "yes",
      "milesFromStop": 5,
      "note": "Open 24 hours Mon-Thu (Fri closes 10pm, Sat-Sun 5am-9pm). Phone (623) 900-2005. This is the closest 24h club and sits right off I-10 exit 127 (Cotton Ln). A second Goodyear club at 409 N Litchfield Rd is NOT 24h. Confirm current hours before a late-night shower stop."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter Goodyear #5369",
        "location": "1100 N Estrella Pkwy, Goodyear, AZ 85338 (I-10 exit 126)",
        "lat": 33.4545,
        "lon": -112.399,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Restrooms inside during store hours (24h store). Mixed reports: security has told some RVers overnight is not officially welcomed but there is a tolerated 'gray area' at the far/back end of the lot where rigs have stayed without issue. Park away from entrances, arrive late/leave early, and CALL the store to confirm. City of Goodyear has ordinances against habitual lot camping, so treat this as one night only."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop (Goodyear/Estrella, I-10 exit 126-127 area)",
        "location": "Near Estrella Pkwy / Cotton Ln at I-10, Goodyear, AZ",
        "lat": 33.438,
        "lon": -112.402,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stop with 24h restrooms, fuel, showers and a designated overnight truck/RV lot - the most reliably van-legal option here. Park in the RV/auto overnight area, not the numbered truck slots. Idling/APU trucks make it noisy; run your fans since you cannot idle AC all night. Verify exact lot at arrival."
      },
      {
        "type": "truck stop",
        "name": "Flying J Travel Center (Phoenix / W Latham St)",
        "location": "6700 W Latham St, Phoenix, AZ 85043 (I-10 exit 135, ~18 mi east)",
        "lat": 33.464,
        "lon": -112.204,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Full Pilot/Flying J with 24h restrooms, showers, laundry and overnight parking - a solid fallback if the Goodyear lots feel sketchy. It is ~18 mi east (still within an easy same-day reach), closer to central Phoenix. Truck-lot noise/heat applies."
      }
    ],
    "dogPotty": "Desert scrub and dirt shoulders line the frontage roads at the Estrella Pkwy and Cotton Ln interchanges - fine for a quick leashed potty. For a real walk, Goodyear Community Park (3151 N Litchfield Rd, grass, paths, water) is ~4 mi north, and Estrella Mountain Regional Park is ~6 mi south with desert trails. Walk at dawn or after dark only.",
    "cautions": "EXTREME JULY DESERT HEAT: daytime highs routinely 108-116F on this Blythe-Quartzsite-Goodyear I-10 stretch, and overnight lows stay in the 85-95F range. NEVER leave the dog in the van - interior temps become lethal within minutes even in shade with windows cracked. Do all driving, fueling, and the PF/shower stop in early morning; walk the dog only at dawn/after dark and check that asphalt is not too hot for paws (back of your hand test). Carry extra water for both of you and watch the dog for panting/heat stress. Watch engine temps on the T1N climbing grades in the heat, run maxxfan/roof vent at the overnight since AC idling all night isn't an option, and be aware sudden July monsoon dust storms (haboobs) can hit I-10 west of Phoenix - pull off, lights off, if visibility drops."
  },
  {
    "name": "Tucson, AZ",
    "state": "AZ",
    "lat": 32.0517,
    "lon": -110.9803,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 120,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Tucson (Irvington & I-19)",
      "address": "4755 S Calle Santa Cruz Rd, Tucson, AZ 85714",
      "open24h": "no",
      "lat": 32.1663,
      "lon": -110.9822,
      "milesFromStop": 15,
      "note": "Right off I-19 (Irvington exit), the closest club to the Desert Diamond overnight. Open 24h Mon-Thu, reduced weekend hours - verify Fri/Sat/Sun times before planning a shower. Alternatives: Planet Fitness Swanway Plaza (4722 E Broadway Blvd, 85711, ~18 mi, 24h Mon-Thu) and Old Spanish Trail (9590 E 22nd St, 85748, 24h Tue-Thu). Tucson has 7+ PF clubs, so coverage is excellent."
    },
    "overnight": [
      {
        "type": "casino",
        "name": "Desert Diamond Casino - Tucson (Sahuarita)",
        "location": "1100 W Pima Mine Rd, Sahuarita/Tucson, AZ 85629 (I-19 Exit 80, ~15 mi S of downtown)",
        "lat": 31.9516,
        "lon": -111.0197,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Best free option. Free RV/van overnight parking - stop at the security desk to sign in and get a permit (reports cite a 24-hour to multi-day limit). Well-lit, patrolled lot, 24h casino restrooms inside. Some jet noise from nearby airport. Call security to reconfirm current limit before arrival."
      },
      {
        "type": "truck stop",
        "name": "Pilot Travel Center",
        "location": "5570 E Travel Plaza Way, Tucson, AZ 85756 (I-10 Exit 268 area)",
        "lat": 32.1088,
        "lon": -110.841,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24h truck stop, restrooms/showers, fuel, food. Park in auto/RV area away from reserved truck spots. Noisier (idling reefers) but convenient right on I-10. A van is welcome; overnight is standard here but not guaranteed - courteous to ask inside."
      },
      {
        "type": "Walmart",
        "name": "Tucson Walmart Supercenter",
        "location": "Multiple Tucson stores - verify individual store (many Tucson Walmarts now post 'No Overnight Parking')",
        "lat": 32.1955,
        "lon": -110.8788,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Fallback only. Several Tucson Walmarts have signage prohibiting overnight parking and city ordinances are strict. Call the specific store manager the same day; do not rely on this without confirmation. Casino or Pilot are safer bets."
      }
    ],
    "dogPotty": "At Desert Diamond there is open desert scrub around the perimeter of the lot and grassy landscaped strips near the entrance - good for a quick leashed walk. Walk the dog at DAWN or after dark only; pavement and sand are dangerously hot midday. Carry water. For a real leg-stretch, Sahuarita's Anamax Park (~10 min) has grass and shade in early morning.",
    "cautions": "EXTREME JULY HEAT: Tucson daytime highs routinely hit 100-110F. NEVER leave the dog in the van - interior temps become lethal within minutes even with windows cracked. Plan driving, PF visits, and dog walks for early morning or evening; run A/C or use shore/solar if you must leave the dog. Watch for July MONSOON season: sudden afternoon dust storms (haboobs) and flash flooding on I-10/I-19 - pull off and stop if visibility drops. Check dog paw pads for burns from hot pavement (do the 5-second hand test). Under ~120 miles total so this is a comfortable 1-day segment; the priority is heat and dog safety, not driving time."
  },
  {
    "name": "Lordsburg, NM",
    "state": "NM",
    "lat": 32.3487,
    "lon": -108.7089,
    "driveFromPrevHours": 2.3,
    "driveFromPrevMiles": 148,
    "planetFitness": {
      "available": false,
      "note": "NO Planet Fitness in Lordsburg, Willcox, or Silver City. Nearest is Planet Fitness Las Cruces (El Paseo), 1300 El Paseo Rd, Las Cruces, NM 88001 — about 85 miles EAST via I-10 (tomorrow's direction, likely 24h). The other option is back in Tucson (~148 mi west). RECOMMENDED: hit a Tucson Planet Fitness for your workout + shower BEFORE leaving town this morning, since there is nothing between Tucson and Lordsburg. Tonight, use the Love's/Pilot showers in Lordsburg to stay clean.",
      "name": "Planet Fitness Las Cruces (El Paseo)",
      "address": "1300 El Paseo Rd, Las Cruces, NM 88001",
      "open24h": "unknown",
      "lat": 32.287,
      "lon": -106.781,
      "milesFromStop": 85
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Love's Travel Stop #276",
        "location": "900 W Motel Dr, I-10 Exit 20B, Lordsburg, NM 88045",
        "lat": 32.3383,
        "lon": -108.728,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Open 24h. ~100 truck parking spots, 6 showers (paid, ~$15 or free with fuel points), Subway + Godfather's Pizza, restrooms. Truck stops routinely allow overnight; park at the edge of the auto/RV area away from the truck idling row. Phone 575-542-8462. Best single option in town for a van with a dog."
      },
      {
        "type": "truck stop",
        "name": "Pilot Travel Center #690",
        "location": "11 Old Highway 70, I-10 Exit 24, Lordsburg, NM 88045",
        "lat": 32.3549,
        "lon": -108.693,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24h, restrooms and showers, fuel, food. Overnight parking is standard at Pilot/Flying J locations; verify with the cashier on arrival. A short drive east of the Love's at the Hwy 70 interchange. Good backup if Love's lot is full of idling reefers."
      },
      {
        "type": "city/other",
        "name": "I-10 corridor pullouts / Lordsburg frontage",
        "location": "Motel Dr frontage road, Lordsburg, NM",
        "lat": 32.341,
        "lon": -108.715,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Quiet, low-enforcement small town, but no confirmed free city lot with facilities. Only use as a last resort — the two truck stops are far better because they have restrooms and 24h staff. No Walmart in Lordsburg (nearest Supercenters are Deming ~60 mi E and Silver City ~45 mi N)."
      }
    ],
    "dogPotty": "Large open desert dirt margins ring both truck stops — walk the dog along the frontage-road shoulder or the undeveloped lots on the west/south edge of the Love's, away from truck traffic. Watch for goatheads (puncturevine burrs), broken glass, and rattlesnakes at dawn/dusk. Bring your own water; there is no grass.",
    "cautions": "PEAK JULY DESERT HEAT: Lordsburg sits at ~4,250 ft so slightly cooler than Phoenix, but afternoon highs still hit ~95-100F. NEVER leave the dog in the van — interior temps become lethal within minutes even with windows cracked. Do all walks and any shopping early morning or after sunset; pavement will burn paw pads midday. This is a remote, sparse stretch of I-10 with long gaps between services — top off fuel and water in Tucson or Willcox. Cell coverage is spotty between Willcox and Lordsburg. Truck stops can be noisy and bright overnight (idling reefers); park at the quiet edge and use window covers.",
    "sources": [
      "https://www.loves.com/locations/nm/lordsburg/loves-travel-stop-lordsburg-276",
      "https://www.findtruckservice.com/page/loves-travel-stop-276-lordsburg-nm-410412",
      "https://www.findfuelstops.com/truck-stop-000155",
      "https://www.planetfitness.com/gyms/las-cruces-el-paseo-nm/",
      "https://www.planetfitness.com/clubs/nm/las-cruces"
    ]
  },
  {
    "name": "El Paso, TX",
    "state": "TX",
    "lat": 31.7619,
    "lon": -106.485,
    "driveFromPrevHours": 2.5,
    "driveFromPrevMiles": 160,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - El Paso (Montana Ave)",
      "address": "6375 Montana Ave, El Paso, TX 79925",
      "open24h": "yes",
      "lat": 31.7739,
      "lon": -106.3625,
      "milesFromStop": 10,
      "note": "Central-east location just off I-10 (Airway/Montana), typically open 24 hours Mon-Fri with showers. If you overnight on the far-west/Westside instead, use PF El Paso (Cimarron) 7725 Cimarron Bazaar Ct, 79912 or PF El Paso (Resler) 725 N Resler Dr, 79912 - both near I-10 on the northwest side. Confirm 24h status on the app before arriving."
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Love's Travel Stop #214",
        "location": "1300 Horizon Blvd, Horizon City / El Paso, TX 79928 (I-10 Exit 37)",
        "lat": 31.6817,
        "lon": -106.1889,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24-hour major truck stop, ~98 truck spaces, 8 showers, fuel and food. Truck stops routinely allow overnight; park away from the truck-fueling lanes in the auto/RV area. On the far SE edge of the metro on I-10 - easy in/out. Verify with staff at the counter."
      },
      {
        "type": "truck stop",
        "name": "Flying J Travel Center #728",
        "location": "1301 Horizon Blvd, El Paso, TX 79927 (I-10 Exit 37)",
        "lat": 31.6822,
        "lon": -106.1875,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "24-hour Pilot/Flying J directly across from Love's, ~120 spaces with reservable prime parking, showers and restrooms. Overnight parking explicitly offered (free in general lot; paid reserved spots optional). Good, well-lit, secure fallback."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (El Paso)",
        "location": "El Paso Walmart Supercenter - call ahead for the specific store; several along I-10",
        "lat": 31.7757,
        "lon": -106.3735,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Mixed reports in El Paso - some stores post 'no RV' signs, others say fine if you park on the west/automotive side. 2025 policy leaves it to each manager. CALL the store and ask before relying on it; use the truck stops as the confident option."
      }
    ],
    "dogPotty": "Both Horizon Blvd truck stops have grassy/dirt strips at the lot edges for a quick leashed potty. For a real walk, the desert BLM/open land just south of the Horizon Blvd interchange has room to move (watch for goatheads, cactus, and snakes). Keep it short - pavement and ground are scorching.",
    "cautions": "JULY DESERT HEAT IS EXTREME - El Paso routinely hits 100-105F+ and asphalt can burn a dog's paws; walk the dog only at dawn/after dark, carry water, and NEVER leave the dog in the van (interior can exceed 130F in minutes and is lethal). This is your last stop before the long, remote, hot stretch of West Texas on I-10 - top off fuel and water here. Border-region Border Patrol checkpoints operate east of El Paso; have ID ready. The whole run from Lordsburg is high desert with limited services and spotty cell coverage between towns - fuel up in Las Cruces if low.",
    "sources": [
      "https://www.planetfitness.com/clubs/tx/el-paso",
      "https://gym.com/places/planet-fitness-el-paso-montana-tx",
      "https://www.loves.com/locations/tx/el-paso/loves-travel-stop-el-paso-214",
      "https://locations.pilotflyingj.com/us/tx/el-paso/1301-horizon-blvd",
      "https://www.rvparky.com/location/el-paso-walmart-supercenter-2612",
      "https://www.campendium.com/las-cruces-overlook-rest-area"
    ]
  },
  {
    "name": "Van Horn, TX",
    "state": "TX",
    "lat": 31.0404,
    "lon": -104.8303,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 120,
    "planetFitness": {
      "available": false,
      "note": "NO Planet Fitness in Van Horn (or anywhere in far-west Texas between El Paso and the Permian Basin). The nearest PF is back in EL PASO, ~110-120 miles west on I-10 (multiple east-side El Paso clubs, e.g. the Lee Trevino / Montwood / George Dieter area locations, most 24h). Plan to shower and work out in El Paso BEFORE leaving on this leg, since there is no PF option at tonight's stop. Next PF eastbound is very far (Odessa/Midland, ~230-240 mi). Backup for a shower tonight: pay-per-use showers at Love's #256 or the Pilot in Van Horn.",
      "open24h": "unknown",
      "name": "Planet Fitness (nearest cluster in El Paso, TX)",
      "address": "East El Paso, TX (I-10 corridor) - approx 110-120 mi west of Van Horn",
      "milesFromStop": 115
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Love's Travel Stop #256",
        "location": "810 E Broadway, Van Horn, TX 79855 (I-10 Exit 140B)",
        "lat": 31.0361,
        "lon": -104.8208,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24-hour Love's with ~42 truck spots, Subway, showers (paid), ATM. Van-friendly; park at the edge of the truck/RV area away from the fuel lanes and reefer trucks for quieter sleep. Overnight is customary at Love's - buy fuel/food as courtesy. Confirm no posted time limit on arrival. Phone (432) 283-2881."
      },
      {
        "type": "rest area",
        "name": "Culberson County I-10 East Safety Rest Area (TxDOT, newly rebuilt)",
        "location": "I-10 eastbound ~9 miles east of Van Horn (approx MM 149 / 15110 I-10, Van Horn TX 79855)",
        "lat": 31.089,
        "lon": -104.686,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Modern TxDOT rest area: 24h attended restrooms, WiFi, walking trails, shaded ramadas, tornado shelter, safety lighting, 58 truck + 27 car spaces. Texas permits overnight parking at safety rest areas (sleeping/resting OK) but CAMPING is prohibited - stay inside the vehicle, no gear set up outside. Cleanest, quietest free option; there is also a matching West rest area on the WB side if approaching from El Paso you can stop ~9 mi before town, but the East one keeps you moving toward tomorrow."
      },
      {
        "type": "truck stop",
        "name": "Pilot Travel Center Van Horn",
        "location": "501 Van Horn Dr, Van Horn, TX 79855 (I-10 Exit 138)",
        "lat": 31.0303,
        "lon": -104.8286,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24h Pilot with truck/RV parking, showers (paid/reservable), laundry, WiFi. Good alternate if Love's lot is full. Same etiquette - park away from idling reefers, make a purchase. Verify no local time-limit signage."
      }
    ],
    "dogPotty": "Best: the Culberson County East rest area has grass, a designated walking trail and shaded picnic areas - ideal for the dog. At Love's/Pilot, use the dirt/desert margin at the back edge of the lot (bag and pack out; watch for goatheads/burrs, broken glass, and fire ants). There is open BLM-style desert scrub just off the frontage roads for a longer leashed walk in the cooler early morning or evening.",
    "cautions": "EXTREME JULY DESERT HEAT - far-west Texas routinely hits 95-105F+; NEVER leave the dog in the van, even briefly (interior can exceed 130F in minutes and is lethal). Walk the dog only at dawn/dusk, check pavement temp with your hand (too hot for your palm = too hot for paws), carry extra water for both of you. This is a REMOTE, high-desert stretch: cell coverage is spotty between El Paso and Van Horn, services are sparse, and the next fuel/food eastbound (Kent, Balmorhea) is thin - top off fuel and water in El Paso or at Van Horn. Strong crosswinds and blowing dust common on I-10 for a high-profile Sprinter; watch for dust-storm 'zero visibility' advisories. No Walmart or Planet Fitness in town. Van Horn sits at ~4,000 ft so nights cool off nicely - good for sleeping with windows cracked and the dog comfortable. Border Patrol checkpoint operates on I-10 in this area; have documents ready."
  },
  {
    "name": "Fort Stockton, TX",
    "state": "TX",
    "lat": 30.8944,
    "lon": -102.8794,
    "driveFromPrevHours": 1.9,
    "driveFromPrevMiles": 125,
    "planetFitness": {
      "available": false,
      "note": "No Planet Fitness in Fort Stockton (town has only local gyms + an Anytime Fitness-type club). Nearest real Planet Fitness is in Odessa, TX at 1355 W University Blvd, Odessa, TX 79764 — about 85 mi NE via US-385/I-20, which is beyond this segment's 2-3 hr driving rule. Odessa club is generally open 24h Mon-Thu (Fri closes ~10pm, Sat-Sun ~5am-9pm). Plan a PF workout/shower on a later day when the route passes closer to Odessa/Midland; in Fort Stockton, use the Pecos County Memorial (PCMH) Wellness Center at 387 I-10 W (day-pass, M-F 5:30am-8:30pm) or a truck-stop shower (Love's/TA/Pilot) as a shower alternative.",
      "name": "Planet Fitness (Odessa)",
      "address": "1355 W University Blvd, Odessa, TX 79764",
      "open24h": "yes",
      "lat": 31.8681,
      "lon": -102.4173,
      "milesFromStop": 85
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter #897 (Fort Stockton)",
        "location": "3200 W Dickinson Blvd, Fort Stockton, TX 79735 (just off I-10 Exit 256)",
        "lat": 30.894,
        "lon": -102.917,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Long-standing RV/van-friendly Walmart; travelers regularly report overnighting here with other RVs and semis, quiet after 10pm. Park at the far south/perimeter of the lot, away from doors; do not deploy awning, chairs, or jacks. Restrooms available inside during store hours. Texas Highway Patrol station adjacent = well-lit and safe-feeling. Call store (432-336-3389) to confirm current manager policy."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop / Pilot / TA-Petro (Fort Stockton I-10)",
        "location": "I-10 interchanges at US-285/US-385, Fort Stockton, TX 79735",
        "lat": 30.877,
        "lon": -102.955,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Major-chain truck stops cluster at the Fort Stockton I-10 exits and openly allow overnight parking. 24h restrooms and paid showers on site (good PF-shower substitute since no PF here). Park in RV/auto spots, not truck-only lanes. Expect refrigeration/idling noise; pick a spot away from the fuel islands."
      },
      {
        "type": "rest area",
        "name": "Texas DOT Safety Rest Area / Picnic Area (I-10, Pecos/Reeves Co.)",
        "location": "I-10 westbound & eastbound rest areas between Balmorhea and Fort Stockton (approx MM 200-230)",
        "lat": 30.98,
        "lon": -103.6,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Texas permits overnight stops at state rest areas/travel info centers (posted 24-hour limit, no camping setup). Restrooms on site. Good fallback if you want to break the drive, but this stretch of I-10 is remote with limited services — arrive with full fuel/water. Confirm the specific site is open (some picnic areas have no facilities)."
      }
    ],
    "dogPotty": "At the Walmart: grassy/desert-scrub margin along the south and west edges of the parking lot and the frontage-road shoulder — quick leashed potty only. For a real walk, Rooney Park (N Water St / Comanche St, ~1.5 mi) and the Comanche Springs / Historic Fort Stockton grounds have shade and grass. Walk the dog at dawn/dusk only — midday pavement is scorching.",
    "cautions": "EXTREME JULY DESERT HEAT: west Texas highs routinely 100-108F. NEVER leave the dog in the van even briefly — interior temps become lethal in minutes; run A/C or take the dog with you. Carry extra water for both of you. Test asphalt with your hand before walking the dog (burns paws). The Van Horn-to-Fort Stockton I-10 corridor is remote with long service gaps through Balmorhea — top off fuel and water in Van Horn or Balmorhea. Watch for high crosswinds (van sail area) and afternoon monsoon thunderstorms. No PF/shower in town, so plan showers at a truck stop tonight."
  },
  {
    "name": "Ozona, TX",
    "state": "TX",
    "lat": 30.7097,
    "lon": -101.2032,
    "driveFromPrevHours": 1.25,
    "driveFromPrevMiles": 85,
    "planetFitness": {
      "available": false,
      "note": "NO Planet Fitness in Ozona or anywhere along this stretch of I-10. Nearest clubs are far off-route: San Angelo PF (3552 Knickerbocker Rd, San Angelo, TX 76904) ~78 mi NORTH via US-163/US-277 (NOT 24h: M-F 4a-10p, Sa/Su 6a-8p), and Del Rio PF (2500 Veterans Blvd, Del Rio, TX 78840) ~90 mi SOUTH. Neither is reasonable within the 2-3 hr/day rule. Practical shower plan: use the Circle Bar Truck Corral paid showers in Ozona, or get your PF workout/shower in Fort Stockton before departing and skip a gym day here.",
      "name": "Planet Fitness San Angelo (nearest, off-route)",
      "address": "3552 Knickerbocker Rd, San Angelo, TX 76904",
      "lat": 31.4218,
      "lon": -100.4816,
      "open24h": "no",
      "milesFromStop": 78
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Circle Bar Truck Corral (Fuel America Travel Center)",
        "location": "3331 IH-10 E, I-10 Exit 372, Ozona, TX 76943",
        "lat": 30.6785,
        "lon": -101.172,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "Large 150-space truck plaza with attached RV park, convenience store, restaurant, and paid showers - a well-known truckers'/RVers' oasis that welcomes overnighters. Park in the truck/RV area away from fuel lanes. On-site restrooms and showers make this the strongest van-legal option in Ozona. Phone (325) 392-2637 to confirm."
      },
      {
        "type": "truck stop",
        "name": "Ozona I-10 fuel/travel plazas (Exit 365 & 372)",
        "location": "I-10 frontage rd, Ozona, TX 76943",
        "lat": 30.6995,
        "lon": -101.198,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Ozona has additional gas/travel stops along the I-10 frontage roads (Exits 363/365/372) that tolerate quiet overnight parking. Ozona has NO Walmart. Ask inside; keep it to one night, no setup."
      },
      {
        "type": "city/other",
        "name": "Ozona Visitor Center / Chamber of Commerce lot",
        "location": "505 15th St (Ozona Chamber & Visitor Center), Ozona, TX 76943",
        "lat": 30.7106,
        "lon": -101.2003,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Listed on RV directories as a stopover parking spot near the historic town square. Day-use lot with grass nearby - confirm overnight is tolerated (small town, generally relaxed). No on-site restroom overnight."
      }
    ],
    "dogPotty": "Crockett County Courthouse square / David Crockett statue park in downtown Ozona (about 0.5 mi from the truck stop) has shade trees and grass for a walk. Grass strips around the Circle Bar RV area also work for a quick potty - keep the dog leashed near I-10 traffic.",
    "cautions": "JULY DESERT HEAT: Chihuahuan Desert edge, highs commonly 98-105F with intense sun. NEVER leave the dog in the van - interior hits lethal temps in minutes; walk the dog only early morning or after sundown and carry extra water. Remote stretch: the ~85 mi Fort Stockton-to-Ozona leg is desolate with limited services - top off fuel in Fort Stockton. I-10 speed limit is 80 mph. Spotty cell coverage between towns. No Walmart and no PF in Ozona.",
    "sources": [
      "https://www.allstays.com/truckstops-details/90043.php",
      "https://www.truckstopsandservices.com/location_details.php?id=546",
      "https://www.overdriveonline.com/voices/article/14883117/circle-bar-truck-corral-is-a-true-truckers-oasis",
      "https://www.rvparky.com/location/ozona-chamber-of-commerce-and-visitor-center",
      "https://www.planetfitness.com/gyms/san-angelo-tx/",
      "https://www.planetfitness.com/gyms/del-rio-tx"
    ]
  },
  {
    "name": "Junction, TX",
    "state": "TX",
    "lat": 30.4894,
    "lon": -99.7723,
    "driveFromPrevHours": 1.4,
    "driveFromPrevMiles": 93,
    "planetFitness": {
      "available": false,
      "note": "NO Planet Fitness in Junction, and none in Kerrville either. Nearest clubs are ~110-125 mi away and off-route: Del Rio PF (2500 Veterans Blvd, Del Rio, TX 78840) ~110 mi SW, and multiple San Antonio PF locations ~120 mi E (e.g., San Antonio NW Military, 14610 Huebner Rd Ste 110, TX 78230, many 24h). No reasonable PF for this stop. Shower options in Junction: Love's Travel Stop paid showers, or plan your next real PF workout when you reach the San Antonio metro / Kerrville-area gyms later in the trip.",
      "name": "Planet Fitness (nearest cluster: San Antonio, off-route)",
      "address": "14610 Huebner Rd Ste 110, San Antonio, TX 78230",
      "lat": 29.5583,
      "lon": -98.5638,
      "open24h": "yes",
      "milesFromStop": 120
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Love's Travel Stop - Junction",
        "location": "I-10 Exit 456, near 2500 Main St, Junction, TX 76849",
        "lat": 30.4782,
        "lon": -99.7463,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "24-hour major truck stop with restrooms, paid showers, and a truck/RV lot that permits overnight parking. Easy on/off I-10. Park in the RV/truck section away from fuel lanes. Best restroom-equipped free option right in Junction."
      },
      {
        "type": "rest area",
        "name": "I-10 Junction Parking Area (Westbound)",
        "location": "I-10 WB near mile marker ~452, west of Junction, TX",
        "lat": 30.516,
        "lon": -99.83,
        "restroom": true,
        "allowsOvernight": "yes",
        "notes": "TxDOT parking area that explicitly permits overnight stays up to 24 hours (no camping/sleeping outside the vehicle). Restrooms on site. Note it is on the WESTBOUND side - if traveling eastbound you'd catch it before Junction or use it as an alternative; TxDOT Texas law allows 24 hr rest-area stays."
      },
      {
        "type": "city/other",
        "name": "Junction city river parks (South Llano/Schreiner area)",
        "location": "Along the Llano River near downtown Junction, TX 76849",
        "lat": 30.4885,
        "lon": -99.7716,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Junction has free riverfront city park areas good for a dog walk; overnight vehicle parking is not clearly posted - verify with local signage/city before relying on it. Note: nearby South Llano River State Park is PAID (do not use). Junction has NO Walmart."
      }
    ],
    "dogPotty": "Grassy riverfront along the Llano River in downtown Junction (city park access ~0.3 mi from downtown) offers shaded grass and water - great for an evening walk. At Love's, use the pet-relief grass strips at the lot edge; keep the dog leashed and away from truck lanes.",
    "cautions": "JULY HEAT: Hill Country transition, highs ~95-100F with high sun - NEVER leave the dog in the van; walk early or after dark and carry water. This leg (~93 mi Ozona-to-Sonora-to-Junction) is long and remote with a big gap between Ozona and Sonora - fuel up before leaving Ozona. Sonora (~mile 60) is a good rest/fuel/potty break midway and has a Walmart if you want to split further. I-10 is 80 mph. Watch for deer at dusk/dawn in the Hill Country approach to Junction.",
    "sources": [
      "https://www.campendium.com/junction-westbound-parking-area",
      "https://roadtrippers.com/magazine/texas-rest-areas-camping/",
      "https://www.interstaterestareas.com/texas-interstate-10/",
      "https://www.planetfitness.com/clubs/tx/san-antonio",
      "https://www.planetfitness.com/gyms/san-antonio-nw-military-tx/",
      "https://www.yellowpages.com/kerrville-tx/planet-fitness"
    ]
  },
  {
    "name": "San Antonio, TX (NW side, I-10 / Huebner)",
    "state": "TX",
    "lat": 29.5395,
    "lon": -98.5645,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 115,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - San Antonio (NW Military)",
      "address": "14610 Huebner Rd Ste 110, San Antonio, TX 78230",
      "open24h": "yes",
      "lat": 29.5709,
      "lon": -98.5605,
      "milesFromStop": 2.5,
      "note": "Staffed 24/7 club right off I-10 at Huebner, ~2.5 mi from the NW-side overnight options. Has showers. Backups if this one is crowded: PF Westwood Center (11019 Culebra Rd, 78253) and PF West Side (207 N General McMullen Dr, 78237), both also 24h."
    },
    "overnight": [
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel San Antonio (I-10 Exit 560)",
        "location": "11030 W Interstate 10, San Antonio, TX 78230 (I-10 Exit 560, NW side)",
        "lat": 29.5399,
        "lon": -98.5641,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "RVparky lists ~7 RV/oversize spaces; Cracker Barrel generally welcomes overnighters but it is per-manager and San Antonio has anti-camping ordinances, so go in, buy a meal, and ask the manager to confirm. Right on your I-10 entry from Boerne and ~2.5 mi from the Huebner PF. Restroom inside during hours (roughly 7am-10pm)."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop #242",
        "location": "11361 S I-35, San Antonio, TX 78073 (I-35 Exit 144, south side)",
        "lat": 29.283,
        "lon": -98.443,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "24-hour truck stop with ~100 spaces, showers, and 24h restrooms - the most reliable free overnight in the metro. It is ~20 mi south of the NW-side PF, so best used as a backup or if you prefer a quieter, truck-stop night. Park in car/RV area, not marked trucker spots."
      },
      {
        "type": "Walmart",
        "name": "San Antonio Walmart Supercenter (do NOT rely on)",
        "location": "Various San Antonio locations",
        "lat": 29.51,
        "lon": -98.58,
        "restroom": false,
        "allowsOvernight": "no",
        "notes": "As of Dec 2025 multiple San Antonio Walmarts stopped allowing overnight parking - security has been waking people at 1am and asking them to leave, signs posted. Treat Walmart as no-go here; use Cracker Barrel or Love's instead."
      }
    ],
    "dogPotty": "Grassy medians/edges around the Cracker Barrel and adjacent retail lots for a quick leash break. For a real walk, O.P. Schnabel Park (9606 Bandera Rd) and Friedrich Wilderness Park (21395 Milsa Dr, off I-10 NW) are both ~10-15 min away with shaded trails - go early morning or after sunset only.",
    "cautions": "JULY HEAT: San Antonio runs 95-100F+ with high humidity; pavement is dangerously hot for paws and a parked van becomes lethal fast - NEVER leave the dog inside, walk the dog only at dawn/dusk, carry water. City has anti-camping/overnight ordinances, so keep a low profile, stay level, no awnings/chairs, and confirm with any manager. TX legally permits 24h at state rest areas, but there is no convenient rest area inside the SA metro on this approach, hence the Cracker Barrel/Love's picks. Heavy urban traffic on I-10 and the 410/1604 loops - time your arrival outside rush hour."
  },
  {
    "name": "Corpus Christi, TX",
    "state": "TX",
    "lat": 27.8006,
    "lon": -97.3964,
    "driveFromPrevHours": 2.2,
    "driveFromPrevMiles": 145,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Corpus Christi (S Staples St)",
      "address": "4222 S Staples St, Corpus Christi, TX 78411",
      "open24h": "yes",
      "lat": 27.7176,
      "lon": -97.3841,
      "milesFromStop": 6,
      "note": "24-hour club, phone (361) 993-4444. A second 24h Corpus Christi club is at 5858 S Padre Island Dr (Sunrise Mall area), also open/staffed 24/7 - handy if you overnight near SPID/Cabela's side of town."
    },
    "overnight": [
      {
        "type": "truck stop",
        "name": "Corpus Christi Truck Stop / Pilot Flying J (I-37)",
        "location": "~5202 I-37 near Exit 3A, Corpus Christi, TX",
        "lat": 27.8127,
        "lon": -97.4735,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stop directly on I-37 as you arrive from the north (via Three Rivers). Restrooms, showers, food, 24h fuel. Truck stops routinely allow overnight parking - park in non-truck/auto section to avoid idling rigs. Confirm with cashier."
      },
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops / Cabela's Corpus Christi",
        "location": "5001 S Padre Island Dr (SPID) area, Corpus Christi, TX",
        "lat": 27.7008,
        "lon": -97.3663,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Large lot, Bass Pro/Cabela's brand is generally van-friendly for overnight but has no posted policy - call the store manager same-day to confirm. No public restroom overnight. Park at the far edge, arrive late/leave early. Close to the SPID Planet Fitness."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Store #464)",
        "location": "Corpus Christi, TX (verify exact store - #464)",
        "lat": 27.7135,
        "lon": -97.3776,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Corpus Christi is a larger metro; some CC Walmarts have been reported as NOT allowing overnight (Store #464 declined by phone in the past). Always call the specific store and check for 'No Overnight Parking' signage before committing. Use only as a backup."
      }
    ],
    "dogPotty": "Cole Park along Ocean Dr (bayfront, 27.7647,-97.3877) has open grass, a seawall walk, and a small dog-friendly area - great morning walk with Gulf breeze. Closer to the S Staples PF, the grassy edges around any of the big-box lots work for a quick potty, but keep it brief in the heat.",
    "cautions": "JULY GULF-COAST HEAT + HUMIDITY: highs low-to-mid 90s F with heat index often 100-108 F and high humidity - dangerous for the dog. Walk the dog at dawn/dusk, carry water, and NEVER leave the dog in the van even briefly (interior temps spike lethally fast). This is a larger metro so overnight-parking enforcement varies store-to-store - the I-37 truck stop is your most reliable/legal option; treat Cabela's/Walmart as verify. Texas law allows up to 24h at public rest areas but no tents/camp setup. July is peak Atlantic hurricane season on the Gulf - check weather/flooding before overnighting near the bay.",
    "sources": [
      "https://www.planetfitness.com/gyms/corpus-christi-tx/",
      "https://www.planetfitness.com/clubs/tx/corpus-christi",
      "https://www.truckstopsandservices.com/location_details.php?id=47806",
      "https://locations.pilotflyingj.com/",
      "https://www.allstays.com/c/Walmart/TX-Corpus-Christi-Wal-Mart-464.htm",
      "https://roadtrippers.com/magazine/overnight-rv-parking-at-cabelas/",
      "https://www.boondockersbible.com/learn/texas-rest-area-rules/",
      "https://texas.public.law/statutes/tex._transp._code_section_545.411"
    ]
  },
  {
    "name": "Harlingen, TX",
    "state": "TX",
    "lat": 26.1906,
    "lon": -97.6961,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 120,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Harlingen",
      "address": "913 N 13th St, Ste 26, Harlingen, TX 78550",
      "open24h": "yes",
      "lat": 26.198,
      "lon": -97.696,
      "milesFromStop": 1.5,
      "note": "Open & staffed 24/7, has showers. A second Harlingen club (Harlingen West, 1222 Dixieland Rd) is also available as backup."
    },
    "overnight": [
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops Harlingen (Boating Center / retail)",
        "location": "101 Bass Pro Dr, Harlingen, TX 78552 (near I-2/US-83 & I-69E/US-77 interchange)",
        "lat": 26.164,
        "lon": -97.646,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Bass Pro lots are commonly RV/van-friendly at manager discretion; large, flat, well-lit. Restrooms inside during store hours. Call the store to confirm before dark - not guaranteed."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - W Lincoln Ave",
        "location": "1811 W Lincoln Ave, Harlingen, TX 78550",
        "lat": 26.196,
        "lon": -97.708,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "24-hour Supercenter, restrooms inside overnight. Overnight is store-manager and local-ordinance dependent - call the store manager to confirm. Park at the far edge away from entrances, one night only."
      },
      {
        "type": "truck stop",
        "name": "Harlingen-area truck stop (Pilot/Love's/Stripes travel plaza on US-77/I-69E)",
        "location": "Along US-77/Expressway 83-77 corridor through Harlingen; check Pilot Flying J and Love's locators for current nearest",
        "lat": 26.17,
        "lon": -97.66,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-chain truck stops generally permit overnight parking in car/RV area; 24h restrooms. Use the auto/RV rows, not truck-only spaces. Verify exact current location via chain locator."
      }
    ],
    "dogPotty": "Grassy medians and landscaped edges around the Bass Pro / Walmart lots; better option is Pendleton Park or McKelvey Park in Harlingen (open grass, short drive) for a proper walk. Walk the dog early morning/late evening to avoid midday heat.",
    "cautions": "Short easy drive (~2 hrs) - well within the 2-3 hr limit, no intermediate stop needed. DEEP SOUTH TEXAS JULY HEAT: expect high 90s-100F+ with heavy Gulf humidity and brutal heat index; NEVER leave the dog in the van - interior temps become lethal within minutes. Run A/C or park in shade, keep water available, walk dog only at dawn/dusk. All overnight permissions vary by store/manager and city ordinance - confirm by phone. Note: US-77/I-69E has a Border Patrol checkpoint near Sarita for NORTHBOUND traffic (not hit going south to Harlingen, but relevant if you backtrack north)."
  },
  {
    "name": "Brownsville / Starbase (Boca Chica Beach), TX",
    "state": "TX",
    "lat": 25.9968,
    "lon": -97.1522,
    "driveFromPrevHours": 1.1,
    "driveFromPrevMiles": 53,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Brownsville",
      "address": "1601 E Price Rd, Brownsville, TX 78521",
      "open24h": "yes",
      "lat": 25.9424,
      "lon": -97.4776,
      "milesFromStop": 24,
      "note": "24-hour club, phone (956) 992-1994. NOTE: this is the ONLY PF in the area and sits ~24 mi/35 min WEST of the Boca Chica beach viewing site (TX-4 has no services). Plan to shower/work out on your way in through Brownsville, or park overnight at the Brownsville Walmart option below (much closer to PF) and day-trip out to the beach for the launch."
    },
    "overnight": [
      {
        "type": "BLM/public land",
        "name": "Boca Chica Beach dispersed camping (end of TX-4)",
        "location": "Boca Chica Blvd/TX-4 dead-end at the Gulf, Brownsville, TX 78521",
        "lat": 25.9968,
        "lon": -97.1522,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Free dispersed beach camping right by the SpaceX launch site - the classic rocket-viewing spot. NO restrooms, NO water, NO cell service, NO shade. CAUTION: beach sand is soft - a 2WD T1N Sprinter can easily get stuck; stay on the firm/hard-packed section near the pavement and DO NOT drive onto loose sand. SpaceX/Cameron County closes TX-4 and the beach for launches, road tests, and 'anomaly' cleanups (sometimes with little notice) - police will make you leave; check the Cameron County Spaceport road-closure schedule before you go. Watch high tide."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - Boca Chica Blvd",
        "location": "2721 Boca Chica Blvd, Brownsville, TX 78521",
        "lat": 25.9312,
        "lon": -97.469,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Practical, safer base ~24 mi west of the beach and only ~2 mi from Planet Fitness. In-store restrooms, water, groceries. Many RVers report overnighting here but Walmart policy is per-store/manager and Brownsville PDs vary - go inside and ASK a manager, park at the lot edge, arrive late/leave early. Use this to sleep, shower at PF, then day-trip out to Boca Chica for the launch."
      },
      {
        "type": "city/other",
        "name": "TX-4 shoulder pullouts / small lots toward Starbase",
        "location": "Along TX-4 (Boca Chica Blvd) between Starbase and the beach",
        "lat": 25.997,
        "lon": -97.186,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Campers/RVs regularly park in the gravel pullouts and small lots along TX-4 near the launch site on non-closure nights. No facilities. Subject to the same closure/eviction rules as the beach - obey any posted closure or officer instruction."
      }
    ],
    "dogPotty": "At the beach, walk the dog on the firm wet-sand near the waterline (leashed - no shade, hot sand). If overnighting at the Walmart, the grassy edges of the lot and the adjacent resaca/side streets work for a quick walk. Best real leg-stretch is a morning beach walk before the July sun peaks.",
    "cautions": "DANGEROUS JULY HEAT + brutal Gulf-coast humidity - never leave the dog in the van; the beach has ZERO shade and the sand burns paws (walk early AM/late PM, bring plenty of water). Boca Chica has NO cell service, NO restrooms, NO water, NO fuel past Brownsville - top off fuel/water and dump before heading out TX-4. SpaceX launch/test road closures can strand or evict you: check the Cameron County road-closure calendar. Soft sand = high stuck risk for a 2WD Sprinter; mosquitoes and biting flies are heavy near the wetlands. This is a HARD STOP / dead-end - only exit is back west on TX-4 through Brownsville.",
    "sources": [
      "https://www.planetfitness.com/gyms/brownsville-tx",
      "https://www.campendium.com/boca-chica-beach",
      "https://www.irv2.com/threads/camping-in-boca-chica-to-watch-spacex-launch.2075873/",
      "https://www.cameroncounty.us/spacex/"
    ]
  },
  {
    "name": "Corpus Christi, TX",
    "state": "TX",
    "lat": 27.8006,
    "lon": -97.3964,
    "driveFromPrevHours": 2.6,
    "driveFromPrevMiles": 160,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Corpus Christi (S Staples St)",
      "address": "4222 S Staples St, Corpus Christi, TX 78411",
      "open24h": "yes",
      "lat": 27.7038,
      "lon": -97.373,
      "milesFromStop": 3,
      "note": "Confirmed 24-hour club, central southside. A second 24h club is at 5858 S Padre Island Dr (Sunrise Mall area, ~5 mi), and a third at 11330 Leopard St on the north/I-37 side (~8 mi) - handy if you overnight at the Leopard St Walmart/Cracker Barrel. Any works for a shower + workout."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Leopard St / north side)",
        "location": "11101 Leopard St, Corpus Christi, TX 78410 (near I-37)",
        "lat": 27.8555,
        "lon": -97.548,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Large lot on the I-37 north edge of town, easy Sprinter access. Corpus Christi Walmart policies are inconsistent store-to-store (some southside stores like #5898 on S Padre Island Dr reportedly say NO). CALL THIS STORE and ask customer service/manager before dark; park at the far edge away from entrances. Restroom inside store hours only. Walmart open ~6a-11p; 24h restroom NOT guaranteed."
      },
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel Old Country Store",
        "location": "11517 Leopard St, Corpus Christi, TX 78410 (I-37 & Callicoatte, next to the Walmart)",
        "lat": 27.8586,
        "lon": -97.5527,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Cracker Barrels commonly allow one night for self-contained rigs - ask a manager, eat a meal, park along the RV/truck end of the lot. Restroom available during restaurant hours. Quiet after close; pairs well with the Leopard St PF."
      },
      {
        "type": "truck stop",
        "name": "Pilot / Love's & TA cluster (I-37 corridor)",
        "location": "I-37 exits on the NW edge of Corpus Christi / Robstown (~10-15 mi)",
        "lat": 27.79,
        "lon": -97.67,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-brand travel centers along I-37 permit overnight parking with 24h restrooms, fuel, and lighting - the most reliably van-legal fallback if the retail lots decline. Park in auto/RV spots, not reserved truck spots. Verify the specific location's signage."
      }
    ],
    "dogPotty": "Labonte Park (Nueces River, off I-37 at exit 16, ~10 min from the Leopard St options) has grass, shade, and river-edge walking. Downtown/bayfront: Cole Park on Ocean Dr has a long grassy waterfront strip and a dog-friendly promenade - great early-morning walk before the heat.",
    "cautions": "JULY GULF HEAT: coastal highs mid-90s F with brutal humidity and heat index 100-108 - never leave the dog in the van even briefly; walk the dog at dawn/after dusk and carry water. US-77 north of Brownsville runs ~60 mi through the remote King Ranch/Sarita stretch with almost NO services or cell coverage - top off fuel and water in Kingsville. FIXED U.S. BORDER PATROL CHECKPOINT on US-77 northbound at Sarita: expect a stop, possible K-9 sniff of the van, and questions - normal, just be ready. The Sarita Rest Area (581 US-77, Kenedy County, 78385, ~27.20/-97.79) is the one clean restroom + shaded dog-walk midpoint - use it for a potty/leg-stretch break, not necessarily an overnight. Watch for high winds/afternoon thunderstorms coming off the Gulf."
  },
  {
    "name": "Victoria, TX",
    "state": "TX",
    "lat": 28.8053,
    "lon": -96.9856,
    "driveFromPrevHours": 1.5,
    "driveFromPrevMiles": 87,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Victoria, TX",
      "address": "5206 N Navarro St, Victoria, TX 77904",
      "lat": 28.8642,
      "lon": -96.9987,
      "open24h": "yes",
      "milesFromStop": 4,
      "note": "Open 24 hours Mon-Thu; Fri closes 10PM, Sat 7AM-7PM, Sun 7AM-12AM. On N Navarro St (US-87 business corridor), the main retail strip - easy to pair a shower/workout with grocery/fuel. Phone (361) 333-5485. Arrive for shower on a 24h night if possible."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - N Navarro St",
        "location": "9002 N Navarro St, Victoria, TX 77904",
        "lat": 28.8815,
        "lon": -97.0018,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "iOverlander and RV community reports say vans/RVs have overnighted here (park toward the Whataburger/edge of lot, away from doors); one report notes a sign warning about towing for large trucks, so a Sprinter is a better fit. Store restrooms available during open hours (this location is typically open late/24h). CALL the store and ask for the manager before dark - permission is per-manager. Well-lit, busy lot; ~4 mi from Planet Fitness."
      },
      {
        "type": "truck stop",
        "name": "Cracker Barrel #7 Truck Stop (Texas fuel/truck stop chain - not the restaurant)",
        "location": "8080 Hwy 185 S, Victoria, TX 77905",
        "lat": 28.7376,
        "lon": -96.9887,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Full truck stop with ~large lot, 24/7 store and driver showers - trucker-friendly and van-legal for an overnight. On-site restrooms/showers are a big plus. SE side of town off US-59/Hwy 185. Park in the truck/RV area, buy fuel or a meal as courtesy. Some road/idling noise from trucks overnight."
      },
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel Old Country Store (restaurant)",
        "location": "Near US-59/N Navarro retail area, Victoria, TX",
        "lat": 28.86,
        "lon": -96.997,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Cracker Barrel restaurants commonly allow one-night RV/van parking at the far end of the lot with manager permission. Restrooms only during restaurant hours. Call ahead and ask the manager. Use only if Walmart/truck stop don't work out."
      }
    ],
    "dogPotty": "Riverside Park (2200 Vine St / along the Guadalupe River, ~28.79, -97.02) - large 500+ acre city park with grass, river trails and shade, about 5-10 min from the overnight lots. For a quick potty right at the Walmart/Navarro stops, use the grassy strips at the retail-lot edges. In July heat, walk the dog early AM or after sunset and avoid midday hot pavement.",
    "cautions": "JULY GULF-COAST HEAT & HUMIDITY: daytime highs mid-90s F with high humidity and heat index over 100 - NEVER leave the dog in the van even briefly; a parked van heats to lethal levels in minutes. Run the fan/vents and park in shade when possible. Short easy drive (US-77 north through Refugio then US-59 into Victoria) - watch for afternoon thunderstorms and gusty crosswinds on the flat coastal plain in a high-profile Sprinter. Fuel up in Corpus or Refugio; services are sparse between towns. Hurricane season is active - check weather before setting out. Confirm all overnight permissions with the specific store manager; Texas does not universally prohibit rest-area/lot overnighting but individual stores set their own rules."
  },
  {
    "name": "Katy, TX (west Houston)",
    "state": "TX",
    "lat": 29.7858,
    "lon": -95.8245,
    "driveFromPrevHours": 2.3,
    "driveFromPrevMiles": 132,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Katy (Fry Rd)",
      "address": "1705 Fry Rd, Katy, TX 77449",
      "open24h": "yes",
      "lat": 29.8163,
      "lon": -95.717,
      "milesFromStop": 3.5,
      "note": "Staffed/open 24/7 per club listing - best pick for a late arrival shower and workout. Backup: Planet Fitness at 24547 Katy Fwy, Katy, TX 77494 (281-394-9670), open 24h Tue-Fri, 6a-9p Sat/Sun - closer to the Katy Mills / Bass Pro overnight options. Confirm 24h status by phone before counting on an overnight shower."
    },
    "overnight": [
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops - Katy Mills",
        "location": "5000 Katy Mills Cir, Katy, TX 77494 (park along the main perimeter road / far edge of lot)",
        "lat": 29.7838,
        "lon": -95.8085,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Reviews report overnight parking allowed along the main road; spacious and quiet, and staff have let travelers top off water at the boat area. Restrooms inside during store hours only. Go inside and ask a manager for the OK, park on the outer edge, arrive late and leave early. Adjacent Katy Mills mall lot is huge and well-lit."
      },
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel - West Houston (Katy Fwy)",
        "location": "18151 Katy Fwy, Houston, TX 77094 (I-10 Exit 748)",
        "lat": 29.7797,
        "lon": -95.6845,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "A manager has confirmed overnight parking here per RV community reports; designated space on the far side of the lot. Restrooms available while restaurant is open. Buy a meal and ask the manager on arrival. About 9 mi east of Katy Mills, closer to central west Houston."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Katy)",
        "location": "1313 N Fry Rd, Katy, TX 77449 (also Katy Supercenter off I-10)",
        "lat": 29.801,
        "lon": -95.7195,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Mixed reports at Katy-area Walmarts - some travelers stayed a night with no issue, others were asked to move on. Call the specific store and ask for a manager before relying on it. Restroom inside during store hours (many are 24h). Park away from the entrance, low profile."
      }
    ],
    "dogPotty": "Grass strips and landscaped islands around the Katy Mills perimeter road are fine for a quick walk. For a real leg-stretch, Mary Jo Peckham Park (5597 Gardenia Ln, ~5 mi) and Willow Fork Park along the Grand Parkway have open grass, shade trees and trails. Walk the dog in early morning or after dusk to avoid pavement heat.",
    "cautions": "Short, easy driving day (~2.25 hrs). Route US-59/I-69 north to Rosenberg, then TX-99 Grand Parkway toll road northwest into Katy - the Grand Parkway is all-electronic tolling (no cash booths); have a toll tag or expect a mailed bill. Alternatively stay on US-59 into Houston then west on I-10, avoiding tolls but adding traffic. Peak July heat in the Houston area is dangerous: heat index routinely 100F+ with high humidity. NEVER leave the dog in the van - interior temps become lethal within minutes even with windows cracked. Run the fan/AC or take the dog into shaded, ventilated spots. Time your PF workout/shower and any errands so the dog is never left unattended in the vehicle. Watch afternoon thunderstorms and Houston rush-hour congestion (avoid I-10 4-7pm)."
  },
  {
    "name": "Beaumont, TX",
    "state": "TX",
    "lat": 30.0802,
    "lon": -94.1266,
    "driveFromPrevHours": 1.5,
    "driveFromPrevMiles": 85,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Beaumont",
      "address": "6430 Eastex Fwy, Beaumont, TX 77708",
      "open24h": "yes",
      "lat": 30.1454,
      "lon": -94.1268,
      "milesFromStop": 5,
      "note": "Confirmed open 24 hours Mon-Thu (closes 10pm Fri, 5am-9pm Sat/Sun). Off US-69/96/287 (Eastex Fwy), about a 10-min drive north of downtown. Has showers. Time your workout/shower for a weekday if you want the 24h access."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter #651",
        "location": "4145 N Dowlen Rd, Beaumont, TX 77706",
        "lat": 30.1163,
        "lon": -94.1637,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Large Supercenter with big lot on the northwest side near Parkdale Mall. Walmart corporate permits overnight RV/van parking but it is store-manager and local-ordinance dependent - CALL AHEAD (409-899-1697) and ask a manager. Park at the far edge away from entrances, stay one night, no awnings/chairs. Restrooms inside during store hours (this location is typically 6am-11pm, not 24h). Well-lit, safe area."
      },
      {
        "type": "truck stop",
        "name": "Pilot / Love's / TA on I-10 corridor (Beaumont-Vidor)",
        "location": "I-10 exits around Walden Rd / MLK Pkwy, Beaumont, TX",
        "lat": 30.0806,
        "lon": -94.2153,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stops along I-10 through Beaumont welcome overnight parking (that's their business). 24h restrooms, showers available for a fee, food, fuel. Park in RV/auto overnight area, not the truck fuel lanes. Best fallback if Walmart declines. Verify exact current brand/exit on arrival."
      },
      {
        "type": "welcome center",
        "name": "Texas Travel Information Center (Orange)",
        "location": "I-10 westbound, 1708 East I-10, Orange, TX 77630 (~25 mi east near LA state line)",
        "lat": 30.1121,
        "lon": -93.7018,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Staffed Texas welcome center with clean 24h restrooms, dog area, and travel maps. Texas generally allows short rest-area stops but posts time limits (typically 24h) and prohibits 'camping' - keep it low-key, blinds down, no setup. This is ~25 min PAST Beaumont, so only use it if you want to push slightly east; otherwise stick with the Beaumont options."
      }
    ],
    "dogPotty": "At the Walmart #651: grassy landscaped strips and medians around the lot perimeter, plus green space near Parkdale Mall next door. For a real walk, Rogers Park (~2 mi south) or the Cattail Marsh trails at Tyrrell Park (~8 mi south) offer shaded walking. At the I-10 truck stops there are grassy pet-relief strips at most Pilot/Love's/TA. Bring water - July Gulf Coast humidity is heavy.",
    "cautions": "JULY GULF COAST HEAT: expect 90s F with brutal humidity and heat-index over 100 - NEVER leave the dog in the van; even minutes are dangerous, and the van interior soars fast. Walk the dog early morning or after dark and carry water. This is hurricane/tropical-storm season on the upper Texas coast - check forecasts (storms can develop quickly in the Gulf). I-10 through Baytown/Beaumont has heavy truck traffic and refinery zones; the Fred Hartman Bridge over the Houston Ship Channel is high and can be windy for a tall Sprinter. Mind afternoon thunderstorms. Texas rest-area overnight stops have posted time limits - no camping setup. Confirm Walmart overnight with a manager by phone before settling in."
  },
  {
    "name": "Lafayette, LA",
    "state": "LA",
    "lat": 30.2241,
    "lon": -92.0198,
    "driveFromPrevHours": 2.1,
    "driveFromPrevMiles": 135,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Lafayette (Ambassador Caffery Pkwy)",
      "address": "3559B Ambassador Caffery Pkwy, Lafayette, LA 70503",
      "open24h": "yes",
      "lat": 30.1912,
      "lon": -92.0585,
      "milesFromStop": 3.5,
      "note": "Open 24 hours, full showers. Second 24h club also available at 3803 Moss St, Lafayette, LA 70507 (Northgate) on the north/I-10 side of town if you prefer to work out before settling in. Verify hours on planetfitness.com day-of."
    },
    "overnight": [
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel #182 - Lafayette (I-10 Exit 101)",
        "location": "116 Alcide Dominique Dr, Lafayette, LA 70506 (I-10 Exit 101)",
        "lat": 30.2303,
        "lon": -92.0782,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "RVparky lists ~6 RV/oversize spaces along the perimeter; Cracker Barrel policy is one night / ~12 hrs as a courtesy to patrons - eat a meal and go inside to ask the manager which end to park. Right off I-10, well-lit, restroom inside during business hours (closed overnight). Best first choice for a van. Call 337-233-4220 to confirm same day."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - W Pinhook Rd",
        "location": "2428 W Pinhook Rd, Lafayette, LA 70508",
        "lat": 30.1899,
        "lon": -92.0303,
        "restroom": false,
        "allowsOvernight": "verify",
        "notes": "Walmart corporate permits overnight at manager discretion; Louisiana city ordinances and individual store rules vary, so call the store and park at the far edge away from entrances. No overnight restroom (store closes overnight at some LA locations). Central Lafayette, close to the Ambassador Caffery PF."
      },
      {
        "type": "truck stop",
        "name": "Love's / Pilot Flying J on I-10 corridor",
        "location": "Love's Travel Stop, I-10 Exit 103A/109 area, Lafayette, LA",
        "lat": 30.2266,
        "lon": -91.9876,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-brand truck stops generally allow overnight parking; park in RV/auto overflow, not truck lanes. 24-hour restrooms and often showers for purchase. Louder and brighter but very safe fallback if the Cracker Barrel is full."
      }
    ],
    "dogPotty": "Grassy strip and tree line along the back/perimeter of the Cracker Barrel lot for a quick walk. For a real leg-stretch, Girard Park (2.5 mi south, 500 Girard Park Dr) has shaded loops and open grass, and Moncus Park (2.5 mi west) has trails - go early morning or after sunset to avoid the heat.",
    "cautions": "JULY in south Louisiana means dangerous heat AND humidity - heat index routinely 100-108F. NEVER leave the dog in the van; interior temps become lethal within minutes even in shade with windows cracked. Run the PF workout/shower stops with the dog safely walked and watered first. Expect daily afternoon thunderstorms and heavy mosquitoes at dusk. This is a short ~2 hr day well within limits - no intermediate stop needed between Beaumont and Lafayette."
  },
  {
    "name": "Baton Rouge, LA",
    "state": "LA",
    "lat": 30.4515,
    "lon": -91.1871,
    "driveFromPrevHours": 1.1,
    "driveFromPrevMiles": 60,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Baton Rouge (Siegen Lane)",
      "address": "6900 Siegen Ln, Baton Rouge, LA 70809-4665",
      "open24h": "yes",
      "lat": 30.3835,
      "lon": -91.0455,
      "milesFromStop": 8,
      "note": "Open 24 hours, directly off I-10 Exit 166 (Siegen Ln) on the SE side of Baton Rouge - easy Sprinter access, big lot. Alternate 24h club: 8620 Airline Hwy (Florida Blvd/Airline area) and 19973 Thad Cain Ln near Perkins Rowe. Any of these covers workout + shower."
    },
    "overnight": [
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops - Denham Springs",
        "location": "2415 S Range Ave, Denham Springs, LA 70726 (I-12 Exit 10, ~15 mi E of downtown BR)",
        "lat": 30.4585,
        "lon": -90.9545,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Bass Pro chains commonly permit RV/van overnight in the outer lot; large flat pavement, well lit, grassy borders. Park away from entrance and go inside to ask a manager for the OK. Restroom available inside during store hours. Close to I-12 corridor."
      },
      {
        "type": "Cabelas/Bass Pro",
        "name": "Cabela's Gonzales #016",
        "location": "2200 W Cabela Pkwy, Gonzales, LA 70737 (I-10 Exit 177, ~18 mi S/SE of BR)",
        "lat": 30.2158,
        "lon": -90.9668,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Long-standing RVer overnight spot - park along the back/perimeter (turn right before the store, go behind). Reported dump facility. Store-manager discretion, so ask inside. Restroom inside during hours. Slightly south of BR but an easy, reliable, van-friendly fallback."
      },
      {
        "type": "casino",
        "name": "L'Auberge Casino & Hotel Baton Rouge",
        "location": "777 L'Auberge Ave, Baton Rouge, LA 70820 (I-10 Exit 155/Nicholson Dr, riverfront S of LSU)",
        "lat": 30.3745,
        "lon": -91.1935,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Conflicting reports - one casino-camping guide says perimeter RV parking with overnight security patrols is tolerated, another guide lists no. CALL players services first (225-215-7777). Restroom/food inside 24h. Levee/riverfront walk adjacent - good for the dog."
      }
    ],
    "dogPotty": "At Bass Pro Denham Springs and Cabela's Gonzales there are grassy landscape strips and field edges around the lots for a quick leashed potty. For a real walk, BREC's Highland Road Community Park or the LSU Lakes/Mississippi River levee path near downtown are large, shaded (mornings/evenings) green spaces. At L'Auberge the riverfront levee is right there.",
    "cautions": "JULY GULF COAST HEAT & HUMIDITY: heat index routinely 100-108F with brutal humidity - never leave the dog in the van even briefly; walk the dog early AM or after sunset and carry water. Afternoon thunderstorms are near-daily. Mosquitoes are heavy near the Atchafalaya/river - keep the van screened. The I-10 Atchafalaya Basin Bridge (~18 mi) is a long, narrow, high-traffic causeway with little shoulder - fuel up and don't plan to stop on it. Baton Rouge I-10/I-12 interchange has notorious rush-hour congestion; time your arrival mid-day. Confirm each overnight lot with the store/casino by phone the day of - permission is manager-by-manager.",
    "sources": [
      "https://www.planetfitness.com/gyms/baton-rouge-siegen-lane-la/",
      "https://www.planetfitness.com/clubs/la/baton-rouge",
      "https://www.rvparky.com/location/cabelas-gonzales-la-016",
      "https://www.parkadvisor.com/us/louisiana/gonzales/390036/Cabelas+Gonzales+LA+016",
      "https://www.casinocamper.com/baton-rouge/",
      "https://www.walmartlocator.com/rv-parking-at-walmart/"
    ]
  },
  {
    "name": "Hattiesburg, MS",
    "state": "MS",
    "lat": 31.3271,
    "lon": -89.2903,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 118,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Hattiesburg",
      "address": "6128 Highway 49, Hattiesburg, MS 39401",
      "lat": 31.3628,
      "lon": -89.3376,
      "milesFromStop": 3,
      "open24h": "no",
      "note": "Confirmed real club at 6128 Hwy 49 (Hwy 49 retail corridor, right off I-59 near Exit 67A). NOT 24h per current listings: roughly Mon-Fri 4:00am-11:00pm, Sat-Sun 6:00am-8:00pm. Verify hours by phone (601-602-4721) before an early or late shower. Sits in the same Hwy 49 cluster as the Cracker Barrel and Walmart overnight options, so gym + overnight are all within ~3 mi."
    },
    "overnight": [
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel Old Country Store (I-59 Exit 67A)",
        "location": "6659 US-49, Hattiesburg, MS 39401",
        "lat": 31.366,
        "lon": -89.339,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Cracker Barrel chain generally welcomes self-contained RVs/vans overnight; large lot right off I-59 Exit 67A on the Hwy 49 corridor, ~1 mi from the Planet Fitness. Restrooms/food inside during business hours (no overnight restroom access after close). Park at the far/side edge away from the front door and ALWAYS go in and ask a manager for permission first. Call 601-296-7950 to confirm."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - Hattiesburg (Hwy 98/49 area)",
        "location": "6072 US-98, Hattiesburg, MS 39402 (also a Supercenter at 5075 Hardy St)",
        "lat": 31.3199,
        "lon": -89.382,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Popular RV/van overnight spot per traveler reports (trucks and RVs regularly seen near the Garden Center), but some Hattiesburg Walmarts have posted 'no overnight parking' signs and enforcement varies by manager and by local ordinance. MUST call the store and ask for a manager before relying on it. Restrooms inside during store hours; many Supercenters here are open late/24h - verify."
      },
      {
        "type": "truck stop",
        "name": "Love's / Pilot / TA along I-59",
        "location": "I-59 corridor exits around Hattiesburg (e.g., Love's near Exit 65/US-98)",
        "lat": 31.315,
        "lon": -89.39,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-brand truck stops on I-59 near Hattiesburg allow overnight parking with 24h restrooms/showers as a reliable fallback if Cracker Barrel or Walmart don't pan out. Park in RV/car spots (not reserved truck lanes). Confirm exact current location/brand on Google before pulling off; noisier than a rest area but always open."
      }
    ],
    "dogPotty": "Grassy verges and tree strips ringing the Hwy 49 retail lots (Cracker Barrel/Walmart) work for a quick leashed potty. For a real walk, Kamper Park / Hattiesburg Zoo grounds and the adjacent Longleaf Trace paved trail (trailhead off Hardy St / USM area, ~10-12 min drive) give shaded paths - go early morning before July heat builds.",
    "cautions": "Short, easy 2-hour day: I-12 east from Baton Rouge to I-59 north through Slidell, LA, into MS. JULY HEAT + HUMIDITY is the real danger here - Deep South afternoons hit mid-90s with brutal humidity and a van cabin becomes lethal in minutes; NEVER leave the dog in the van, run the gym/potty stops early or late, and keep water handy. This is hurricane/severe-thunderstorm season on the Gulf Coast - check the forecast, as pop-up storms and flash flooding can hit I-12/I-59. LA has tolls-free on this stretch but watch for construction. Planet Fitness is NOT 24h, so time your shower before ~11pm / after ~4am. Confirm every overnight option by phone the day-of - Walmart signage/permission changes."
  },
  {
    "name": "Meridian, MS",
    "state": "MS",
    "lat": 32.3643,
    "lon": -88.7037,
    "driveFromPrevHours": 1.5,
    "driveFromPrevMiles": 90,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Meridian",
      "address": "2014 Hwy 45 N, Meridian, MS 39301",
      "open24h": "no",
      "lat": 32.4098,
      "lon": -88.7033,
      "milesFromStop": 5,
      "note": "Confirmed real club near Bonita Lakes Mall on Hwy 45 N. NOT 24-hour: roughly Mon-Fri 5a-10p, Sat-Sun 7a-7p. Plan your workout/shower within those hours. Verify current hours before arrival."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter #981",
        "location": "1733 S Frontage Rd, Meridian, MS 39301 (I-20/59 exit 153 area)",
        "lat": 32.3466,
        "lon": -88.6742,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Large lot; recent (2025) traveler reports of quiet overnight stays in the back near the pickup/employee area against the tree line. 24h store = restroom access. Individual-manager permission - call store to confirm and park out of the way."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Hwy 19 N)",
        "location": "2400 Highway 19 N, Meridian, MS 39307",
        "lat": 32.421,
        "lon": -88.725,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Second Meridian supercenter, closer to Planet Fitness on the north side. Confirm overnight with manager; park at lot edges away from entrances."
      },
      {
        "type": "truck stop",
        "name": "Pilot / Love's cluster at I-20/I-59 & Hwy 19",
        "location": "Near I-20 exit 150-153, Meridian, MS",
        "lat": 32.373,
        "lon": -88.695,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-interstate truck stops in the Meridian junction area allow overnight in truck/RV parking. 24h restrooms, fuel, food. Park in designated RV spots, not car spots; some road/idle noise."
      }
    ],
    "dogPotty": "Bonita Lakes Park (near Bonita Lakes Mall / Hwy 45 N, ~32.37, -88.65): large city park with lakes, grass, and walking trails - excellent leashed dog walk minutes from the Walmart and Planet Fitness. Grass strips and tree lines at the Walmart lots work for a quick potty break.",
    "cautions": "Short easy day (~90 mi, ~1.5 hr) up I-59 through Laurel - well within limits. JULY HEAT: Deep South heat and humidity are intense (mid-90s F, high humidity, heat index 100+). NEVER leave the dog in the parked van - cab temps become lethal within minutes. Walk the dog early morning or after sunset; carry water. Afternoon pop-up thunderstorms common. Meridian is at the I-20/I-59 junction - watch truck traffic and pick a quiet lot corner. Overnight-parking permission varies by store manager; call ahead and be low-profile."
  },
  {
    "name": "Birmingham, AL",
    "state": "AL",
    "lat": 33.5186,
    "lon": -86.8104,
    "driveFromPrevHours": 2.25,
    "driveFromPrevMiles": 135,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Birmingham (Crestline)",
      "address": "4500 Montevallo Rd, Birmingham, AL 35210",
      "open24h": "unknown",
      "lat": 33.5486,
      "lon": -86.7139,
      "milesFromStop": 3,
      "note": "Crestline club is just off I-20 on the E side of Birmingham, ~3 mi from the Bass Pro Leeds overnight option - very convenient. Most PF clubs run 24h Mon-Fri but overnight/weekend hours vary by store; verify this location's exact hours. Other Birmingham PFs: Parkway East 9118 Pkwy E 35206, Homewood 140 Wildwood Pkwy 35209, Inverness 168 Inverness Plz 35242."
    },
    "overnight": [
      {
        "type": "Cabelas/Bass Pro",
        "name": "Bass Pro Shops - Leeds (Birmingham metro)",
        "location": "5000 Bass Pro Dr, Leeds, AL 35094 (off I-20 exit 140, ~12 mi E of downtown Birmingham)",
        "lat": 33.5327,
        "lon": -86.5555,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "RVers/vans consistently report overnight parking permitted with permission from Customer Service - call ahead (205) 702-7500. Park in the upper tiers farthest from the store (directed to the third/far-south tier). Lot is tiered, tree-lined, moderately lit, quiet and safe; some slope so pick a level spot. Store restrooms available during open hours. Buc-ee's across the street for 24h fuel/food/restrooms."
      },
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel - Leeds",
        "location": "1520 Ashville Rd, Leeds, AL 35094 (I-20 exit 140, near Bass Pro)",
        "lat": 33.5479,
        "lon": -86.5453,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Cracker Barrel commonly permits one-night RV/van parking - always ask the manager and park at the far edge of the lot. Restrooms and a meal available during business hours. Good backup right next to the Bass Pro option."
      },
      {
        "type": "truck stop",
        "name": "Pilot / Love's Travel Stops (Birmingham I-20/I-59 corridor)",
        "location": "Multiple along I-20/I-59 (e.g. Pilot at 5479 Beacon Dr / Bessemer & Leeds area)",
        "lat": 33.53,
        "lon": -86.56,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major truck stops allow overnight parking in the truck/RV area; 24h restrooms, showers, fuel. Noisier (idling trucks) but reliably van-legal. Confirm any posted time limits at the specific store."
      }
    ],
    "dogPotty": "At Bass Pro Leeds the tree-lined perimeter tiers and grassy edges of the lot are good for walking the dog; a quiet, park-like setting. Nearby Leeds/Moody has grassy shoulders and quieter side streets for a longer walk.",
    "cautions": "JULY: Alabama heat and high humidity - highs in the 90s with strong sun; NEVER leave the dog in the van, even briefly. Van interior temps become lethal fast. Walk the dog early morning/late evening and carry water. Driving: I-59/I-20 merge through downtown Birmingham (Malfunction Junction) is heavy, fast traffic - time your arrival outside rush hour. Afternoon thunderstorms are common in July. The Bass Pro/Leeds overnight is off I-20 (~12 mi E of downtown), so allow a few extra minutes vs. downtown coordinates. Confirm overnight parking with the specific store before dark."
  },
  {
    "name": "Cullman, AL",
    "state": "AL",
    "lat": 34.1748,
    "lon": -86.8436,
    "driveFromPrevHours": 0.9,
    "driveFromPrevMiles": 50,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Cullman",
      "address": "1727 2nd Ave SW, Cullman, AL 35055",
      "open24h": "yes",
      "lat": 34.1601,
      "lon": -86.8607,
      "milesFromStop": 1,
      "note": "Open 24 hours, 7 days. Phone (256) 747-5405. About 1 mile from the Walmart overnight lot; showers on site."
    },
    "overnight": [
      {
        "type": "Walmart",
        "name": "Walmart Supercenter (Store 670)",
        "location": "626 Olive St SW, Cullman, AL 35055",
        "lat": 34.1567,
        "lon": -86.856,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Multiple RVer reports of overnight parking being tolerated here; park along the E edge in the NE corner near TJ Maxx, out of traffic flow. Level, well-lit. ALWAYS go inside and ask a manager for permission first (policy varies by store). Restrooms inside during open hours; on-site gas/diesel and Subway. ~1 mi from the 24h Planet Fitness."
      },
      {
        "type": "truck stop",
        "name": "Love's Travel Stop / Pilot area (Cullman, Exit 308/310 off I-65)",
        "location": "I-65 Exit 308-310, Cullman, AL",
        "lat": 34.162,
        "lon": -86.836,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "Major-brand truck stops along the I-65 interchanges at Cullman generally permit overnight parking in designated auto/RV spaces. 24h restrooms, fuel, food. Park in non-truck spots and avoid idling lanes. Verify the specific lot on arrival."
      },
      {
        "type": "rest area",
        "name": "I-65 Alabama Rest Area (near Cullman/Hanceville)",
        "location": "I-65, between Exits 291 and 304, Cullman County, AL",
        "lat": 34.09,
        "lon": -86.83,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Alabama does not have a blanket ban on rest-area sleeping but posts time limits (typically ~2 hours). Good clean restroom stop and pet-walk area; use as a backup, not a guaranteed full-night stay. Confirm posted signage."
      }
    ],
    "dogPotty": "Grass strips and tree line around the perimeter of the Walmart lot (SW/E edges) are fine for a quick walk. For a real leg-stretch, Sportsman Lake Park (~2.5 mi north, 1544 Sportsman Lake Rd NW) has open green space and walking paths, and Depot Park in downtown Cullman has grassy areas.",
    "cautions": "Short, easy driving day (~50 mi, under 1 hr) - well within the 2-3 hr limit, so no intermediate stop is needed on this leg. JULY HEAT: north Alabama runs mid-90s F with high humidity; never leave the dog in the van - interior temps become lethal within minutes even in shade. Walk the dog early morning or after sunset and carry water. Confirm Walmart overnight permission with the manager since it is not officially guaranteed. Weekend nights at the Walmart lot can get noisy (traffic/kids). Cullman is a dry-county-adjacent area but that has no bearing on parking. Cell coverage is good along the whole I-65 corridor here."
  },
  {
    "name": "Franklin, TN",
    "state": "TN",
    "lat": 35.9251,
    "lon": -86.8689,
    "driveFromPrevHours": 2,
    "driveFromPrevMiles": 120,
    "planetFitness": {
      "available": true,
      "name": "Planet Fitness - Franklin, TN",
      "address": "1113 Murfreesboro Rd, Franklin, TN 37064",
      "open24h": "yes",
      "lat": 35.9186,
      "lon": -86.8447,
      "milesFromStop": 2.5,
      "note": "Open 24 hours daily; confirmed via planetfitness.com store page. Full showers. Easy access off Murfreesboro Rd, ~2-3 mi from the I-65 Cool Springs/Franklin exits and from the Cracker Barrel overnight options."
    },
    "overnight": [
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel Franklin (I-65 Exit 65)",
        "location": "4210 Franklin Commons Ct, Franklin, TN 37067",
        "lat": 35.9012,
        "lon": -86.8165,
        "restroom": true,
        "allowsOvernight": "likely",
        "notes": "RV Parky/ParkAdvisor report ~7 long RV/bus spots in the rear lot; private lot, generally RV-friendly. TN has no statewide ban on private-lot overnighting but it is at manager discretion - CALL AHEAD (615) 794-8195 and park in the rear. Restrooms + dinner/breakfast while open. Right off I-65 Exit 65, ~2 mi from the Planet Fitness."
      },
      {
        "type": "Cracker Barrel",
        "name": "Cracker Barrel Brentwood / Cool Springs (I-65 Exit 69)",
        "location": "1560 Galleria Blvd area, Cool Springs, Brentwood, TN 37067",
        "lat": 35.9585,
        "lon": -86.8115,
        "restroom": true,
        "allowsOvernight": "verify",
        "notes": "Backup Cracker Barrel a few miles north on I-65 near the Cool Springs Galleria. Private lot, restrooms while open. Call the store to confirm overnight is permitted - Cool Springs is heavily developed retail, so verify no local no-overnight signage before settling in."
      },
      {
        "type": "Walmart",
        "name": "Walmart Supercenter - Franklin (Mallory Ln) - NOT recommended",
        "location": "3600 Mallory Ln, Franklin, TN 37067",
        "lat": 35.9245,
        "lon": -86.8125,
        "restroom": true,
        "allowsOvernight": "no",
        "notes": "Travelers report 'No Overnight Parking' signs posted throughout this lot. Listed only so you don't waste a stop here - use the Cracker Barrel instead. Store phone (615) 771-0929 if you want to confirm."
      }
    ],
    "dogPotty": "Grass strips and landscaped edges around the Cracker Barrel/Franklin Commons lot for a quick leg-stretch. For a real walk in the morning: Pinkerton Park (405 Murfreesboro Rd, ~35.916,-86.855) with the Harpeth River greenway trail, or the Cool Springs greenway near the Galleria - both a short drive and dog-friendly. Never leave the dog in the van in July heat.",
    "cautions": "Final destination and a short ~2 hr day - easily within the 2-3 hr limit. JULY HEAT: middle-TN afternoons run 90s with high humidity; do the Planet Fitness workout/shower during the day and never leave the dog in a parked van. TN prohibits overnight parking at interstate rest areas/welcome centers (2-hr limit) - do NOT plan to sleep at the I-65 rest areas; use the Cracker Barrel. All private-lot overnighting is manager discretion, so call ahead and arrive later/leave early. Cool Springs traffic around the Galleria and I-65 exits 65-69 can be heavy at rush hour."
  }
];

export const rawOverview: TripOverview | null = {
  "totalDrivingMiles": 3863,
  "estimatedDrivingDays": 40,
  "heatAndSeasonAdvice": "This is the hardest part of the plan and it is not optional to get right. In July the CA Central Valley (Redding, Sacramento, Modesto, Fresno, Bakersfield), the CA/AZ low desert (Indio, Blythe, Goodyear/Phoenix metro), and west Texas (El Paso through Junction) routinely hit 100-115F+, and Blythe/Indio/Goodyear can exceed 115F. A parked van with no active cooling becomes lethal in minutes; interior temps climb 30-40F above ambient. Blythe-to-Goodyear is the single most dangerous stretch (no PF shower at Blythe, sustained 110F+). Rules: (1) Treat the desert as a crossing, not sightseeing. Drive desert legs at dawn: rolling by 5-6am, parked/done by 10-11am before peak heat. (2) NEVER leave the dog in a stationary van without active cooling and eyes on temperature, even for a minute at a gas station. (3) The T1N cooling system matters too: the Grapevine (Bakersfield->Castaic) and the climbs into AZ/NM run it hard in 105F+; watch coolant temp, avoid pushing the engine up long grades, carry extra coolant and a gallon of radiator water. (4) Add rest/hide days: sit out peak afternoons in shade (PF lot, library, Buc-ee's) and move only in cool hours. (5) Cab A/C only cools while driving, so overnight and midday cooling for the dog must come from your house system: 12V roof fan, Reflectix window covers, and ideally a 12V DC roof A/C or battery-run portable A/C. Without real house-battery cooling, do NOT attempt Blythe/Indio/Goodyear on a July afternoon with a dog aboard; shift those legs to pre-dawn/overnight movement.",
  "dogAdvice": "Build each day around the dog, not the miles. (1) Install a remote van thermometer with phone alerts (Waggle-style 12V pet monitor or a cellular temp sensor) so you get pinged the instant interior temp rises while you are showering in Planet Fitness. Hard rule: if it alerts, you leave the shower immediately. (2) Never do the gym-shower stop with the dog in the van during desert afternoons unless the house A/C or a strong 12V fan plus cracked-and-screened windows is running and monitored; do gym stops in the cool morning when possible. (3) Carry more water than you think: at least 2-3 gallons of drinking water dedicated to the dog on desert days, a collapsible bowl, and a cooling mat. (4) Walk the dog on dirt/grass in early morning and after dark, never midday asphalt, which can burn paw pads above ~85F air temp; do the finger-on-pavement test. (5) Know that many rest areas have pet areas but little shade; scout shade before parking. (6) Keep a canine heatstroke plan: signs are heavy panting, drooling, bright-red gums, wobbliness, vomiting; cool with room-temp (not ice) water on belly/paws and get to a vet. (7) Pre-locate emergency vets near Blythe, Goodyear/Phoenix, El Paso, and along I-10 west Texas before you enter those zones, since options are sparse. (8) Boca Chica/Starbase beach is hot and shadeless; keep beach time short, bring shade and water, and watch for hot sand.",
  "overnightParkingLegalNote": "Free overnight parking is real but legally fragile, so adopt a verify-every-night mindset rather than assuming. (1) State rest areas differ by state: some (much of CA, and stretches of TX) post explicit time limits (often 8 hours) and prohibit overnight camping/sleeping; others (many AZ, NM, and rural TX areas) tolerate resting overnight. Posted signs and the state DOT rules govern, not word-of-mouth, and they get enforced unevenly. Read the sign at each specific rest area. (2) Store lots (Walmart, Cabela's, Cracker Barrel, casinos like Seven Feathers) are manager's discretion and increasingly restricted by local ordinance, especially in California cities; a chain being 'RV-friendly' nationally does not mean this specific store allows it. Go in, ask the manager, get a yes, and park away from the entrance. (3) BLM dispersed camping is your most legally solid free option but it is concentrated in the West (AZ, NM, eastern CA) and largely absent once you are east of the Pecos into Louisiana/Mississippi/Alabama, so plan the eastern half around rest areas, truck stops, and store lots. (4) Sleeping in a vehicle is banned outright in some municipalities; a knock from police or security is a move-along, not usually a ticket, but comply and have a backup spot. (5) Always keep the van looking like transport, not a campsite: no chairs/awning out, windows covered discreetly, be ready to drive. Confirm each night's spot the day before using an app (iOverlander, Campendium, FreeRoam) plus reading the actual on-site signage.",
  "opsChecklist": [
    "POWER: Size the house battery bank for the dog's cooling load, not just laptops. A 12V DC A/C or portable A/C for desert afternoons wants 200-400Ah of LiFePO4 plus 400W+ solar; confirm your bank can hold cabin temp for the hours you are in the gym. Add a DC-DC charger so the alternator tops the bank while driving each 2-3h leg. Carry a battery monitor (shunt) and check state-of-charge before every gym stop.",
    "COOLING HARDWARE: MaxxAir/Fantastic roof fan, Reflectix cut for every window, a windshield sunshade, and a remote temperature alarm. Test the whole cooling setup in Portland heat BEFORE the desert, not in Blythe.",
    "WATER: Carry 7+ gallons fresh (drinking for you and dog plus a dedicated radiator gallon). Refill at rest areas, Planet Fitness, and grocery stores. In the desert never let the tank run low.",
    "WORK/CONNECTIVITY: You cross long dead zones in west Texas (Van Horn-Fort Stockton-Ozona-Junction) and desert AZ/NM. Have a cell booster or at minimum two carriers (e.g. one Verizon, one AT&T/T-Mobile), download offline maps, and schedule remote-work calls for towns with PF/coverage (El Paso, San Antonio, Corpus) rather than the dead middle.",
    "GYM-SHOWER ROUTINE: Confirm Planet Fitness Black Card (all-club access) is active; it gets you nationwide showers. Pre-map that stops 4 (Weed), 13 (Blythe), 16 (Lordsburg), 18 (Van Horn), 19 (Fort Stockton), 20 (Ozona), 21 (Junction) have NO PF, so shower the day before/after and carry wipes and a solar shower for those 5-6 gap days. Never leave the dog in a hot van during a shower without monitored cooling.",
    "FUEL: The T1N diesel plus long desert gaps means never drop below half a tank west of San Antonio; Van Horn/Fort Stockton/Ozona spacing is fine but Ozona-Junction and desert AZ have sparse diesel at odd hours.",
    "STARBASE LAUNCH TIMING: SpaceX Starship dates slip constantly. Do NOT anchor the whole trip to a fixed launch day. Watch the Cameron County road-closure and beach-closure notices (the official closure schedule is the real signal), plus NASASpaceflight/local trackers. Build 3-5 flex days at stops 24-25 (Harlingen/Brownsville) to wait out slips; Harlingen has PF and cheaper overnighting than Boca Chica. Viewing is from South Padre Island or Boca Chica Beach; expect road closures, crowds, heat, and no services at the beach. Have a scrub-day backup plan so a slip does not strand you.",
    "DOG DAILY: temp monitor armed, water topped, paw-check pavement, morning and night walks, vet locations pre-saved for the next zone.",
    "OVERNIGHT: confirm tomorrow night's legal spot the evening before via iOverlander/Campendium plus reading on-site signs; keep a backup spot pinned.",
    "MAINTENANCE: Pre-trip T1N service (coolant, belts, hoses, tires rated for heat, spare, oil). Desert heat plus a 3,863-mile run is when neglected cooling/hose failures surface. Carry coolant, oil, a tire plug kit, and a portable compressor."
  ],
  "generalCautions": [
    "No single leg exceeds ~3h at the listed estimates (longest is 2.6h), but those estimates are optimistic for a T1N Sprinter that cruises slower than a car and fights desert headwinds and grades; real drive times on the 2.4-2.6h legs will creep past 3h, so plan them as your 'early start' days.",
    "The itinerary is front-loaded with the most dangerous terrain: the CA desert and AZ crossing (stops 12-17) come in peak July heat with two no-PF-shower gaps (Blythe, Lordsburg). This is the highest-risk block for both the dog and the engine; consider slowing down or adding hide days here specifically.",
    "West Texas (stops 17-22) is remote: long gaps between services, cell dead zones, extreme heat, and few legal-parking alternatives beyond rest areas and truck stops. Fuel up and provision in El Paso and San Antonio.",
    "Do not let the SpaceX launch dictate a rushed schedule. Launches scrub and slip by days or weeks; a fixed arrival date pressures you into driving in dangerous afternoon heat. Arrive with flex days and treat the launch as a bonus, not the mission.",
    "Boca Chica/Starbase itself has road closures, crowds, no shade, no services, and hot sand; it is a day-trip destination, not an overnight base. Base out of Harlingen or South Padre and drive in.",
    "The return east (Corpus onward) trades desert heat for Gulf Coast heat plus high humidity and July hurricane-season risk; watch NHC tropical forecasts for the TX/LA coast (stops 23-31) and be ready to reroute inland.",
    "Free-parking legality is a nightly verification task, not a settled fact; California in particular has tightened vehicle-dwelling rules, so lean on BLM in the West and rest areas/store lots (with manager permission) in the East, always reading the posted signs.",
    "Budget for the reality that 'never pay for lodging' will occasionally break: in extreme heat with a dog, paying for one night of hookups (or a cheap RV park with shore power for A/C) can be the safe choice. Keep that option and the money for it in reserve."
  ],
  "longLegsToRework": [
    "Technically none of the 36 legs exceed 3h at the listed estimates; the plan already respects the 2-3h/day cap. The near-limit legs to treat as dawn-departure days are below.",
    "Sacramento arrival (Redding->West Sacramento, 2.6h/162mi): longest leg. Start early; break at Willows or Williams if the dog needs it. Split option: overnight Corning/Williams to halve it.",
    "Corpus Christi (Brownsville->Corpus return, 2.6h/160mi): hot Gulf leg; leave at dawn or split with a stop in Kingsville/Riviera.",
    "El Paso (Lordsburg->El Paso, 2.5h/160mi): desert; drive pre-dawn, mid-stop at Las Cruces (services, fuel).",
    "Goodyear (Blythe->Goodyear, 2.4h/150mi): the most dangerous single leg (110F+, no shade, no PF at Blythe). Do this before sunrise; do NOT run it midday. Split option: rest at the AZ line/Quartzsite is minimal-service, so better to just go early and straight through.",
    "Redlands (Castaic->Redlands, 2.4h/108mi) and Lordsburg (Tucson->Lordsburg, 2.3h/148mi): both climb and heat up fast; morning departures, watch engine temp on grades."
  ]
};
