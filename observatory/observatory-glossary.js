globalThis.OBSERVATORY_GLOSSARY = [
  {
    "key": "epoch",
    "group": "Epoch AI layer",
    "term": "Epoch AI data center (solid red dot, yellow ring)",
    "hover": "A site in Epoch AI's public 'AI data centers' dataset (membership checked against the source snapshot bundled with this build). Epoch groups nearby buildings (rule of thumb under 10 km) with a shared owner or operator running AI-specialised hardware, and selects sites mainly by computing capacity. It publishes no numeric cutoff, and its list is not a census.",
    "basis": "Membership is matched against the bundled Epoch site catalogue, not inferred from an ID prefix alone. Former listings remain available under All other records and are excluded from current capacity totals and rankings. Epoch data is CC BY 4.0, credit 'Epoch AI'.",
    "src": [
      [
        "Epoch AI data centers",
        "https://epoch.ai/data/data-centers"
      ],
      [
        "Epoch methodology",
        "https://epoch.ai/data/data-centers-documentation/methodology"
      ]
    ]
  },
  {
    "key": "others",
    "group": "Epoch AI layer",
    "term": "Other data centers (button)",
    "hover": "Crowdsourced OpenStreetMap locations: where data centers are, not how big they are. Sites Epoch AI already shows are hidden.",
    "basis": "Not a census of data centers: OpenStreetMap coverage depends on volunteers. The Definitions page lists how the records add up.",
    "src": [
      [
        "OpenStreetMap",
        "https://www.openstreetmap.org/"
      ]
    ]
  },
  {
    "key": "epoch_legacy",
    "group": "Epoch AI layer",
    "term": "Formerly in Epoch's dataset",
    "hover": "This record was imported from an earlier version of Epoch AI's dataset (8 June 2026) and is not in Epoch's current 101-site file (checked 18 Dec 2026). It is kept on the map but is not shown as an Epoch AI data center.",
    "basis": "Applies to QTS Richmond (VA) and Fluidstack Lake Mariner (NY). Reason for removal from Epoch's file not known to GLAF.",
    "src": [
      [
        "Epoch AI data centers",
        "https://epoch.ai/data/data-centers"
      ]
    ]
  },
  {
    "key": "h100e",
    "group": "Epoch AI layer",
    "term": "H100 equivalents (H100e)",
    "hover": "Epoch's unit for comparing chips: how many Nvidia H100 GPUs would match a site's theoretical peak 8-bit performance (1 H100e = 1.979 x 10^15 operations per second). A paper capacity figure, not measured use.",
    "basis": "Epoch: H100e = performance / (3.958e15 / 2), based on the FP8 Tensor Core specification with the factor 2 for sparsity.",
    "src": [
      [
        "Epoch methodology",
        "https://epoch.ai/data/data-centers-documentation/methodology"
      ],
      [
        "Epoch records",
        "https://epoch.ai/data/data-centers-documentation/records"
      ]
    ]
  },
  {
    "key": "itpower",
    "group": "Epoch AI layer",
    "term": "IT power versus facility power",
    "hover": "Epoch's power figure is IT power: power for GPU servers, network and storage, excluding cooling and overhead. Epoch estimates total facility power as IT power x peak PUE (default 1.2 for large cloud operators, 1.4 otherwise).",
    "basis": "Epoch records and methodology pages. Note: GLAF shows a single MW figure per record; where it comes from an Epoch row it is IT power.",
    "src": [
      [
        "Epoch records",
        "https://epoch.ai/data/data-centers-documentation/records"
      ],
      [
        "Epoch methodology",
        "https://epoch.ai/data/data-centers-documentation/methodology"
      ]
    ]
  },
  {
    "key": "epoch_acc",
    "group": "Epoch AI layer",
    "term": "Epoch's stated accuracy",
    "hover": "Epoch states that 80% of the time an IT power estimate is within a factor of 1.4 of the true value (compute 1.5, cost 1.6).",
    "basis": "Epoch FAQ, 'How confident are you in the data?'.",
    "src": [
      [
        "Epoch FAQ",
        "https://epoch.ai/data/data-centers"
      ]
    ]
  },
  {
    "key": "ai",
    "group": "Facility types (GLAF rules)",
    "term": "AI / hyperscale",
    "hover": "GLAF rule, not an industry standard: the operator or facility name matches Amazon/AWS, Microsoft/Azure, Google/Alphabet, Meta/Facebook, Oracle, Apple or VADATA, or a named AI-compute company (CoreWeave, Lambda, Crusoe, Nebius and others), or the site is in an Epoch AI dataset. It is a name match, not a measured size. No official definition of hyperscale exists.",
    "basis": "Code rule (lib/classify-facility.mjs): case-insensitive name match against a fixed list. Commonly quoted benchmarks (5,000+ servers and 10,000+ sq ft; power thresholds from about 20 to 40 MW) are conventions, not standards, and are not what this site applies. Names are matched as whole words to avoid classifying Metal, Pineapple or NTT-like substrings as operators.",
    "src": [
      [
        "IBM: what is a hyperscale data center",
        "https://www.ibm.com/think/topics/hyperscale-data-center/"
      ],
      [
        "DatacenterDynamics",
        "https://datacenterdynamics.com/en/analysis/what-is-a-hyperscale-data-center"
      ]
    ]
  },
  {
    "key": "colo",
    "group": "Facility types (GLAF rules)",
    "term": "Colocation (colo)",
    "hover": "GLAF rule: operated by one of 31 named colocation providers (for example Equinix, Digital Realty, QTS, CyrusOne, NTT, Vantage). Colocation means renting space and power to many customers.",
    "basis": "Code rule (lib/classify-facility.mjs): name match against a fixed list of 31 providers.",
    "src": []
  },
  {
    "key": "regular",
    "group": "Facility types (GLAF rules)",
    "term": "Regular",
    "hover": "Every facility not matched to the lists above, including enterprise and edge sites and sites with an unknown operator. It does not mean small.",
    "basis": "Code rule: categories 'enterprise-edge' and 'unknown' map to this tier.",
    "src": []
  },
  {
    "key": "mw100",
    "group": "Facility types (GLAF rules)",
    "term": "100 MW+",
    "hover": "GLAF threshold, no industry standard: 100 MW or more of reported or estimated power, or 100,000 or more AI chips.",
    "basis": "Code rule: (announced or estimated MW >= 100) or (chip count >= 100,000). Formerly labelled 'Super DC'.",
    "src": []
  },
  {
    "key": "size",
    "group": "Facility types (GLAF rules)",
    "term": "Dot size",
    "hover": "Dot size shows the kind of site, not its power: Epoch AI data centers are largest, then other AI/hyperscale, colocation, regular. It is not proportional to MW.",
    "basis": "Code rule: circle radius is set by tier. (An earlier legend said size equalled MW; that was incorrect.)",
    "src": []
  },
  {
    "key": "metro_cards",
    "group": "Map panels",
    "term": "Metro cards",
    "hover": "One card for each metro GLAF has researched. The Grid, Water and Permits words (High, Elevated, Moderate) are GLAF's curated ratings from the public sources listed for that metro, last verified June 2026. They are labels, not measurements. The counts are records on this map, not a complete census.",
    "basis": "Ratings come from the metro's seed record (grid_stress_level, water_stress_level, permitting_pressure). Counts: current Epoch AI data centers and all other records whose region matches the metro. Metros with no curated ratings (Hidden compute, US other AI/HPC) have no card.",
    "src": []
  },
  {
    "key": "undisclosed",
    "group": "Facility types (GLAF rules)",
    "term": "Faint dot: location not disclosed",
    "hover": "Faint dots are AI compute whose owner has not revealed where it is. Their position on the map is illustrative, placed over the US, and is NOT a real location.",
    "basis": "Wording from the data record itself for these sites (Epoch GPU-cluster records with undisclosed location).",
    "src": [
      [
        "Epoch GPU clusters",
        "https://epoch.ai/data/gpu-clusters"
      ]
    ]
  },
  {
    "key": "claim_REPORTED",
    "group": "Evidence labels",
    "term": "REPORTED",
    "hover": "REPORTED: a figure published by the operator, a company filing or a government document. It is that source's claim, not a meter reading or independent verification.",
    "basis": "Applied to announced power figures. Previously shown as FACT.",
    "src": []
  },
  {
    "key": "claim_ESTIMATE",
    "group": "Evidence labels",
    "term": "ESTIMATE",
    "hover": "ESTIMATE: a derived or third-party figure, not a measurement. Epoch AI states its IT-power estimates are within a factor of 1.4 of the true value 80% of the time.",
    "basis": "Applied to estimated MW, converted figures and composite scores.",
    "src": [
      [
        "Epoch FAQ",
        "https://epoch.ai/data/data-centers"
      ]
    ]
  },
  {
    "key": "claim_GAP",
    "group": "Evidence labels",
    "term": "GAP",
    "hover": "GAP: no public figure exists for this item. Any placeholder shown is not data.",
    "basis": "",
    "src": []
  },
  {
    "key": "claim_CONTEXT",
    "group": "Evidence labels",
    "term": "CONTEXT",
    "hover": "CONTEXT: regional background that is not specific to this facility, such as grid or water conditions in the surrounding area.",
    "basis": "",
    "src": []
  },
  {
    "key": "claim_FACT",
    "group": "Evidence labels",
    "term": "FACT",
    "hover": "FACT: a value taken directly from the cited source record for this item (for example EIA real-time generation or a regional grid operator's name).",
    "basis": "",
    "src": []
  },
  {
    "key": "claim_COMPUTED",
    "group": "Evidence labels",
    "term": "COMPUTED",
    "hover": "COMPUTED: calculated by GLAF from the facility's own recorded fields. Here: the share of cooling, power and building-size fields not publicly disclosed.",
    "basis": "",
    "src": []
  },
  {
    "key": "claim_GLAF RULE",
    "group": "Evidence labels",
    "term": "GLAF RULE",
    "hover": "GLAF RULE: a fixed value GLAF assigns by facility type (90 AI/hyperscale, 55 colocation, 35 other). A modelling choice, not an observation.",
    "basis": "",
    "src": []
  },
  {
    "key": "pressure",
    "group": "Scores",
    "term": "Infrastructure pressure (0 to 100)",
    "hover": "A GLAF composite for comparing sites, not a measurement. Weights: power draw 35%, grid stress 20%, water stress 15%, disclosure gap 20%, AI tier 10%. The weights are GLAF's judgement and have not been validated against outcomes.",
    "basis": "Code: weighted average of the five parts below.",
    "src": []
  },
  {
    "key": "part_Power draw",
    "group": "Scores",
    "term": "Power draw (35%)",
    "hover": "Site MW divided by 500 MW, times 100, capped at 100. If no power figure exists a placeholder of 40 is used.",
    "basis": "",
    "src": []
  },
  {
    "key": "part_Grid stress",
    "group": "Scores",
    "term": "Grid stress (20%)",
    "hover": "A regional value inherited from the region's grid context. It is the same for every site in the region.",
    "basis": "",
    "src": []
  },
  {
    "key": "part_Water stress",
    "group": "Scores",
    "term": "Water stress (15%)",
    "hover": "A regional value inherited from the region's water context. It is the same for every site in the region.",
    "basis": "",
    "src": []
  },
  {
    "key": "part_Disclosure gap",
    "group": "Scores",
    "term": "Disclosure gap (20%)",
    "hover": "Share of three fields that are not publicly disclosed (cooling method, power figure, building size), scaled to 100.",
    "basis": "",
    "src": []
  },
  {
    "key": "part_AI intensity",
    "group": "Scores",
    "term": "AI intensity (10%)",
    "hover": "A fixed value by facility type: 90 AI/hyperscale, 55 colocation, 35 other.",
    "basis": "",
    "src": []
  },
  {
    "key": "confidence",
    "group": "Scores",
    "term": "Confidence (high / medium / low)",
    "hover": "How completely the record's source identifies the facility. Set by import rules, not a measured accuracy: OpenStreetMap records score 0.4 to 0.6 by whether name and operator are present; Epoch data-center records 0.85 where Epoch marks the owner as confident, otherwise 0.6; undisclosed-location clusters 0.3. High is 0.75 or more, medium 0.5 to below 0.75, low below 0.5.",
    "basis": "Import scripts (osm-facilities, epoch-datacenters, epoch-clusters) and the map's threshold rule.",
    "src": []
  },
  {
    "key": "Announced MW",
    "group": "Panel figures",
    "term": "Announced MW",
    "hover": "Power capacity published by operators or in public filings for facilities in this scope. Not real-time use, and not every facility discloses one.",
    "basis": "",
    "src": []
  },
  {
    "key": "Estimated MW",
    "group": "Panel figures",
    "term": "Estimated MW",
    "hover": "Power capacity estimated by a third party (for example Epoch AI) or by GLAF for facilities in this scope. Not a meter reading.",
    "basis": "",
    "src": []
  },
  {
    "key": "Cooling disclosed",
    "group": "Panel figures",
    "term": "Cooling disclosed",
    "hover": "Facilities in this scope for which a cooling method is recorded. 'Not disclosed' is a gap in public information, not evidence of any cooling method.",
    "basis": "",
    "src": []
  },
  {
    "key": "Inventoried facilities",
    "group": "Panel figures",
    "term": "Inventoried facilities",
    "hover": "Facilities in GLAF's inventory for this scope, with AI/hyperscale, colocation and regular counts. A partial inventory, not a census of all data centers.",
    "basis": "",
    "src": []
  },
  {
    "key": "Operators",
    "group": "Panel figures",
    "term": "Operators",
    "hover": "Distinct operator names recorded for facilities in this scope.",
    "basis": "",
    "src": []
  },
  {
    "key": "Facility types",
    "group": "Panel figures",
    "term": "Facility types",
    "hover": "Distinct facility-type labels recorded for facilities in this scope.",
    "basis": "",
    "src": []
  },
  {
    "key": "Grid operator",
    "group": "Panel figures",
    "term": "Grid operator",
    "hover": "The regional grid authority recorded for this region.",
    "basis": "",
    "src": []
  },
  {
    "key": "Regional grid demand",
    "group": "Panel figures",
    "term": "Regional grid demand",
    "hover": "Recent electricity demand for the regional balancing authority, from the US Energy Information Administration. Regional context, not the facilities' own consumption.",
    "basis": "EIA data, refreshed 18 Dec 2026 for five balancing-authority regions.",
    "src": [
      [
        "US EIA",
        "https://www.eia.gov/"
      ]
    ]
  },
  {
    "key": "Watershed",
    "group": "Panel figures",
    "term": "Watershed",
    "hover": "The river basin recorded for this region. Regional context, not facility water use.",
    "basis": "",
    "src": []
  },
  {
    "key": "Live USGS gauges",
    "group": "Panel figures",
    "term": "Live USGS gauges",
    "hover": "River gauges from the US Geological Survey reporting streamflow near the region, fetched when the region loads. Not water used by data centers.",
    "basis": "Fetched live and cached 15 minutes in the visitor's session.",
    "src": [
      [
        "USGS",
        "https://www.usgs.gov/"
      ]
    ]
  },
  {
    "key": "≈ Homes powered",
    "group": "Panel figures",
    "term": "Homes powered (illustration)",
    "hover": "Illustration only: MW x 8,760 hours, divided by an assumed 10.8 MWh per US household per year (about 810 homes per MW), at continuous full load, which real sites rarely reach.",
    "basis": "Code constant HOMES_PER_MW = 810. The 10.8 MWh household figure is a GLAF assumption.",
    "src": []
  },
  {
    "key": "≈ Est. water use",
    "group": "Panel figures",
    "term": "Estimated water use",
    "hover": "Estimate, not a measurement: MW x 24 hours x 80% load x an assumed 1.8 litres of water per kWh (range shown from 0.4), converted to gallons per day. The water-use figure is an assumption, not measured at the site.",
    "basis": "Code constants: WUE_AVG 1.8, WUE_LOW 0.4, load factor 0.8.",
    "src": []
  }
];
