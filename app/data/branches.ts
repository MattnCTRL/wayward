import type { Branch } from "@/app/types";

// ---------------------------------------------------------------------------
// SEED BRANCH DATA — researched route alternatives. Each branch is a
// milestone decision point: options[0] is the original path (extracted
// from the seed), options[1] the researched alternate. Applying an option
// splices its stops between the anchor stops.
// ---------------------------------------------------------------------------

export const branches: Branch[] = [
  {
    "id": "cascades",
    "title": "Oregon Leg: I-5 Willamette/Rogue Valleys vs US-26/US-97 High Desert",
    "question": "Run Portland to Weed, CA down the hot, PF-rich I-5 valley, or over Mt Hood and down the US-97 high desert with cool nights but only two Planet Fitness stops?",
    "fromPrefix": "Portland, OR",
    "toPrefix": "Weed / Mt Shasta",
    "recommendation": "Take the ALTERNATE (US-26/US-97 high desert) for this trip, and the deciding factor is the dog at night. In July, the thing you cannot buy your way out of on a no-lodging trip is a van that stays hot after dark: Medford and Roseburg valley nights hover in the 60s after 90-112F days, while Bend and Klamath Falls reliably drop to 45-55F -- the dog (and you) sleep safely with just roof-vent airflow, no all-night heat management. Days are also 5-10F cooler, the route is slightly shorter, and the T1N trades one brutal climb (Siskiyou's 6 miles of sustained 6% in valley heat) for two gentler ones (Mt Hood ~6% Laurel Hill done cool in the morning, Grass Lake ~5,100 ft done steadily). Accept the tradeoffs deliberately: skip or minimize the shadeless Warm Springs stop if a heat spike is forecast (push the extra 1.2h to Bend -- 3.4h total, one-day cap exception worth making), verify the Bend overnight on arrival with Deschutes NF forest roads as the fallback, and treat the two no-PF days as planned rest-day hygiene (K-Falls PF the night before Weed covers you). The CURRENT I-5 route wins in three specific situations: (1) if the T1N is showing any cooling-system, transmission, or reliability doubts -- I-5's mechanics, parts, and cell coverage are worth more than cool nights when you're nursing a 20-year-old van; (2) if daily PF is genuinely non-negotiable rather than preferred; or (3) if fire maps at departure show smoke east of the Cascades (check the Chemult/K-Falls corridor specifically -- Bootleg Fire country) while the valleys are clear, since smoke trumps temperature. Check AirNow and InciWeb the morning you leave Portland and let that be the final tiebreaker.",
    "options": [
      {
        "id": "current",
        "label": "I-5 valley (original)",
        "summary": "The default freeway run: Portland-Eugene-Canyonville-Medford-Weed, 390 miles of full-service interstate with a PF nearly every day and a genuinely sanctioned free casino lot at Seven Feathers (paved RV dry lot, security patrols, 5-night max). The price is July valley heat -- Medford averages 92F in July and has hit 112-115F in recent heat waves -- and the trip's hardest climb, Siskiyou Summit at 4,310 ft with roughly 6% sustained grades over about 6 miles, taken in Rogue Valley afternoon heat unless you time it for morning.",
        "stats": {
          "miles": 390,
          "drivingDays": 4,
          "pfDays": 3,
          "noPfDays": 1,
          "typicalJulyHighF": "88-97 (heat waves 105-112 in Medford/Roseburg)",
          "terrain": "Interstate the whole way. Canyon Creek Pass grades south of Canyonville (~6%), then Siskiyou Summit 4,310 ft -- highest point on all of I-5, ~2,300 ft gained/lost in ~6 miles at ~6% with runaway-truck ramps. For an aging T1N that means one real coolant/transmission-temp test, ideally at dawn; otherwise easy grades, truck lanes, and Sprinter-literate diesel shops in Eugene, Roseburg, and Medford if something breaks.",
          "overnightEase": "easy"
        },
        "pros": [
          "PF reachable 3 of 4 days (Eugene 24h weekdays, Roseburg en route, Medford) -- best shower/workout cadence of the whole trip segment",
          "Seven Feathers Canyonville is one of the West Coast's best sanctioned free overnights: dedicated paved RV dry lot, security, shuttle, 5-night max",
          "Full services, cell coverage, AAA reach, and diesel mechanics the entire way -- the safest corridor for a 20-year-old T1N",
          "Short daily legs (1.2-1.9h) all comfortably inside the 2-3h cap",
          "Only one serious grade (Siskiyou), and it is freeway-engineered with climbing lanes"
        ],
        "cons": [
          "July heat is the dog problem: Umpqua/Rogue valleys average low-90s with recent Julys hitting 112F; valley nights stay warm (low-mid 60s in Medford), so the van never really cools down",
          "Wildfire smoke settles and pools in the Umpqua and Rogue valleys in bad years -- when it is smoky, it is smokiest right where you sleep",
          "Siskiyou Summit at 6% sustained in a July afternoon is genuine stress on an aging T1N cooling system",
          "No PF at Weed on the final day",
          "I-5 truck traffic and freeway-adjacent nights are louder and less pleasant than the high desert"
        ],
        "stops": [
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
          }
        ],
        "rejoinDrive": {
          "hours": 1.9,
          "miles": 112
        }
      },
      {
        "id": "alt",
        "label": "US-97 high desert via Bend",
        "summary": "Over Mt Hood on US-26, then south on US-97 through Warm Springs, Bend, and Klamath Falls to Weed -- 379 miles, so essentially the same distance. The payoff is the high-desert night: Bend (3,600 ft) and Klamath Falls (4,100 ft) average July lows of 48-52F even when days hit the 80s-90s, which transforms sleeping in a van with a dog. The cost is a thinner support net: PF only in Bend and Klamath Falls, scrappier overnights (Indian Head Casino yes, Bend Walmart unverified and Bend is enforcement-prone, K-Falls rest area/Kla-Mo-Ya Casino), two-lane highway with remote stretches, and Grass Lake Summit at ~5,100 ft on the final leg.",
        "stats": {
          "miles": 379,
          "drivingDays": 4,
          "pfDays": 2,
          "noPfDays": 2,
          "typicalJulyHighF": "83-95 days (Warm Springs hottest), nights 45-55",
          "terrain": "US-26 climbs ~4,000 ft over Mt Hood at Government Camp with the ~6% Laurel Hill grade on the west side -- comparable pitch to Siskiyou but shorter, and done in cool morning mountain air. Then rolling high-desert plateau at 2,500-4,400 ft, finishing with a moderate steady climb over Grass Lake Summit (~5,100 ft, highest point of either route) into Weed. Grades are individually easier on a T1N than Siskiyou, but it spends far more time above 3,500 ft on two-lane road with long gaps between services -- a breakdown near Chemult or Grass Lake is a tow, not a limp to a shop.",
          "overnightEase": "moderate"
        },
        "pros": [
          "Decisive dog benefit: 45-55F July nights in Bend and Klamath Falls vs warm valley nights -- the van actually cools down and the dog sleeps comfortably without you managing heat all night",
          "Daytime highs typically 5-10F below the Rogue/Umpqua valleys (Bend avg ~80-84F, K-Falls ~85F vs Medford 92F)",
          "Slightly shorter (379 vs 390 mi) and far lighter traffic; genuinely scenic with Newberry Crater and a Crater Lake detour within reach",
          "Individual grades are gentler on the T1N than Siskiyou's 6-mile 6% pull, and the Mt Hood climb happens on day one with a cold engine morning start",
          "Indian Head Casino (Warm Springs) and Kla-Mo-Ya Casino/rest areas near K-Falls are legitimate free overnights"
        ],
        "cons": [
          "PF only 2 of 4 days, and the two no-PF days are consecutive-ish (Warm Springs day one, Weed day four) -- showers require planning",
          "Warm Springs overnight is the route's weak link: shadeless casino lot routinely 95-100F+ in July, hotter than anywhere on I-5 that day",
          "Bend overnight is unverified -- Bend has an active vehicle-camping enforcement reputation and the Walmart may not allow it; fallback is national forest roads outside town",
          "Remote two-lane stretches (Madras-Bend, Chemult corridor, Grass Lake) with thin cell coverage and no Sprinter mechanics -- worse place for an aging T1N to fail",
          "Wildfire smoke is not escaped, only relocated: the 2021 Bootleg Fire burned exactly this K-Falls/Chemult corridor",
          "One leg (K-Falls, 2.6h) brushes the top of the 2-3h daily cap; deer/open-range risk at dusk on US-97"
        ],
        "stops": [
          {
            "kind": "overnight",
            "name": "Warm Springs (Indian Head Casino)",
            "state": "OR",
            "lat": 44.755,
            "lon": -121.266,
            "driveFromPrevHours": 2.2,
            "driveFromPrevMiles": 105,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Warm Springs or Madras. Nearest club is Planet Fitness Bend (725 NE Greenwood Ave, Bend, OR 97701), ~55 mi south — it is tomorrow's stop, so plan the workout+shower on arrival in Bend.",
              "name": "Planet Fitness - Bend, OR (nearest)",
              "address": "725 NE Greenwood Ave, Bend, OR 97701",
              "lat": 44.0605,
              "lon": -121.3,
              "milesFromStop": 55,
              "open24h": "yes"
            },
            "overnight": [
              {
                "type": "casino lot",
                "name": "Indian Head Casino",
                "location": "3236 US-26, Warm Springs, OR (right on US-26)",
                "lat": 44.755,
                "lon": -121.266,
                "restroom": true,
                "allowsOvernight": "yes",
                "notes": "Free overnight dry camping confirmed by casino security per CasinoCamper and Tripadvisor reports; RV/van parking at east end of lot, level blacktop, lit, security patrols, no check-in needed. Restrooms inside casino. No dump. Lot is UNSHADED — hot in July. Paid full-hookup RV park ($39) also on site if needed. Call (541) 460-7777 to confirm current policy."
              },
              {
                "type": "sno-park / forest",
                "name": "Trillium Lake Sno-Park area (Mt Hood NF), fallback en route",
                "location": "Off US-26 ~2 mi east of Government Camp, OR",
                "lat": 45.294,
                "lon": -121.737,
                "restroom": false,
                "allowsOvernight": "verify",
                "notes": "Mt Hood NF dispersed/sno-park pullouts near Government Camp are a cooler-climate fallback (~4,000 ft), but summer overnight rules vary by site and some trailheads prohibit camping — verify with Zigzag Ranger District (503-622-3191). No restrooms guaranteed."
              }
            ],
            "dogPotty": "Sagebrush/gravel strips at the east edge of the casino lot; walk the dog along the lot perimeter away from US-26 traffic. Do it at dawn/dusk only — blacktop and ground are dangerously hot midday in July.",
            "cautions": "JULY HEAT: Warm Springs is high desert, routinely 95-100F+, and the casino lot has zero shade — never leave the dog in the T1N, run roof fan/vents, park nose to the breeze, carry extra water. GRADES: US-26 over Mt Hood climbs to ~4,000 ft at Government Camp; Laurel Hill section has ~6% grades and curves — use low gear on the long eastbound descent toward Warm Springs to protect the T1N's brakes, and watch coolant temp on the climb (run AC off on the steepest pulls if temps rise). Descent into the Warm Springs canyon (Deschutes crossing) is another steep winding drop."
          },
          {
            "kind": "overnight",
            "name": "Bend",
            "state": "OR",
            "lat": 44.058,
            "lon": -121.315,
            "driveFromPrevHours": 1.2,
            "driveFromPrevMiles": 59,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Bend, OR",
              "address": "725 NE Greenwood Ave, Bend, OR 97701",
              "lat": 44.0605,
              "lon": -121.3,
              "milesFromStop": 1,
              "open24h": "yes",
              "note": "Open 24 hours Tue-Fri (Mon opens 4 AM-midnight; Sat-Sun 7 AM-7 PM). Phone (541) 306-6084. Workout + shower here on arrival."
            },
            "overnight": [
              {
                "type": "Walmart lot",
                "name": "Walmart Supercenter Bend",
                "location": "20120 Pinebrook Blvd, Bend, OR 97702 (off US-97 S)",
                "lat": 44.023,
                "lon": -121.313,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Bend guides list Walmart as a typical free overnight option, but permission from the store manager is required and city enforcement varies — ask inside before settling in. Restrooms during store hours."
              },
              {
                "type": "forest trailhead",
                "name": "Phil's Trailhead (Deschutes NF)",
                "location": "Skyliners Rd area, ~4 mi west of downtown Bend",
                "lat": 44.041,
                "lon": -121.39,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Cited by Bend vanlife guides as a free overnight spot on Deschutes NF land; vault toilet at trailhead. Overnight rules have tightened in recent years — verify current signage/ranger district rules. NOTE: the famous China Hat Road dispersed area SE of Bend is CLOSED until at least spring 2027 — do not route there."
              },
              {
                "type": "Cracker Barrel lot",
                "name": "Cracker Barrel Bend",
                "location": "US-97 corridor, Bend, OR",
                "lat": 44.093,
                "lon": -121.302,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Bend boondocking guides mention Cracker Barrel as an RV-friendly overnight; ask the manager and park in designated RV spots. Restrooms during restaurant hours."
              }
            ],
            "dogPotty": "Grass strips at the Walmart lot perimeter; better: Riverbend Park along the Deschutes River (~2 mi from PF) for a proper morning walk, or pine-forest sniffing at Phil's Trailhead.",
            "cautions": "JULY HEAT: Bend hits 90s F with intense high-desert sun at 3,600 ft; asphalt lots get scorching — dog walks early morning/late evening, shade parking, ventilation running. DRIVE: US-97/US-26 Madras-Redmond-Bend is gentle rolling high desert (no serious grades), but afternoon heat is hard on the T1N — drive the segment in the morning. Watch crosswinds on the open plateau."
          },
          {
            "kind": "overnight",
            "name": "Klamath Falls",
            "state": "OR",
            "lat": 42.2249,
            "lon": -121.7817,
            "driveFromPrevHours": 2.6,
            "driveFromPrevMiles": 140,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Klamath Falls, OR",
              "address": "2740 S 6th St, Klamath Falls, OR 97603",
              "lat": 42.2029,
              "lon": -121.7565,
              "milesFromStop": 2,
              "open24h": "yes",
              "note": "24 hours Mon-Thu; Fri closes ~10pm, Sat-Sun 6am-7pm — time weekend showers accordingly. Phone (541) 591-2496. This is the only PF between Bend and Redding-area clubs, so it anchors the day well."
            },
            "overnight": [
              {
                "type": "rest area",
                "name": "Midland Rest Area / Oregon Welcome Center",
                "location": "US-97 near MM 282, ~8 mi south of Klamath Falls, OR",
                "lat": 42.1155,
                "lon": -121.8075,
                "restroom": true,
                "allowsOvernight": "yes",
                "notes": "Preferred: OR Travel Information Council rest area, 12-hour stays explicitly allowed (policy since 2019). New restrooms, drinking water, vending, big level grassy areas. Sits 8 mi SOUTH of town on US-97 — convenient because it's already on the next morning's route to Weed. Free."
              },
              {
                "type": "rest area",
                "name": "Collier State Park Rest Area (wayside across from Collier Memorial SP)",
                "location": "US-97 MM 244, near Chiloquin, OR (~30 mi north of Klamath Falls)",
                "lat": 42.6497,
                "lon": -121.8677,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Oregon rest areas generally permit 12-hour stopovers; use if you'd rather short-stop before town (but you'd be 30 mi from the PF). Restrooms, shaded pine setting, cool at ~4,200 ft. Free."
              },
              {
                "type": "casino lot",
                "name": "Kla-Mo-Ya Casino",
                "location": "34333 US-97 N, Chiloquin, OR",
                "lat": 42.559,
                "lon": -121.879,
                "restroom": true,
                "allowsOvernight": "yes",
                "notes": "CAUTION - NO LONGER FREE: long a free casino lot, but recent reports (2025) say they now charge ~$10/night; check in with security on arrival. Marked 50-ft RV spaces, fenced DOG WALK area, porta-potties, well lit, travel center with fuel/propane. Listed only as a paid fallback."
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter #1772 - Klamath Falls",
                "location": "3600 Washburn Way, Klamath Falls, OR",
                "lat": 42.1919,
                "lon": -121.7568,
                "restroom": true,
                "allowsOvernight": "no",
                "notes": "DO NOT plan on it: multiple recent traveler reports of no-overnight enforcement (security wake-ups/tow warnings) at this specific store (541-885-6890). Fine for daytime resupply only. Use Midland Rest Area instead."
              }
            ],
            "dogPotty": "Midland Rest Area has large level grassy areas right at the parking (best). In town: Moore Park on Upper Klamath Lake and the flat, shaded Link River Trail (~1.5 mi, water access) are excellent morning dog walks; Kla-Mo-Ya has a fenced dog run if you take the paid fallback.",
            "cautions": "JULY/DOG: high-desert advantage — K-Falls sits at ~4,100 ft; days can still hit 85-95F (never leave the dog in the T1N midday; PF errand = dog walk first, windows/vent fan, or skip if over ~75F in the lot), but nights drop into the 40s-50s so sleeping is comfortable. VAN/ROAD: US-97 Bend-Chiloquin is a long, remote pine/lava-flow stretch — fuel up in Bend or La Pine; very limited services between La Pine and Chiloquin (Chemult is the only real stop). Grades are gentle rollers, easy on the T1N, but DEER ARE THICK at dusk/dawn the whole corridor, especially Chemult-Chiloquin and along Collier — avoid driving after sunset. One 2.6-h day is at the top of your range; if you'd rather split it, La Pine (30 min from Bend) has free Deschutes NF dispersed camping off Forest Rds near La Pine State Rec area, but that leaves an awkward 2-h day 2, so the single day is recommended."
          }
        ],
        "rejoinDrive": {
          "hours": 1.4,
          "miles": 75,
          "note": "Klamath Falls to Weed, CA via US-97 S: cross the OR/CA border (CA agricultural inspection station — declare firewood/produce), then a steady climb over Grass Lake summit (~5,100 ft) — moderate sustained grades, watch T1N coolant temps on the July afternoon climb and use lower gear on the descent into Weed. Open range/deer at dusk; big Mt. Shasta views. Rejoins I-5 at Weed. Sources: planetfitness.com/gyms/klamath-falls-or, oregontic.com/rest-areas, oregonrestareas.com/oregon-us-route-us97-rest-areas, campendium.com/midland-rest-area-oregon, klamoyacasino.com/stay/rv-guests, casinocamper.com/kla-mo-ya-casino, allstays.com/c/Walmart/OR-Klamath-Falls-Wal-Mart-1772.htm, irv2.com/forums/f115/over-night-near-klamath-falls-591911.html"
        }
      }
    ]
  },
  {
    "id": "coast",
    "title": "California Leg: CA-99 Valley Furnace vs US-101 Coastal Detour",
    "question": "Run south through the Central Valley on CA-99 and over the Grapevine, or detour to the US-101 coast via Pacheco Pass and rejoin at Redlands?",
    "fromPrefix": "Sacramento, CA",
    "toPrefix": "Redlands / San Bernardino",
    "recommendation": "Take the ALTERNATE - US-101 coast - and let the dog make the call. This is the rare decision where the harder-overnight option wins, because the failure modes aren't symmetric: on CA-99 the downside is five consecutive verified 98-108F days in a van with no air conditioning while parked, where a single mistake (a long PF shower, a grocery run, or a breakdown on the Grapevine's 5-mile 6% grade at 105F) puts the dog in genuine heatstroke danger; on the coast the downside is a knock on the window and a move-along at 1am. A ticket is recoverable; a cooked dog or a cooked T1N head gasket is not. The coast route also deletes the trip's worst mechanical stressor - an aging Sprinter climbing to 4,144 ft in triple digits - and replaces it with Pacheco Pass and the Cuesta Grade run in 70F marine air. Two honest caveats on the alternate as researched: Los Banos and Paso Robles are 95-105F inland stops, so drive those legs at dawn and treat them like valley days; and do NOT plan to sleep inside Ventura, Santa Barbara, or SLO city limits (bans verified in municipal code) - use truck stops and unincorporated-county spots, arrive late, leave early, and keep the streak alive at the 24h Salinas and Ventura PFs. When does CA-99 win? Any month October through May it wins flatly - shorter, cheaper, easiest free overnights in the state, guaranteed 24h PF daily. It also wins during a rare cool July week (valley highs forecast under ~92F), or if enforcement-risk tolerance is truly zero and the dog can be kept out of the van all midday. In July as it actually is, take the coast.",
    "options": [
      {
        "id": "current",
        "label": "CA-99 Central Valley (original)",
        "summary": "The straight shot: flat, cheap-to-run CA-99 with a 24h Planet Fitness and an easy Walmart/truck-stop overnight every single day, capped by one serious obstacle - the Grapevine. The catch is that every one of those five days is spent in verified 98-108F heat (Fresno's July average high is 102F), which is the single worst environment on this trip for a dog in a van with no shore power, and the worst place to ask an aging T1N to climb 5 miles of 6% grade.",
        "stats": {
          "miles": 456,
          "drivingDays": 5,
          "pfDays": 5,
          "noPfDays": 0,
          "typicalJulyHighF": "98-108",
          "terrain": "Dead flat from Sacramento to Bakersfield, then Tejon Pass/Grapevine: 4,144 ft summit (I-5's highest point in CA) with a sustained ~6% grade for 5 miles - runaway ramps exist for a reason. For a T1N in 100F+ ambient, the climb is a real overheat/limp-home risk (climb at dawn, AC off, watch coolant temp) and the descent demands 2nd/3rd-gear engine braking. Everything else is trivially easy driving.",
          "overnightEase": "easy"
        },
        "pros": [
          "PF every day, all 24-hour locations - the streak is guaranteed and showers are never in doubt",
          "Easiest free-overnight corridor in California: truck stops and Walmarts at every stop, minimal enforcement",
          "Shortest and cheapest: ~456 mi, valley fuel prices well below coastal, no traffic to speak of",
          "Simple flat driving 4 of 5 days - kind to the T1N drivetrain until the Grapevine",
          "Only one grade to plan around instead of several"
        ],
        "cons": [
          "Verified brutal heat: Fresno averages 102F in July, Bakersfield 98F, with 105-108F spikes routine - the van is an oven from ~10am to ~10pm every day, and the dog can NEVER be left in it",
          "Nights only cool to ~70F; sleeping in the van without shore power is miserable for human and dog for five straight nights",
          "The Grapevine in July heat is the highest-stress event of the whole trip for a 20-year-old Sprinter - a breakdown on that grade at 105F with a dog aboard is a genuine emergency scenario",
          "Every dog walk compressed into dawn/dark; midday errands, PF visits, and groceries all require heat logistics",
          "Zero scenery payoff for the suffering"
        ],
        "stops": [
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
          }
        ],
        "rejoinDrive": {
          "hours": 2.4,
          "miles": 108
        }
      },
      {
        "id": "alt",
        "label": "US-101 coast",
        "summary": "The detour: cut west over Pacheco Pass to Salinas and ride US-101 south through SLO, Santa Barbara, and Ventura, rejoining at Redlands. Verified coastal July highs of 68-80F with marine-layer nights in the 50s-60s are effectively free air conditioning for the dog - but be honest that two of the researched overnights (Los Banos, Paso Robles) are still 95-102F inland stops, and the coastal cities you're trading into (Ventura, SLO, Santa Barbara) have some of the most explicit vehicle-sleeping bans in the country, several verified in municipal code.",
        "stats": {
          "miles": 580,
          "drivingDays": 6,
          "pfDays": 6,
          "noPfDays": 0,
          "typicalJulyHighF": "68-102 (coast 68-80; Los Banos/Paso Robles legs 95-102)",
          "terrain": "Several smaller obstacles instead of one big one: Pacheco Pass (CA-152, ~1,370 ft, winding, heavy trucks, bad crash history - drive in daylight), Cuesta Grade on 101 (1,522 ft pass, 7%+ grade for ~3 miles descending into SLO - downshift, don't ride the brakes), and the Gaviota grades near Santa Barbara. All are lower, shorter, and crucially run in 70-80F air instead of 105F - dramatically easier on a T1N's cooling system than the Grapevine.",
          "overnightEase": "hard"
        },
        "pros": [
          "Dog safety transforms once you reach the coast: Salinas averages ~70F and Ventura low-to-mid 70s in July, with cool foggy nights - the only stretch of this trip where the parked van is safe territory for hours at a time",
          "Avoids the Grapevine entirely; the T1N never faces a long grade in extreme heat, and Cuesta Grade in marine air is a far gentler test",
          "PF exists at every researched stop (Salinas and Ventura 24h), so the daily-PF streak survives",
          "The Los Banos/Pacheco routing bypasses Bay Area traffic almost completely",
          "Actually pleasant: Salinas Valley, SLO, Santa Barbara coast - the one leg of the trip worth doing slowly"
        ],
        "cons": [
          "Hardest free-overnight territory in the US, verified in code: SLO Muni Code 10.34.020 bans vehicle sleeping 10pm-6am citywide, Ventura and Santa Barbara have equivalent bans plus oversized-vehicle ordinances - expect knocks, tickets, and reliance on truck stops in unincorporated pockets",
          "The heat advantage is only partial as routed: Los Banos (95-105F) and Paso Robles (95-105F) nights are Central-Valley-hot, so roughly 2 of 6 days replicate the CA-99 problem anyway",
          "~125 miles and one full driving day longer, on some of the most expensive fuel in the continental US",
          "Pacheco Pass and Cuesta Grade both demand attention (crash history, 7% descent), and 24h PF status is unverified at the smaller stops",
          "The 105-mi leg to Ventura brushes the 2-3h/day ceiling, and Ventura-to-Redlands (~130 mi via CA-126/I-210, LA-adjacent traffic) exceeds it"
        ],
        "stops": [
          {
            "kind": "overnight",
            "name": "Los Banos, CA",
            "state": "CA",
            "lat": 37.0583,
            "lon": -120.8499,
            "driveFromPrevHours": 2.1,
            "driveFromPrevMiles": 122,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Los Banos, CA",
              "address": "2240 E Pacheco Blvd, Los Banos, CA 93635",
              "lat": 37.0623,
              "lon": -120.8248,
              "open24h": "unknown",
              "milesFromStop": 3,
              "note": "Real club confirmed at planetfitness.com/gyms/los-banos-ca. About 3 mi east of the Walmart along Pacheco Blvd (CA-152). Hours not confirmed as 24h - check the club page or call (209) 587-8584; plan the workout/shower for morning before the pass."
            },
            "overnight": [
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter #2117",
                "location": "1575 W Pacheco Blvd, Los Banos, CA 93635",
                "lat": 37.0637,
                "lon": -120.8757,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "AllStays lists this as an ask-to-park location NOT on the California no-overnight list; May 2023 reports of manager approval and 'nicest Walmart overnight' (tree shade, security patrols, quiet), but one Mar 2023 'no' report - call (209) 826-9655 and ask the manager. Restrooms during store hours."
              },
              {
                "type": "Truck stop",
                "name": "Love's Travel Stop, Santa Nella",
                "location": "I-5 exit 407 at CA-33, Santa Nella, CA 95322 (13 mi east of Los Banos on CA-152/I-5)",
                "lat": 37.0989,
                "lon": -121.0177,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Standard truck-stop overnight; 24h restrooms and food. Backup if Walmart declines. Diesel noise; park in the car/RV area, not truck rows."
              },
              {
                "type": "Wildlife area (free camping)",
                "name": "Upper Cottonwood Creek Wildlife Area parking lot",
                "location": "Off CA-152 near Dinosaur Point Rd, NW side of San Luis Reservoir (about 15 mi west of Los Banos)",
                "lat": 37.079,
                "lon": -121.045,
                "restroom": false,
                "allowsOvernight": "verify",
                "notes": "CDFW states camping is allowed ONLY in the Upper Cottonwood Creek Unit parking lot (wildlife.ca.gov). Free and legal but primitive - no restroom, no shade, and it can be windy; conflicting older info exists, so verify with CDFW before relying on it."
              }
            ],
            "dogPotty": "Grass strips ringing the Walmart lot; better option is Pacheco Park (btwn 7th St and Pacheco Blvd, ~1.5 mi east) for a real walk. At Upper Cottonwood Creek there is open grassland - watch for foxtails and check paws.",
            "cautions": "JULY HEAT - SERIOUS: Los Banos is Central Valley, routinely 95-105F in July; the van will be an oven until well after sunset. Run the fan/vents, never leave the dog alone in the van, walk the dog only early morning/late evening (asphalt burns paws), carry extra water. Hot-soak/vapor-lock territory for an older T1N - keep coolant topped and watch temps on I-5. No steep grades this day; flat valley driving."
          },
          {
            "kind": "overnight",
            "name": "Salinas, CA",
            "state": "CA",
            "lat": 36.6777,
            "lon": -121.6555,
            "driveFromPrevHours": 1.5,
            "driveFromPrevMiles": 76,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Salinas (Northridge Mall)",
              "address": "1210 Northridge Mall, Salinas, CA 93906",
              "lat": 36.7196,
              "lon": -121.6552,
              "open24h": "yes",
              "milesFromStop": 3,
              "note": "Open 24 hours ((831) 272-3558), about 3 mi from the Pilot truck stop. Second 24h club at 930 S Main St, Salinas 93901 ((831) 788-3667) if the mall club is busy."
            },
            "overnight": [
              {
                "type": "Truck stop",
                "name": "Pilot Travel Center #237",
                "location": "951 Work St, Salinas, CA 93901 (off US-101, Sanborn Rd exit)",
                "lat": 36.69,
                "lon": -121.607,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "24h restrooms, showers, food. Truck parking exists but the lot is small and fills with semis - reviews report tight overnight availability; call (831) 775-0380 or check the Pilot app. Both Salinas Walmarts (1375 N Davis Rd and 1800 N Main St) explicitly PROHIBIT overnight parking per AllStays - do not use them."
              },
              {
                "type": "Walmart Supercenter",
                "name": "Marina Walmart Supercenter",
                "location": "150 Beach Rd, Marina, CA 93933 (about 10 mi west of Salinas via CA-183/Reservation Rd)",
                "lat": 36.681,
                "lon": -121.7889,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Listed on RVParky and NOT on AllStays' California no-overnight list, unlike the Salinas stores. Marina is coastal and cool. Ask the manager on arrival; Monterey-area cities enforce vehicle-dwelling rules, so keep a low profile, one night only."
              }
            ],
            "dogPotty": "Near the Pilot: Carr Lake open space and East Laurel Dr park strips a few blocks north. Near Northridge PF: Sherwood Park/Salinas Sports Complex greens (E Laurel Dr at N Main). In Marina: Locke-Paddon Wetland Park across from the Walmart.",
            "cautions": "PACHECO PASS (CA-152): winding 2-lane-each-way pass, ~1,370 ft summit, heavy truck and commute traffic with a bad accident history - drive it in daylight, use lower gear on the westbound descent toward Gilroy, and expect gusty crosswinds near San Luis Reservoir. JULY DOG NOTE: the pass and Gilroy can still hit 90s+ midday, but Salinas is fog-cooled (60s-70s) - great overnight relief for the dog; time the drive to leave hot Los Banos early morning. US-101 through Prunedale has short merges and cross-traffic."
          },
          {
            "kind": "overnight",
            "name": "Paso Robles",
            "state": "CA",
            "lat": 35.6266,
            "lon": -120.691,
            "driveFromPrevHours": 2,
            "driveFromPrevMiles": 118,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Paso Robles, CA",
              "address": "1131 Creston Rd, Ste 97, Paso Robles, CA 93446",
              "lat": 35.6153,
              "lon": -120.674,
              "milesFromStop": 1.5,
              "open24h": "no",
              "note": "24 hours Tue-Thu only; Mon opens 5am, Fri closes 9pm, weekends 7am-9pm. Chosen over SLO's club (3880 Broad St) because SLO strictly enforces anti-vehicle-dwelling rules, making the Paso Robles PF + Camp Roberts rest area the better workout/shower + free overnight combo."
            },
            "overnight": [
              {
                "type": "rest area",
                "name": "Camp Roberts Rest Area (Southbound US-101)",
                "location": "US-101 SB, ~11 mi north of Paso Robles near San Miguel, CA",
                "lat": 35.7883,
                "lon": -120.7396,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Recently remodeled; restrooms, drinking water, vending, pull-through parking, dedicated pet area and large grass areas. California rest areas allow up to 8 hours of rest; reviewers report overnight stays without issue. Preferred option. Note it is NORTH of Paso Robles - easiest plan: stop here for the night on the way in, then hit PF in Paso Robles in the morning."
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter #2099",
                "location": "180 Niblick Rd, Paso Robles, CA 93446",
                "lat": 35.6113,
                "lon": -120.6852,
                "restroom": false,
                "allowsOvernight": "no",
                "notes": "Store associate reportedly says NO overnight parking (some vanlifers report staying anyway and being pointed to the adjacent Kohl's lot). Call (805) 238-1212 to confirm - treat as backup only."
              },
              {
                "type": "truck stop",
                "name": "Paso RV Truck Stop",
                "location": "Paso Robles, CA (US-101 corridor)",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Listed on RVParky as a truck stop in Paso Robles; overnight policy and any fee unverified - confirm on arrival. Backup if the rest area is full."
              }
            ],
            "dogPotty": "Camp Roberts SB rest area has a dedicated fenced pet area plus large landscaped grass areas - excellent for the dog. In town, Sherwood Dog Park (Scott St, Paso Robles) is a fenced off-leash park near the Walmart/PF side of town.",
            "cautions": "JULY HEAT: Paso Robles is inland and routinely hits 95-105F in July - much hotter than the coast. NEVER leave the dog in the van midday; do PF workout early morning or after dark, walk the dog at dawn/dusk, run vent fans and park in shade. The Camp Roberts rest area is also in the hot Salinas Valley. VAN: US-101 from Salinas is an easy, mostly flat valley run - no steep grades on this leg; the notorious Cuesta Grade comes on the NEXT leg into SLO."
          },
          {
            "kind": "overnight",
            "name": "Ventura",
            "state": "CA",
            "lat": 34.2746,
            "lon": -119.229,
            "driveFromPrevHours": 1.8,
            "driveFromPrevMiles": 105,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Ventura, CA",
              "address": "5171 Telegraph Rd, Ventura, CA 93003",
              "lat": 34.2643,
              "lon": -119.2079,
              "open24h": "yes",
              "milesFromStop": 3,
              "note": "Reported open 24 hours Mon-Sun, phone (805) 947-5900. Backup en route: Planet Fitness Santa Maria, 1505 Stowell Center Plaza, Santa Maria CA 93454 (805-621-7405), 24h midweek but reduced weekend hours (7am-9pm Sat/Sun) - time your stop accordingly."
            },
            "overnight": [
              {
                "type": "Walmart",
                "name": "Walmart Ventura (Store #3650)",
                "location": "1739 S Victoria Ave, Ventura, CA 93003",
                "lat": 34.2477,
                "lon": -119.2178,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Mixed reports: some RVers stayed one night near the USA gas station corner with staff tolerance; others got violations. Call 805-665-5560 and ask a manager before staying. Restrooms during store hours only. Ventura city has oversized-vehicle street parking rules - stay in the lot, keep a low profile, no chairs/awnings."
              },
              {
                "type": "rest area",
                "name": "Gaviota Rest Area (SB US-101, en route)",
                "location": "US-101 southbound at Gaviota Pass, ~35 mi north of Santa Barbara",
                "lat": 34.4869,
                "lon": -120.2114,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Restrooms, water, pet area. Posted 8-hour limit (reportedly lightly enforced), but Caltrans ran 10pm-6am overnight closures for construction starting 2025 - verify it is open overnight before counting on it. Limited spots, road noise. Useful fallback if you leave SLO late; do NOT push on to sleep in Santa Barbara."
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter Oxnard (backup)",
                "location": "2001 N Rose Ave, Oxnard, CA 93036 (~10 mi past Ventura)",
                "lat": 34.2245,
                "lon": -119.1548,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Backup if the Ventura Walmart turns you away. Call the store and ask the manager; Oxnard has local parking ordinances so confirm before staying."
              }
            ],
            "dogPotty": "Grass/landscape strips around the perimeter of the Victoria Ave Walmart lot; Camino Real Park (Dean Dr & Varsity St) is about 1 mile from the Planet Fitness for a proper morning walk. Gaviota Rest Area has a designated pet area.",
            "cautions": "JULY/DOG: Coastal Ventura stays mild (60s-70s F with marine layer) - one of the safest July corridors for a dog, but inland Santa Maria and Santa Ynez valleys can hit 90+ F midday; never leave the dog in the van unattended even briefly. VAN/T1N: Gaviota Pass on US-101 has a short tunnel, curves, and strong gusty crosswinds - a known high-profile-vehicle wind zone; grades are moderate but watch temps climbing out of Gaviota. LEGAL: Santa Barbara and Carpinteria aggressively enforce no-vehicle-dwelling ordinances - drive straight through, do not overnight anywhere in Santa Barbara city or on Highway 1 pullouts there. Santa Maria Walmart (Store #2507) is confirmed NO overnight parking - do not plan to split the day there."
          }
        ],
        "rejoinDrive": {
          "miles": 123,
          "hours": 2.5,
          "note": "Ventura -> Redlands/San Bernardino via CA-126 east (Santa Paula/Fillmore, pleasant 2-lane-plus river-valley road, watch slow farm traffic) to I-5 north briefly at Santa Clarita, then CA-14/I-210 east through Pasadena to San Bernardino - avoids downtown LA entirely. JULY HEAT: leaving the coast, Santa Clarita and the inland valleys run 95-105 F - drive early morning, AC running for the dog, and check coolant on the climb over Newhall Pass (I-5/CA-14 interchange, ~1,500 ft moderate grade). I-210 has heavy commute congestion 6-9am and 3-7pm; a 2.5 h estimate assumes off-peak."
        }
      }
    ]
  },
  {
    "id": "highroad",
    "title": "The Return Leg: Gulf Coast I-10 vs Inland I-35/I-30/I-40",
    "question": "Run home from Brownsville along the humid, hurricane-season Gulf Coast on I-10, or swing inland through Austin-Dallas-Little Rock-Memphis on I-35/I-30/I-40?",
    "fromPrefix": "Redlands / San Bernardino",
    "toPrefix": "El Paso, TX",
    "recommendation": "Take the CURRENT Gulf Coast route in July. The hurricane argument against it is weaker than it sounds — only about 10% of historical Gulf hurricane landfalls happen before August (the season peaks around September 10), so in July it reduces to a daily NHC-outlook check with I-10's built-in escape routes north. What you get in exchange is decisive for this specific trip: a Planet Fitness shower and AC every single day (versus two sweltering PF-less nights in Kingsville and Pleasanton right out of the gate), the easiest and most proven free overnights of the whole trip, and the mechanically kindest driving for an aging T1N — flat, steady cruising at 92-95F instead of idling through San Antonio-Austin Capital Express construction traffic at 100F+, which is exactly the heat-soak scenario that kills tired turbos, transmissions, and dash AC. Yes, the Gulf humidity is genuinely worse for sleeping (78-80F nights at 75%+ RH), but the inland route is hotter by the thermometer (Dallas 97-102F) and gives the humidity back in Arkansas and Memphis anyway — you don't escape the misery, you just relocate it, while giving up daily showers to do so. The ALTERNATE wins in three cases: (1) a named storm or NHC-flagged disturbance is actually in the western Gulf during your window — divert immediately, this route is the evacuation path; (2) the trip slips to August or September, when Gulf climatology flips from background noise to real risk and inland becomes the clear default; or (3) you decide mid-trip that city amenities — Austin/Dallas/Memphis food, dog parks, workable cafes, and Sprinter-capable shops — matter more to you than the daily shower and easy parking, and you're willing to time the I-35 stretch for dawn to spare the van.",
    "options": [
      {
        "id": "current",
        "label": "I-10 low desert (original)",
        "summary": "A flat, steady cruise along the Gulf rim with a Planet Fitness at every single overnight and proven truck-stop/Cracker Barrel parking. The price is the swampiest air of the whole trip — nights stay 78-80F at 75%+ humidity, which is miserable van sleeping with a dog — plus a theoretical (but in July, statistically small) tropical-weather exposure.",
        "stats": {
          "miles": 1172,
          "drivingDays": 11,
          "pfDays": 11,
          "noPfDays": 0,
          "typicalJulyHighF": "92-97 (heat index 105-115 with Gulf humidity)",
          "terrain": "Dead flat at near sea level from Brownsville to Meridian — zero grade stress, steady-state cruising that an aging T1N's cooling system and NAG1 transmission handle easily. Only real climbing is the Appalachian foothills on I-59/I-65 into Birmingham and Cullman (rolling 400-1,000 ft ridges, short 3-4% pulls) — trivial for a T1N even loaded.",
          "overnightEase": "easy"
        },
        "pros": [
          "PF EVERY day — a daily air-conditioned shower is the single biggest quality-of-life item in this heat, and this route never misses",
          "Overnight parking is the most proven of the whole trip: 24h truck stops and Cracker Barrels the entire corridor, few urban ordinances",
          "Mechanically kindest option for the T1N: flat, steady 60-65 mph cruising, almost no stop-and-go heat-soak; coastal highs (92-95F) are actually 3-5F cooler than Dallas/Waco",
          "Only one major metro to thread (Houston, skirted via Katy); short 50-135 mi days fit the 2-3h cap perfectly",
          "July hurricane landfall risk is genuinely low — only ~10% of historical Gulf hurricane strikes occur before August; the fear is mostly an August/September problem"
        ],
        "cons": [
          "The most oppressive humidity of the trip: Baton Rouge/Lafayette/Beaumont July RH ~73-77%, heat index 105-115F, and overnight lows near 80F with saturated air — hard on the dog and on sleep without shore-power AC",
          "Non-zero tropical exposure: even a garden-variety July tropical storm or a Gulf disturbance means torrential rain, flooded frontage roads, and a forced inland reroute — you must check the NHC outlook every morning",
          "Scenery and stimulation are thin: refinery flats and pine swamp for 800 miles; fewer big-city amenities, dog parks, or work-from-van infrastructure",
          "Afternoon thunderstorms are near-daily on the Gulf rim in July; expect wet dog walks and steamy post-rain air rather than relief",
          "TN rest areas ban overnight parking at the very end, so the last nights depend on Cracker Barrel/Walmart goodwill"
        ],
        "stops": [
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
          }
        ],
        "rejoinDrive": {
          "hours": 2.5,
          "miles": 160
        }
      },
      {
        "id": "alt",
        "label": "I-40 high road via Flagstaff",
        "summary": "The city route: Austin, Dallas, Little Rock, and Memphis with excellent PF density, better food, dog parks, and work infrastructure — but it opens with two PF-less nights in small-town South Texas, threads the worst traffic corridor in Texas (I-35 with active Capital Express demolition closures), and its inland stretch is actually HOTTER by air temperature than the coast (Dallas averages 97F, Little Rock 95F).",
        "stats": {
          "miles": 1240,
          "drivingDays": 12,
          "pfDays": 10,
          "noPfDays": 2,
          "typicalJulyHighF": "95-102 (Dallas/Waco routinely 98-102; drier in central TX, but AR/Memphis heat index still 105+)",
          "terrain": "Flat coastal plain and blackland prairie through all of Texas — no grades at all. Gentle Ouachita foothill rollers on I-30 approaching Little Rock and rolling West Tennessee hills on I-40 (all under 800 ft, brief 3-4% pitches). The T1N threat here is not grades but heat-soak: stop-and-go I-35 traffic through San Antonio-Austin at 100F+ is genuinely harder on an aging turbo, transmission, and AC than any hill on either route.",
          "overnightEase": "moderate"
        },
        "pros": [
          "Zero tropical-weather exposure — if a storm does spin up in the Gulf, this route is already the evacuation path",
          "Central-Texas heat is drier (Dallas ~58% July RH vs Baton Rouge ~77%), so shade plus a vent fan works noticeably better for the dog, even at higher air temps",
          "Best amenities of either option: Austin/Dallas/Memphis food, dog parks, coffee/work-from-van infrastructure, and dense PF coverage from San Antonio onward (10 of 12 nights)",
          "Texarkana welcome center is a confirmed legal overnight, and the Sarita checkpoint is routine — legal fixed checkpoint, all northbound vehicles stop, K-9 walk-around, no issue with a leashed calm dog and ID ready",
          "More interesting driving and more escape hatches: hospitals, Mercedes/Sprinter-capable shops, and parts availability in three major metros if the T1N acts up"
        ],
        "cons": [
          "Two consecutive PF-less nights right at the start (Kingsville, Pleasanton) — no shower, no AC refuge, in 98-103F South Texas heat",
          "I-35 San Antonio-Austin is the most congested corridor in Texas, with Capital Express demolition and nightly main-lane closures active through Austin in 2026 — idling an aging T1N in 100F stop-and-go is the route's biggest mechanical risk",
          "It is HOTTER by the thermometer: Dallas averages 97F and peaks over 100F; you trade swamp air for oven air, and East TX/Arkansas/Memphis give you the humidity back anyway (heat index 105+)",
          "Overnights are shakier: several stops are Walmart/Cabela's/Cracker Barrel [verify] in big metros where overnight-parking ordinances and lot enforcement are far more common than on the rural Gulf corridor",
          "Slightly longer (~1,240 mi, 12 days) and three metro traffic gauntlets (San Antonio bypass, Austin, Dallas) versus one"
        ],
        "stops": [
          {
            "kind": "overnight",
            "name": "Barstow",
            "state": "CA",
            "lat": 34.8958,
            "lon": -117.0173,
            "driveFromPrevHours": 1.4,
            "driveFromPrevMiles": 76,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Barstow. Nearest is PF Victorville, 12353 Mariposa Rd (open/staffed 24/7, ~32 mi south of Barstow) — but it sits right on the I-15 route, so stop there EN ROUTE for workout+shower before finishing the last ~35 min to Barstow. A second club is at 18683 Bear Valley Rd (Victorville/Hesperia). Do the workout mid-morning before peak heat; never leave the dog in the van in the Mojave in July — this stop only works early in the day or with someone staying with the dog and A/C running.",
              "name": "Planet Fitness - Victorville, CA",
              "address": "12353 Mariposa Rd, Victorville, CA 92395",
              "lat": 34.4877,
              "lon": -117.3212,
              "milesFromStop": 32,
              "open24h": "yes"
            },
            "overnight": [
              {
                "type": "truck stop",
                "name": "TA Travel Center Barstow",
                "location": "2930 Lenwood Rd, Barstow, CA 92311 (I-15 Exit 178)",
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Large truck stop (300+ truck spaces), showers, Black Bear Diner, laundry, and a designated PET AREA. Park in the auto/RV area away from truck lanes; idling reefers are loud. Verify RV overnight rules at the desk on arrival.",
                "lat": 34.8492,
                "lon": -117.0855
              },
              {
                "type": "truck stop",
                "name": "Flying J Travel Center Barstow",
                "location": "2611 Fisher Blvd, Barstow, CA 92311",
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Overnight parking, reservable showers, laundry, Wi-Fi. Good T1N-friendly backup near the Lenwood/Outlets exit. Pilot Travel Center at 2591 Commerce Pkwy is a third option (only ~30 public spaces — arrive early).",
                "lat": 34.8497,
                "lon": -117.0902
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter #1879 Barstow",
                "location": "621 Montara Rd, Barstow, CA 92311, (760) 252-5000",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Reports conflict: some recent visitors report 'no overnight parking' signage, others say security directs RVs to the gravel lot with permission. CALL the store the day you arrive (760-252-5000) and check in with security; policy is in flux. 24-hour security patrols reported.",
                "lat": 34.8862,
                "lon": -117.0479
              }
            ],
            "dogPotty": "TA Barstow has a designated pet area on-site. At Walmart, use the dirt/gravel perimeter of the lot. Ground note: Mojave asphalt and gravel stay scorching well after sunset in July — potty walks at dawn and after dark only; carry water; watch for goathead thorns and broken glass in dirt lots.",
            "cautions": "GRADE: Cajon Pass on I-15 — summit 4,190 ft with sustained 6% grades. Climbing northbound in a T1N in July: watch coolant/trans temps, A/C off on the steepest pull if temps climb, expect slow going in the truck lanes. The descent into the Victorville side is milder but still use lower gears rather than brakes. HEAT: Barstow in July routinely hits 100-108F; the van is uninhabitable for the dog without ventilation — travel and errands early morning, park nose-out toward any breeze, use all vents/fans overnight (lows only drop to ~70-75F). Never leave the dog unattended in the van midday. Fuel and water up in Barstow before continuing east on I-40 — long empty desert stretches follow."
          },
          {
            "kind": "overnight",
            "name": "Needles",
            "state": "CA",
            "lat": 34.848,
            "lon": -114.614,
            "driveFromPrevHours": 2.3,
            "driveFromPrevMiles": 145,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Needles. Nearest is Planet Fitness Bullhead City, AZ (3699 AZ-95 Suite 660, ~25-30 mi north via Needles Hwy/AZ-95) - a detour, or simply wait for the Kingman club tomorrow (~70 mi). Plan a truck-stop shower or skip a day.",
              "name": "Planet Fitness - Bullhead City, AZ (nearest)",
              "address": "3699 AZ-95 Suite 660, Bullhead City, AZ 86442",
              "lat": 35.085,
              "lon": -114.596,
              "milesFromStop": 28,
              "open24h": "unknown"
            },
            "overnight": [
              {
                "type": "truck stop",
                "name": "Pilot Travel Center",
                "location": "W Broadway / J St area at I-40 (Needles, CA); Love's Travel Stop is at the same interchange up the hill",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Pilot chain policy welcomes free overnight RV/van parking; check in with staff on arrival. 24h restrooms, fuel, food. Love's next door is the backup. Do NOT fuel up here if avoidable - CA desert fuel prices are extreme; Arizona fuel is much cheaper 25 mi ahead.",
                "lat": 34.839,
                "lon": -114.632
              },
              {
                "type": "truck stop",
                "name": "Love's Travel Stop",
                "location": "Same I-40 interchange as the Pilot, Needles, CA",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Chain generally allows one-night van/RV parking; confirm with staff. Paid fallback if lots are full: Needles Marina Resort or Needles KOA on the Colorado River.",
                "lat": 34.84,
                "lon": -114.63
              }
            ],
            "dogPotty": "Dirt/gravel margins around the truck-stop lot perimeter; better option is the grassy Colorado River access at Jack Smith Memorial Park (~2 mi east) - go at dawn or after dark ONLY.",
            "cautions": "EXTREME DOG-HEAT PROTOCOL: Needles is routinely the hottest town in America in July - highs 110-120F, overnight lows can stay near 90F. Never leave the dog in the van even for minutes; pavement will burn paws from mid-morning until well after sunset - potty walks at dawn/late night on dirt, carry water constantly, watch for heatstroke signs. Run engine/AC or find shade+ventilation for any midday stop. VAN: the Barstow-Needles run crosses empty Mojave desert (Ludlow is the only real services stop, ~52 mi in) - top off fuel and water in Barstow, expect long cell-signal gaps between Ludlow and Needles. T1N cooling system will be working hard; drive early morning. Consider a swim spot on the Colorado River to cool the dog."
          },
          {
            "kind": "overnight",
            "name": "Kingman",
            "state": "AZ",
            "lat": 35.208,
            "lon": -114.033,
            "driveFromPrevHours": 1.2,
            "driveFromPrevMiles": 70,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Kingman, AZ",
              "address": "3911 N Stockton Hill Rd, Kingman, AZ 86409",
              "lat": 35.243,
              "lon": -114.037,
              "milesFromStop": 3,
              "open24h": "no",
              "note": "Open 24h Mon-Thu only; Fri closes 9pm, Sat-Sun 7am-7pm. Phone (928) 263-6446. Plan workout/shower timing around the weekend hours."
            },
            "overnight": [
              {
                "type": "Walmart",
                "name": "Walmart Supercenter #2051",
                "location": "3396 N Stockton Hill Rd, Kingman, AZ 86409 (about 0.5 mi from the Planet Fitness)",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Multiple RV sources report manager-verified overnight OK, BUT a Kingman local ordinance restricting overnight parking in retail lots (fines reported up to $250) has been reported - ask store management the same day and have a backup. Restrooms during store hours only.",
                "lat": 35.238,
                "lon": -114.036
              },
              {
                "type": "truck stop",
                "name": "Love's Travel Stop / TA-Petro Kingman",
                "location": "I-40 exit 53 area, E Andy Devine Ave, Kingman, AZ",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Truck-stop cluster on the east side of town; chains generally allow one-night van parking - confirm with staff. 24h restrooms and showers (paid) as backup if PF is closed.",
                "lat": 35.201,
                "lon": -113.984
              }
            ],
            "dogPotty": "Desert-scrub strip along the Walmart lot edge for quick trips; better walk at Centennial Park (3333 Harrison St, grass + shade) morning or evening. Kingman at 3,300 ft is cooler than Needles but July highs are still ~100F - same paw/heat rules apply.",
            "cautions": "GRADE: I-40 east from the Colorado River climbs ~2,800 ft over ~40 mi (roughly 500 ft to 3,300 ft) in one long sustained pull through open desert - do it in the cool early morning, keep the T1N out of high gear, watch coolant temp, and turn the cabin AC off on the steepest sections if the gauge creeps. No services between Needles and the Kingman outskirts except Yucca-area exits; cell coverage is patchy. Watch for strong gusty crosswinds on the high-profile van across the Sacramento Valley stretch."
          },
          {
            "kind": "overnight",
            "name": "Flagstaff",
            "state": "AZ",
            "lat": 35.1983,
            "lon": -111.6513,
            "driveFromPrevHours": 2.4,
            "driveFromPrevMiles": 148,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Flagstaff (East), AZ",
              "address": "4650 US Hwy 89, Ste B-2, Flagstaff, AZ 86004 (Flagstaff Mall area), (928) 326-2990",
              "lat": 35.2352,
              "lon": -111.5853,
              "milesFromStop": 6,
              "open24h": "no",
              "note": "This is the real (and only) Flagstaff club. Not fully 24h: open 24 hours Mon-Thu, Fri midnight-10pm, Sat-Sun 5am-9pm. Plan showers accordingly on a weekend. It sits right off US-89 on the NE side of town, an easy detour when rolling in on I-40 east."
            },
            "overnight": [
              {
                "type": "National Forest dispersed camping",
                "name": "Forest Road 171 (Wing Mountain area), Coconino National Forest",
                "location": "I-40 exit 185 (Bellemont), right on Transwestern Rd, left on Brannigan Park Rd 0.8 mi, right onto FR 171; sites begin ~1.1 mi in. ~13 mi west of Flagstaff, ~7,000 ft",
                "lat": 35.27,
                "lon": -111.83,
                "restroom": false,
                "allowsOvernight": "yes",
                "notes": "Free, legal, abundant dispersed camping, 14-day limit. Wide, well-maintained dirt road with countless pine-forest sites - fine for a T1N Sprinter in dry weather. No water/trash/restrooms; pack out everything. Logging trucks from ~7am; area sees prescribed burns - check current fire restrictions with Flagstaff Ranger District (928) 526-0866. Note: since May 2023 the Forest Service closed many dispersed areas immediately ringing Flagstaff city, so use established corridors like FR 171/FR 222 off US-180. Conveniently, you pass exit 185 on the way in from Kingman."
              },
              {
                "type": "Cracker Barrel lot",
                "name": "Cracker Barrel #297 Flagstaff",
                "location": "2400 E Lucky Ln, Flagstaff, AZ 86004, off I-40 exit 198",
                "lat": 35.196,
                "lon": -111.616,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Historically RV/van friendly, but Flagstaff passed a city ordinance banning overnight camping in parking lots within city limits, and recent reports say enforcement/restrictions are tightening. Both Flagstaff Walmarts now prohibit overnighting. Call ahead or default to FR 171 - the forest option is better anyway (free, legal, cool, quiet)."
              }
            ],
            "dogPotty": "FR 171 dispersed sites are open ponderosa forest with endless pine-needle ground for the dog right at the van door - one of the best dog overnights of the whole trip. In town, Bushmaster Park (3150 N Alta Vista Dr) has a fenced dog park a few minutes from the Planet Fitness.",
            "cautions": "VAN/GRADE: I-40 east from Kingman is a long, steady ~3,300 ft to ~7,300 ft climb over 140+ miles (notable pulls past Seligman and up to the Williams/Parks summit ~7,300 ft before Flagstaff). The T1N will run hot in July - watch coolant temp, drop a gear, run 55-60, and consider climbing in the cooler morning. DOG/HEAT: this leg is the payoff - leave Kingman early (Kingman lows ~75F, highs 100F+) and by Flagstaff you are at 7,000 ft with highs only 80-85F and cool nights; overnight at FR 171 (~7,000 ft) is genuinely cool for the dog. WEATHER: July monsoon - afternoon thunderstorms with lightning and heavy rain are near-daily; get off dirt forest roads before storms (mud/ruts) and don't shelter under lone pines. Check fire restrictions - forest closures possible in extreme fire danger.",
            "sources": [
              "https://www.planetfitness.com/gyms/flagstaff-east-az/",
              "https://www.yelp.com/biz/planet-fitness-flagstaff",
              "https://www.campendium.com/forest-road-171",
              "https://thedyrt.com/camping/arizona/wing-mountain-dispersed-camping",
              "https://tmbtent.com/flagstaff-dispersed-camping/",
              "https://weretherussos.com/free-rv-camping-in-flagstaff-arizona/",
              "https://www.rvparky.com/location/cracker-barrel-flagstaff-297",
              "https://www.parkadvisor.com/us/arizona/flagstaff/322332/Flagstaff+Walmart+Supercenter",
              "https://www.tripadvisor.com/ShowTopic-g60971-i529-k14310023-Free_camping_in_Flagstaff_area-Flagstaff_Arizona.html"
            ]
          },
          {
            "kind": "overnight",
            "name": "Holbrook, AZ",
            "state": "AZ",
            "lat": 34.9022,
            "lon": -110.1587,
            "driveFromPrevHours": 1.4,
            "driveFromPrevMiles": 92,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Holbrook. Nearest is Planet Fitness Flagstaff (East), 4650 US Hwy 89 Ste B-2, Flagstaff, AZ 86004, ~90 mi west (24h Mon-Thu) - do your workout/shower in Flagstaff BEFORE departing this morning. Next PF eastbound is Albuquerque.",
              "name": "Planet Fitness - Flagstaff (East), AZ",
              "address": "4650 US Hwy 89, Ste B-2, Flagstaff, AZ 86004",
              "lat": 35.2306,
              "lon": -111.5859,
              "milesFromStop": 90,
              "open24h": "yes"
            },
            "overnight": [
              {
                "type": "Walmart",
                "name": "Walmart Supercenter Holbrook",
                "location": "2222 Navajo Blvd, Holbrook, AZ 86025 (just off I-40 exit 289)",
                "lat": 34.9295,
                "lon": -110.1449,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "RVer reports say overnight parking is allowed (slight slant in lot, quiet at night, height-restricted entrances keep semis out) - but policy is store-manager dependent, so ask inside on arrival. Restrooms during store hours only."
              },
              {
                "type": "rest area",
                "name": "Painted Cliffs / I-40 corridor rest areas",
                "location": "AZ I-40 eastbound rest areas are sparse near Holbrook; the next reliable one is the Painted Cliffs Welcome Center at the NM line (~70 mi east). Treat Walmart as the primary Holbrook overnight.",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Backup only - pushes you past Holbrook. Arizona rest areas generally permit overnight parking in a single spot but have periodic closures; verify status before relying on it."
              }
            ],
            "dogPotty": "Gravel/dirt strips on the perimeter of the Walmart lot; better option is Hunt Park (Florida St, Holbrook, ~1 mi) with real grass. Bonus for the dog: Petrified Forest NP (25 min east) is one of the most dog-friendly national parks - leashed dogs allowed on ALL paved trails and overlooks ('Bark Ranger' program). Walk the dog there early morning before pavement heats.",
            "cautions": "JULY HEAT: high desert ~5,000 ft, highs near 95F with brutal sun - never leave the dog in the van midday; asphalt in the Petrified Forest can burn paws by 10am, do park trails before ~9:30am. Monsoon season: sudden afternoon thunderstorms with lightning, gusty outflow winds and brief dust storms hit the tall, slab-sided T1N hard on I-40 - drive mornings. Road: Flagstaff->Holbrook is a gradual ~2,000 ft descent, no severe grades; watch strong crosswinds on the open plateau."
          },
          {
            "kind": "overnight",
            "name": "Gallup, NM",
            "state": "NM",
            "lat": 35.5281,
            "lon": -108.7426,
            "driveFromPrevHours": 1.5,
            "driveFromPrevMiles": 95,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Gallup (searches confirm none; local gyms are Anytime Fitness etc.). Nearest PFs are Farmington, NM (~115 mi north, off-route) or Albuquerque (~140 mi east, tomorrow's destination with a 24h club) - plan a rest day here and hit PF Albuquerque on arrival tomorrow.",
              "open24h": "unknown"
            },
            "overnight": [
              {
                "type": "Walmart",
                "name": "Gallup Walmart Supercenter",
                "location": "1650 W Maloney Ave, Gallup, NM 87301 (I-40 exit 20)",
                "lat": 35.5293,
                "lon": -108.7758,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Multiple RVer reports (RVParky/Campendium/ParkAdvisor) say free overnight parking is allowed with 24/7 security patrols and good lighting. Downsides: lot fills with RVs/trucks, freeway noise, occasional panhandlers - lock up and keep the dog inside at night. Still call the store (505-722-2296) or ask the manager to confirm."
              },
              {
                "type": "welcome center / rest area",
                "name": "New Mexico Welcome Center (Manuelito), I-40 EB near AZ line",
                "location": "I-40 eastbound ~exit 22 area west of Gallup",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "NM welcome centers/rest areas have restrooms and generally tolerate overnight parking for safety rest, but posted limits vary - verify signage on site. Backup to the Walmart."
              },
              {
                "type": "truck stop",
                "name": "TA / Pilot travel centers, Gallup",
                "location": "I-40 exits 16/20, Gallup, NM",
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Standard free truck-stop overnighting in the auto/RV rows; noisy but 24h restrooms and fuel. Verify with the desk."
              }
            ],
            "dogPotty": "Dirt/gravel margins around the Walmart lot for quick breaks; Red Rock Park (~10 min east, Church Rock) has open trails for a real morning walk with spectacular sandstone cliffs - go early, carry water for the dog.",
            "cautions": "Elevation ~6,500 ft: July highs mid-80s to low-90s with intense UV; monsoon storms most afternoons (lightning, sudden downpours, arroyo flash flooding - never walk the dog in a wash). Van: I-40 through here is rolling high plateau, no steep grades yet, but tomorrow you cross the Continental Divide (7,275 ft, near Thoreau ~30 mi east) - a long steady climb; watch T1N coolant temps and use lower gear on the descents. Strong gusty crosswinds common near the AZ/NM line."
          },
          {
            "kind": "overnight",
            "name": "Albuquerque, NM",
            "state": "NM",
            "lat": 35.0844,
            "lon": -106.6504,
            "driveFromPrevHours": 2.2,
            "driveFromPrevMiles": 139,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Albuquerque (Louisiana Plaza)",
              "address": "7200 Montgomery Blvd NE, Albuquerque, NM 87109",
              "lat": 35.1301,
              "lon": -106.5655,
              "milesFromStop": 8,
              "open24h": "yes",
              "note": "Open 24 hours Mon-Thu (reduced weekend hours). Albuquerque has 7+ PF clubs (Coors Blvd NW, Eubank, Alameda, South Coors, Gibson, Irving) so one is within a few miles of any overnight spot - workout + shower easy here."
            },
            "overnight": [
              {
                "type": "truck stop",
                "name": "RT 66 Travel Center (Route 66 Casino)",
                "location": "I-40 exit 140, ~14 mi west of downtown Albuquerque (Laguna Pueblo land)",
                "lat": 35.0329,
                "lon": -106.8862,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "RVer consensus (ParkAdvisor/CasinoCamper): free overnight parking on the TRAVEL CENTER side; the casino lot itself is posted NO OVERNIGHT - stay on the truck-stop side. 24h restrooms, fuel, food (Dairy Queen), casino next door. Best free option in metro ABQ; verify at the fuel desk."
              },
              {
                "type": "Walmart",
                "name": "Albuquerque-area Walmart Supercenters",
                "location": "Multiple, e.g. 400 Eubank Blvd SE / Coors Blvd NW",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Big-city Walmarts here are hit-or-miss and several ABQ lots are posted no-overnight (city ordinance pressure). Must ask the specific store manager - do not assume."
              },
              {
                "type": "Cracker Barrel",
                "name": "Cracker Barrel Albuquerque #617",
                "location": "5200 San Antonio Dr NE, Albuquerque, NM (I-25 x San Antonio)",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Conflicting reports: RVParky lists it as no longer allowing overnight, but May 2026 reviews mention rigs staying. Call ahead; backup only."
              }
            ],
            "dogPotty": "At RT 66 Travel Center: dirt/scrub areas behind the truck lot (watch for goatheads/broken glass, and rattlesnakes at dusk). In town, the North Domingo Baca Dog Park (~2 mi from the Montgomery PF) is fenced with shade - good evening off-leash run once temps drop below ~85F.",
            "cautions": "JULY: ABQ sits at ~5,300 ft, highs 90-95F - pavement scorches paws midday; walk the dog before 9am/after 8pm, and never leave it in the van (interior can exceed 130F in minutes even at altitude). Daily monsoon threat: violent afternoon thunderstorms, lightning, and severe outflow gusts that shove a tall T1N around - plan the Gallup->ABQ leg for morning. Van/grades: Continental Divide summit 7,275 ft ~30 mi east of Gallup (long steady climb - watch coolant temp), then a net ~2,000 ft descent to the Rio Puerco valley; the final drop down Nine Mile Hill into Albuquerque is a sustained downgrade - downshift the T1N rather than riding the brakes."
          },
          {
            "kind": "overnight",
            "name": "Truth or Consequences, NM",
            "state": "NM",
            "lat": 33.1284,
            "lon": -107.2528,
            "driveFromPrevHours": 2.3,
            "driveFromPrevMiles": 150,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Socorro or Truth or Consequences. Nearest club is Planet Fitness Las Cruces (El Paseo), 1300 El Paseo Rd, ~75 mi south on I-25 (tomorrow's stop) — open 24 hours. Plan on hitting it on arrival in Las Cruces; T-or-C's famous hot-springs bathhouses are a cheap paid-shower fallback in town.",
              "name": "Planet Fitness Las Cruces (El Paseo)",
              "address": "1300 El Paseo Rd, Las Cruces, NM 88001",
              "lat": 32.2965,
              "lon": -106.7714,
              "milesFromStop": 75,
              "open24h": "yes"
            },
            "overnight": [
              {
                "type": "Walmart lot",
                "name": "Walmart Supercenter #4341",
                "location": "2001 H.R. Ashbaugh Dr, Truth or Consequences, NM 87901 (just off I-25 exit 79)",
                "lat": 33.1518,
                "lon": -107.2405,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Campendium/RVParky reviewers report overnight RV parking allowed; lot is covered by solar-panel canopies — check clearance for the Sprinter's roof height before pulling under, or park in the uncovered perimeter. Call (575) 894-0343 to confirm with management. Restrooms during store hours only."
              },
              {
                "type": "BLM dispersed",
                "name": "Monticello Road / Rio Grande dispersed camping (Elephant Butte area)",
                "location": "Monticello Rd pull-offs and riverbank sites near Elephant Butte, NM, ~10-15 min NE of T-or-C",
                "lat": 33.19,
                "lon": -107.21,
                "restroom": false,
                "allowsOvernight": "yes",
                "notes": "Free BLM dispersed camping, 14-day limit, established fire rings; reviewers call it 'perfect for van life.' No water, toilets, or trash service. Note: Elephant Butte Lake State Park itself is a PAID campground — the free spots are the BLM pull-offs outside it. Dirt roads — fine for a T1N in dry weather, avoid after monsoon rain."
              },
              {
                "type": "Rest area (en-route option)",
                "name": "Fort Craig Rest Area, I-25 southbound MM 114",
                "location": "I-25 SB mile marker 114, between Socorro and T-or-C",
                "lat": 33.6866,
                "lon": -106.9973,
                "restroom": true,
                "allowsOvernight": "yes",
                "notes": "NMDOT rest area: restrooms, water, vending, covered picnic tables. Overnight parking allowed with 24-hour limit, no tents. Good fallback if you want to stop earlier (~1.8 h from ABQ) instead of pushing to T-or-C."
              }
            ],
            "dogPotty": "Walmart lot has desert scrub strips at the perimeter; at the Monticello Rd BLM sites the dog has open desert and riverbank. Rotary Park on the Rio Grande in T-or-C is a good grassy walk. Watch for goathead thorns and rattlesnakes in the scrub.",
            "cautions": "JULY HEAT: T-or-C runs mid-90s F afternoons — never leave the dog in the van; the elevation drop from ABQ (5,300 ft) to T-or-C (4,250 ft) means hotter nights than you've had. Walk the dog early morning/after sunset; asphalt burns paws by 10am. Sparse services: Socorro to T-or-C is ~75 mi of empty desert on I-25 — top off fuel/water in Socorro. Grades on I-25 are long but gentle; no steep-grade concern for the T1N, but watch coolant temps climbing out of the Rio Grande valley in afternoon heat. Afternoon monsoon storms possible in July — dust and sudden downpours."
          },
          {
            "kind": "overnight",
            "name": "Las Cruces, NM",
            "state": "NM",
            "lat": 32.3199,
            "lon": -106.7637,
            "driveFromPrevHours": 1.2,
            "driveFromPrevMiles": 75,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness Las Cruces (El Paseo)",
              "address": "1300 El Paseo Rd, Las Cruces, NM 88001",
              "lat": 32.2965,
              "lon": -106.7714,
              "milesFromStop": 2,
              "open24h": "yes",
              "note": "Open 24 hours daily, (575) 524-7867. Second club at 1100 N Telshor Blvd (24h Mon-Thu, limited weekend hours) as backup. Workout + shower here on arrival."
            },
            "overnight": [
              {
                "type": "Walmart lot",
                "name": "Walmart Supercenter (Walton Blvd)",
                "location": "571 Walton Blvd, Las Cruces, NM 88001 (off I-25 exit 3 / US-70)",
                "lat": 32.3121,
                "lon": -106.7457,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Closest Walmart to both PF clubs. Overnight permission is per-store-manager in Las Cruces — call ahead to confirm; park at lot edge away from cart corrals. Restrooms during store hours."
              },
              {
                "type": "Cracker Barrel lot",
                "name": "Cracker Barrel Las Cruces",
                "location": "2340 S Triviz Dr, Las Cruces, NM 88001 (off I-25 exit 1, University Ave)",
                "lat": 32.2828,
                "lon": -106.7534,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Cracker Barrels generally welcome RVs in designated spots; ask the manager and buy breakfast. Restrooms during restaurant hours only. ~1.5 mi from the El Paseo PF."
              },
              {
                "type": "BLM dispersed",
                "name": "Sierra Vista Trailhead dispersed area (Organ Mountains-Desert Peaks NM)",
                "location": "End of Dripping Springs Rd corridor / Soledad Canyon area, ~12 mi east of Las Cruces",
                "lat": 32.3167,
                "lon": -106.5983,
                "restroom": false,
                "allowsOvernight": "likely",
                "notes": "Free BLM camping popular with vanlifers at the base of the Organ Mountains; cooler and quieter than town lots, gravel access road manageable for a T1N. Verify current dispersed-camping rules with the BLM Las Cruces District office — some trailheads in the monument restrict overnight parking."
              }
            ],
            "dogPotty": "Young Park (850 S Walnut St) and the Triviz Trail are close to both lots for real dog walks; desert margins at the BLM site. La Llorona dog park along the Rio Grande if the dog needs off-leash time — go at dawn.",
            "cautions": "RIO GRANDE VALLEY HEAT RETURNS: Las Cruces hits 95-100F in July and stays warm past sunset at 3,900 ft. This is dangerous dog territory — dawn walks only, shade-park the van, run the fan, and do the PF session midday so the van (with dog inside, windows cracked, is NOT safe — take the dog's schedule into account: gym at dawn or after dark when the dog can wait in a <85F van). No steep grades into town; I-25 descent into the Mesilla Valley is gradual. Afternoon monsoon storms with blowing dust possible on I-25/I-10."
          }
        ],
        "rejoinDrive": {
          "hours": 0.8,
          "miles": 45,
          "note": "Las Cruces -> El Paso, TX via I-10 East. Flat, fast desert interstate; rejoins the main route at El Paso. July heat 95-100F the whole way — carry water for the dog, and note the Border Patrol checkpoint on this corridor. No PF stop needed en route; El Paso (main route) has multiple 24h clubs."
        }
      }
    ]
  },
  {
    "id": "inland",
    "title": "The Return Leg: Gulf Coast I-10 vs Inland I-35/I-30/I-40",
    "question": "Run home from Brownsville along the humid, hurricane-season Gulf Coast on I-10, or swing inland through Austin-Dallas-Little Rock-Memphis on I-35/I-30/I-40?",
    "fromPrefix": "Brownsville / Starbase",
    "toPrefix": "Franklin, TN",
    "recommendation": "Take the CURRENT Gulf Coast route in July. The hurricane argument against it is weaker than it sounds — only about 10% of historical Gulf hurricane landfalls happen before August (the season peaks around September 10), so in July it reduces to a daily NHC-outlook check with I-10's built-in escape routes north. What you get in exchange is decisive for this specific trip: a Planet Fitness shower and AC every single day (versus two sweltering PF-less nights in Kingsville and Pleasanton right out of the gate), the easiest and most proven free overnights of the whole trip, and the mechanically kindest driving for an aging T1N — flat, steady cruising at 92-95F instead of idling through San Antonio-Austin Capital Express construction traffic at 100F+, which is exactly the heat-soak scenario that kills tired turbos, transmissions, and dash AC. Yes, the Gulf humidity is genuinely worse for sleeping (78-80F nights at 75%+ RH), but the inland route is hotter by the thermometer (Dallas 97-102F) and gives the humidity back in Arkansas and Memphis anyway — you don't escape the misery, you just relocate it, while giving up daily showers to do so. The ALTERNATE wins in three cases: (1) a named storm or NHC-flagged disturbance is actually in the western Gulf during your window — divert immediately, this route is the evacuation path; (2) the trip slips to August or September, when Gulf climatology flips from background noise to real risk and inland becomes the clear default; or (3) you decide mid-trip that city amenities — Austin/Dallas/Memphis food, dog parks, workable cafes, and Sprinter-capable shops — matter more to you than the daily shower and easy parking, and you're willing to time the I-35 stretch for dawn to spare the van.",
    "options": [
      {
        "id": "current",
        "label": "Gulf Coast I-10 (original)",
        "summary": "A flat, steady cruise along the Gulf rim with a Planet Fitness at every single overnight and proven truck-stop/Cracker Barrel parking. The price is the swampiest air of the whole trip — nights stay 78-80F at 75%+ humidity, which is miserable van sleeping with a dog — plus a theoretical (but in July, statistically small) tropical-weather exposure.",
        "stats": {
          "miles": 1172,
          "drivingDays": 11,
          "pfDays": 11,
          "noPfDays": 0,
          "typicalJulyHighF": "92-97 (heat index 105-115 with Gulf humidity)",
          "terrain": "Dead flat at near sea level from Brownsville to Meridian — zero grade stress, steady-state cruising that an aging T1N's cooling system and NAG1 transmission handle easily. Only real climbing is the Appalachian foothills on I-59/I-65 into Birmingham and Cullman (rolling 400-1,000 ft ridges, short 3-4% pulls) — trivial for a T1N even loaded.",
          "overnightEase": "easy"
        },
        "pros": [
          "PF EVERY day — a daily air-conditioned shower is the single biggest quality-of-life item in this heat, and this route never misses",
          "Overnight parking is the most proven of the whole trip: 24h truck stops and Cracker Barrels the entire corridor, few urban ordinances",
          "Mechanically kindest option for the T1N: flat, steady 60-65 mph cruising, almost no stop-and-go heat-soak; coastal highs (92-95F) are actually 3-5F cooler than Dallas/Waco",
          "Only one major metro to thread (Houston, skirted via Katy); short 50-135 mi days fit the 2-3h cap perfectly",
          "July hurricane landfall risk is genuinely low — only ~10% of historical Gulf hurricane strikes occur before August; the fear is mostly an August/September problem"
        ],
        "cons": [
          "The most oppressive humidity of the trip: Baton Rouge/Lafayette/Beaumont July RH ~73-77%, heat index 105-115F, and overnight lows near 80F with saturated air — hard on the dog and on sleep without shore-power AC",
          "Non-zero tropical exposure: even a garden-variety July tropical storm or a Gulf disturbance means torrential rain, flooded frontage roads, and a forced inland reroute — you must check the NHC outlook every morning",
          "Scenery and stimulation are thin: refinery flats and pine swamp for 800 miles; fewer big-city amenities, dog parks, or work-from-van infrastructure",
          "Afternoon thunderstorms are near-daily on the Gulf rim in July; expect wet dog walks and steamy post-rain air rather than relief",
          "TN rest areas ban overnight parking at the very end, so the last nights depend on Cracker Barrel/Walmart goodwill"
        ],
        "stops": [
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
          }
        ],
        "rejoinDrive": {
          "hours": 2,
          "miles": 120
        }
      },
      {
        "id": "alt",
        "label": "Inland I-35/I-30/I-40 via Austin–Memphis",
        "summary": "The city route: Austin, Dallas, Little Rock, and Memphis with excellent PF density, better food, dog parks, and work infrastructure — but it opens with two PF-less nights in small-town South Texas, threads the worst traffic corridor in Texas (I-35 with active Capital Express demolition closures), and its inland stretch is actually HOTTER by air temperature than the coast (Dallas averages 97F, Little Rock 95F).",
        "stats": {
          "miles": 1240,
          "drivingDays": 12,
          "pfDays": 10,
          "noPfDays": 2,
          "typicalJulyHighF": "95-102 (Dallas/Waco routinely 98-102; drier in central TX, but AR/Memphis heat index still 105+)",
          "terrain": "Flat coastal plain and blackland prairie through all of Texas — no grades at all. Gentle Ouachita foothill rollers on I-30 approaching Little Rock and rolling West Tennessee hills on I-40 (all under 800 ft, brief 3-4% pitches). The T1N threat here is not grades but heat-soak: stop-and-go I-35 traffic through San Antonio-Austin at 100F+ is genuinely harder on an aging turbo, transmission, and AC than any hill on either route.",
          "overnightEase": "moderate"
        },
        "pros": [
          "Zero tropical-weather exposure — if a storm does spin up in the Gulf, this route is already the evacuation path",
          "Central-Texas heat is drier (Dallas ~58% July RH vs Baton Rouge ~77%), so shade plus a vent fan works noticeably better for the dog, even at higher air temps",
          "Best amenities of either option: Austin/Dallas/Memphis food, dog parks, coffee/work-from-van infrastructure, and dense PF coverage from San Antonio onward (10 of 12 nights)",
          "Texarkana welcome center is a confirmed legal overnight, and the Sarita checkpoint is routine — legal fixed checkpoint, all northbound vehicles stop, K-9 walk-around, no issue with a leashed calm dog and ID ready",
          "More interesting driving and more escape hatches: hospitals, Mercedes/Sprinter-capable shops, and parts availability in three major metros if the T1N acts up"
        ],
        "cons": [
          "Two consecutive PF-less nights right at the start (Kingsville, Pleasanton) — no shower, no AC refuge, in 98-103F South Texas heat",
          "I-35 San Antonio-Austin is the most congested corridor in Texas, with Capital Express demolition and nightly main-lane closures active through Austin in 2026 — idling an aging T1N in 100F stop-and-go is the route's biggest mechanical risk",
          "It is HOTTER by the thermometer: Dallas averages 97F and peaks over 100F; you trade swamp air for oven air, and East TX/Arkansas/Memphis give you the humidity back anyway (heat index 105+)",
          "Overnights are shakier: several stops are Walmart/Cabela's/Cracker Barrel [verify] in big metros where overnight-parking ordinances and lot enforcement are far more common than on the rural Gulf corridor",
          "Slightly longer (~1,240 mi, 12 days) and three metro traffic gauntlets (San Antonio bypass, Austin, Dallas) versus one"
        ],
        "stops": [
          {
            "kind": "overnight",
            "name": "Kingsville",
            "state": "TX",
            "lat": 27.5159,
            "lon": -97.8561,
            "driveFromPrevHours": 2.1,
            "driveFromPrevMiles": 118,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Kingsville (local option is FIT24 Gym). Nearest PF is Planet Fitness Corpus Christi (Annaville), 11330 Leopard St, Corpus Christi, TX 78410 - about 32 mi north and directly ON tomorrow's route up US-77/I-69E, so plan the workout+shower as the first stop of the next morning.",
              "name": "Planet Fitness - Annaville (Corpus Christi), nearest",
              "address": "11330 Leopard St, Corpus Christi, TX 78410",
              "lat": 27.8486,
              "lon": -97.607,
              "milesFromStop": 32,
              "open24h": "unknown"
            },
            "overnight": [
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter #442",
                "location": "1133 E General Cavazos Blvd, Kingsville, TX 78363 (361-595-4146)",
                "lat": 27.49,
                "lon": -97.848,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Multiple recent RVer reports of managers granting overnight permission; described as welcoming for boondockers - park at lot edge near the gas station. Ask customer service manager on arrival. Restrooms during store hours only."
              }
            ],
            "dogPotty": "Grass strips around the Walmart lot perimeter; better option is Dick Kleberg Park (E Escondido Rd, 1 mi south) with large grass fields for a proper evening walk.",
            "cautions": "US-77/I-69E Border Patrol checkpoint at Sarita (~45 mi south of Kingsville) - legal, all vehicles stop, expect a K-9 sniff; keep the dog leashed/calm and windows workable. JULY HEAT 98-103F with Gulf humidity: never leave the dog in the van, walk only early morning/after dark, asphalt burns paws well into the evening. Terrain is dead flat - no grade concerns for the T1N, but watch coolant temp idling in heat and expect strong coastal crosswinds on the open King Ranch stretch."
          },
          {
            "kind": "overnight",
            "name": "Pleasanton",
            "state": "TX",
            "lat": 28.9672,
            "lon": -98.4786,
            "driveFromPrevHours": 2.2,
            "driveFromPrevMiles": 127,
            "planetFitness": {
              "available": false,
              "note": "No Planet Fitness in Pleasanton (local alternatives: Anytime Fitness, Pleasanton Athletic Center). Do the PF stop en route: Planet Fitness Annaville, 11330 Leopard St, Corpus Christi is ~32 mi into today's drive right on US-77 - workout+shower mid-morning, then continue I-37/US-281 north. Nearest PF beyond that is San Antonio's south side (~30 mi north of Pleasanton).",
              "name": "Planet Fitness - Annaville (en-route stop)",
              "address": "11330 Leopard St, Corpus Christi, TX 78410",
              "lat": 27.8486,
              "lon": -97.607,
              "milesFromStop": 95,
              "open24h": "unknown"
            },
            "overnight": [
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter #757",
                "location": "2151 W Oaklawn Rd, Pleasanton, TX 78064 (830-569-3879)",
                "lat": 28.972,
                "lon": -98.507,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "RVer reports: management confirmed overnight OK by phone; quiet lot near garden/automotive side. Call ahead or ask the manager on arrival. Restrooms during store hours."
              }
            ],
            "dogPotty": "Grass margins around the Walmart lot; Atascosa River Park (River Park Dr, ~2 mi east off TX-97) has shaded grass and walking paths for the evening potty walk.",
            "cautions": "Route note: take US-77/I-69E north to Calallen, then I-37 N and US-281 through Three Rivers - divided highway the whole way, the better van corridor (avoids two-lane US-281 through Falfurrias and its checkpoint, since the Sarita checkpoint was cleared yesterday). Refinery/truck traffic around Three Rivers. JULY HEAT 98-103F inland, hotter than the coast - shade parking, vent fan, dog walks at dawn/after dark only. Flat-to-gently-rolling brush country, no steep grades."
          },
          {
            "kind": "overnight",
            "name": "Schertz (San Antonio NE side)",
            "state": "TX",
            "lat": 29.5622,
            "lon": -98.2697,
            "driveFromPrevHours": 1.3,
            "driveFromPrevMiles": 63,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Schertz",
              "address": "3820 FM 3009 Ste 140, Schertz, TX 78154 (210-566-4511)",
              "lat": 29.59,
              "lon": -98.273,
              "milesFromStop": 1.5,
              "open24h": "yes",
              "note": "Member reviews report this club is 24 hours - ideal for an early or late shower; confirm current hours by phone. Backup 24h club: Planet Fitness Universal City, 1705 Pat Booker Rd Ste 216, ~5 mi southwest."
            },
            "overnight": [
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter #3391",
                "location": "6102 FM 3009, Schertz, TX 78154 (210-651-8217)",
                "lat": 29.601,
                "lon": -98.278,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Conflicting reports: some RVers were directed to park by the garden center and stayed fine, others report overnight not allowed. Call 210-651-8217 before arrival. It sits 1.5 mi up FM 3009 from the Planet Fitness and right off I-35 for a fast northbound exit - exactly the quick-transit NE-side overnight wanted. Fallback: truck stops on the I-35 NE corridor toward New Braunfels."
              }
            ],
            "dogPotty": "Landscaped grass islands around the Walmart/FM 3009 retail lots; Schertz's Pickrell Park (Aero Ave, ~2 mi) has big shaded grass areas if a real walk is needed before dark.",
            "cautions": "Skirt San Antonio: from Pleasanton take TX-536/I-37 N then Loop 1604 E around the east side (or I-410 E to I-35 N) - avoids downtown since SA was already visited southbound. Urban merge traffic on 1604/I-35; time arrival outside 4-6 pm rush. JULY HEAT ~100F: shaded parking is scarce in big-box lots, run the vent fan and do dog walks after sunset. No steep grades - gentle Balcones escarpment rollers only."
          },
          {
            "kind": "overnight",
            "name": "Buda / South Austin (Cabela's corridor)",
            "state": "TX",
            "lat": 30.0785,
            "lon": -97.8244,
            "driveFromPrevHours": 1.2,
            "driveFromPrevMiles": 62,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Austin (Slaughter Lane)",
              "address": "1807 W Slaughter Ln, Austin, TX 78748",
              "lat": 30.1735,
              "lon": -97.8114,
              "milesFromStop": 7,
              "open24h": "yes",
              "note": "24-hour club ~7 mi north of the Buda overnight, just off I-35 via Slaughter Ln. Backup 24h clubs: Planet Fitness S I-35 (6425 S I-35 Ste 200, Austin 78744) and W Gate Blvd (6800 W Gate Blvd Ste 106, Austin 78745). Round Rock's club (200 W Palm Valley Blvd) is also 24h, but the overnight situation there is worse."
            },
            "overnight": [
              {
                "type": "Cabela's lot",
                "name": "Cabela's Buda #012",
                "location": "15570 S IH-35, Buda, TX 78610 (I-35 exit 220)",
                "lat": 30.0785,
                "lon": -97.8244,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Long-running, well-known free overnight spot on iOverlander/RVParky; large lot, other RVs/vans usually present. Buda technically has an ordinance against it but store staff report never seeing anyone run off. Call the store to confirm and park in the designated RV area at the lot edge. Restrooms during store hours only. Round Rock rejected as the alternative: city ordinance bans overnight lot camping and both Round Rock Walmarts have police-assisted eviction reports."
              },
              {
                "type": "Cracker Barrel lot (backup)",
                "name": "Cracker Barrel Round Rock",
                "location": "2350 N I-35, Round Rock, TX 78681 (I-35 exit 254)",
                "lat": 30.5388,
                "lon": -97.6867,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Backup only if you must overshoot to the north side: 6 marked RV spaces, 12-hour max, manager approval required (512-218-0822). Round Rock city ordinance prohibits overnight camping, so approval is not guaranteed. Restrooms during restaurant hours. PF Round Rock (200 W Palm Valley Blvd, 24h) is 2 mi away."
              }
            ],
            "dogPotty": "Grass strips and landscaped islands ring the Cabela's Buda lot; Historic Stagecoach Park (880 Main St, Buda, ~2 mi) has shaded trails for a proper evening walk. JULY: asphalt lot will exceed paw-burn temps until well after sunset — grass-only potty walks, dawn and post-9pm.",
            "cautions": "TRAFFIC, not grades, is the hazard: I-35 San Antonio-Austin is flat (no steep-grade concerns for the T1N) but is one of the most congested corridors in Texas, with heavy Capital Express construction, lane shifts, and narrow work-zone lanes from San Marcos through Austin. Depart NE San Antonio before 6:30am or between 9:30-11am; avoid 3-7pm, when the 62 mi can take 2.5+ hours — a stopped van in July sun is a dog heat emergency. Ending at Buda (exit 220) keeps you out of the downtown Austin construction zone. JULY HEAT: central TX highs 98-103F; never leave the dog in the van without AC running, do the PF workout+shower early morning. Austin proper enforces against vehicle dwelling downtown — stay on the Buda/far-south edge as planned.",
            "sources": [
              "https://www.planetfitness.com/clubs/tx/austin",
              "https://www.facebook.com/Planet.Fitness.1807WSlaughterLnAustinTX/",
              "https://www.planetfitness.com/gyms/austin-s-i-hwy-35-tx/",
              "https://www.planetfitness.com/gyms/austin-round-rock-tx/",
              "https://www.rvparky.com/location/cabelas-buda-tx-012",
              "https://www.parkadvisor.com/us/texas/buda/390015/Cabelas+Buda+TX+012",
              "https://ioverlander.com/places/60147-cabelas-rv-parking",
              "https://www.boondockersbible.com/learn/which-cabelas-allow-overnight-parking/",
              "https://www.rvparky.com/location/cracker-barrel-round-rock-i-35-exit-254",
              "https://www.allstays.com/c/Walmart/TX-Round-Rock-Wal-Mart-475.htm",
              "https://www.walmartlocator.com/no-park-walmarts/"
            ]
          },
          {
            "kind": "overnight",
            "name": "Waco",
            "state": "TX",
            "lat": 31.5493,
            "lon": -97.1467,
            "driveFromPrevHours": 1.7,
            "driveFromPrevMiles": 100,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Waco, TX",
              "address": "300 N Valley Mills Dr, Waco, TX 76710",
              "lat": 31.5405,
              "lon": -97.1858,
              "milesFromStop": 4,
              "open24h": "yes",
              "note": "Open and staffed 24/7. Roughly 4 mi west of downtown/I-35 via Valley Mills Dr; large strip-mall lot with room for a T1N Sprinter. Workout + shower before settling in for the night."
            },
            "overnight": [
              {
                "type": "truck stop",
                "name": "Flying J Travel Center #739",
                "location": "2409 S New Rd, Waco, TX 76711 (I-35 Exit 331)",
                "lat": 31.514,
                "lon": -97.157,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "24-hour truck stop with restrooms, showers, WiFi, and food. Truck stops routinely allow overnight parking; park in the RV/auto area away from the truck lanes and expect idling-reefer noise. Verify with staff on arrival."
              },
              {
                "type": "Cracker Barrel",
                "name": "Cracker Barrel Waco",
                "location": "4275 N I-35, Waco/Lacy Lakeview, TX 76705 (I-35 Exit 339)",
                "lat": 31.632,
                "lon": -97.1,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "iOverlander reports staff confirmed overnighting OK in the RV spots on the west side of the building, with good lighting and free WiFi - but Cracker Barrel policy is store-by-store, so call the manager ahead ((254) 799-4729). Restaurant restrooms available 6am-10pm only. One-night courtesy; buy a meal. Close to the highway, somewhat noisy."
              },
              {
                "type": "truck stop",
                "name": "Pilot Travel Center",
                "location": "8055 South I-35, Waco, TX 76706",
                "lat": 31.468,
                "lon": -97.185,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Backup option south of town, open 24 hours with restrooms and showers. Verify parking with staff on arrival."
              }
            ],
            "dogPotty": "Evening/early-morning walk on the Waco Riverwalk along the Brazos River (paved, shaded stretches near Indian Spring Park and the Suspension Bridge, ~7 mi loop of trail on both banks). At the Flying J/Cracker Barrel themselves, use the grass strips at the lot edges. In July, walk the dog at dawn or after sunset only.",
            "cautions": "JULY HEAT DANGER: central Texas afternoons routinely hit 98-105 F - never leave the dog in the van unattended, run ventilation/fans, park in shade, do dog walks before 9am or after 8pm, and check pavement temperature with the back of your hand (hot asphalt burns paws). Van: no steep grades on this flat I-35 segment, but heavy ongoing I-35 construction through Waco means narrow lanes, shifted exits, and stop-and-go traffic - watch the T1N's temperature gauge in July idle traffic and keep the A/C load reasonable."
          },
          {
            "kind": "overnight",
            "name": "Mesquite, TX (east Dallas metro)",
            "state": "TX",
            "lat": 32.7668,
            "lon": -96.5992,
            "driveFromPrevHours": 1.8,
            "driveFromPrevMiles": 105,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Mesquite (Pioneer Rd)",
              "address": "1016 Pioneer Rd, Mesquite, TX 75149",
              "lat": 32.777,
              "lon": -96.6115,
              "milesFromStop": 3,
              "open24h": "yes",
              "note": "Open 24 hours daily per planetfitness.com; second 24h option at 5550 S Buckner Blvd Ste 400, Mesquite TX 75149 if Pioneer Rd is crowded. Both have showers. Large parking lots should fit a T1N Sprinter easily."
            },
            "overnight": [
              {
                "type": "Cracker Barrel",
                "name": "Cracker Barrel Mesquite #197",
                "location": "5304 N Galloway Ave, Mesquite, TX 75150 (I-635 Exit 9A, ~3 mi north of I-30/I-635 interchange)",
                "lat": 32.818,
                "lon": -96.628,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "RVParky reports 6 marked Bus/RV spaces behind the store and overnight allowed with manager permission - ask at the host stand and buy a meal. Restrooms available during restaurant hours only (closes ~10pm). One-night courtesy stay. Perfectly positioned: 5 min down I-635 to the I-30 east on-ramp for tomorrow's departure."
              },
              {
                "type": "truck stop",
                "name": "Love's Travel Stop (I-20 east Dallas corridor)",
                "location": "I-20 east of Mesquite/Terrell corridor - confirm exact exit via Love's locator before arrival",
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Backup option. Love's generally welcomes overnight RV/van parking; 24h restrooms and paid showers. One search result listed an 'I-20 Exit 410 Bankhead Dr' address that is actually Weatherford on the WEST side of DFW - use the Love's app to confirm the nearest east-side location (Terrell, ~20 mi east on I-20, has truck stops). Expect reefer-truck noise."
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter Mesquite (Town East area)",
                "location": "US-80 E / Town East Blvd area, Mesquite, TX",
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Many Dallas-metro Walmarts prohibit overnight parking due to city ordinance - call ahead or ask customer service. Treat as last resort; Cracker Barrel is the better big-metro play here."
              }
            ],
            "dogPotty": "Grass strips ring the Cracker Barrel lot at Galloway Ave for quick potty breaks. For a real walk, Paschall Park (1001 New Market Rd, Mesquite, ~2 mi) has shaded paths, or Town East Park off Skyline Dr. Walk the dog before 9am or after 8pm only.",
            "cautions": "JULY HEAT - DOG: Dallas in July runs 98-102F with pavement hot enough to burn paws by 10am; never leave the dog in the van during the PF workout unless a vent fan + reflectix keep it safe, and even then keep it short - better to hit the 24h club at dawn when overnight lows (~78F) keep the van tolerable. VAN: I-35E Waco-Dallas is flat, no grade concerns for the T1N; watch prairie crosswinds. DFW TRAFFIC: leave Waco after ~8:30am to miss commuters and be parked at the Cracker Barrel by 3pm - the killer is I-635 and the I-30/US-80 mixmaster from 3:30-7pm. Tomorrow, get on I-30 east before 6:30am or after 9am. Sources: https://www.planetfitness.com/gyms/mesquite-pioneer-rd-tx | https://www.planetfitness.com/gyms/mesquite-buckner-blvd-tx | https://www.rvparky.com/location/cracker-barrel-mesquite-197 | https://www.crackerbarrel.com/Locations/States/tx/mesquite/197/ | https://www.parkadvisor.com/us/texas/mesquite/370325/Cracker+Barrel+Mesquite+I+635+Exit+9A | https://roadtrippers.com/magazine/overnight-rv-parking-at-cracker-barrel/ | https://www.allstays.com/c/loves-texas-locations.htm"
          },
          {
            "kind": "overnight",
            "name": "Greenville",
            "state": "TX",
            "lat": 33.094,
            "lon": -96.108,
            "driveFromPrevHours": 0.8,
            "driveFromPrevMiles": 45,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Greenville, TX",
              "address": "5101 Wesley St, Greenville, TX 75402",
              "lat": 33.085,
              "lon": -96.109,
              "milesFromStop": 3,
              "open24h": "unknown",
              "note": "Confirmed real club, (903) 303-2800. 24h status not confirmed online - many small-town PFs close evenings on weekends; call ahead. Source: https://www.planetfitness.com/gyms/greenville-tx/"
            },
            "overnight": [
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter #427",
                "location": "7401 Interstate 30 W, Greenville, TX 75402 (I-30 exit, south frontage)",
                "lat": 33.065,
                "lon": -96.088,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "ParkAdvisor/RVparky reports say this store allows overnight parking and is quiet; a 65-ft rig parked on the north side of the lot. Restrooms only during store hours. Call (903) 455-1792 to confirm with manager. Sources: https://www.parkadvisor.com/us/texas/greenville/323103/Greenville+Walmart+Supercenter , https://www.rvparky.com/location/greenville-walmart-supercenter-427"
              }
            ],
            "dogPotty": "Grass strips along the perimeter of the Walmart lot (Traders Parkway side); larger open field east of the frontage road.",
            "cautions": "JULY HEAT: mid-90s to 100F with rising East Texas humidity - walk the dog at dawn/dusk only, asphalt lot will burn paws midday, never leave dog in the van unventilated. Terrain is flat prairie; no grade issues for the T1N on I-30. Short 45-mile day, but it is the only corridor town with a confirmed Planet Fitness (Sulphur Springs and Mount Pleasant TX have none)."
          },
          {
            "kind": "overnight",
            "name": "Texarkana",
            "state": "TX",
            "lat": 33.442,
            "lon": -94.078,
            "driveFromPrevHours": 2.1,
            "driveFromPrevMiles": 135,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Texarkana, TX",
              "address": "2400 Richmond Rd, Unit 73 (Space 1-D), Texarkana, TX 75503",
              "lat": 33.463,
              "lon": -94.089,
              "milesFromStop": 3,
              "open24h": "yes",
              "note": "Open 24 hours Mon-Thu; shorter hours Fri-Sun (approx 7am-7pm weekends) - plan shower timing on weekends. (903) 405-1616. Sources: https://www.planetfitness.com/gyms/texarkana-tx/ , https://www.yelp.com/biz/planet-fitness-texarkana"
            },
            "overnight": [
              {
                "type": "State welcome center / rest area",
                "name": "Texas Travel Information Center at Texarkana",
                "location": "1200 W Interstate 30, Texarkana, TX 75503 (I-30 westbound side, near AR state line)",
                "lat": 33.446,
                "lon": -94.106,
                "restroom": true,
                "allowsOvernight": "yes",
                "notes": "TxDOT allows up to 24-hour parking (no camping) at all Texas Travel Information Centers. 24-hour air-conditioned restrooms, 24h security surveillance, 4 RV spaces (~50 ft) left of the building; staff can direct vans to quieter parking by the maintenance building. (903) 794-2114. Sources: https://www.txdot.gov/discover/rest-areas-travel-information-centers/travel-information-centers/texarkana.html , https://www.campendium.com/texarkana-travel-information-center , https://ioverlander.com/places/10430-texas-travel-information-center"
              },
              {
                "type": "Walmart",
                "name": "Walmart Supercenter (New Boston Rd)",
                "location": "4000 New Boston Rd, Texarkana, TX 75501",
                "lat": 33.448,
                "lon": -94.106,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Backup option near I-30; ask manager on arrival - Texarkana city ordinances vary by side of State Line Ave. Restrooms during store hours only."
              }
            ],
            "dogPotty": "The Travel Information Center has landscaped grounds with covered picnic tables and grassy pet-walk areas standard at Texas safety rest areas - keep dog leashed and away from the truck lanes.",
            "cautions": "JULY HEAT + PINEY-WOODS HUMIDITY: heat index can top 105F here; hydrate the dog, run vent fans overnight, and do PF workout early while parking the van in shade if possible. I-30 through East Texas is flat with gentle rolling hills - no steep grades for the T1N, but afternoon thunderstorms are common in July; watch for heavy truck traffic and hydroplaning near the state line."
          },
          {
            "kind": "overnight",
            "name": "Little Rock (SW side / Bass Pro Gateway area)",
            "state": "AR",
            "lat": 34.7465,
            "lon": -92.2896,
            "driveFromPrevHours": 2.3,
            "driveFromPrevMiles": 145,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Little Rock (West Markham)",
              "address": "11400 W Markham St, Little Rock, AR 72211",
              "lat": 34.7519,
              "lon": -92.4118,
              "open24h": "yes",
              "milesFromStop": 10,
              "note": "Open 24h Mon-Thu (Fri to 10pm, Sat/Sun 6am-8pm) - plan accordingly if arriving on a weekend. About 10 mi NW of the Bass Pro overnight lot via I-430. Alternatives: PF Geyer Springs (8721 Geyer Springs Rd, ~5 mi from Bass Pro, hours unverified) and PF North Little Rock (4617 John F Kennedy Blvd). Source: planetfitness.com/gyms/little-rock-west-markham-ar"
            },
            "overnight": [
              {
                "type": "Bass Pro Shops lot",
                "name": "Bass Pro Shops Little Rock (Gateway Town Center)",
                "location": "1 Bass Pro Pkwy, Little Rock, AR 72210 - I-30 exit 128",
                "lat": 34.6212,
                "lon": -92.3536,
                "restroom": false,
                "allowsOvernight": "verify",
                "notes": "Campendium/ParkAdvisor reports say overnight RV parking is allowed WITH permission from the customer-service desk or manager - call (501) 954-4500 ahead. Park in the back/NW tier of the lot near I-30; lot slopes for drainage so pick a level spot. Well lit, restaurants adjacent. Restrooms only during store hours."
              },
              {
                "type": "rest area",
                "name": "Social Hill Rest Area, I-30 MM 93 (bidirectional)",
                "location": "I-30 mile 93 between Arkadelphia and Malvern, AR - ~52 mi before Little Rock",
                "lat": 34.31,
                "lon": -92.87,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Modern bidirectional facility with truck/car parking, restrooms, water, picnic tables and a designated pet area - the natural split point if you'd rather stop short at Arkadelphia. CAUTION: recent reports of temporary closure (failed sewage pumps, per interstaterestareas.com/Campendium) - verify open status with iDriveArkansas before counting on it. Arkansas tolerates overnight rest-area parking (no camping behavior)."
              },
              {
                "type": "Walmart lot",
                "name": "Walmart Supercenter - Benton (Alcoa Exchange)",
                "location": "Benton, AR, off I-30 ~20 mi SW of Little Rock",
                "lat": 34.594,
                "lon": -92.523,
                "restroom": false,
                "allowsOvernight": "verify",
                "notes": "Listed on RVParky as an overnight-friendly Supercenter, but Walmart policy is manager-by-manager - call the store and check for No Overnight Parking signs (allstays.com lists AR no-park stores). Good backup if Bass Pro declines."
              }
            ],
            "dogPotty": "Grass strips/landscaped islands around the perimeter of the Bass Pro/Gateway Town Center lot; Social Hill rest area has a designated pet exercise area; in town, Murray Park on the Arkansas River (Rebsamen Park Rd) has big shaded grass areas and a dog park for a proper evening walk.",
            "cautions": "JULY HEAT - central Arkansas runs mid-90s F with brutal humidity (heat index 105+); asphalt lots like Bass Pro's radiate heat well after dark - never leave the dog in the van, walk the dog at dawn/after sunset, check pavement temp with your hand. Van: I-30 through the Ouachita foothills is only gentle rolling grades - easy on the T1N, but watch engine temps on the long pulls in triple-digit heat and run the A/C load sensibly. Expect lane shifts/construction on I-30 through Benton and the '30 Crossing' corridor into downtown Little Rock; afternoon pop-up thunderstorms are common in July."
          },
          {
            "kind": "overnight",
            "name": "West Memphis, AR (Memphis metro, west bank)",
            "state": "AR",
            "lat": 35.1465,
            "lon": -90.1848,
            "driveFromPrevHours": 2.2,
            "driveFromPrevMiles": 135,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Memphis (Midtown), TN",
              "address": "1635 Poplar Ave, Memphis, TN 38104",
              "lat": 35.1392,
              "lon": -90.0125,
              "milesFromStop": 10,
              "open24h": "no",
              "note": "No PF in West Memphis itself; nearest club is Midtown Memphis across the I-55/I-40 bridge (~10 mi, 15-20 min). Hours 4am-10pm Mon-Fri, 6am-8pm weekends - not 24h. If you need a 24h club, PF at 4126 Elvis Presley Blvd, Memphis, TN 38116 (~14 mi via I-55) is open 24/7, but it's in Whitehaven - fine for a daytime workout/shower, do NOT sleep in that lot. Sources: https://www.planetfitness.com/gyms/memphis-midtown-tn/ , https://www.loc8nearme.com/tennessee/memphis/planet-fitness/1077782/"
            },
            "overnight": [
              {
                "type": "casino lot",
                "name": "Southland Casino Hotel (gravel/truck lot, north side)",
                "location": "1550 N Ingram Blvd, West Memphis, AR (I-40 exit 279 / I-55 exit 4)",
                "lat": 35.1355,
                "lon": -90.1905,
                "restroom": true,
                "allowsOvernight": "likely",
                "notes": "Free overnight RV parking repeatedly confirmed by Casino Camper and Campendium reviewers; large gravel lot behind casino (can be muddy after rain), 12'6\" clearance bars block the front paved lot - a T1N high-roof clears but use the Ingram Dr gravel-lot entrance. Reviewers advise checking in with security, who may direct you to the quieter paved west lot. Restrooms/food inside casino 24h. Best pick for the night. Sources: https://www.casinocamper.com/southland-gaming-and-racing/ , https://www.campendium.com/southland-park-gaming-racing"
              },
              {
                "type": "truck stop",
                "name": "Petro West Memphis (TA Petro)",
                "location": "I-40 exit 280 / I-55 exit 4, West Memphis, AR",
                "lat": 35.1478,
                "lon": -90.1585,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Huge full-service Petro; West Memphis is a major truck-stop city so lots are big but LOUD (reefers idling all night) and fill with semis - a Sprinter fits in car/RV rows. 24h restrooms, showers, food. Backup if the casino lot is full. Source: https://www.ta-petro.com/location/ar/petro-w-memphis/"
              },
              {
                "type": "truck stop",
                "name": "Love's Travel Stop #450 (Pilot and Flying J adjacent)",
                "location": "I-40 exit 280 area, West Memphis, AR",
                "lat": 35.1483,
                "lon": -90.1552,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Love's (~100 spaces, showers, Subway) with a Pilot 0.26 mi and Flying J 0.34 mi away - three chains in one cluster, so odds of a spot are excellent. Love's is generally RV-friendly for one night; park, don't 'camp' (no chairs/awning). Sources: https://www.rvparky.com/location/loves-travel-stop-west-memphis-ar-450 , https://locations.pilotflyingj.com/us/ar/west-memphis/1100-martin-luther-king-jr-dr"
              }
            ],
            "dogPotty": "Grass margins around the Southland Casino gravel lot and along Ingram Blvd; at the truck-stop cluster use the grass strips at the lot edges (leash tight - heavy truck traffic). Nothing shaded, so potty runs at dawn/dusk.",
            "cautions": "JULY DELTA HEAT: expect 95F+ with brutal humidity in West Memphis - among the hottest, stickiest stretches of the whole trip. Never leave the dog in the van; asphalt and gravel lots bake, so walk the dog before 8am/after 8pm and run maximum ventilation (fan, shore-free airflow) overnight. West Memphis vs Memphis TN: sleep on the ARKANSAS side - West Memphis is a purpose-built truck-stop town and the casino lot is monitored; Memphis TN proper has real vehicle break-in problems (Midtown, Whitehaven, downtown lots are not recommended for lot-sleeping). Cross the bridge only for the morning PF workout, keep valuables out of sight, then return or continue. Van/grades: none - the route is table-flat Delta farmland on I-40; only watch crosswinds on the elevated Mississippi River bridge approaches and summer thunderstorm downpours."
          },
          {
            "kind": "overnight",
            "name": "Jackson",
            "state": "TN",
            "lat": 35.674,
            "lon": -88.854,
            "driveFromPrevHours": 1.4,
            "driveFromPrevMiles": 85,
            "planetFitness": {
              "available": true,
              "name": "Planet Fitness - Jackson (Carriage House Dr), TN",
              "address": "57 Carriage House Dr Ste 10, Jackson, TN 38305",
              "lat": 35.6745,
              "lon": -88.8532,
              "milesFromStop": 1,
              "open24h": "yes",
              "note": "Open 24 hours Mon-Sun, phone (731) 256-3000. Sits in the same north-Jackson retail corridor as Casey Jones Village and the Walmart (I-40 exits 80/80A), so workout+shower is a ~1 mile hop from any of the overnight options."
            },
            "overnight": [
              {
                "type": "attraction/restaurant lot (RV-friendly)",
                "name": "Casey Jones Village / Brooks Shaw's Old Country Store",
                "location": "30 Casey Jones Ln, Jackson, TN 38305 (I-40 exit 80A)",
                "lat": 35.677,
                "lon": -88.855,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Known RV-friendly stop with large private lots; long-standing reputation for tolerating overnight RVs, but no published overnight policy found online — call (731) 668-1222 to confirm. Restrooms only during business hours (Old Country Store restaurant). Note the on-site Casey Jones RV Park is PAID ($25-30/night) — don't confuse the free-lot courtesy with the RV park. Grass around the village green for the dog."
              },
              {
                "type": "Walmart Supercenter",
                "name": "Walmart Supercenter Jackson (Emporium Dr)",
                "location": "2196 Emporium Dr / N Highland Ave area, Jackson, TN 38305 (I-40 exit 80)",
                "lat": 35.671,
                "lon": -88.852,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "Walmart overnight permission is store-manager discretion — call ahead. Restrooms during store hours only. Grass at lot edges for dog potty. Closest option to the Planet Fitness."
              },
              {
                "type": "Cracker Barrel",
                "name": "Cracker Barrel Jackson #284",
                "location": "I-40 Exit 82B, Jackson, TN",
                "lat": 35.667,
                "lon": -88.828,
                "restroom": true,
                "allowsOvernight": "verify",
                "notes": "ParkAdvisor/RVParky list this location as allowing overnight RVs (not big rigs) — call ahead to confirm; one night max, eat a meal as courtesy. Restrooms during restaurant hours. Perimeter grass strips for the dog. Reminder: TN rest areas are NOT an option — 2-hour limit, no overnight."
              }
            ],
            "dogPotty": "Casey Jones Village has lawn/green space around the village shops; Walmart and Cracker Barrel lots have perimeter grass strips. Nearby Cypress Grove Nature Park (US-70 W Jackson) has shaded boardwalk trails for a proper evening dog walk.",
            "cautions": "JULY HEAT: West TN highs mid-90s F with high humidity — never leave the dog in the van; parking-lot asphalt radiates heat well after dark, so pick a spot with shade/airflow and run vent fans; walk the dog early morning/after sunset (midday asphalt paw-burn risk). VAN: I-40 Memphis-Jackson is flat and easy — no steep-grade concerns for the T1N; watch summer thunderstorms/crosswinds on the tall van. LEGAL: Tennessee bans overnight stays at rest areas (2-hour limit) — do not plan on I-40 rest areas for sleeping.",
            "sources": [
              "https://www.planetfitness.com/gyms/jackson-carriage-house-dr-tn/",
              "https://www.planetfitness.com/clubs/tn/jackson",
              "https://visitjacksontn.com/venue/casey-jones-village/",
              "https://caseyjonesrvpark.com/",
              "https://www.parkadvisor.com/us/tennessee/jackson/370114/Cracker+Barrel+Jackson+I+40+Exit+82B",
              "https://www.rvparky.com/location/cracker-barrel-jackson-284",
              "https://www.walmartlocator.com/rv-parking-at-walmart/",
              "https://rvlifestyle.com/parking-overnight-at-cracker-barrel/"
            ]
          }
        ],
        "rejoinDrive": {
          "hours": 2,
          "miles": 125,
          "note": "Jackson, TN -> Franklin, TN: I-40 E to US-412/I-840 E (or I-40 E to I-65 S). ~2h, at the top of the daily 2-3h limit — leave early morning to beat July heat. Flat-to-rolling middle-TN terrain, no steep grades for the T1N; I-840 bypasses Nashville traffic."
        }
      }
    ]
  }
];
